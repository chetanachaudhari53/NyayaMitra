# 🔴 Fix ECONNREFUSED Error

## Problem
```
AggregateError [ECONNREFUSED]
http proxy error: /users/signup
```

**Cause:** Backend is not running or not accessible on port 3000

---

## ✅ Solution: Step by Step

### **Step 1: Check MongoDB**

**Windows PowerShell:**
```powershell
Get-Process mongod
```

If nothing appears → MongoDB not running

**Start MongoDB:**
```powershell
mongod
```

Should show:
```
Waiting for connections on port 27017
```

---

### **Step 2: Kill Any Old Processes**

**Check if port 3000 is in use:**
```bash
netstat -ano | findstr :3000
```

**If something is using port 3000, kill it:**
```powershell
# Find process on port 3000
Get-NetTCPConnection -LocalPort 3000 | Select-Object OwnerProcess

# Kill it (replace PID with the number)
Stop-Process -Id <PID> -Force
```

---

### **Step 3: Start Backend Fresh**

**In new terminal:**
```bash
cd Backend
npm start
```

**Watch for these messages:**
```
✓ Connected to MongoDB
✓ listening on port 3000
```

If you see errors, jump to **"Debug Backend Startup"** section below.

---

### **Step 4: Verify Backend is Running**

**Open new PowerShell and test:**
```powershell
curl http://localhost:3000/users/lawyers
```

Should return JSON (even if error, shows backend is running):
```json
{"lawyers": [...]}
```

If still ECONNREFUSED → Backend is NOT starting

---

### **Step 5: Start Frontend**

**In another new terminal:**
```bash
cd FrontEnd
npm run dev
```

Should show:
```
VITE v7.x.x
Local: http://localhost:5173
```

---

## 🔍 Debug Backend Startup

If backend won't start, check these:

### **Issue 1: MongoDB Not Running**

**Error message:**
```
MongooseError: Cannot connect to MongoDB
```

**Fix:**
```bash
mongod
```

### **Issue 2: Wrong Directory**

**Wrong:**
```bash
npm start
```

**Correct:**
```bash
cd Backend
npm start
```

### **Issue 3: Dependencies Not Installed**

**Error:**
```
Cannot find module 'express'
```

**Fix:**
```bash
cd Backend
npm install
```

### **Issue 4: Environment Variables Missing**

**Error:**
```
MONGODB_URI is undefined
```

**Fix:** Create `.env` in Backend folder:
```env
MONGODB_URI=mongodb://localhost:27017/NyayaMitra
GEMINI_API_KEY=your_key_here
FRONTEND_URL=http://localhost:5173
```

### **Issue 5: Port 3000 Already in Use**

**Error:**
```
listen EADDRINUSE: address already in use :::3000
```

**Fix:**
```powershell
# Kill process on port 3000
Get-NetTCPConnection -LocalPort 3000 | Select-Object OwnerProcess
Stop-Process -Id <PID> -Force
```

Or use different port in `Backend/bin/www`

---

## 🚀 Complete Fresh Start (Nuclear Option)

If nothing works:

```bash
# 1. Kill all Node processes
taskkill /F /IM node.exe

# 2. Kill MongoDB
taskkill /F /IM mongod.exe

# 3. Wait 2 seconds
timeout /t 2

# 4. Start MongoDB
mongod

# 5. In new terminal, start backend
cd Backend
npm install  # Make sure dependencies installed
npm start

# 6. In another new terminal, start frontend
cd FrontEnd
npm install  # Make sure dependencies installed
npm run dev
```

---

## ✅ Verification Checklist

- [ ] MongoDB running (shows "Waiting for connections")
- [ ] Backend running (shows "listening on port 3000")
- [ ] Frontend running (shows "Local: http://localhost:5173")
- [ ] No error messages in any terminal
- [ ] Can curl `http://localhost:3000/users/lawyers`
- [ ] Browser shows no ECONNREFUSED errors

---

## 📊 Visual Terminal Setup

Should look like this:

```
TERMINAL 1 (MongoDB):
> mongod
  2024-11-28... M  -  Waiting for connections on port 27017

TERMINAL 2 (Backend):
> cd Backend && npm start
  listening on port 3000
  MongoDB connected

TERMINAL 3 (Frontend):
> cd FrontEnd && npm run dev
  VITE v7.1.0
  Local:  http://localhost:5173
```

---

## 🧪 Test Endpoints

Once all 3 are running, test in PowerShell:

```powershell
# Test backend is accessible
curl http://localhost:3000/users/lawyers

# Test auth endpoint
curl http://localhost:3000/users/auth/debug

# Test admin endpoint (will fail without auth, but shows backend is running)
curl http://localhost:3000/users/admin/lawyers
```

---

## 💡 Quick Commands

```bash
# Check if port 3000 is in use
netstat -ano | findstr :3000

# Check if port 27017 (MongoDB) is in use
netstat -ano | findstr :27017

# Kill Node processes
taskkill /F /IM node.exe

# Kill MongoDB
taskkill /F /IM mongod.exe

# View running processes
Get-Process
```

---

## 🎯 If Still Getting Error

1. **Screenshot the full error** from terminal
2. **Check all 3 services running:**
   - MongoDB ✓
   - Backend ✓
   - Frontend ✓
3. **Check backend terminal for errors** (not frontend)
4. **Try fresh start** - kill all processes, restart in order

---

## 📝 What NOT to Do

❌ Don't run `npm start` from root folder (must be in Backend/)
❌ Don't forget `mongod` running in separate terminal
❌ Don't skip `npm install` after git clone
❌ Don't ignore MongoDB errors
❌ Don't use old terminal windows (kill all, start fresh)

---

Follow these steps exactly and the error will be fixed! 🚀
