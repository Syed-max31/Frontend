# 🚀 Quick Start - Run This!

## Prerequisites
- XAMPP installed and MySQL running
- Node.js installed

## Step 1: Start XAMPP MySQL
1. Open XAMPP Control Panel
2. Click "Start" next to MySQL
3. Wait for green "Running" status

## Step 2: Backend Setup & Start

Open **Terminal 1** (Command Prompt or PowerShell):

```bash
# Navigate to backend folder
cd c:\xampp\htdocs\Ecomorce\backend

# Install dependencies (first time only)
npm install

# Create database and add sample data (first time only)
npm run seed

# Start backend server
npm run dev
```

**Keep this terminal open!**

Expected output:
```
✅ MySQL Database connected successfully
✅ Database models synchronized
🚀 Server running in development mode on port 5000
```

## Step 3: Frontend Setup & Start

Open **Terminal 2** (new terminal window):

```bash
# Navigate to frontend folder
cd c:\xampp\htdocs\Ecomorce\frontend

# Install dependencies (first time only)
npm install

# Start frontend server
npm run dev
```

**Keep this terminal open!**

Expected output:
```
VITE v5.x.x ready in xxx ms
➜  Local:   http://localhost:5173/
```

## Step 4: Open in Browser

Open your browser and visit:
```
http://localhost:5173
```

## 🎯 Test Login

### Admin Account
```
Email: admin@example.com
Password: admin123
```

### Regular User
```
Email: user@example.com
Password: user123
```

## ✅ Success Checklist

- [ ] MySQL is running in XAMPP
- [ ] Backend terminal shows "Server running on port 5000"
- [ ] Frontend terminal shows "Local: http://localhost:5173"
- [ ] Browser shows the home page with products
- [ ] Can click "Shop" and see products
- [ ] Can login with test accounts

## 🆘 If Something Goes Wrong

### Backend won't start?
1. Check if MySQL is running in XAMPP
2. Check if database `ecommerce_db` exists
3. Run `npm run seed` again

### Frontend shows network error?
1. Make sure backend is running
2. Check backend terminal for errors
3. Restart both servers

### Port already in use?
Kill the process or change ports in config files

## 📚 Need More Help?

See detailed documentation:
- `SETUP_INSTRUCTIONS.md` - Complete setup guide
- `README.md` - Full documentation
- `PROJECT_SUMMARY.md` - What's included

---

**That's it! You're ready to start developing! 🎉**
