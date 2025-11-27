# 🔓 Auto-Logout on App Startup

## Overview
The app now automatically logs out every time you refresh or open a new session. This means:

- ✅ Every time you open/refresh localhost, you'll be logged out
- ✅ You'll need to login again with credentials
- ✅ Session data is cleared
- ✅ Better for security & testing

## Why This Behavior?

### Development Benefits:
- Easy to test different roles (switch between user/lawyer/admin)
- No cached session issues
- Fresh start every time
- Security: no accidental persistent login

### Testing Workflow:
```
1. Open http://localhost:5173
   → Auto-logout: Redirected to home/login
   
2. Login as Admin
   → admin@nyayamitra.com / Admin@12345
   → View admin dashboard
   
3. Refresh page (Ctrl+R or F5)
   → Auto-logout: Returned to home
   
4. Login as User
   → testuser@example.com / password
   → View user dashboard
   
5. Open new tab (same localhost)
   → Auto-logout: Returned to home
   → Must login again
```

---

## Implementation

**File:** `FrontEnd/src/App.jsx` (Lines 22-26)

```javascript
useEffect(() => {
  localStorage.removeItem("user");
  localStorage.removeItem("authToken");
  console.log("🔓 Auto-logout on app startup - Session cleared");
}, []);
```

This runs when the app initializes and clears all stored user data.

---

## To Disable Auto-Logout

If you want to keep the user logged in across refreshes:

**Edit:** `FrontEnd/src/App.jsx`

```javascript
// Comment out or remove this:
useEffect(() => {
  localStorage.removeItem("user");
  localStorage.removeItem("authToken");
  console.log("🔓 Auto-logout on app startup - Session cleared");
}, []);
```

Or conditionally disable it:

```javascript
useEffect(() => {
  // Only auto-logout in development
  if (import.meta.env.DEV) {
    localStorage.removeItem("user");
    localStorage.removeItem("authToken");
    console.log("🔓 Auto-logout on app startup - Session cleared");
  }
}, []);
```

---

## Browser Console

When auto-logout happens, you'll see:
```
🔓 Auto-logout on app startup - Session cleared
```

---

## Testing Different Roles

### **Test as Admin:**
1. Refresh page → Auto-logout
2. Login: `admin@nyayamitra.com` / `Admin@12345`
3. Go to `/admin`
4. Test approval workflow

### **Test as Lawyer:**
1. Refresh page → Auto-logout
2. Login: `disha@example.com` / `Lawyer@12345`
3. Go to `/connections`
4. Test lawyer features

### **Test as User:**
1. Refresh page → Auto-logout
2. Login: `user@example.com` / `password`
3. Go to `/lawyers`
4. Test user features

---

## Storage Cleared

On every app startup:
- ❌ `localStorage.user` - User profile data
- ❌ `localStorage.authToken` - Authentication token
- ❌ Browser cookies (server-side)

---

## Security Notes

✅ **Good for development:**
- No persistent sessions
- Test multiple accounts easily
- Prevent accidental login leaks

⚠️ **Not recommended for production:**
- Users would be logged out on every refresh
- Poor user experience
- Should be disabled before deploying

**For Production:**
Remove the auto-logout effect from `App.jsx` before deployment.

---

## Related Files

- `FrontEnd/src/App.jsx` - Auto-logout implementation
- `FrontEnd/src/components/Header.jsx` - Logout button
- `FrontEnd/src/components/Auth/Login.jsx` - Login form
- `Backend/routes/users.js` - Auth routes

