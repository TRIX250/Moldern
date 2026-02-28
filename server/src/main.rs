use actix_web::{web, App, HttpServer, middleware::Logger};
use actix_cors::Cors;
use dotenvy::dotenv;
use sqlx::postgres::PgPoolOptions;
use std::env;

mod models;
mod handlers;
mod routes;
mod middleware;
mod utils;

use crate::models::AppState;

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    // Load .env variables
    dotenv().ok();
    env_logger::init_from_env(env_logger::Env::new().default_filter_or("info"));

    // Get environment variables
    let database_url = env::var("DATABASE_URL").expect("DATABASE_URL must be set");
    let jwt_secret = env::var("JWT_SECRET").expect("JWT_SECRET must be set");
    let server_port = env::var("SERVER_PORT").unwrap_or_else(|_| "8080".to_string());
    let server_addr = format!("0.0.0.0:{}", server_port);

    // Database connection pool
    let pool = PgPoolOptions::new()
        .max_connections(5)
        .connect(&database_url)
        .await
        .expect("Failed to create connection pool");

    log::info!("Starting server at http://{}", server_addr);

    // Initialize App State
    let app_state = web::Data::new(AppState {
        db: pool,
        jwt_secret,
    });

    // Start HTTP server
    HttpServer::new(move || {
        let cors = Cors::default()
            .allow_any_origin()
            .allow_any_method()
            .allow_any_header()
            .max_age(3600);

        App::new()
            .app_data(app_state.clone())
            .wrap(Logger::default())
            .wrap(cors)
            .configure(routes::config)
    })
    .bind(server_addr)?
    .run()
    .await
}
