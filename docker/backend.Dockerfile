# Build stage
FROM rust:alpine AS builder

# Install system dependencies
RUN apk add --no-cache \
    musl-dev \
    pkgconfig \
    openssl-dev \
    postgresql-dev

WORKDIR /app

# Copy the server directory
COPY . .

# Build for development
RUN cargo build

# Runtime stage
FROM alpine:latest AS runtime

RUN apk add --no-cache \
    libssl3 \
    libpq \
    ca-certificates \
    curl

WORKDIR /app

# Copy the binary from the builder
COPY --from=builder /app/target/debug/mordern_estate_server ./mordern_estate_server

# Expose port
EXPOSE 8080

# Run the backend
CMD ["./mordern_estate_server"]
