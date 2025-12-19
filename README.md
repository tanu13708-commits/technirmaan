# TechNirmaan - Construction & Real Estate Platform

A complete construction industry platform connecting clients, contractors, suppliers, and MSME businesses.

## 🚀 Getting Started

### Prerequisites
1. **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
2. **MongoDB** - Either:
   - Local MongoDB installation - [Download](https://www.mongodb.com/try/download/community)
   - MongoDB Atlas (cloud) - [Sign up free](https://www.mongodb.com/cloud/atlas)

### Installation

#### Step 1: Install Backend Dependencies
```bash
cd server
npm install
```

#### Step 2: Configure Database
Edit `server/.env` file:
```
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/technirmaan

# For MongoDB Atlas (cloud):
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/technirmaan

JWT_SECRET=your_secure_secret_key
PORT=5000
```

#### Step 3: Start MongoDB (if local)
```bash
# Windows - Start MongoDB service
net start MongoDB

# Or run mongod directly
mongod
```

#### Step 4: Start the Backend Server
```bash
cd server
npm start
```

You should see:
```
✅ MongoDB connected successfully
✅ TechNirmaan Backend Server running on http://localhost:5000
```

#### Step 5: Open the Website
Open `main.html` in your browser, or use Live Preview in VS Code.

---

## 📁 Project Structure

```
technirvan/
├── main.html           # Landing page & authentication
├── dashboard.html      # User dashboard
├── admin.html          # Admin panel
├── demo.html           # Demo/info page
├── script.js           # Main frontend JavaScript
├── api.js              # API client for backend communication
├── admin.js            # Admin panel JavaScript
├── style.css           # Main styles
├── admin.css           # Admin panel styles
│
└── server/             # Backend (Node.js + Express + MongoDB)
    ├── server.js       # Main server file
    ├── package.json    # Dependencies
    ├── .env            # Environment variables
    │
    ├── models/         # MongoDB schemas
    │   ├── User.js
    │   ├── Material.js
    │   ├── Order.js
    │   ├── Project.js
    │   ├── Tender.js
    │   ├── Message.js
    │   └── Review.js
    │
    ├── routes/         # API endpoints
    │   ├── auth.js     # Authentication
    │   ├── users.js    # User management
    │   ├── materials.js
    │   ├── orders.js
    │   ├── projects.js
    │   ├── tenders.js
    │   ├── messages.js
    │   └── admin.js
    │
    └── middleware/
        └── auth.js     # JWT authentication middleware
```

---

## 🔑 Default Credentials

### Admin Login
- **Email:** admin@technirmaan.com
- **Password:** admin123

### Sample Users (auto-created)
- raj@example.com / password123 (Contractor)
- priya@example.com / password123 (Architect)
- sharma@example.com / password123 (Material Supplier)

---

## 🌟 Features

### For Clients
- ✅ Find verified contractors & professionals
- ✅ Browse & order construction materials
- ✅ AI-powered cost estimator
- ✅ Real-time messaging
- ✅ Project management

### For Contractors/Professionals
- ✅ Profile with ratings & reviews
- ✅ Government tender opportunities
- ✅ MSME registration & benefits
- ✅ Lead management
- ✅ Project tracking

### For Material Suppliers
- ✅ List products with pricing
- ✅ Order management
- ✅ Inventory tracking
- ✅ Customer communications

### For Admin
- ✅ User management & verification
- ✅ MSME approval workflow
- ✅ Platform analytics
- ✅ AI matching insights

---

## 📡 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/register` | POST | Register new user |
| `/api/auth/login` | POST | User login |
| `/api/users/contractors` | GET | List all professionals |
| `/api/materials` | GET | List all materials |
| `/api/orders` | POST | Create order |
| `/api/tenders` | GET | List government tenders |
| `/api/messages/conversations` | GET | Get user conversations |
| `/api/admin/stats` | GET | Admin dashboard stats |

---

## 🛠️ Development

### Run in Development Mode
```bash
cd server
npm run dev  # Uses nodemon for auto-restart
```

### API Health Check
```
http://localhost:5000/api/health
```

---

## 🌐 Deployment

### Deploy to Production

1. **Frontend**: Deploy to Netlify, Vercel, or any static hosting
2. **Backend**: Deploy to Heroku, Railway, Render, or AWS

### Environment Variables for Production
```
MONGODB_URI=your_production_mongodb_uri
JWT_SECRET=your_production_secret
PORT=5000
FRONTEND_URL=https://your-frontend-domain.com
```

---

## 📧 Support

For issues or questions, please open a GitHub issue or contact the development team.

---

Made with ❤️ for the Indian Construction Industry
