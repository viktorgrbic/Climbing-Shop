# Climbing Shop

Full-stack web application for managing climbing equipment stores: products, stores, stock, prices and customer orders. The backend is a Spring Boot REST API and the frontend is a React app.

## Features

- **Product catalog** with search, prices and discounts per store
- **Shopping cart** and ordering, with the order total calculated on the server
- **Order history** for the logged-in customer
- **Store list** with address, contact and working hours
- **Admin panel** for adding, editing and deleting products, stores and stock
- **JWT login**: every endpoint except login requires a valid token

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

### 3. First admin account

The database starts empty, so add an admin user after the first backend start:

```sql
USE penjanje;
INSERT INTO korisnik (username, password, email, ime, prezime, adresa, uloga)
VALUES ('admin', 'admin123', 'admin@example.com', 'Admin', 'Admin', 'Beograd', 'ADMIN');
```

This account is for local development only.

### 4. Frontend

```bash
cd frontend
npm install
npm start
```

The app opens at `http://localhost:3000`.

## API overview

All routes start with `/api`. Send the token from login in the `Authorization: Bearer <token>` header.

| Route              | Purpose                                                    |
|--------------------|------------------------------------------------------------|
| `/auth/login`      | Log in and get a JWT token                                 |
| `/proizvodi`       | Products (CRUD, search with `/pretraga?naziv=`)            |
| `/radnje`          | Stores (CRUD)                                              |
| `/radnja-proizvod` | Price, stock and discount of a product in a store (CRUD)   |
| `/porudzbine`      | Orders (CRUD, `/naruci` to order, `/korisnik/{id}` by customer) |
| `/stavke`          | Order items (CRUD, `/porudzbina/{id}` by order)            |
| `/korisnici`       | Users (CRUD)                                               |

## Author

[Viktor Grbić](https://github.com/viktorgrbic)
