# Quick Start - Lawyer Routing Fixed

## What Was Fixed
- Header now properly detects when lawyer logs in
- After login, lawyers automatically go to Connections page (not Chat)
- Navigation links now work for lawyers

## Start Here

### 1. Clear Browser
```
Ctrl+Shift+Delete  (or Cmd+Shift+Delete on Mac)
→ Click "Clear data"
```

### 2. Start Backend
```bash
cd Backend
npm install
npm start
```

**Wait for this message:** `Server running on http://localhost:3000`

### 3. Start Frontend (NEW TERMINAL)
```bash
cd FrontEnd
npm install
npm run dev
```

**Wait for this message:** `Local: http://localhost:5173`

### 4. Test the App

**Sign up as lawyer:**
1. Go to `http://localhost:5173/signup`
2. Select **Role: Lawyer**
3. Fill all fields
4. Click "Sign Up"
5. Login with same credentials

**After login, you should see:**
- ✓ Header shows: **Connections | Lawyers | Chat | Logout**
- ✓ URL shows: `/connections`
- ✓ Connections page loads

**Try clicking:**
- Click "Lawyers" → Should go to `/lawyers`
- Click "Chat" → Should go to `/chat`  
- Click "Connections" → Should go back to `/connections`

### 5. Check for Errors

Press `F12` and go to **Console** tab
- Should be EMPTY (no red text)
- If there are errors, copy them

## Success = 

You can navigate between:
- Connections page
- Lawyers page
- Chat page

Without any errors and without the page appearing broken.

## If Not Working

Run this in console (F12 → Console):
```javascript
const user = JSON.parse(localStorage.getItem("user"));
console.log("User role:", user?.role);
```

Should print: `User role: lawyer`

If it prints `User role: undefined`, the login didn't save the role correctly. Try these:
1. Hard refresh: `Ctrl+Shift+R`
2. Restart dev server
3. Clear localStorage: F12 → Application → Local Storage → Clear All
4. Login again

## Questions?

Check these files for more details:
- `LAWYER_ROUTING_FIX.md` - Full explanation of what was fixed
- `ROUTING_FIX_GUIDE.md` - Troubleshooting guide
- `LAWYER_ROUTING_DEBUG.md` - Debug steps
