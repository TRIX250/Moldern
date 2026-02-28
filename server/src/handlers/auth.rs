use actix_web::{web, HttpResponse, Responder};
use crate::models::{AppState, ApiResponse, UserRole};
use crate::utils::jwt::create_jwt;
use serde::{Deserialize, Serialize};
use uuid::Uuid;
use argon2::{
    password_hash::{rand_core::OsRng, PasswordHash, PasswordHasher, PasswordVerifier, SaltString},
    Argon2,
};
use validator::Validate;

#[derive(Debug, Deserialize, Validate)]
pub struct RegisterRequest {
    #[validate(length(min = 2, max = 50))]
    pub name: String,
    #[validate(email)]
    pub email: Option<String>,
    #[validate(length(min = 10, max = 15))]
    pub phone: String,
    #[validate(length(min = 6))]
    pub password: String,
    pub role: UserRole, // buyer or agent
}

#[derive(Debug, Deserialize)]
pub struct LoginRequest {
    pub phone: String,
    pub password: String,
}

#[derive(Debug, Serialize)]
pub struct AuthResponse {
    pub token: String,
    pub user_id: Uuid,
    pub role: UserRole,
}

pub async fn register(
    data: web::Data<AppState>,
    body: web::Json<RegisterRequest>,
) -> impl Responder {
    if let Err(e) = body.validate() {
        return HttpResponse::BadRequest().json(ApiResponse::<String> {
            status: "error".to_string(),
            message: format!("Validation error: {:?}", e),
            data: None,
        });
    }

    // Role safety check (only buyers and agents can self-register)
    if body.role == UserRole::Admin {
        return HttpResponse::Forbidden().json(ApiResponse::<String> {
            status: "error".to_string(),
            message: "Cannot register as admin".to_string(),
            data: None,
        });
    }

    let salt = SaltString::generate(&mut OsRng);
    let argon2 = Argon2::default();
    let password_hash = match argon2.hash_password(body.password.as_bytes(), &salt) {
        Ok(h) => h.to_string(),
        Err(_) => return HttpResponse::InternalServerError().finish(),
    };

    let result = sqlx::query(
        "INSERT INTO users (name, email, phone, password_hash, role) VALUES ($1, $2, $3, $4, $5) RETURNING id",
    )
    .bind(&body.name)
    .bind(&body.email)
    .bind(&body.phone)
    .bind(&password_hash)
    .bind(body.role.clone())
    .fetch_one(&data.db)
    .await;

    match result {
        Ok(recorded_user) => {
            use sqlx::Row;
            let id: Uuid = recorded_user.get("id");
            let token = create_jwt(id, body.role.clone(), &data.jwt_secret).unwrap();
            HttpResponse::Ok().json(ApiResponse {
                status: "success".to_string(),
                message: "User registered successfully".to_string(),
                data: Some(AuthResponse {
                    token,
                    user_id: id,
                    role: body.role.clone(),
                }),
            })
        }
        Err(e) => {
            log::error!("Database error: {:?}", e);
            HttpResponse::Conflict().json(ApiResponse::<String> {
                status: "error".to_string(),
                message: "Email or Phone already exists".to_string(),
                data: None,
            })
        }
    }
}

pub async fn login(
    data: web::Data<AppState>,
    body: web::Json<LoginRequest>,
) -> impl Responder {
    let user = sqlx::query_as::<_, crate::models::User>(
        "SELECT id, name, email, phone, password_hash, role, whatsapp, instagram, is_verified, created_at FROM users WHERE phone = $1",
    )
    .bind(&body.phone)
    .fetch_optional(&data.db)
    .await;

    match user {
        Ok(Some(u)) => {
            let argon2 = Argon2::default();
            let parsed_hash = match PasswordHash::new(&u.password_hash) {
                Ok(ph) => ph,
                Err(_) => return HttpResponse::InternalServerError().finish(),
            };

            if argon2.verify_password(body.password.as_bytes(), &parsed_hash).is_ok() {
                let token = create_jwt(u.id, u.role.clone(), &data.jwt_secret).unwrap();
                HttpResponse::Ok().json(ApiResponse {
                    status: "success".to_string(),
                    message: "Login successful".to_string(),
                    data: Some(AuthResponse {
                        token,
                        user_id: u.id,
                        role: u.role,
                    }),
                })
            } else {
                HttpResponse::Unauthorized().json(ApiResponse::<String> {
                    status: "error".to_string(),
                    message: "Invalid credentials".to_string(),
                    data: None,
                })
            }
        }
        Ok(None) => HttpResponse::Unauthorized().json(ApiResponse::<String> {
            status: "error".to_string(),
            message: "User not found".to_string(),
            data: None,
        }),
        Err(_) => HttpResponse::InternalServerError().finish(),
    }
}
