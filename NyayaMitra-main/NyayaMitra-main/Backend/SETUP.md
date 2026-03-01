# NyayaMitra Backend Setup Guide

## Prerequisites
- **Node.js** 16+ installed
- **MongoDB** running locally (default: `mongodb://localhost:27017/NyayaMitra`)
- **Gemini API Key** (optional, for AI responses)

## Installation

### 1. Install Dependencies
```bash
cd Backend
npm install
```

### 2. Configure Environment Variables

Create or update `.env` in the `Backend/` folder:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/NyayaMitra

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173

# Gemini AI (optional - get from Google Cloud Console)
GEMINI_API_KEY=your_actual_key_here_no_quotes
```

**Important:**
- Remove any surrounding quotes from `GEMINI_API_KEY` (e.g., `GEMINI_API_KEY=AIza...` not `GEMINI_API_KEY="AIza..."`)
- If you don't have a Gemini API key, the server will start but AI responses will be disabled (gracefully handled)

### 3. Start MongoDB (if running locally)

**Windows PowerShell:**
```powershell
mongod
```

Or if MongoDB is installed as a service, ensure it's running via Services.

### 4. Start the Backend Server

```powershell
npm start
```

Expected output:
```
MongoDB connected
Gemini initialized? true
listening on port 3000
```

If you see `Gemini initialized? false`, the API key is missing or invalid (non-critical).

## API Health Check

Once running, verify the backend is up:

```powershell
curl http://localhost:3000
```

Expected response:
```json
{
  "name": "NyayaMitra Backend",
  "status": "ok",
  "routes": ["/users", "/chat", "/connections", "/nlp", "/laws"]
}
```

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Fix:** Ensure MongoDB is running (`mongod` in another terminal)

### Gemini API Key Invalid (400 Bad Request)
```
[GoogleGenerativeAI Error]: API key not valid.
```
**Fixes:**
- Verify the key string in `.env` is correct (copy/paste from Google Cloud Console)
- Remove any surrounding quotes or spaces: `GEMINI_API_KEY=AIza...` (no `"`)
- Ensure the Generative Language API is enabled in your GCP project
- Check GCP Billing is active

### Port 3000 Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Fix:** Kill the process on port 3000 or change the port:
```powershell
$env:PORT=3001
npm start
```

### CORS Errors
If the frontend cannot reach the backend, ensure:
- Backend is running on `http://localhost:3000`
- Frontend proxy in `vite.config.js` points to `http://localhost:3000`
- CORS origins in `app.js` include `http://localhost:5173`

## Development Scripts

```bash
npm start                    # Start server (production)
npm run seed:admin          # Seed admin user
npm run seed:lawyers        # Seed lawyer data
npm run seed:laws           # Import legal database
npm run train:model         # Train NLP models
npm run download:milpac     # Download MILPAC dataset
```

## Production Deployment

Before deploying:
1. Use a production-grade database (MongoDB Atlas, etc.)
2. Set `NODE_ENV=production`
3. Use environment variable management (not `.env` files)
4. Rotate the `JWT_SECRET` in `routes/users.js` to a secure value
5. Use HTTPS and secure cookies (`secure: true` in cookie config)

## Support

- Backend runs on `http://localhost:3000`
- API documentation: See routes in `/routes/`
- Database schema: See models in `/models/`
