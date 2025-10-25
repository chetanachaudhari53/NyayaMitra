# Routing Debug Guide

## Routes Defined in App.jsx

| Path | Component | Auth Required | Status |
|------|-----------|---------------|--------|
| `/` | Landing | No | ✓ |
| `/about` | About | No | ✓ |
| `/features` | Features | No | ✓ |
| `/faq` | FAQ | No | ✓ |
| `/contact` | Contact | No | ✓ |
| `/login` | LoginScreen | No | ✓ |
| `/signup` | SignupScreen | No | ✓ |
| `/chat` | ChatScreen | Yes (AuthGate) | ✓ |
| `/lawyers` | Lawyers | No | ✓ |
| `/connections` | Connections | Yes (AuthGate) | ✓ |

## How to Test Routing

1. **Check Browser Console for Errors**
   - Press F12 to open Developer Tools
   - Go to Console tab
   - Look for any red error messages
   - Look for warnings about React Router

2. **Test Navigation Steps**
   - From Home (`/`), try clicking "Features" link
   - Check if URL changes to `/features`
   - Check if page content appears
   - Repeat for other pages

3. **If Pages Don't Load:**
   - Ensure backend is running on `http://localhost:3000`
   - Check if API calls are failing (Network tab in Dev Tools)
   - Check if any CSS is hiding content (z-index, overflow, etc.)

4. **Manual URL Test**
   - Type `/lawyers` directly in address bar
   - Press Enter
   - Page should load immediately

## Common Issues & Fixes

### Issue: Routes don't work but no errors
- **Cause**: React Router not wrapping app
- **Fix**: Verify `<Router>` wraps entire app in App.jsx ✓

### Issue: Pages load but no content shows  
- **Cause**: CSS hiding content or layout issue
- **Fix**: Check if `min-h-screen` and other styles are correct ✓

### Issue: AuthGate redirects to login unexpectedly
- **Cause**: User not authenticated
- **Fix**: Login first before accessing `/chat` or `/connections`

### Issue: Navigation links not working
- **Cause**: Using `<a>` instead of `<Link>` from react-router-dom
- **Fix**: Header.jsx uses `<Link>` correctly ✓
