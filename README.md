# ShopNest – Full-Stack E-Commerce Web Application

A responsive full-stack e-commerce application built using the MERN stack, allowing users to browse products, explore categories, manage their shopping cart, authenticate, and place orders.

## Features

- Browse and explore products.
- Filter products by category, size, rating, and price.
- View individual product details.
- Add, remove, and update cart items.
- Calculate cart subtotal, tax, and total amount.
- Persistent cart data using localStorage.
- User registration and login with JWT authentication.
- Protected routes and role-based authorization.
- Place orders and view personal orders.
- Admin product and order management.
- RESTful API integration.
- Loading and error handling.
- Responsive user interface.

## Technologies

**Frontend**

- React.js
- JavaScript
- HTML5 and CSS3
- React Router
- Context API
- Axios
- Vite

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

## Project Structure

```text
ShopNest/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation

Install dependencies separately for the frontend and backend.

**Frontend:**

```bash
npm install
```

**Backend:**

repo :https://github.com/shahananeermunda/ShopNest-Backend.git

## Run the Project

Start the backend server:

```bash
npm run dev
```

Start the frontend development server:

```bash
npm run dev
```

Open the local Vite URL in your browser to access the application.

## Application Pages

- **Home** – Browse featured products.
- **Products** – Explore and filter products.
- **Product Details** – View individual product information.
- **Cart** – Manage cart items and view the total amount.
- **Contact** – Get in touch through the contact page.
- **Authentication** – Register and log in.
- **Orders** – Place orders and view order history.
- **Admin** – Manage products and orders.

## Backend & Data Management

The backend provides RESTful APIs using Express.js and MongoDB for product, user, and order management. JWT-based authentication and role-based access control protect user and admin operations.

## Data Storage

Product, user, and order information is managed through MongoDB. Cart information is stored in localStorage to maintain items across page refreshes.

## Deployment

- **Backend:** [https://shopnest-backend-dezo.onrender.com](https://shopnest-backend-dezo.onrender.com)

## Project Status

Full-stack implementation completed with frontend, backend, database integration, authentication, and order management.
