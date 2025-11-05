# 🚀 Complete Setup Instructions

## Prerequisites Checklist

Before you begin, make sure you have installed:

- ✅ **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- ✅ **XAMPP** (for MySQL) - [Download](https://www.apachefriends.org/)
- ✅ **Git** (optional) - [Download](https://git-scm.com/)
- ✅ **Code Editor** (VS Code recommended) - [Download](https://code.visualstudio.com/)

## Step-by-Step Setup

### 1️⃣ Start XAMPP Services

1. Open **XAMPP Control Panel**
2. Click **Start** for:
   - Apache (for phpMyAdmin)
   - MySQL (for database)
3. Both should show green "Running" status

### 2️⃣ Set Up Database

#### Option A: Using Seed Script (Recommended - Fastest)

```bash
# Navigate to backend folder
cd c:\xampp\htdocs\Ecomorce\backend

# Run seed script (creates database, tables, and sample data)
npm run seed
```

This will:
- Create all database tables
- Add admin and user accounts
- Insert 12 sample products

#### Option B: Manual Setup

1. Open browser: `http://localhost/phpmyadmin`
2. Click **"New"** → Create database: `ecommerce_db`
3. Select `ecommerce_db` → Click **"Import"**
4. Choose file: `backend/database.sql`
5. Click **"Go"**

### 3️⃣ Install Backend Dependencies

```bash
cd c:\xampp\htdocs\Ecomorce\backend
npm install
```

Wait for installation to complete (~1-2 minutes)

### 4️⃣ Configure Backend Environment

The `.env` file is already configured with default settings that work with XAMPP:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=ecommerce_db
```

**Note:** If your MySQL has a password, update `DB_PASSWORD` in `backend/.env`

### 5️⃣ Start Backend Server

```bash
cd c:\xampp\htdocs\Ecomorce\backend
npm run dev
```

**Expected Output:**
```
✅ MySQL Database connected successfully
✅ Database models synchronized
🚀 Server running in development mode on port 5000
```

**✋ IMPORTANT:** Keep this terminal running!

### 6️⃣ Install Frontend Dependencies

Open a **NEW terminal window**:

```bash
cd c:\xampp\htdocs\Ecomorce\frontend
npm install
```

Wait for installation to complete (~2-3 minutes)

### 7️⃣ Start Frontend Development Server

```bash
cd c:\xampp\htdocs\Ecomorce\frontend
npm run dev
```

**Expected Output:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

**✋ IMPORTANT:** Keep this terminal running too!

### 8️⃣ Access the Application

Open your browser and visit:
```
http://localhost:5173
```

## 🎯 Test the Application

### Test User Features

1. **Browse Products**
   - Home page should show featured products
   - Click "Shop" to see all products with filters

2. **Register Account**
   - Click "Login" → "Register here"
   - Fill form and create account
   - You'll be auto-logged in

3. **Add to Cart**
   - Click any product
   - Click "Add to Cart"
   - Cart icon should show count

4. **View Cart**
   - Click cart icon in navbar
   - See your items
   - Update quantities

### Test Admin Features

**Login with admin account:**
- Email: `admin@example.com`
- Password: `admin123`

**Admin can:**
- View admin dashboard (coming soon)
- Add/Edit/Delete products
- Manage orders
- View all users

## 🔧 Troubleshooting

### Problem: "Cannot connect to database"

**Solutions:**
1. Make sure MySQL is running in XAMPP (green status)
2. Check database name is `ecommerce_db`
3. Verify `DB_PASSWORD` in `.env` (should be empty for default XAMPP)

### Problem: "Port 5000 already in use"

**Solution:**
```bash
# In backend/.env, change:
PORT=5001

# Restart backend server
```

### Problem: "Port 5173 already in use"

**Solution:**
```bash
# Kill the process or change port in frontend/vite.config.js
server: { port: 3000 }
```

### Problem: Frontend shows "Network Error"

**Solutions:**
1. Make sure backend is running on port 5000
2. Check backend terminal for errors
3. Verify `VITE_API_URL` in `frontend/.env`

### Problem: CORS Error

**Solution:**
Check that `FRONTEND_URL` in `backend/.env` matches your frontend URL:
```env
FRONTEND_URL=http://localhost:5173
```

## 📝 Default Credentials

After running seed script:

**Admin Account:**
```
Email: admin@example.com
Password: admin123
```

**Test User Account:**
```
Email: user@example.com
Password: user123
```

**⚠️ Change these in production!**

## 🎨 Customize Your Store

### 1. Change Store Name

**Frontend:**
- Edit `frontend/src/components/layout/Navbar.jsx`
- Change "ShopHub" to your store name

**Backend:**
- Edit `frontend/src/components/layout/Footer.jsx`

### 2. Change Colors

Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  primary: {
    // Change these colors
    600: '#your-color',
    700: '#your-darker-color',
  }
}
```

### 3. Add Your Products

1. Login as admin
2. Go to admin panel
3. Click "Add Product"
4. Fill in product details

## 📚 Next Steps

1. **Add Stripe Keys**
   - Sign up at [stripe.com](https://stripe.com)
   - Get test API keys
   - Add to `backend/.env` and `frontend/.env`

2. **Configure Image Upload**
   - Sign up at [cloudinary.com](https://cloudinary.com)
   - Get API credentials
   - Add to `backend/.env`

3. **Complete Admin Panel**
   - Build admin dashboard
   - Add product management UI
   - Add order management UI

4. **Deploy Application**
   - See main README.md for deployment guide

## 🆘 Need Help?

If you encounter issues:

1. Check all services are running:
   - ✅ XAMPP MySQL
   - ✅ Backend server (port 5000)
   - ✅ Frontend server (port 5173)

2. Check browser console for errors (F12)

3. Check terminal output for errors

4. Review the main `README.md` for detailed documentation

5. Check `DEVELOPMENT_STATUS.md` for feature status

## ✅ Verification Checklist

Before proceeding, verify:

- [ ] XAMPP MySQL is running
- [ ] Database `ecommerce_db` exists
- [ ] Backend server starts without errors
- [ ] Frontend server starts without errors
- [ ] Home page loads in browser
- [ ] Can register a new account
- [ ] Can login/logout
- [ ] Can view products
- [ ] Can add to cart
- [ ] Admin login works

If all checks pass, you're ready to develop! 🎉

## 🚀 Quick Commands Reference

### Backend
```bash
cd backend
npm run dev      # Start development server
npm run seed     # Seed database with sample data
npm start        # Start production server
```

### Frontend
```bash
cd frontend
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

---

**Happy Coding! 💻**

If you have questions, check the documentation or create an issue.
