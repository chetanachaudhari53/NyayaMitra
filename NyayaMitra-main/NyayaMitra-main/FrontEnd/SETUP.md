# NyayaMitra Frontend Setup Guide

## Prerequisites
- **Node.js** 16+ installed
- **Backend** running on `http://localhost:3000`

## Installation

### 1. Install Dependencies
```bash
cd FrontEnd
npm install
```

### 2. Development Server

Start the Vite dev server:
```bash
npm run dev
```

Expected output:
```
  VITE v7.x.x  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

### 3. Open in Browser

Navigate to **`http://localhost:5173`** in your browser.

## Features

- **Language Selection**: Toggle between English (EN), हिंदी (HI), and मराठी (MR) in the header
- **Authentication**: Sign up, Login with email/password
- **Legal Chat**: Ask questions and receive AI-powered legal responses (requires backend + Gemini API)
- **Document Upload**: Upload PDFs, images, or documents for AI summarization
- **Voice Input/Output**: Enable voice recognition and text-to-speech (browser support required)
- **Lawyer Directory**: Browse and connect with verified lawyers
- **Real-time Presence**: See online/offline status of lawyers

## Development

### Build for Production
```bash
npm run build
```

Output: `dist/` folder with optimized assets

### Preview Production Build
```bash
npm run preview
```

### Lint Code
```bash
npm run lint
```

## Troubleshooting

### Cannot Connect to Backend
```
Cannot reach backend. Make sure:
1. Backend is running: npm start (in Backend folder)
2. Port 3000 is available
3. MongoDB is running
```

**Fix:**
- Ensure Backend is running: `cd Backend && npm start`
- Check proxy config in `vite.config.js` points to `http://localhost:3000`
- Verify Backend port: `curl http://localhost:3000`

### Login/Auth Not Working
- Check Backend is responding to `/users/login`
- Verify token is being stored in localStorage (Dev Tools > Application > Local Storage)
- Check CORS settings in Backend `app.js`

### Language Changes Not Persisting
- Frontend persists language to localStorage and Backend user profile
- If not working, check Browser Console for errors
- Verify Backend `PATCH /users/me` is working

### Voice Features Not Working
- Voice recognition requires HTTPS or localhost
- Browser support: Chrome/Edge/Safari (check console for SpeechRecognition availability)
- Marathi/Hindi voice recognition support is browser-dependent

### AI Chat Returning Errors
- If "API key not valid": Backend's Gemini key is invalid
- If "AI service quota exceeded": Rate limiting from Gemini API (retries automatically)
- If "AI service temporarily overloaded": Gemini is down (retry later)

## Environment Variables

Frontend uses:
- `import.meta.env.MODE` — 'development' or 'production'
- `import.meta.env.VITE_API_URL` — Backend API URL (optional, defaults to localhost:3000)

Set for dev:
```bash
$env:VITE_API_URL="http://localhost:3000"  # or your backend URL
npm run dev
```

## File Structure

```
src/
├── components/
│   ├── Auth/           # Login, Signup, AuthGate
│   ├── ChatScreen.jsx  # Main chat UI
│   ├── Header.jsx      # Navigation & language selector
│   └── ...
├── context/
│   ├── LanguageContext.jsx    # Multi-language support
│   └── PresenceContext.jsx    # User online/offline status
├── pages/
│   ├── Landing.jsx
│   ├── Features.jsx
│   ├── Lawyers.jsx
│   ├── Chat/
│   └── ...
├── utils/
│   └── api.js          # Axios instance with proxy
├── App.jsx             # Router setup
└── main.jsx            # Entry point
```

## Performance Tips

- **Lazy Loading**: Pages are code-split with React Router
- **Memoization**: PresenceContext uses `useMemo` to prevent unnecessary re-renders
- **Tailwind CSS**: Purges unused classes in production build
- **Socket.IO**: Lightweight presence updates every 5 seconds

## Support

- Frontend runs on `http://localhost:5173` (dev) or `dist/` (production)
- Language support: English, हिंदी (Hindi), मराठी (Marathi)
- Responsive design: Mobile, tablet, desktop
