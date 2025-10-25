# Quick Routing Test

## One-Command Start

```bash
cd FrontEnd
npm install
npm run dev
```

The app will start on `http://localhost:5173/`

## Test Immediately After Start

1. **Look for console errors**: Press `F12` → Console tab
2. **Try these links in order**:
   - Click "Features" in header → should go to `/features`
   - Click "Lawyers" in header → should go to `/lawyers`  
   - Click logo → should go back to home `/`
   - Click "Connections" → should redirect to login (auth required)

3. **Direct URL test** (paste in address bar):
   - `http://localhost:5173/features` → Features page
   - `http://localhost:5173/lawyers` → Lawyers page
   - `http://localhost:5173/about` → About page
   - `http://localhost:5173/invalid` → Home page (fallback)

## What You Should See

✓ Header visible at top
✓ Navigation links work
✓ URL changes when clicking links
✓ Page content loads
✓ Page scrolls to top when navigating
✓ No red errors in console

## If Something Breaks

**Ctrl+Shift+Delete** → Clear cache → Hard refresh **Ctrl+Shift+R**

Or:

```bash
# Stop dev server (Ctrl+C first)
rm -r node_modules package-lock.json
npm install
npm run dev
```

## Key Files Modified

1. `FrontEnd/src/App.jsx` - Added ScrollToTop component
2. `FrontEnd/src/components/ScrollToTop.jsx` - New file

## Success = 

You can navigate between pages using:
- Header navigation links
- Direct URL entry
- Browser back/forward buttons

All pages load with proper content and no errors.
