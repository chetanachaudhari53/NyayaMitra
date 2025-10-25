# Routing Fix and Troubleshooting Guide

## Quick Start - Test Routing

### Step 1: Clear Browser Cache
1. Press `Ctrl+Shift+Delete` (or `Cmd+Shift+Delete` on Mac)
2. Select "All time"
3. Check "Cached images and files"
4. Click "Clear data"

### Step 2: Start Fresh
```bash
cd FrontEnd
npm install
npm run dev
```

### Step 3: Open DevTools Console
1. Press `F12` to open Developer Tools
2. Go to Console tab
3. Paste this to test routing:
```javascript
// Test if React Router is working
console.log('Testing routing...');
window.location.pathname = '/features';
setTimeout(() => console.log('Current path:', window.location.pathname), 1000);
```

### Step 4: Test Each Route
Go to each URL directly in the address bar:
- `http://localhost:5173/` - Home
- `http://localhost:5173/features` - Features
- `http://localhost:5173/lawyers` - Lawyers
- `http://localhost:5173/connections` - Connections (requires login)

## If Pages Still Don't Load

### Check 1: Console Errors
Look for RED text in console tab. Common errors:
- `Cannot find module` - Missing import
- `Component is not defined` - Export issue
- `Cannot read property of undefined` - API issue

### Check 2: Network Tab
1. Open DevTools → Network tab
2. Click a navigation link
3. Look for failed requests (red X)
4. Check for API calls to `/api/*`
5. If backend isn't running, that's the issue

### Check 3: React DevTools
1. Install "React Developer Tools" extension
2. Open DevTools → Components tab
3. Expand the component tree
4. Look for Router, Routes, and page components
5. Check if components are rendering

## Verify Configuration

### Check 1: App.jsx Routes
All these routes must be defined:
```jsx
<Route path="/" element={<Landing />} />
<Route path="/about" element={<About />} />
<Route path="/features" element={<Features />} />
<Route path="/faq" element={<FAQ />} />
<Route path="/contact" element={<Contact />} />
<Route path="/login" element={<LoginScreen />} />
<Route path="/signup" element={<SignupScreen />} />
<Route path="/chat" element={<AuthGate><ChatScreen /></AuthGate>} />
<Route path="/lawyers" element={<Lawyers />} />
<Route path="/connections" element={<AuthGate><Connections /></AuthGate>} />
```

### Check 2: All Pages Export Default
Each page must have:
```jsx
export default function PageName() { ... }
```

Verify with: `grep -r "export default" src/pages/`

### Check 3: Header Uses React Router Link
The Header must use `<Link>` not `<a>`:
```jsx
<Link to="/path">Navigation</Link>  // ✓ Correct
<a href="/path">Navigation</a>      // ✗ Wrong
```

## Force Browser Reload

Sometimes the dev server doesn't hot-reload properly:
1. Stop dev server (Ctrl+C)
2. Delete `.next` or `dist` folder if it exists
3. Delete `node_modules/.vite`
4. Run: `npm run dev` again
5. Do a hard refresh: `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)

## Backend Issues

If pages load but content is empty:
1. Make sure backend is running on `http://localhost:3000`
2. Check if API calls are failing (Network tab)
3. Look for CORS errors in console
4. Start backend:
   ```bash
   cd Backend
   npm install
   npm start
   ```

## Complete Reset

If nothing works, do a complete reset:
```bash
# Stop dev server first (Ctrl+C)

# Frontend
cd FrontEnd
rm -r node_modules package-lock.json
npm install
npm run dev

# In another terminal - Backend
cd Backend
rm -r node_modules package-lock.json
npm install
npm start
```

## Still Having Issues?

1. **Copy this error log** from console (Ctrl+A in console, Ctrl+C)
2. **Take a screenshot** of the DevTools
3. **Check**: Did you run both Frontend AND Backend?
4. **Verify**: Port 3000 (backend) and 5173 (frontend) are available

## Quick Verification Checklist

- [ ] Frontend running on `http://localhost:5173`
- [ ] Backend running on `http://localhost:3000`
- [ ] No red errors in browser console
- [ ] Network tab shows successful requests
- [ ] React DevTools shows Router component
- [ ] Can click links and URL changes
- [ ] Page content loads after URL change
