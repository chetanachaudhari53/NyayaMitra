# NyayaMitra - Complete Workflow Testing Guide

## 🎯 Full Workflow Overview

This document shows how to test the complete admin workflow, lawyer registration, and user-lawyer connections.

---

## 📋 Prerequisites

- ✅ MongoDB running (`mongod`)
- ✅ Backend running (`npm start` in Backend/)
- ✅ Frontend running (`npm run dev` in FrontEnd/)
- ✅ Initial data seeded (`npm run seed:all` in Backend/)

---

## 🧪 Test Workflow 1: Admin Approval System

### Step 1: Create a Pending Lawyer Account

1. Open browser: **http://localhost:5173/signup**
2. Fill the form:
   - **Role**: Select "Lawyer"
   - **Name**: John Doe
   - **Email**: john.doe@test.com
   - **Password**: Test@12345
   - **Phone**: +91-9999999999
   - **Location**: Mumbai
   - **Specialization**: Criminal Law
   - **Language**: English
3. Click "Create Account"
4. See message: ✓ "Application submitted to admin"

### Step 2: Login as Admin

1. Open browser: **http://localhost:5173/login**
2. Enter:
   - **Email**: admin@nyayamitra.com
   - **Password**: Admin@12345
3. Click "Login"
4. Redirected to: **http://localhost:5173/admin** (Admin Dashboard)

### Step 3: Review Pending Lawyer in Admin Dashboard

1. Dashboard shows stats:
   - ⏳ Pending: 1
   - ✓ Approved: 3 (pre-seeded lawyers)
   - ✗ Rejected: 0
   - 👨‍⚖️ Total: 4

2. Click "Pending" tab (if not already selected)
3. See "John Doe" lawyer card with:
   - Status badge: **PENDING** (yellow)
   - Email: john.doe@test.com
   - Location: Mumbai
   - Specialization: Criminal Law

### Step 4: Approve the Lawyer

1. Click on "John Doe" card to select it
2. Right panel appears with application details
3. Add notes in "Approval Notes" field:
   - Example: "License verified, credentials confirmed"
4. Click "✓ Approve" button
5. See success message: ✓ "Lawyer approved successfully!"
6. Lawyer card status changes to **APPROVED** (green)
7. Stats update:
   - ⏳ Pending: 0
   - ✓ Approved: 4
   - ✗ Rejected: 0
   - 👨‍⚖️ Total: 4

### Step 5: Verify Approved Lawyer Appears in Public List

1. Logout from admin (click logout/profile menu)
2. Go to: **http://localhost:5173/lawyers**
3. Filter by "Criminal Law" specialization
4. See "John Doe" in the lawyer list
5. All approved lawyers visible to users

---

## 🧪 Test Workflow 2: Reject Lawyer Application

### Step 1: Create Another Pending Lawyer

1. Go to: **http://localhost:5173/signup**
2. Fill form:
   - **Role**: Lawyer
   - **Name**: Jane Smith
   - **Email**: jane.smith@test.com
   - **Password**: Test@12345
   - **Phone**: +91-8888888888
   - **Location**: Delhi
   - **Specialization**: Tax Law
3. Submit application

### Step 2: Login as Admin & Reject

1. Login as admin (admin@nyayamitra.com / Admin@12345)
2. Go to Admin Dashboard
3. Click "Pending" tab
4. Click on "Jane Smith" card
5. Click "✗ Reject" button
6. Enter rejection reason:
   - Example: "Credentials not verified. Please reapply with valid documents."
7. Click confirm
8. See success message: ✗ "Lawyer application rejected."
9. Jane Smith card status changes to **REJECTED** (red)

### Step 3: Verify Rejected Lawyer NOT in Public List

1. Go to: **http://localhost:5173/lawyers**
2. Jane Smith should NOT appear (only approved lawyers shown)

---

## 🧪 Test Workflow 3: User Signup & Connect with Lawyer

### Step 1: Create User Account

1. Go to: **http://localhost:5173/signup**
2. Select "Individual" role
3. Fill form:
   - **Name**: Alice Johnson
   - **Email**: alice@test.com
   - **Password**: Test@12345
   - **Location**: Bangalore
   - **Language**: English
4. Click "Create Account"
5. Redirected to login page

### Step 2: Login as User

1. Enter credentials:
   - **Email**: alice@test.com
   - **Password**: Test@12345
2. Click "Login"
3. Redirected to: **http://localhost:5173/chat** (User Dashboard)

### Step 3: View Available Lawyers

1. Navigate to: **http://localhost:5173/lawyers**
2. See list of approved lawyers:
   - Disha Sonar (Family Law)
   - Chetana Chaudhari (Criminal Law)
   - Abhilasha Takale (Property Law)
   - John Doe (Criminal Law) - newly approved
3. Filter by specialization works correctly

### Step 4: Connect with a Lawyer

1. Click "Connect" button on any lawyer card
2. Chat opens with that lawyer
3. Send test message: "Hello, I need legal help"
4. Message appears in chat window

---

## 🧪 Test Workflow 4: Lawyer Connections

### Step 1: Login as Approved Lawyer

1. Go to: **http://localhost:5173/login**
2. Enter:
   - **Email**: disha@example.com (or any approved lawyer)
   - **Password**: Lawyer@12345
3. Click "Login"
4. Redirected to: **http://localhost:5173/connections** (Lawyer connections page)

### Step 2: View User Connections

1. On connections page, see:
   - Users who connected with this lawyer
   - Chat with each user
   - Connection status and history

### Step 3: Send Message to User

1. Click on a user connection
2. Chat window opens
3. Type and send message
4. Message appears for both user and lawyer

---

## 🧪 Test Workflow 5: Search & Filter

### Step 1: Test Lawyer Search in Admin Dashboard

1. Login as admin
2. Go to Admin Dashboard
3. Use search box to find lawyers:
   - Search by name: "John"
   - Search by email: "@test.com"
   - Results filter in real-time

### Step 2: Test Specialization Filter

1. Use "Specialization" dropdown
2. Select "Criminal Law"
3. Only Criminal Law lawyers displayed
4. Select "All" to show all

### Step 3: Test Public Lawyer Filtering

1. Go to: **http://localhost:5173/lawyers**
2. Filter by:
   - Family Law
   - Criminal Law
   - Property Law
   - Tax Law
   - Labor Law
   - Cyber Law

---

## ✅ Verification Checklist

### Authentication
- [ ] User signup works
- [ ] Lawyer signup works
- [ ] Admin login works
- [ ] Token stored correctly
- [ ] Logout clears session

### Admin Workflow
- [ ] Admin sees pending lawyers
- [ ] Admin can approve lawyer
- [ ] Admin can add notes to approval
- [ ] Admin can reject lawyer
- [ ] Admin can add rejection reason
- [ ] Stats update in real-time
- [ ] Approved lawyer appears in public list

### Lawyer Workflow
- [ ] Lawyer application marked as pending
- [ ] Lawyer cannot login until approved
- [ ] After approval, lawyer can login
- [ ] Lawyer sees connections page
- [ ] Lawyer can send messages
- [ ] Lawyer details visible to users

### User Workflow
- [ ] User account created immediately
- [ ] User can login
- [ ] User can view approved lawyers
- [ ] User can search/filter lawyers
- [ ] User can connect with lawyer
- [ ] User can send messages
- [ ] User chat history saved

### Real-time Updates
- [ ] Admin dashboard updates without refresh
- [ ] Lawyer stats update instantly
- [ ] New applications appear immediately
- [ ] Chat messages appear instantly

---

## 🐛 Troubleshooting Test Issues

### "Admin access required" error
- Check if logged-in user has `role: 'admin'`
- Login with correct admin credentials
- Check browser localStorage for user data

### Lawyer not appearing after approval
- Refresh browser page
- Clear browser cache
- Check MongoDB if lawyer status is "approved"

### Chat messages not showing
- Check WebSocket connection (check console)
- Verify both users are authenticated
- Check connection exists in database

### "Database unavailable" error
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify MongoDB connection string is correct

---

## 📊 Database Schema Quick Reference

### User Schema
```javascript
{
  name: String,
  email: String,
  password: String (hashed),
  role: ['user', 'lawyer', 'admin'],
  
  // For lawyers:
  lawyerStatus: ['pending', 'approved', 'rejected'],
  specialization: String,
  verified: Boolean,
  location: String,
  phone: String,
  experience: Number,
  casesResolved: Number,
  rating: Number,
  lawyerVerificationNotes: String,
  approvedBy: ObjectId (ref: User),
  approvedAt: Date
}
```

### Connection Schema (approx)
```javascript
{
  userId: ObjectId,
  lawyerId: ObjectId,
  status: ['active', 'closed'],
  createdAt: Date
}
```

---

## 🔐 Security Notes

✅ Passwords hashed with bcrypt
✅ JWT tokens for authentication
✅ Admin routes protected with middleware
✅ Admin role verified before access
✅ CORS enabled for frontend only
✅ HTTP-only cookies for token storage

---

## 📞 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "No token" error | Login again, clear cookies |
| Admin dashboard blank | Check admin role in DB |
| Lawyers not loading | Check MongoDB connection |
| Chat not working | Verify WebSocket connection |
| CORS blocked | Check FRONTEND_URL in .env |

---

## 🎓 Testing Commands

```bash
# Seed fresh data
cd Backend
npm run seed:all

# Check admin exists
mongo NyayaMitra
db.users.findOne({role: 'admin'})

# Check pending lawyers
db.users.find({role: 'lawyer', lawyerStatus: 'pending'})

# Start fresh (WARNING: Deletes all data)
db.users.deleteMany({})
npm run seed:all
```

