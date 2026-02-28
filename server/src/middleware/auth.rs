use actix_web::{dev::Payload, Error, FromRequest, HttpRequest};
use futures::future::{ready, Ready};
use crate::utils::jwt::{decode_jwt, Claims};
use crate::models::AppState;
use actix_web::web::Data;

pub struct AuthenticatedUser {
    pub claims: Claims,
}

impl FromRequest for AuthenticatedUser {
    type Error = Error;
    type Future = Ready<Result<Self, Self::Error>>;

    fn from_request(req: &HttpRequest, _payload: &mut Payload) -> Self::Future {
        let auth_header = req.headers().get("Authorization");
        
        let app_state = match req.app_data::<Data<AppState>>() {
            Some(state) => state,
            None => return ready(Err(actix_web::error::ErrorInternalServerError("AppState not found")))
        };

        if let Some(auth_str) = auth_header.and_then(|h| h.to_str().ok()) {
            if auth_str.starts_with("Bearer ") {
                let token = &auth_str[7..];
                match decode_jwt(token, &app_state.jwt_secret) {
                    Ok(claims) => return ready(Ok(AuthenticatedUser { claims })),
                    Err(_) => return ready(Err(actix_web::error::ErrorUnauthorized("Invalid token")))
                }
            }
        }

        ready(Err(actix_web::error::ErrorUnauthorized("Missing or invalid authorization header")))
    }
}
