# API Documentation

Base URL: `http://localhost:8080/api`

Send protected requests with:

```http
Authorization: Bearer <jwt>
```

## Authentication

### POST `/auth/register`

```json
{
  "username": "customer",
  "email": "customer@example.com",
  "password": "password",
  "role": "CUSTOMER"
}
```

### POST `/auth/login`

```json
{
  "email": "customer@example.com",
  "password": "password"
}
```

## Products

### GET `/products`

Query parameters: `search`, `category`, `minPrice`, `maxPrice`, `page`, `size`, `sort`.

Example: `/products?search=apple&category=Fruits&minPrice=1&maxPrice=10&page=0&size=8&sort=price,asc`

### GET `/products/{id}`

Returns a product with rating summary.

### POST `/products` ADMIN

```json
{
  "name": "Organic Apples",
  "description": "Fresh organic apples.",
  "category": "Fruits",
  "price": 4.99,
  "stockQuantity": 80,
  "imageUrl": "https://example.com/apple.jpg"
}
```

### PUT `/products/{id}` ADMIN

Same body as create.

### DELETE `/products/{id}` ADMIN

Deletes a product.

## Cart

### GET `/cart` CUSTOMER

Returns active cart.

### POST `/cart/add` CUSTOMER

```json
{
  "productId": 1,
  "quantity": 2
}
```

### PUT `/cart/update` CUSTOMER

```json
{
  "productId": 1,
  "quantity": 3
}
```

### DELETE `/cart/remove?productId=1` CUSTOMER

Removes an item.

## Orders

### POST `/orders` CUSTOMER

Creates order from the current cart.

### GET `/orders`

Customers see their own orders. Admins see all orders.

### GET `/orders/{id}`

Customers can access their own order. Admins can access all.

### PUT `/orders/{id}/status` ADMIN

```json
{
  "status": "SHIPPED",
  "trackingNote": "Order dispatched with local courier"
}
```

## Reviews

### POST `/reviews` CUSTOMER

```json
{
  "productId": 1,
  "rating": 5,
  "comment": "Excellent quality"
}
```

### GET `/reviews/product/{id}`

Returns product reviews.

