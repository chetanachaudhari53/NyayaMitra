## NLP Integration

This backend now includes basic NLP features powered by Google Gemini:

- Chatbot answers in multiple languages via `POST /chat/:chatId/message` (set `language` in body)
- Document upload and automatic legal summary via `POST /chat/:chatId/upload` (multipart `file` + optional `language`)
- Standalone endpoints:
  - `POST /nlp/summarize` — summarize arbitrary text
  - `POST /nlp/entities` — extract legal entities (parties, dates, statutes, sections, obligations, risks)

### Setup

1. Install deps in `Backend/`:
   ```bash
   npm install
   ```
2. Create `.env` in `Backend/` (do NOT commit your real key):
  ```
  GEMINI_API_KEY=your_api_key_here
  MONGODB_URI=mongodb://localhost:27017/NyayaMitra
  FRONTEND_URL=http://localhost:5173
  ```
3. Run dev server:
   ```bash
   npm start
   ```

4. Import an Indian laws dataset (JSON):
   ```bash
   # Option A: Use provided sample
   npm run import:laws -- --file ./data/sample_laws.json --replace

   # Option B: Import your own
   # JSON format: array of entries with at least { act, text }
   npm run import:laws -- --file /absolute/or/relative/path/to/laws.json --language en
   ```

### API Examples

Summarize text:
```bash
curl -X POST http://localhost:3000/nlp/summarize \
  -H 'Content-Type: application/json' \
  --cookie "token=YOUR_JWT" \
  -d '{"text":"This is a contract between A and B...","language":"en","maxSentences":4}'
```

Extract entities:
```bash
curl -X POST http://localhost:3000/nlp/entities \
  -H 'Content-Type: application/json' \
  --cookie "token=YOUR_JWT" \
  -d '{"text":"On 01-01-2024, A agreed...","language":"en"}'
```

Chat upload (Images/PDF/DOCX/TXT):
```bash
curl -X POST http://localhost:3000/chat/CHAT_ID/upload \
  -H 'Cookie: token=YOUR_JWT' \
  -F 'file=@/path/to/file.png' -F 'language=en'

OCR languages supported for images: `en` (eng), `hi` (hin), `mr` (mar).
```
