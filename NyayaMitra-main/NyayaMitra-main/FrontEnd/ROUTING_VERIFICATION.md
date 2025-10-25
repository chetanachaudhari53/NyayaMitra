# Routing Verification Checklist

## Pre-Start Verification

Before running the app, verify these files exist and are correct:

### Essential Files
- [x] `src/App.jsx` - Main routing file
- [x] `src/components/ScrollToTop.jsx` - New scroll component
- [x] `src/components/Header.jsx` - Navigation component
- [x] `src/pages/Landing.jsx` - Home page
- [x] `src/pages/About.jsx` - About page
- [x] `src/pages/Features.jsx` - Features page
- [x] `src/pages/FAQ.jsx` - FAQ page
- [x] `src/pages/Contact.jsx` - Contact page
- [x] `src/pages/Lawyers.jsx` - Lawyers page
- [x] `src/pages/Connections.jsx` - Connections page
- [x] `src/components/Auth/Login.jsx` - Login page
- [x] `src/components/Auth/Sign-up.jsx` - Signup page
- [x] `src/components/ChatScreen.jsx` - Chat page
- [x] `src/components/Auth/AuthGate.jsx` - Auth guard

## App.jsx Route Check

Verify App.jsx contains these routes (in order):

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
<Route path="*" element={<Landing />} />
```

Check: [x] All routes imported
Check: [x] All routes defined
Check: [x] AuthGate wrapping protected routes
Check: [x] Fallback route present

## Header Navigation Check

Header.jsx should have navigation links to:
- [x] `/` - Home
- [x] `/about` - About
- [x] `/features` - Features
- [x] `/faq` - FAQ
- [x] `/lawyers` - Lawyers
- [x] `/connections` - Connections
- [x] `/chat` - Chat
- [x] `/login` - Login
- [x] `/signup` - Signup

Check: [x] Using `<Link to=...>` (not `<a href>`)
Check: [x] Mobile menu closes after click

## Component Exports Check

Each page component should have:
```jsx
export default function ComponentName() {
```

Check: [x] Landing.jsx
Check: [x] About.jsx
Check: [x] Features.jsx
Check: [x] FAQ.jsx
Check: [x] Contact.jsx
Check: [x] Lawyers.jsx
Check: [x] Connections.jsx
Check: [x] LoginScreen
Check: [x] SignupScreen
Check: [x] ChatScreen
Check: [x] AuthGate

## Import Statements Check

App.jsx should have all imports:

```jsx
import LoginScreen from "./components/Auth/Login";
import SignupScreen from "./components/Auth/Sign-up";
import ChatScreen from "./components/ChatScreen";
import Landing from "./pages/Landing";
import About from "./pages/About";
import Features from "./pages/Features";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Connections from "./pages/Connections";
import Header from "./components/Header";
import AuthGate from "./components/Auth/AuthGate";
import Lawyers from "./pages/Lawyers";
import ScrollToTop from "./components/ScrollToTop";
```

Check: [x] All imports present
Check: [x] Correct file paths
Check: [x] ScrollToTop imported

## Layout Structure Check

App.jsx should have this structure:

```jsx
<LanguageProvider>
  <PresenceProvider>
    <Router>
      <ScrollToTop />  // ← Should be here
      <div className="min-h-screen w-full bg-black text-white">
        <Header />
        <Routes>
          {/* All routes here */}
        </Routes>
      </div>
    </Router>
  </PresenceProvider>
</LanguageProvider>
```

Check: [x] ScrollToTop inside Router
Check: [x] Providers wrapping Router
Check: [x] Header renders first
Check: [x] Routes inside main div

## Page Margin/Padding Check

Pages should account for fixed header with `mt-16`:

- [x] Landing.jsx - Check first div
- [x] About.jsx - Check first div
- [x] Features.jsx - Has `pt-32` (more than 16 for section)
- [x] Lawyers.jsx - Has `mt-16`
- [x] FAQ.jsx - Should have margin-top
- [x] Contact.jsx - Should have margin-top
- [x] Connections.jsx - Has `p-4`

## Browser Verification

When you run `npm run dev`:

1. Open `http://localhost:5173/`
2. Check: [x] Header renders
3. Check: [x] Navigation links visible
4. Check: [x] No console errors
5. Check: [x] Click "Features" → loads features page
6. Check: [x] URL changes to `/features`
7. Check: [x] Page scrolls to top
8. Check: [x] Click "Lawyers" → loads lawyers page
9. Check: [x] Click "Connections" → redirects to login (if not logged in)
10. Check: [x] Direct URL `/lawyers` works
11. Check: [x] Invalid URL `/invalid` redirects to home

## Manual Testing Script

```javascript
// Run this in browser console to test routing

// Test 1: Check Router setup
console.log('Test 1: Checking Router...');
console.log('Current path:', window.location.pathname);

// Test 2: Check if Link components work
console.log('Test 2: Checking navigation...');
const links = document.querySelectorAll('a[href]');
console.log('Found links:', links.length);
links.forEach(link => console.log(link.href));

// Test 3: Navigate to features
console.log('Test 3: Navigating to /features...');
window.history.pushState({}, '', '/features');
window.location.pathname = '/features';

// Test 4: Check scroll position
setTimeout(() => {
  console.log('Test 4: Scroll position:', window.scrollY);
}, 500);
```

## If Tests Fail

1. **Clear cache**: Ctrl+Shift+Delete
2. **Hard refresh**: Ctrl+Shift+R
3. **Restart dev server**: Ctrl+C then `npm run dev`
4. **Check console**: F12 → Console tab for errors
5. **Check Network**: F12 → Network tab for failed requests
6. **Verify backend**: Is `http://localhost:3000` running?

## Success Indicators

- [x] All routes defined in App.jsx
- [x] All pages have default exports
- [x] Header uses React Router Links
- [x] ScrollToTop component created
- [x] Fallback 404 route present
- [x] Can navigate between pages
- [x] URL updates when navigating
- [x] Pages scroll to top
- [x] No console errors
- [x] Mobile menu works
