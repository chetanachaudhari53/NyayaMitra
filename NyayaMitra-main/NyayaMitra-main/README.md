# 🏛️ NyayaMitra - Legal Assistance Platform

**NyayaMitra** (which means "friend in justice" in Sanskrit) is a comprehensive platform that connects users seeking legal guidance with qualified lawyers. It features an admin-verified lawyer system, real-time chat, multi-language support, and AI-powered legal assistance.

---

## ✨ Key Features

✅ **Multi-role System**
- Admin: Approve/reject lawyer applications
- Lawyer: Provide legal services
- User: Seek legal guidance

✅ **Lawyer Verification Workflow**
- Lawyers submit applications
- Admin reviews and approves
- Only approved lawyers visible to users

✅ **Real-time Chat**
- User-Lawyer conversations
- Message history
- Live notifications

✅ **Multi-Language Support**
- English (EN)
- Hindi (HI)
- Marathi (MR)

✅ **Lawyer Profiles**
- Specialization (Family, Criminal, Property, Tax, Labor, Cyber, etc.)
- Experience & ratings
- Cases resolved
- Location-based search

✅ **AI Integration**
- Gemini AI for legal insights
- NLP for document analysis
- Legal document classification

✅ **Admin Dashboard**
- Real-time updates
- Approve/reject applications
- Add verification notes
- View statistics

---

## 🚀 Quick Start (3 Minutes)

### 1. **Install Dependencies**
```bash
cd Backend && npm install
cd ../FrontEnd && npm install
```

### 2. **Setup Environment**

**Backend/.env**
```env
MONGODB_URI=mongodb://localhost:27017/NyayaMitra
GEMINI_API_KEY=your_api_key_here
FRONTEND_URL=http://localhost:5173
```

### 3. **Seed Initial Data**
```bash
cd Backend
npm run seed:all
```

### 4. **Start Application**

**Terminal 1:**
```bash
cd Backend && npm start
# Backend runs on http://localhost:3000
```

**Terminal 2:**
```bash
cd FrontEnd && npm run dev
# Frontend runs on http://localhost:5173
```

---

## 📋 Default Credentials

### 🔑 Admin Account
```
Email: admin@nyayamitra.com
Password: Admin@12345
```

### 👨‍⚖️ Sample Lawyers (Pre-approved)
```
disha@example.com / Lawyer@12345 (Family Law)
chetana@example.com / Lawyer@12345 (Criminal Law)
abhilasha@example.com / Lawyer@12345 (Property Law)
```

---

## 🧪 Test the Complete Workflow

### **Admin Approval Workflow**
1. Create lawyer account → Application pending
2. Login as admin → View pending lawyers
3. Approve/Reject with notes
4. Lawyer appears in public list

### **User-Lawyer Connection**
1. User signs up & logs in
2. Views approved lawyers
3. Connects with a lawyer
4. Starts chat conversation

See **[WORKFLOW_TESTING.md](WORKFLOW_TESTING.md)** for detailed step-by-step testing.

---

## 📁 Project Structure

```
NyayaMitra/
├── Backend/
│   ├── models/           # User, Chat, Connection, Law schemas
│   ├── routes/           # API endpoints
│   ├── scripts/
│   │   ├── seed-admin.js          # Create admin account
│   │   ├── seedLawyers.js         # Seed sample lawyers
│   │   ├── seedLaws.js            # Seed laws database
│   │   └── trainNLPModel.js       # Train NLP models
│   ├── app.js            # Express setup
│   └── package.json
│
├── FrontEnd/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── AdminDashboard.jsx  # Admin panel
│   │   │   ├── Lawyers.jsx         # Lawyer listing
│   │   │   ├── Connections.jsx     # Chat/connections
│   │   │   ├── Landing.jsx         # Homepage
│   │   │   └── ...
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   ├── Sign-up.jsx
│   │   │   │   └── AuthGate.jsx
│   │   │   ├── ChatScreen.jsx      # Chat UI
│   │   │   └── Header.jsx
│   │   └── App.jsx
│   └── package.json
│
├── SETUP.md                 # Installation guide
├── WORKFLOW_TESTING.md      # Testing procedures
└── README.md               # This file
```

---

## 🔗 API Endpoints

### **Authentication**
```
POST   /users/signup              Register user/lawyer
POST   /users/login               Login
GET    /users/auth/me             Get current user
POST   /users/auth/logout         Logout
```

### **Lawyers (Admin)**
```
GET    /users/admin/lawyers       Get all lawyers (all statuses)
GET    /users/admin/lawyers/pending  Get pending applications
PATCH  /users/admin/lawyers/:id/approve   Approve lawyer
PATCH  /users/admin/lawyers/:id/reject    Reject lawyer
```

### **Lawyers (Public)**
```
GET    /users/lawyers             Get approved lawyers only
```

### **Connections & Chat**
```
POST   /connections               Create connection
GET    /connections               Get user's connections
POST   /chat/send                 Send message
GET    /chat/messages/:id         Get chat history
```

---

## 🎯 Workflow Diagrams

### **Lawyer Registration & Approval**
```
Lawyer Signs Up
    ↓
Status: PENDING
Awaiting Admin Review
    ↓
Admin Approves ✓ or Rejects ✗
    ↓
APPROVED → Visible to Users
or
REJECTED → Not visible
```

### **User-Lawyer Connection**
```
User Logs In
    ↓
View Lawyers List (/lawyers)
    ↓
Click "Connect"
    ↓
Create Connection
    ↓
Start Chat
    ↓
Real-time Messages
```

### **Admin Dashboard**
```
Admin Logs In
    ↓
Go to /admin
    ↓
View Pending Applications
    ↓
Select Lawyer Card
    ↓
Review Details
    ↓
Add Notes → Approve/Reject
    ↓
Update Stats Instantly
```

---

## 🛠️ Tech Stack

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT for authentication
- Socket.io for real-time chat
- Gemini AI for legal insights
- NLP libraries for document analysis

**Frontend:**
- React 19
- React Router
- Framer Motion (animations)
- Tailwind CSS
- Axios for API calls
- Socket.io-client

**AI/ML:**
- Google Generative AI (Gemini)
- Tesseract.js (OCR)
- Franc (language detection)

---

## 🔐 Security Features

✅ Password hashing with bcrypt
✅ JWT-based authentication
✅ Admin middleware for protected routes
✅ CORS configured for frontend only
✅ HTTP-only cookies
✅ Role-based access control

---

## 📊 Database Models

### **User**
```javascript
{
  name, email, password (hashed), role
  // Lawyer-specific fields:
  lawyerStatus, specialization, verified
  experience, casesResolved, rating
  location, phone, language
  lawyerVerificationNotes, approvedBy, approvedAt
}
```

### **Connection**
```javascript
{
  userId, lawyerId, status, createdAt, updatedAt
}
```

### **Chat**
```javascript
{
  connectionId, sender, message, timestamp
}
```

---

## 🚀 Deployment

### **Prerequisites**
- Production MongoDB Atlas cluster
- Vercel/Heroku for backend
- Vercel for frontend
- Environment variables configured

### **Steps**
1. Build frontend: `npm run build`
2. Deploy backend to Heroku/Railway
3. Update MONGODB_URI & FRONTEND_URL
4. Deploy frontend to Vercel
5. Run seed scripts on production database

---

## 🧪 Testing

### **Unit Tests**
```bash
cd Backend && npm test
```

### **Manual Testing**
See [WORKFLOW_TESTING.md](WORKFLOW_TESTING.md) for complete testing scenarios

### **API Testing**
```bash
# Test endpoints
curl http://localhost:3000/users/lawyers

# Test auth
curl -X POST http://localhost:3000/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@nyayamitra.com","password":"Admin@12345"}'
```

---

## 📝 Environment Variables

### **Backend (.env)**
```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/NyayaMitra

# AI
GEMINI_API_KEY=your_api_key_here

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173

# JWT Secret (optional, has default)
JWT_SECRET=your_secret_key
```

### **Frontend (.env)**
```env
VITE_API_URL=http://localhost:3000
```

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| MongoDB not connecting | Start mongod, check MONGODB_URI |
| "Admin access required" | Login with admin credentials |
| CORS blocked error | Check FRONTEND_URL in .env |
| Lawyer not approved | Login as admin, approve in dashboard |
| Chat not working | Verify Socket.io connection |
| Port already in use | Change port in bin/www or vite.config.js |

---

## 📞 Support & Contributing

For issues:
1. Check SETUP.md for installation help
2. Review WORKFLOW_TESTING.md for usage scenarios
3. Check console logs for errors
4. Verify MongoDB is running

---

## 📜 License

MIT License - Feel free to use and modify

---

## 🎯 Next Steps

1. ✅ Setup complete
2. ✅ Seed initial data
3. ✅ Test workflows
4. → Customize branding
5. → Add more lawyers
6. → Deploy to production

---

## 📚 Documentation

- **[SETUP.md](SETUP.md)** - Complete installation & configuration
- **[WORKFLOW_TESTING.md](WORKFLOW_TESTING.md)** - Step-by-step testing guide
- API Docs - See Backend routes/

---

## 👥 Project Contributors

- **Frontend**: React UI with Framer Motion
- **Backend**: Node.js API with MongoDB
- **AI**: Gemini integration for legal insights
- **Admin**: Dashboard with real-time updates

---

## 🎓 Learning Resources

- [Express.js Guide](https://expressjs.com)
- [React Documentation](https://react.dev)
- [MongoDB Manual](https://docs.mongodb.com)
- [Socket.io Real-time Communication](https://socket.io)
- [JWT Authentication](https://jwt.io)

---

**Made with ⚖️ for justice seekers and legal professionals**

