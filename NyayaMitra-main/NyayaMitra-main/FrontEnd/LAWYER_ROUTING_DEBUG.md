# Lawyer Routing Debug Guide

## Issue
When logged in as a lawyer, navigation links don't work properly. Can't route between pages like Connections, Chat, Lawyers.

## Quick Debug (Do This First)

### Step 1: Check Browser Console
1. Login as lawyer
2. Press `F12` to open DevTools
3. Go to **Console** tab
4. Look for any RED text errors
5. Copy any error messages

### Step 2: Check User Data
Paste this in Console and check the output:

```javascript
// Check if user is stored correctly
const user = JSON.parse(localStorage.getItem("user"));
console.log("User data:", user);
console.log("User role:", user?.role);
console.log("Is lawyer?:", user?.role === "lawyer");
```

**Expected output:**
```
User data: { id: "...", name: "...", role: "lawyer", ... }
User role: lawyer
Is lawyer?: true
```

If this shows `false`, that's the problem!

### Step 3: Check Navigation Links
Paste this in Console:

```javascript
// Check if navigation links exist
const links = document.querySelectorAll('nav a');
console.log("Found navigation links:", links.length);
links.forEach((link, i) => {
  console.log(`Link ${i}:`, link.textContent, "→", link.href);
});
```

**Expected output:**
```
Found navigation links: 3
Link 0: Connections → http://localhost:5173/connections
Link 1: Lawyers → http://localhost:5173/lawyers
Link 2: Chat → http://localhost:5173/chat
```

### Step 4: Manual Navigation Test
Try navigating manually by typing in URL bar:
- `http://localhost:5173/connections`
- `http://localhost:5173/chat`
- `http://localhost:5173/lawyers`

Does it load the page?

## If Console Shows Errors

### Error: "Cannot read property 'role' of null"
**Problem:** User not logged in properly
**Fix:**
1. Clear localStorage: Press `Ctrl+Shift+Delete`
2. Login again
3. Check console again

### Error: "AuthGate: Authentication failed"
**Problem:** Authentication verification failed
**Fix:**
1. Make sure backend is running: `cd Backend && npm start`
2. Restart frontend dev server
3. Login again

### Error: "React Router - Route not found"
**Problem:** Routes not defined in App.jsx
**Fix:**
1. Check `src/App.jsx` has these routes:
```jsx
<Route path="/chat" element={<AuthGate><ChatScreen /></AuthGate>} />
<Route path="/connections" element={<AuthGate><Connections /></AuthGate>} />
<Route path="/lawyers" element={<Lawyers />} />
```

## If Pages Load But Content Doesn't Show

### Issue: Navigation works but page appears blank

**Check 1: Scroll Position**
```javascript
// Check if page is scrolled below content
console.log("Scroll Y:", window.scrollY);
```

**Fix:** Run in console:
```javascript
window.scrollTo(0, 0);
```

**Check 2: Element Visibility**
```javascript
// Check if main content is visible
const mainDiv = document.querySelector('[class*="min-h-screen"]');
console.log("Main div:", mainDiv);
console.log("Computed style:", window.getComputedStyle(mainDiv).display);
```

**Fix:** Make sure main div has proper z-index:
- Should be in `src/App.jsx` as `<div className="min-h-screen...">`
- Check that z-index doesn't have conflicting values

### Issue: Header overlapping content

**Fix:** Verify each page has proper top margin:
- ChatScreen: `className="... mt-16 ..."` ✓
- Connections: `className="... mt-20 ..."` ✓
- Lawyers: `className="... mt-16 ..."` ✓

## If Links Don't Change URL

### Issue: Clicking links does nothing

**Check:** Is React Router installed?
```bash
npm list react-router-dom
```

**Should show:** `react-router-dom@7.8.1` or similar

**Fix if not found:**
```bash
npm install react-router-dom@7.8.1
```

**Check:** Are you using `<Link>` not `<a>`?
```javascript
// Bad - causes page reload
<a href="/chat">Chat</a>

// Good - uses React Router
<Link to="/chat">Chat</Link>
```

Verify in `src/components/Header.jsx` uses `<Link>` - ✓ Correct

## Complete Browser Console Debug Script

Copy and run all at once:

```javascript
console.log("=== LAWYER ROUTING DEBUG ===");

// Check 1: User data
const user = JSON.parse(localStorage.getItem("user"));
console.log("✓ User logged in as:", user?.name);
console.log("✓ User role:", user?.role);
console.log("✓ Is lawyer?:", user?.role === "lawyer");

// Check 2: Navigation links
const navLinks = document.querySelectorAll('nav a, [role="navigation"] a');
console.log("✓ Navigation links found:", navLinks.length);
navLinks.forEach((link, i) => {
  console.log(`  Link ${i + 1}: ${link.textContent.trim()} → ${link.href}`);
});

// Check 3: Current page
console.log("✓ Current URL:", window.location.pathname);
console.log("✓ Scroll position:", window.scrollY);

// Check 4: React Router
const appDiv = document.querySelector('[data-v-app], #root');
console.log("✓ App container:", appDiv ? "Found" : "NOT FOUND");

console.log("=== END DEBUG ===");
```

**Save this output and share it if requesting help!**

## Fix Procedure (If Nothing Works)

### Option 1: Hard Refresh
```
1. Clear cache: Ctrl+Shift+Delete
2. Select "All time"
3. Check "Cached images"
4. Click Clear data
5. Hard refresh: Ctrl+Shift+R
```

### Option 2: Restart Everything
```bash
# Terminal 1 - Backend
cd Backend
npm install
npm start

# Terminal 2 - Frontend (in new terminal)
cd FrontEnd
npm run dev
```

Then login fresh as lawyer.

### Option 3: Full Reset
```bash
# Stop all servers (Ctrl+C)

# Frontend
cd FrontEnd
rm -r node_modules package-lock.json
npm install
npm run dev

# Backend (in another terminal)
cd Backend
rm -r node_modules package-lock.json
npm install
npm start
```

## What Should Happen

**When logged in as lawyer:**

1. ✓ Header shows: Connections | Lawyers | Chat | Logout
2. ✓ Click Connections → URL changes to `/connections`
3. ✓ Page loads and shows connections list
4. ✓ Click Lawyers → URL changes to `/lawyers`
5. ✓ Page loads and shows lawyer list
6. ✓ Click Chat → URL changes to `/chat`
7. ✓ Page loads and shows chat interface
8. ✓ NO console errors
9. ✓ Pages scroll to top when navigating

## If Still Not Working

1. **Take a screenshot** of:
   - The browser window with page visible
   - The DevTools console showing errors (if any)

2. **Copy the debug script output** from console

3. **Check these files exist:**
   - `src/App.jsx` - Main routing
   - `src/components/Header.jsx` - Navigation
   - `src/pages/Connections.jsx` - Connections page
   - `src/components/ChatScreen.jsx` - Chat page
   - `src/components/ScrollToTop.jsx` - NEW component

4. **Verify these are running:**
   - Backend on `http://localhost:3000`
   - Frontend on `http://localhost:5173`

## Success Checklist

- [ ] Can login as lawyer
- [ ] Header shows correct navigation (Connections, Lawyers, Chat)
- [ ] Can click "Connections" and page loads
- [ ] URL changes to `/connections`
- [ ] Can click "Lawyers" and page loads
- [ ] URL changes to `/lawyers`  
- [ ] Can click "Chat" and page loads
- [ ] URL changes to `/chat`
- [ ] Page scrolls to top on navigation
- [ ] NO red errors in console
