# NyayaMitra - Complete Setup Guide

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **MongoDB** (local or Atlas connection string)
- **npm** or **yarn**

---

## 🚀 Quick Start

### 1. **Clone & Install Dependencies**

```bash
# Backend setup
cd Backend
npm install

# Frontend setup
cd ../FrontEnd
npm install
```

### 2. **Configure Environment Variables**

**Backend** - Create `.env` in `Backend/` folder:

```env
MONGODB_URI=mongodb://localhost:27017/NyayaMitra
GEMINI_API_KEY=your_gemini_api_key_here
FRONTEND_URL=http://localhost:5173
```

**Frontend** - Create `.env` in `FrontEnd/` folder:

```env
VITE_API_URL=http://localhost:3000
```

### 3. **Seed Initial Data**

Navigate to the Backend folder and run:

```bash
cd Backend

# Create admin account
npm run seed:admin

# Seed sample lawyers
npm run seed:lawyers

# Or seed both at once
npm run seed:all
```

**Default Credentials:**
- **Admin**: `admin@nyayamitra.com` / `Admin@12345`
- **Sample Lawyers**: 
  - `disha@example.com` / `Lawyer@12345`
  - `chetana@example.com` / `Lawyer@12345`
  - `abhilasha@example.com` / `Lawyer@12345`

---

## 🏃 Running the Application

### Terminal 1 - Start Backend Server

```bash
cd Backend
npm start
```

Server runs on: **http://localhost:3000**

### Terminal 2 - Start Frontend Dev Server

```bash
cd FrontEnd
npm run dev
```

Frontend runs on: **http://localhost:5173**

---

## 🔐 Admin Workflow

### 1. **Login as Admin**
- Go to: `http://localhost:5173/login`
- Email: `admin@nyayamitra.com`
- Password: `Admin@12345`

### 2. **Access Admin Dashboard**
- After login, you're redirected to `/admin`
- View pending lawyer applications
- Approve/Reject with notes

---

## 👨‍⚖️ Lawyer Workflow

### 1. **Signup as Lawyer**
- Go to: `http://localhost:5173/signup`
- Select "Lawyer" role
- Fill: name, email, password, phone, location, specialization
- Submit → Application sent to admin

### 2. **Wait for Approval**
- Admin reviews application
- Lawyer appears in dashboard after approval

### 3. **Login & Connect with Users**
- Login with approved credentials
- View `/connections` page
- Chat with users seeking legal help

---

## 👤 User Workflow

### 1. **Signup as Individual**
- Go to: `http://localhost:5173/signup`
- Select "Individual" role
- Fill: name, email, password, location
- Account created immediately

### 2. **View & Connect with Lawyers**
- Login to dashboard
- Navigate to `/lawyers` tab
- View all approved lawyers by specialization
- Connect/Chat with lawyers

---

## 📁 Project Structure

```
NyayaMitra-main/
├── Backend/
│   ├── models/           # Database schemas
│   ├── routes/           # API endpoints
│   ├── scripts/          # Seed & utility scripts
│   ├── app.js            # Express app setup
│   └── package.json      # Dependencies
│
├── FrontEnd/
│   ├── src/
│   │   ├── pages/        # Main pages
│   │   ├── components/   # React components
│   │   ├── utils/        # Helper functions
│   │   └── App.jsx       # Main app
│   └── package.json      # Dependencies
```

---

## 🔗 Key API Endpoints

### **Authentication**
- `POST /users/signup` - Register new user/lawyer
- `POST /users/login` - Login
- `GET /users/auth/me` - Get logged-in user info
- `POST /users/auth/logout` - Logout

### **Lawyers (Admin)**
- `GET /users/admin/lawyers` - Get all lawyers (all statuses)
- `PATCH /users/admin/lawyers/:id/approve` - Approve lawyer
- `PATCH /users/admin/lawyers/:id/reject` - Reject lawyer

### **Lawyers (Public)**
- `GET /users/lawyers` - Get all approved lawyers

### **Connections**
- `POST /connections` - Create connection request
- `GET /connections` - Get user's connections

### **Chat**
- `POST /chat/send` - Send message
- `GET /chat/messages/:connectionId` - Get chat history

---

## 🛠️ Troubleshooting

### **MongoDB Connection Error**
```bash
# Ensure MongoDB is running
# For local: mongod
# For Atlas: check MONGODB_URI in .env
```

### **CORS Error**
- Frontend URL must be in `allowedOrigins` in `Backend/app.js`
- Default: `http://localhost:5173`

### **Token/Authentication Issues**
- Clear browser cookies and localStorage
- Login again with correct credentials

### **Port Already in Use**
```bash
# Change port in Backend/bin/www (default: 3000)
# Change port in FrontEnd/vite.config.js (default: 5173)
```

---

## 📝 Features Included

✅ Multi-role authentication (User, Lawyer, Admin)
✅ Lawyer application & admin approval workflow
✅ Real-time lawyer search & filtering
✅ User-Lawyer connections
✅ Chat system with message history
✅ AI-powered legal assistance (Gemini)
✅ Multi-language support (EN, HI, MR)
✅ Admin dashboard with real-time updates
✅ Lawyer ratings & experience tracking
✅ NLP for legal document analysis

---

## 📞 Support

For issues or questions:
1. Check MongoDB connection
2. Verify `.env` configuration
3. Ensure all dependencies installed
4. Check browser console for errors
5. Check server logs for API errors

---

## 🎯 Next Steps

1. Customize credentials in seed scripts
2. Configure Gemini API key for AI features
3. Add more lawyers to the database
4. Customize styling and branding
5. Deploy to production

