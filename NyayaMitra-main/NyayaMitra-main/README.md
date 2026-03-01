# NyayaMitra — AI Legal Assistant for India

**Language:** English 🇬🇧 | हिंदी 🇮🇳 | मराठी 🇮🇳

A ChatGPT-like legal assistance platform for India with multilingual support, AI-powered legal responses, and connection to verified lawyers.

## 🚀 Quick Start (5 Minutes)

### Prerequisites
- **Node.js** 16+
- **MongoDB** running locally
- **Gemini API Key** (optional, for AI)

### Run Backend
```powershell
cd NyayaMitra-main\NyayaMitra-main\Backend
npm install
npm start
# Expected: "listening on port 3000"
```

### Run Frontend (new terminal)
```powershell
cd NyayaMitra-main\NyayaMitra-main\FrontEnd
npm install
npm run dev
# Open http://localhost:5173
```

## ✨ Features

### For Users
- ✅ **Ask Legal Questions** — Get instant AI-powered legal guidance in 3 languages
- ✅ **Upload Documents** — PDF, images, DOCX; auto-summarized by AI
- ✅ **Voice Chat** — Speech-to-text input, text-to-speech responses
- ✅ **Find Lawyers** — Browse verified lawyers, connect, and chat
- ✅ **Legal References** — AI responses include citations from Indian law

### For Lawyers
- ✅ **Lawyer Dashboard** — Manage client requests and connections
- ✅ **Real-time Presence** — Show availability to clients
- ✅ **Specialization** — Specify areas of practice (Family, Corporate, Criminal, etc.)
- ✅ **Admin Approval** — Verified profiles only

### For Admins
- ✅ **Lawyer Verification** — Approve/reject lawyer applications
- ✅ **System Monitoring** — View users, connections, chat logs

## 🏗 Architecture

```
Frontend (React + Vite)
    ↓
Vite Proxy (/api → localhost:3000)
    ↓
Express Backend (Node.js)
    ├─ User Auth & Roles
    ├─ Chat & Messages
    ├─ Lawyer Connections
    ├─ NLP & AI Integration (Gemini)
    └─ Legal Database (MongoDB)
```

## 📋 Project Structure

```
NyayaMitra-main/
├── Backend/
│   ├── bin/www              # Server entry
│   ├── routes/
│   │   ├── users.js         # Auth, signup, profile
│   │   ├── chat.js          # Chat, AI, file upload
│   │   ├── connections.js   # Lawyer matching
│   │   ├── laws.js          # Legal database
│   │   └── nlp.js           # NLP utilities
│   ├── models/
│   │   ├── User.js
│   │   ├── Chat.js
│   │   ├── Law.js
│   │   └── Connection.js
│   ├── app.js               # Express config
│   ├── package.json
│   ├── SETUP.md             # Detailed setup guide
│   └── .env                 # Environment config
├── FrontEnd/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Pages (Chat, Lawyers, etc.)
│   │   ├── context/         # Language, Presence
│   │   ├── utils/           # API client
│   │   ├── App.jsx          # Router
│   │   └── main.jsx
│   ├── vite.config.js       # Dev server proxy
│   ├── tailwind.config.js
│   ├── package.json
│   ├── SETUP.md             # Detailed setup guide
│   └── dist/                # Production build
└── README.md                # This file
```

## 🔧 Configuration

### Backend `.env`
```env
# Database
MONGODB_URI=mongodb://localhost:27017/NyayaMitra

# Frontend (for CORS)
FRONTEND_URL=http://localhost:5173

# AI (from Google Cloud Console)
GEMINI_API_KEY=AIza...
```

**Important:** Do NOT wrap API key in quotes (`GEMINI_API_KEY=AIza...` not `GEMINI_API_KEY="AIza..."`)

### Frontend `vite.config.js`
- Dev proxy: `/api` → `http://localhost:3000`
- Tailwind CSS: Automatic purging in production

## 🔐 Security

- **Passwords**: Hashed with bcryptjs
- **Auth**: JWT tokens (7-day expiry) + httpOnly cookies
- **CORS**: Whitelist frontend origin
- **API Keys**: Environment variables, never committed
- **Database**: MongoDB with text indexes for search

## 🌐 Multilingual Support

### Supported Languages
- **English** (en)
- **हिंदी** (hi)
- **मराठी** (mr)

### How It Works
1. **LanguageContext** provides global `language` state + `t()` translation function
2. **ChatScreen** syncs language with global selection
3. **Backend** routes language to Gemini and Tesseract for AI/OCR
4. **Frontend** persists language to localStorage + user profile

## 🤖 AI Integration

### Gemini API
- **Model**: gemini-2.0-flash
- **Features**: Legal Q&A, document summarization, OCR on images
- **Fallback**: Graceful degradation if key is invalid/missing
- **Retry Logic**: Exponential backoff + jitter for rate limiting (429 errors)

### How Chat Works
1. User sends message (with language selection)
2. Backend searches MongoDB for relevant laws (`Law.find()` with text search)
3. Backend queries Gemini with legal context + user question
4. Gemini returns answer in selected language + citations
5. Frontend displays response with legal references

## 📊 Database Schema

### User
```javascript
{
  name, email, password (hashed),
  role: 'user' | 'lawyer' | 'admin',
  language: 'en' | 'hi' | 'mr',
  lawyerStatus: 'pending' | 'approved' | 'rejected',
  specialization, rating, experience, casesResolved
}
```

### Chat
```javascript
{
  user (ref), lawyer (ref),
  messages: [ { sender, text, citations, language } ]
}
```

### Law
```javascript
{
  act, section, title, text, language, sourceUrl
}
```

## 🧪 Testing

### Signup Flow
1. Go to `http://localhost:5173/signup`
2. Select role: User / Lawyer
3. Fill form, submit
4. (Lawyers) Wait for admin approval

### Login Flow
1. Go to `http://localhost:5173/login`
2. Enter credentials
3. Redirected to `/chat` (users) or `/connections` (lawyers)

### Chat Flow
1. Select language (header dropdown)
2. Type question or upload document
3. AI responds in selected language
4. Copy/download/hear response

### Language Persistence
1. Switch language in header
2. Reload page — language persists
3. Log out/in — language saved in profile

## 🚨 Troubleshooting

| Issue | Fix |
|-------|-----|
| Backend won't start | Ensure MongoDB is running (`mongod`) |
| "Cannot reach backend" | Check Backend is on port 3000, proxy config |
| Gemini "API key not valid" | Remove quotes from `.env`: `GEMINI_API_KEY=AIza...` |
| "429 Too Many Requests" | Rate limiting (auto-retry in place); check GCP quota |
| "Maximum update depth exceeded" | Already fixed in PresenceContext + Header |
| Voice not working | Requires localhost/HTTPS + browser SpeechRecognition API |

## 📚 API Endpoints

### Users
- `POST /users/signup` — Register
- `POST /users/login` — Login
- `GET /users/auth/me` — Current user
- `PATCH /users/me` — Update profile (language, etc.)
- `GET /users/lawyers` — Public lawyer list
- `POST /users/auth/logout` — Logout

### Chat
- `POST /chat/start` — Create chat session
- `POST /chat/:chatId/message` — Send message (triggers AI if no lawyer)
- `GET /chat/:chatId` — Fetch chat history
- `POST /chat/:chatId/upload` — Upload & summarize document

### Lawyers (Admin)
- `GET /users/admin/lawyers/pending` — Pending approvals
- `PATCH /users/admin/lawyers/:id/approve` — Approve lawyer
- `PATCH /users/admin/lawyers/:id/reject` — Reject lawyer

### Laws
- `GET /laws/search?q=...` — Search legal database

## 📖 Detailed Documentation

- **Backend Setup**: See [Backend/SETUP.md](Backend/SETUP.md)
- **Frontend Setup**: See [FrontEnd/SETUP.md](FrontEnd/SETUP.md)
- **API Routes**: Documented in route files (`Backend/routes/`)
- **Database Models**: Documented in model files (`Backend/models/`)

## 🛠 Development Tips

- **Hot Reload**: Frontend changes auto-reload (Vite)
- **Backend Restart**: Required for code changes; use `npm start`
- **Database Seeding**: `npm run seed:admin` to create test users
- **Debugging**: Use `console.log()` + browser DevTools / server logs
- **No Hardcoding**: All strings use LanguageContext or environment variables

## 📄 License

This project is for educational and legal assistance purposes in India. Use responsibly.

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

- **Issues**: Open a GitHub issue
- **Questions**: Check documentation first, then open a discussion
- **Feedback**: Welcome on features, UX, language support

---

**Built with ❤️ for legal access in India**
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

