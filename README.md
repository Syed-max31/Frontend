# 🛒 E-Commerce Platform - Full Stack Application

A complete, production-ready e-commerce platform built with **React (Vite)** frontend and **Node.js/Express** backend with **MySQL** database.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)

## ✨ Features

### User Features
- ✅ User authentication (Register/Login with JWT)
- ✅ Browse products with filters, sorting, and pagination
- ✅ Product search functionality
- ✅ Product detail page with image gallery
- ✅ Shopping cart management
- ✅ Checkout process with Stripe integration
- ✅ Order history and tracking
- ✅ User profile management
- ✅ Wishlist functionality
- ✅ Product reviews and ratings
- ✅ Responsive design (mobile-first)

### Admin Features
- ✅ Admin dashboard with analytics
- ✅ Product management (CRUD)
- ✅ Order management
- ✅ User management
- ✅ Sales statistics and reports
- ✅ Low stock alerts

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 18 with Vite
- **State Management:** Redux Toolkit
- **Styling:** Tailwind CSS
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Notifications:** React Hot Toast
- **Payment:** Stripe

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL
- **ORM:** Sequelize
- **Authentication:** JWT + bcrypt
- **File Upload:** Multer + Cloudinary
- **Validation:** Joi
- **Security:** CORS, Rate Limiting
- **Payment:** Stripe

## 📁 Project Structure

```
Ecomorce/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── cloudinary.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── productController.js
│   │   │   ├── cartController.js
│   │   │   ├── orderController.js
│   │   │   └── adminController.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   ├── errorMiddleware.js
│   │   │   └── uploadMiddleware.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Product.js
│   │   │   ├── Order.js
│   │   │   ├── OrderItem.js
│   │   │   ├── Cart.js
│   │   │   ├── Wishlist.js
│   │   │   ├── Review.js
│   │   │   └── index.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── productRoutes.js
│   │   │   ├── cartRoutes.js
│   │   │   ├── orderRoutes.js
│   │   │   ├── adminRoutes.js
│   │   │   └── uploadRoutes.js
│   │   ├── utils/
│   │   │   ├── generateToken.js
│   │   │   └── validation.js
│   │   └── server.js
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── database.sql
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── common/
    │   │   │   ├── LoadingSpinner.jsx
    │   │   │   ├── PrivateRoute.jsx
    │   │   │   └── AdminRoute.jsx
    │   │   ├── layout/
    │   │   │   ├── Navbar.jsx
    │   │   │   └── Footer.jsx
    │   │   └── product/
    │   │       └── ProductCard.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Shop.jsx
    │   │   ├── ProductDetail.jsx
    │   │   ├── Cart.jsx
    │   │   ├── About.jsx
    │   │   ├── Contact.jsx
    │   │   └── auth/
    │   │       ├── Login.jsx
    │   │       └── Register.jsx
    │   ├── redux/
    │   │   ├── slices/
    │   │   │   ├── authSlice.js
    │   │   │   ├── productSlice.js
    │   │   │   ├── cartSlice.js
    │   │   │   └── orderSlice.js
    │   │   └── store.js
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env
    ├── package.json
    ├── vite.config.js
    └── tailwind.config.js
```

## 🚀 Installation

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8 or higher)
- XAMPP (for MySQL database)
- Git

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd Ecomorce
```

### 2. Backend Setup

```bash
cd backend
npm install
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

## ⚙️ Configuration

### Backend Configuration

1. **Create MySQL Database**
   - Start XAMPP and run MySQL
   - Open phpMyAdmin or MySQL Workbench
   - Run the SQL script from `backend/database.sql`

2. **Environment Variables**
   - Copy `.env.example` to `.env` in backend folder
   ```bash
   cp .env.example .env
   ```
   
   - Update the following variables:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=ecommerce_db
   JWT_SECRET=your_super_secret_jwt_key
   
   # Optional - for image uploads
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   
   # Stripe (add your keys)
   STRIPE_SECRET_KEY=your_stripe_secret_key
   ```

### Frontend Configuration

1. **Environment Variables**
   - Update `.env` in frontend folder:
   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_STRIPE_PUBLIC_KEY=your_stripe_publishable_key
   ```

## 🏃 Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```
Backend will run on: `http://localhost:5000`

### Start Frontend Development Server

```bash
cd frontend
npm run dev
```
Frontend will run on: `http://localhost:5173`

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/profile` | Get user profile | Yes |
| PUT | `/api/auth/profile` | Update profile | Yes |

### Product Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/products` | Get all products | No |
| GET | `/api/products/:id` | Get product by ID | No |
| POST | `/api/products` | Create product | Admin |
| PUT | `/api/products/:id` | Update product | Admin |
| DELETE | `/api/products/:id` | Delete product | Admin |
| GET | `/api/products/categories` | Get categories | No |
| POST | `/api/products/:id/reviews` | Add review | Yes |

### Cart Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/cart` | Get user cart | Yes |
| POST | `/api/cart` | Add to cart | Yes |
| PUT | `/api/cart/:id` | Update quantity | Yes |
| DELETE | `/api/cart/:id` | Remove item | Yes |
| DELETE | `/api/cart` | Clear cart | Yes |

### Order Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/orders` | Create order | Yes |
| GET | `/api/orders` | Get user orders | Yes |
| GET | `/api/orders/:id` | Get order by ID | Yes |
| POST | `/api/orders/:id/payment` | Create payment intent | Yes |
| PUT | `/api/orders/:id/pay` | Update payment status | Yes |
| PUT | `/api/orders/:id/cancel` | Cancel order | Yes |

### Admin Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/admin/dashboard` | Get dashboard stats | Admin |
| GET | `/api/admin/orders` | Get all orders | Admin |
| PUT | `/api/admin/orders/:id` | Update order status | Admin |
| GET | `/api/admin/users` | Get all users | Admin |
| DELETE | `/api/admin/users/:id` | Delete user | Admin |

## 📦 Deployment

### Backend Deployment (Render/Railway/AWS)

1. Push code to GitHub
2. Connect repository to Render/Railway
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)

1. Build the project:
   ```bash
   cd frontend
   npm run build
   ```

2. Deploy `dist` folder to Vercel/Netlify

### Database Deployment

- Use PlanetScale, Neon, or Railway for MySQL hosting
- Update connection string in backend `.env`

## 🔐 Default Credentials

**Admin Account:**
- Email: `admin@example.com`
- Password: `admin123` (Change in production!)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support, email support@shophub.com or create an issue in the repository.

---

**Built with ❤️ using React, Node.js, Express, and MySQL**
