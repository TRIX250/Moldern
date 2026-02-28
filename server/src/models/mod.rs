pub mod user;
pub mod property;
pub mod message;

pub use user::*;
pub use property::*;
pub use message::*;

use serde::{Deserialize, Serialize};

#[derive(Debug)]
pub struct AppState {
    pub db: sqlx::PgPool,
    pub jwt_secret: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct ApiResponse<T> {
    pub status: String,
    pub message: String,
    pub data: Option<T>,
}
