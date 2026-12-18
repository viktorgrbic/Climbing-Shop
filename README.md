# Climbing Shop

Full-stack web application for a chain of climbing equipment stores. Customers browse products from all stores, fill a cart and place orders, while admins manage products, stores, prices and stock. The backend is a Spring Boot REST API and the frontend is a React app.

## What the app does

**Customers**

- Register and log in
- Browse the product catalog and search it by name or description
- See the price, discount and store for each product
- Add products to the cart, choose the quantity and place an order
- Follow their own orders with date, status, delivery address and total
- See all stores with address, contact and working hours

**Admins**

- Add, edit and delete products and stores
- Assign products to stores, with a separate price, stock and discount in each one

## What was built

**Backend**

- REST API split into controller, service and repository layers, with DTOs and mappers between the entities and the API
- Data model with six connected entities: users, stores, products, products in stores, orders and order items
- Login with JWT tokens and passwords hashed with BCrypt
- Customer and admin roles, checked on the server for every request
- Orders where the server takes prices and discounts from its own data and calculates the total, so they can't be changed from the browser
- Access rules that let customers see only their own orders

**Frontend**

- Single-page React app with pages for home, products, stores, cart, orders, login, registration and the admin panel
- One shared Axios service for all API calls, which adds the login token to every request
- Cart saved in the browser, so it stays after a page refresh
- Navigation that changes depending on whether the user is logged in and is an admin

## Tech stack

| Part     | Technologies                                                               |
|----------|----------------------------------------------------------------------------|
| Backend  | Java 17, Spring Boot 3.5, Spring Security, JWT, Spring Data JPA, Hibernate |
| Frontend | React 19, React Router, Axios                                              |
| Database | MySQL                                                                      |

## Project structure

```
Climbing-Shop/
├── backend/     Spring Boot REST API
│   └── controller, service, repository, entity, dto, mapper
└── frontend/    React app
    └── pages, components, services
```

## Author

[Viktor Grbić](https://github.com/viktorgrbic)
