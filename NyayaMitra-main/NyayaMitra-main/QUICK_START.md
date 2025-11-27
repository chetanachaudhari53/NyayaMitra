# ⚡ NyayaMitra - Quick Start (2 Minutes)

## 1️⃣ Install Dependencies

```bash
cd Backend
npm install

cd ../FrontEnd
npm install
```

## 2️⃣ Ensure MongoDB Running

```bash
# In a separate terminal
mongod
```

## 3️⃣ Seed Initial Data

```bash
cd Backend
npm run seed:all
```

✅ Creates:
- Admin: `admin@nyayamitra.com` / `Admin@12345`
- 3 Approved Lawyers with credentials: `Lawyer@12345`

## 4️⃣ Start Backend (Terminal 1)

```bash
cd Backend
npm start
```

→ Runs on **http://localhost:3000**

## 5️⃣ Start Frontend (Terminal 2)

```bash
cd FrontEnd
npm run dev
```

→ Runs on **http://localhost:5173**

---

## 🎯 Quick Test

1. **Admin Login**: http://localhost:5173/login
   - Email: `admin@nyayamitra.com`
   - Password: `Admin@12345`
   - → **Admin Dashboard**

2. **Lawyer Signup**: http://localhost:5173/signup
   - Select "Lawyer" role
   - Fill all required fields
   - → Appears as **PENDING** in admin dashboard

3. **User Signup**: http://localhost:5173/signup
   - Select "Individual" role
   - → Instant account creation

---

## 📚 Full Guides

- **[README.md](README.md)** - Project overview & features
- **[SETUP.md](SETUP.md)** - Complete installation guide
- **[WORKFLOW_TESTING.md](WORKFLOW_TESTING.md)** - Detailed workflow testing

---

## 🔑 Key Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@nyayamitra.com | Admin@12345 |
| Lawyer 1 | disha@example.com | Lawyer@12345 |
| Lawyer 2 | chetana@example.com | Lawyer@12345 |
| Lawyer 3 | abhilasha@example.com | Lawyer@12345 |

---

## ❌ Troubleshooting

| Error | Fix |
|-------|-----|
| "Cannot connect to server" | Start backend: `npm start` in Backend/ |
| "Database unavailable" | Start MongoDB: `mongod` in separate terminal |
| "Admin access required" | Login with admin credentials |
| Port already in use | Kill process or change port in config |

---

## 📋 What's Included

✅ Full admin approval workflow
✅ Lawyer application system
✅ Real-time chat
✅ Multi-language support
✅ AI legal assistance
✅ Admin dashboard with real-time updates

---

## 🚀 You're Ready!

Everything is set up. Start with step 4 and enjoy! 🎉

