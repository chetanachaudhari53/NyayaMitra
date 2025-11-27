# 🔧 NyayaMitra - Admin Approval Not Working - Debugging Guide

## 🚨 Problem
Admin approval endpoint is not working when clicking "Approve"

## ✅ Step-by-Step Debugging

### **Step 1: Verify MongoDB is Running**
```bash
# In a new terminal, check if MongoDB is running
# Windows PowerShell:
Get-Process mongod

# If not running, start it:
mongod
```

### **Step 2: Verify Admin Account Exists**
```bash
# Open MongoDB compass or mongosh
mongo
use NyayaMitra
db.users.findOne({email: "admin@nyayamitra.com"})

# Should return something like:
# {
#   _id: ObjectId(...),
#   name: "Admin",
#   email: "admin@nyayamitra.com",
#   role: "admin",      ← MUST be "admin"
#   verified: true
# }
```

**If admin doesn't exist, run:**
```bash
cd Backend
npm run seed:admin
```

### **Step 3: Clear Browser Cache & Cookies**
1. Open Browser DevTools (F12)
2. Go to **Application** tab
3. **Storage** → **Clear Site Data**
4. Refresh page

### **Step 4: Login Again as Admin**
1. Logout first (click profile → Logout)
2. Login with:
   - Email: `admin@nyayamitra.com`
   - Password: `Admin@12345`

### **Step 5: Check Browser Console for Errors**
1. Press **F12** to open DevTools
2. Go to **Console** tab
3. Look for any red error messages
4. Screenshot/copy the error

**Common Errors:**
- `Admin access required` → Admin role not set in DB
- `Cannot reach backend` → Backend not running
- `Invalid token` → Token issue, try logout/login

### **Step 6: Check Network Tab**
1. Open DevTools → **Network** tab
2. Click "Approve" button
3. Look for the API call `PATCH /api/users/admin/lawyers/.../approve`
4. Click it and check:
   - **Status Code**: Should be `200` (success) or `201`
   - **Headers**: Check `Authorization` header exists
   - **Response**: Check the response data

**If Status is 403:**
```
Response: {"message": "Admin access required"}
→ Admin role is wrong in database
```

**If Status is 401:**
```
Response: {"message": "No token"}
→ Token not being sent
```

### **Step 7: Verify Admin Role in Database**
```bash
# In MongoDB/Compass:
db.users.updateOne(
  {email: "admin@nyayamitra.com"},
  {$set: {role: "admin"}}
)
```

Then try login again.

---

## 🎯 Quick Fix Checklist

- [ ] MongoDB running (`mongod` in terminal)
- [ ] Backend running (`npm start` in Backend/)
- [ ] Frontend running (`npm run dev` in FrontEnd/)
- [ ] Admin exists in database
- [ ] Admin has `role: "admin"` field
- [ ] Browser cache cleared
- [ ] Logged out and logged back in
- [ ] No errors in browser console
- [ ] Network tab shows 200 status for approve request

---

## 📊 Test Workflow

**1. Create Pending Lawyer:**
```
Go to /signup
→ Select "Lawyer"
→ Fill form with test data
→ Submit
```

**2. Login as Admin:**
```
Go to /login
→ admin@nyayamitra.com
→ Admin@12345
→ Should go to /admin dashboard
```

**3. Check Dashboard Loads:**
```
Should see:
- ⏳ Pending: 1
- ✓ Approved: 3
- ✗ Rejected: 0
- 👨‍⚖️ Total: 4
```

**4. Click Pending Tab:**
```
Should see the lawyer you just created
```

**5. Click Lawyer Card:**
```
Right panel should show:
- Full Name
- Email
- Specialization
- Location
- Phone
- "Approval Notes" text field
- "Approve" & "Reject" buttons
```

**6. Add Notes & Click Approve:**
```
Add a note (optional)
Click "✓ Approve" button
Should see success message: "✓ Lawyer approved successfully!"
```

**7. Verify in Database:**
```bash
# Check lawyer status changed to "approved"
db.users.findOne({role: "lawyer", email: "test@example.com"})
# Should show: lawyerStatus: "approved"
```

---

## 🔗 API Endpoints to Test

**Get all lawyers (admin view):**
```bash
curl -X GET http://localhost:3000/users/admin/lawyers \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Approve lawyer:**
```bash
curl -X PATCH http://localhost:3000/users/admin/lawyers/LAWYER_ID/approve \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"notes":"Verified"}'
```

---

## 🆘 If Still Not Working

1. **Check Backend Logs:**
   ```bash
   # Look at terminal where backend is running
   # Should show request logs
   ```

2. **Restart Everything:**
   ```bash
   # Kill backend & frontend (Ctrl+C)
   # Kill MongoDB
   
   # Start MongoDB
   mongod
   
   # Start backend
   cd Backend && npm start
   
   # Start frontend
   cd FrontEnd && npm run dev
   ```

3. **Reset Database:**
   ```bash
   # WARNING: This deletes all data!
   mongo
   use NyayaMitra
   db.dropDatabase()
   
   # Re-seed
   cd Backend
   npm run seed:all
   ```

4. **Check Admin Exists:**
   ```bash
   cd Backend
   npm run seed:admin
   ```

---

## 📝 Expected Response

When approval succeeds, the response should be:
```json
{
  "message": "Lawyer approved successfully",
  "lawyer": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "lawyer",
    "lawyerStatus": "approved",
    "verified": true,
    "approvedBy": "admin_id",
    "approvedAt": "2025-11-28T..."
  }
}
```

---

## 🎓 Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| "Admin access required" | Admin role not in DB | Run `npm run seed:admin` |
| "Cannot reach backend" | Backend not running | Run `npm start` in Backend/ |
| "Invalid credentials" | Wrong email/password | Use admin@nyayamitra.com / Admin@12345 |
| Dashboard shows blank | Lawyers not loaded | Check MongoDB connection |
| Approve button does nothing | Token not sent | Clear cookies, login again |
| No pending lawyers shown | No lawyer signup yet | Create a lawyer account first |

---

## ✅ Verification Commands

Run these to verify everything is set up:

```bash
# Check backend is running
curl http://localhost:3000/users/lawyers

# Check admin exists
mongo
use NyayaMitra
db.users.count({role: "admin"})  # Should return 1

# Check pending lawyers
db.users.find({role: "lawyer", lawyerStatus: "pending"})

# Check approved lawyers
db.users.find({role: "lawyer", lawyerStatus: "approved"})
```

---

Follow these steps and let me know which step fails! 🚀
