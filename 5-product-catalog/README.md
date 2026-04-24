# Product Catalog – E-Commerce App

A full-stack e-commerce product catalog built with Express.js, MongoDB, and vanilla JS.

## Features

### Store Front (`/`)
- Responsive product grid
- Search by product name
- Filter by category
- Click a card to view product details in a modal

### Admin Panel (`/admin`)
- Add new products (name, description, price, category, image URL, stock)
- View all products in a table
- Edit existing products inline
- Delete products with confirmation dialog

## Tech Stack
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Frontend**: Vanilla HTML, CSS, JavaScript (no framework)

## Setup

### Prerequisites
- Node.js (v16+)
- MongoDB running locally or a MongoDB Atlas URI

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Create .env file
cp .env.example .env
# Edit .env and set your MONGO_URI

# 3. Start the server
npm run dev       # development (nodemon)
npm start         # production
```

Open [http://localhost:5000](http://localhost:5000) for the store.  
Open [http://localhost:5000/admin](http://localhost:5000/admin) for the admin panel.

## API Endpoints

| Method | Endpoint              | Description         |
|--------|-----------------------|---------------------|
| GET    | /api/products         | Get all products    |
| GET    | /api/products/:id     | Get single product  |
| POST   | /api/products         | Create product      |
| PUT    | /api/products/:id     | Update product      |
| DELETE | /api/products/:id     | Delete product      |

## Project Structure

```
5-product-catalog/
├── server/
│   ├── index.js            # Express app entry point
│   ├── models/Product.js   # Mongoose schema
│   └── routes/products.js  # REST API routes
├── client/
│   ├── public/             # Store front (index.html, store.css, store.js)
│   └── admin/              # Admin panel (index.html, admin.css, admin.js)
├── package.json
└── .env.example
```
