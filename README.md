# LUXE Furniture — Online Shopping Web Application

A complete full-stack furniture e-commerce application built with Node.js, Express, MongoDB, and vanilla HTML/CSS/JS.

## Quick Start

```bash
# Install dependencies
npm install

# Make sure MongoDB is running, then seed the database
npm run seed

# Start the development server
npm run dev

# Open http://localhost:5000
```

## Features

- 🛋️ Browse furniture by category (sofas, chairs, tables, beds, storage, lighting)
- 🔍 Search and filter products by name, category, and price
- 🛒 Shopping cart with quantity management (works as guest or logged-in)
- 👤 User registration and login with JWT authentication
- 📦 Order placement with shipping address and status tracking
- 📱 Fully responsive dark-themed premium design

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Auth:** JWT + bcryptjs
- **Architecture:** MVC pattern

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/luxe_furniture
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
```
