use actix_web::web;
use crate::handlers::{auth, property};

pub fn config(cfg: &mut web::ServiceConfig) {
    cfg.service(
        web::scope("/api")
            .route("/health", web::get().to(property::health_check))
            .service(
                web::scope("/auth")
                    .route("/register", web::post().to(auth::register))
                    .route("/login", web::post().to(auth::login))
            )
            .service(
                web::scope("/properties")
                    .route("", web::get().to(property::list_properties))
                    .route("", web::post().to(property::create_property))
                    .route("/{id}", web::get().to(property::get_property))
            )
    );
}
