# Climbing Shop

Full-stack web application for managing climbing equipment stores: products, stores, stock, prices and customer orders. The backend is a Spring Boot REST API and the frontend is a React app.

## Features

- **Product catalog** with search, prices and discounts per store
- **Shopping cart** and ordering, with prices and the order total taken from the server
- **Order history** for the logged-in customer
- **Store list** with address, contact and working hours
- **Admin panel** for adding, editing and deleting products, stores and stock
- **Registration and JWT login**, with passwords hashed using BCrypt
- **Role-based access**: customers can browse and order, only admins can change data

## Tech stack

| Part     | Technologies                                                        |
|----------|---------------------------------------------------------------------|
| Backend  | Java 17, Spring Boot 3.5, Spring Security, JWT, Spring Data JPA, Hibernate |
| Frontend | React 19, React Router, Axios                                       |
| Database | MySQL                                                               |

## Project structure

```
Climbing-Shop/
├── backend/     Spring Boot REST API (controller, service, repository, entity, dto, mapper)
└── frontend/    React app (pages, components, services)
```

## Getting started

Requirements: Java 17+, Node.js and MySQL.

### 1. Database

```sql
CREATE DATABASE penjanje;
```

Hibernate creates the tables the first time the backend starts.

### 2. Backend

Set your MySQL username and password in `backend/src/main/resources/application.properties`, then run:

```bash
cd backend
./mvnw spring-boot:run
```

On Windows use `.\mvnw.cmd spring-boot:run`. The API runs at `http://localhost:8080`.

### 3. Frontend

```bash
cd frontend
npm install
npm start
```

The app opens at `http://localhost:3000`.

### 4. First admin account

New accounts always get the customer role. Register a user in the app and then make it an admin in the database:

```sql
UPDATE penjanje.korisnik SET uloga = 'ADMIN' WHERE username = 'your_username';
```

Log in again to see the admin panel.

## API overview

All routes start with `/api`. Except for `/auth`, every route needs the token from login in the `Authorization: Bearer <token>` header. Customers can read products, stores and stock, place orders and see their own orders. Everything else requires the admin role.

| Route              | Purpose                                                    |
|--------------------|------------------------------------------------------------|
| `/auth/register`   | Create a customer account                                  |
| `/auth/login`      | Log in and get a JWT token                                 |
| `/proizvodi`       | Products (CRUD, search with `/pretraga?naziv=`)            |
| `/radnje`          | Stores (CRUD)                                              |
| `/radnja-proizvod` | Price, stock and discount of a product in a store (CRUD)   |
| `/porudzbine`      | Orders (CRUD, `/naruci` to order, `/korisnik/{id}` by customer) |
| `/stavke`          | Order items (CRUD, `/porudzbina/{id}` by order)            |
| `/korisnici`       | Users (CRUD)                                               |

## Author

[Viktor Grbić](https://github.com/viktorgrbic)
