# Local Store E-Commerce Platform
**#Prodigy InfoTech Task-3
**
Complete full-stack local store e-commerce application built with React, Spring Boot 3, JWT security, JPA, and MySQL 8.

## Project Structure

```text
local-store-ecommerce/
  backend/      Spring Boot 3 API
  frontend/     React + Vite application
  database/     MySQL schema and sample data
  docs/         API docs and Postman collection
```

## Prerequisites

- Java 17
- Maven 3.9+
- Node.js 18+
- MySQL 8

## Database Setup

```bash
mysql -u root -p < database/schema.sql
```

Default sample accounts use password `password`:

- `admin@localstore.com`
- `customer@localstore.com`

## Backend Setup

Update `backend/src/main/resources/application.properties` with your MySQL credentials.

```bash
cd backend
mvn spring-boot:run
```

API runs on `http://localhost:8080`.

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Features

- User registration and login
- JWT authentication with BCrypt password hashing
- Role-based access control for `ADMIN` and `CUSTOMER`
- Product CRUD for admins
- Product catalog with search, category/price filtering, sorting, ratings, and pagination
- Shopping cart add/update/remove flows
- Checkout and order placement
- Customer order history and tracking notes
- Admin order status management
- Product reviews and ratings
- Customer support page

## Production Notes

- Replace `app.jwt.secret` with a strong Base64-encoded 256-bit secret.
- Set `spring.jpa.hibernate.ddl-auto=validate` after schema stabilization.
- Put frontend and backend behind HTTPS in production.
- Restrict admin registration for public deployments.

