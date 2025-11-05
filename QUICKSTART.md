# 🚀 Quick Start Guide

## Setup Instructions

### Step 1: Database Setup

1. **Start XAMPP**
   - Open XAMPP Control Panel
   - Start Apache and MySQL services

2. **Create Database**
   - Open browser and go to `http://localhost/phpmyadmin`
   - Click "New" to create a database
   - Name it: `ecommerce_db`
   - Click "Create"

3. **Import Database Schema**
   - Select the `ecommerce_db` database
   - Click "Import" tab
   - Choose file: `backend/database.sql`
   - Click "Go" to import

### Step 2: Backend Setup

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Configure Environment**
   - The `.env` file is already created
   - Default settings should work with XAMPP
   - Update if you have custom MySQL settings

3. **Start Backend Server**
   ```bash
   npm run dev
   ```
   
   You should see:
   ```
   ✅ MySQL Database connected successfully
   ✅ Database models synchronized
   🚀 Server running in development mode on port 5000
   ```

### Step 3: Frontend Setup

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start Frontend Server**
   ```bash
   npm run dev
   ```
   
   You should see:
   ```
   VITE v5.x.x  ready in xxx ms
   ➜  Local:   http://localhost:5173/
   ```

### Step 4: Access the Application

1. **Open your browser** and go to: `http://localhost:5173`

2. **Test the application:**
   - Browse products on the home page
   - Click "Shop" to see all products
   - Register a new account
   - Add products to cart
   - Complete checkout process

### Default Admin Access

- Email: `admin@example.com`
- Password: `admin123`

**⚠️ Important:** Change the admin password after first login!

## Common Issues & Solutions

### Issue: Database Connection Error

**Solution:**
- Make sure MySQL is running in XAMPP
- Check database name is `ecommerce_db`
- Verify MySQL credentials in `backend/.env`

### Issue: Port Already in Use

**Backend (Port 5000):**
```bash
# Change PORT in backend/.env
PORT=5001
```

**Frontend (Port 5173):**
```bash
# Change port in frontend/vite.config.js
server: { port: 3000 }
```

### Issue: CORS Error

**Solution:**
- Make sure backend server is running
- Check `FRONTEND_URL` in `backend/.env` matches your frontend URL

## Testing the Features

### 1. User Registration & Login
- Go to `/register`
- Create a new account
- Login with your credentials

### 2. Browse Products
- Visit `/shop`
- Use filters and sorting
- Search for products

### 3. Shopping Cart
- Add products to cart
- Update quantities
- Remove items

### 4. Place Order
- Go to cart
- Click "Proceed to Checkout"
- Fill in shipping details
- Complete payment (test mode)

### 5. Admin Panel (if admin)
- Go to `/admin`
- View dashboard
- Manage products
- View orders

## Next Steps

1. **Customize the Application**
   - Update branding in `frontend/src/components/layout/Navbar.jsx`
   - Modify colors in `frontend/tailwind.config.js`
   - Add your logo and images

2. **Add More Products**
   - Login as admin
   - Go to admin panel
   - Add your products

3. **Configure Stripe**
   - Sign up at https://stripe.com
   - Get your API keys
   - Add to `.env` files

4. **Configure Cloudinary (Optional)**
   - For image uploads
   - Sign up at https://cloudinary.com
   - Add credentials to `backend/.env`

## Production Deployment

See main README.md for deployment instructions.

## Need Help?

- Check the main `README.md` for detailed documentation
- Review the API documentation
- Check console logs for errors
- Ensure all services are running

Happy coding! 🎉
