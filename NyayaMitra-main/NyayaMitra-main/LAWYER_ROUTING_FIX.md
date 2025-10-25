# Lawyer Routing - Complete Fix

## Changes Made

### 1. ✅ Fixed Header.jsx
**Problem**: Header was not updating when user logged in
**Solution**: Added useState and useEffect to properly track user changes from localStorage

```jsx
// Now Header properly detects when user logs in
const [user, setUser] = useState(null);

useEffect(() => {
  const getUser = () => {
    const userData = localStorage.getItem("user");
    setUser(userData ? JSON.parse(userData) : null);
  };
  
  getUser();
  window.addEventListener("storage", handleStorageChange);
  return () => window.removeEventListener("storage", handleStorageChange);
}, []);
```

### 2. ✅ Fixed Login Redirect
**Problem**: After login, all users went to /chat, but lawyers should go to /connections
**Solution**: Added role-based redirect in LoginScreen

```jsx
if (userData.role === "lawyer") {
  navigate("/connections");  // ← Lawyers go here
} else {
  navigate("/chat");         // ← Users go here
}
```

## How This Fixes the Routing

**Before (broken):**
1. Login as lawyer ✗
2. Stored in localStorage ✓
3. Header doesn't know user logged in ✗
4. Header still shows guest navigation ✗
5. Click "Connections" - no visible change ✗

**After (fixed):**
1. Login as lawyer ✓
2. Stored in localStorage ✓
3. Header detects user in localStorage ✓
4. Header shows lawyer navigation ✓
5. Click "Connections" → navigates to /connections ✓
6. Page loads with connections list ✓

## Test Instructions

### Step 1: Prepare
```bash
# Clear any old state
# Delete browser cache (Ctrl+Shift+Delete)
# Delete localStorage: F12 → Application → Local Storage → Clear All
```

### Step 2: Start Backend & Frontend
```bash
# Terminal 1 - Backend
cd Backend
npm install
npm start

# Terminal 2 - Frontend (in new terminal)
cd FrontEnd
npm install
npm run dev
```

### Step 3: Sign Up as Lawyer
1. Go to `http://localhost:5173/signup`
2. Select **Role**: Lawyer
3. Fill in all fields
4. Click "Sign Up"
5. Should redirect to Login page

### Step 4: Login as Lawyer
1. Go to `http://localhost:5173/login`
2. Enter your lawyer credentials
3. Click "Login"
4. **Should redirect to `/connections` page**
5. Check DevTools (F12 → Console) - no red errors?

### Step 5: Check Header Navigation
After logging in as lawyer, you should see:
- Header visible at top ✓
- Navigation showing: **Connections | Lawyers | Chat | Logout** ✓
- NOT showing: Features | About | FAQ (those are for guests) ✓

### Step 6: Test Navigation Links
Try clicking each link:

| Link | Should Go To | URL |
|------|--------------|-----|
| Logo | Home | `/` |
| Connections | Connections Page | `/connections` |
| Lawyers | Lawyers List | `/lawyers` |
| Chat | Chat Interface | `/chat` |
| Logout | Login Page | `/login` |

✓ Each should change the URL and show the page
✓ Page should scroll to top
✓ No console errors

### Step 7: Test Direct URLs
Type these directly in address bar:
- `http://localhost:5173/connections` → Should load Connections
- `http://localhost:5173/lawyers` → Should load Lawyers
- `http://localhost:5173/chat` → Should load Chat
- `http://localhost:5173/invalidroute` → Should redirect to home

### Step 8: Test Mobile Navigation
1. Resize window to mobile size (< 768px)
2. Click hamburger menu icon
3. Menu should expand
4. Click "Connections"
5. Menu should close
6. Page should load

## Verification Checklist

- [ ] Backend running on `http://localhost:3000`
- [ ] Frontend running on `http://localhost:5173`
- [ ] Can signup as lawyer
- [ ] Can login with lawyer account
- [ ] After login, redirected to `/connections` (not `/chat`)
- [ ] Header shows lawyer navigation (Connections | Lawyers | Chat)
- [ ] Can click header links
- [ ] URL changes when clicking links
- [ ] Pages load and show content
- [ ] Pages scroll to top on navigation
- [ ] NO red errors in console
- [ ] Mobile menu works

## If Still Not Working

### Debug Step 1: Check User Data
After login, paste this in DevTools Console:

```javascript
const user = JSON.parse(localStorage.getItem("user"));
console.log("User:", user);
console.log("Role:", user?.role);
console.log("Is lawyer?:", user?.role === "lawyer");
```

**Expected:**
```
User: { id: "...", name: "...", role: "lawyer", ... }
Role: lawyer
Is lawyer?: true
```

### Debug Step 2: Check Navigation Links
```javascript
const navLinks = Array.from(document.querySelectorAll('a[href]'));
console.log("Links found:", navLinks.length);
navLinks.forEach(link => {
  console.log(link.textContent.trim(), "→", link.href);
});
```

**Should show:**
- Connections → http://localhost:5173/connections
- Lawyers → http://localhost:5173/lawyers
- Chat → http://localhost:5173/chat

### Debug Step 3: Check Current Page
```javascript
console.log("Current URL:", window.location.pathname);
```

### Debug Step 4: Hard Refresh
1. Press `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)
2. Try again

### Debug Step 5: Clear Everything
```bash
# Stop dev server (Ctrl+C)
cd FrontEnd
rm -r node_modules package-lock.json dist
npm install
npm run dev
```

## Files Modified

1. ✓ `FrontEnd/src/components/Header.jsx` - Added useState for user tracking
2. ✓ `FrontEnd/src/components/Auth/Login.jsx` - Added role-based redirect
3. ✓ `FrontEnd/src/components/ScrollToTop.jsx` - Already created
4. ✓ `FrontEnd/src/App.jsx` - Already updated

## Expected Behavior After Fix

**Scenario: Login as Lawyer**

1. Navigate to `/login`
2. Enter lawyer email and password
3. Click "Login"
4. ✓ Verify with backend
5. ✓ Redirect to `/connections` (not `/chat`)
6. ✓ Header updates to show: Connections | Lawyers | Chat | Logout
7. ✓ Click "Lawyers" 
8. ✓ Navigate to `/lawyers`
9. ✓ Lawyers list displays
10. ✓ Click "Chat"
11. ✓ Navigate to `/chat`
12. ✓ Chat interface displays
13. ✓ Click "Connections"
14. ✓ Back to `/connections`

All with proper page transitions and no errors.

## Still Stuck?

1. **Check backend is running:**
   ```bash
   curl http://localhost:3000/users/lawyers
   ```
   Should return data, not "connection refused"

2. **Check network requests:**
   - F12 → Network tab
   - Click a navigation link
   - Look for failed requests (red X)
   - Check the 404 tab

3. **Check React DevTools:**
   - Install "React Developer Tools" extension
   - F12 → Components tab
   - Look for `<Router>` and `<Routes>`

4. **Create issue with:**
   - Screenshot of browser
   - Error from console (Ctrl+A, Ctrl+C)
   - Network request details
   - Steps to reproduce
