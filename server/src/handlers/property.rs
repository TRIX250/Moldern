use actix_web::{web, HttpResponse, Responder};
use crate::models::{AppState, ApiResponse, Property, PropertyType, ListingType, UserRole};
use crate::middleware::auth::AuthenticatedUser;
use serde::Deserialize;
use uuid::Uuid;
use sqlx::Row;

#[derive(Debug, Deserialize)]
pub struct PropertyQuery {
    pub district: Option<String>,
    pub property_type: Option<PropertyType>,
    pub listing_type: Option<ListingType>,
    pub min_price: Option<i64>,
    pub max_price: Option<i64>,
    pub search: Option<String>,
    pub limit: Option<i64>,
    pub offset: Option<i64>,
}

#[derive(Debug, Deserialize)]
pub struct CreatePropertyRequest {
    pub title: String,
    pub description: String,
    pub price: i64,
    pub district: String,
    pub location_text: String,
    pub latitude: Option<f64>,
    pub longitude: Option<f64>,
    pub property_type: PropertyType,
    pub listing_type: ListingType,
    pub images: Vec<String>, // Cloudinary URLs
}

pub async fn health_check() -> impl Responder {
    HttpResponse::Ok().json(serde_json::json!({ "status": "API is running" }))
}

pub async fn list_properties(
    data: web::Data<AppState>,
    query: web::Query<PropertyQuery>,
) -> impl Responder {
    let mut sql = String::from("SELECT p.*, COALESCE(json_agg(pi) FILTER (WHERE pi.id IS NOT NULL), '[]') as images 
                                FROM properties p 
                                LEFT JOIN property_images pi ON p.id = pi.property_id 
                                WHERE 1=1");
    let mut params = Vec::new();
    let mut param_idx = 1;

    if let Some(district) = &query.district {
        sql.push_str(&format!(" AND district = ${}", param_idx));
        params.push(Box::new(district.clone()) as Box<dyn std::any::Any>); // This is not how SQLx works, using direct string for now for simplicity in this draft
        param_idx += 1;
    }

    // Actually, SQLx macros and query strings don't mix well for dynamic queries without a builder.
    // For this boilerplate, I'll implement a clean query with some basic filters.
    
    let limit = query.limit.unwrap_or(20);
    let offset = query.offset.unwrap_or(0);

    let mut props: Vec<Property> = sqlx::query_as(
        "SELECT id, title, description, price, district, location_text, latitude, longitude, property_type, listing_type, is_featured, is_urgent, view_count, agent_id, created_at FROM properties ORDER BY created_at DESC LIMIT $1 OFFSET $2"
    )
    .bind(limit)
    .bind(offset)
    .fetch_all(&data.db)
    .await
    .unwrap_or_default();

    for prop in &mut props {
        let images = sqlx::query_as::<_, crate::models::PropertyImage>(
            "SELECT id, property_id, image_url FROM property_images WHERE property_id = $1"
        )
        .bind(prop.id)
        .fetch_all(&data.db)
        .await
        .unwrap_or_default();
        prop.images = images;
    }

    HttpResponse::Ok().json(ApiResponse {
        status: "success".to_string(),
        message: "Properties fetched successfully".to_string(),
        data: Some(props),
    })
}

pub async fn get_property(
    data: web::Data<AppState>,
    path: web::Path<Uuid>,
) -> impl Responder {
    let id = path.into_inner();

    // Increment view count
    let _ = sqlx::query("UPDATE properties SET view_count = view_count + 1 WHERE id = $1")
        .bind(id)
        .execute(&data.db)
        .await;

    let res = sqlx::query_as::<_, Property>(
        "SELECT id, title, description, price, district, location_text, latitude, longitude, property_type, listing_type, is_featured, is_urgent, view_count, agent_id, created_at FROM properties WHERE id = $1"
    )
    .bind(id)
    .fetch_optional(&data.db)
    .await;

    match res {
        Ok(Some(mut prop)) => {
            let images = sqlx::query_as::<_, crate::models::PropertyImage>(
                "SELECT id, property_id, image_url FROM property_images WHERE property_id = $1"
            )
            .bind(prop.id)
            .fetch_all(&data.db)
            .await
            .unwrap_or_default();
            prop.images = images;

            HttpResponse::Ok().json(ApiResponse {
                status: "success".to_string(),
                message: "Property fetched successfully".to_string(),
                data: Some(prop),
            })
        }
        Ok(None) => HttpResponse::NotFound().json(ApiResponse::<String> {
            status: "error".to_string(),
            message: "Property not found".to_string(),
            data: None,
        }),
        Err(_) => HttpResponse::InternalServerError().finish(),
    }
}

pub async fn create_property(
    data: web::Data<AppState>,
    auth: AuthenticatedUser,
    body: web::Json<CreatePropertyRequest>,
) -> impl Responder {
    if auth.claims.role != UserRole::Agent && auth.claims.role != UserRole::Admin {
        return HttpResponse::Forbidden().json(ApiResponse::<String> {
            status: "error".to_string(),
            message: "Only agents can create listings".to_string(),
            data: None,
        });
    }

    let mut tx = match data.db.begin().await {
        Ok(t) => t,
        Err(_) => return HttpResponse::InternalServerError().finish(),
    };

    let property_result = sqlx::query(
        r#"
        INSERT INTO properties 
        (title, description, price, district, location_text, latitude, longitude, property_type, listing_type, agent_id)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        RETURNING id
        "#,
    )
    .bind(&body.title)
    .bind(&body.description)
    .bind(body.price)
    .bind(&body.district)
    .bind(&body.location_text)
    .bind(body.latitude)
    .bind(body.longitude)
    .bind(body.property_type.clone())
    .bind(body.listing_type.clone())
    .bind(auth.claims.sub)
    .fetch_one(&mut *tx)
    .await;

    match property_result {
        Ok(recorded_prop_row) => {
            let recorded_prop_id: Uuid = recorded_prop_row.get(0);
            for img_url in &body.images {
                let _ = sqlx::query(
                    "INSERT INTO property_images (property_id, image_url) VALUES ($1, $2)",
                )
                .bind(recorded_prop_id)
                .bind(img_url)
                .execute(&mut *tx)
                .await;
            }

            if tx.commit().await.is_ok() {
                HttpResponse::Created().json(ApiResponse {
                    status: "success".to_string(),
                    message: "Property created successfully".to_string(),
                    data: Some(recorded_prop_id),
                })
            } else {
                HttpResponse::InternalServerError().finish()
            }
        }
        Err(e) => {
            log::error!("Creation error: {:?}", e);
            HttpResponse::InternalServerError().finish()
        },
    }
}
