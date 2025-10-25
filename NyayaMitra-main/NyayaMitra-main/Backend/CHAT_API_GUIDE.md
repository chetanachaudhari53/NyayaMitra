# Chat API Guide

## Setup

### 1. Ensure Environment Variables
Make sure your `.env` file has:
```
GEMINI_API_KEY=your_actual_api_key
MONGODB_URI=mongodb://localhost:27017/NyayaMitra
NODE_ENV=development
```

### 2. Start MongoDB
```bash
# On Windows
mongod

# On Mac/Linux
brew services start mongodb-community
```

### 3. Start Backend Server
```bash
cd Backend
npm install
npm start
```

The server should start on `http://localhost:3000`

---

## API Endpoints

### 1. Create a Chat Session
**POST** `/chat/start`

**Headers:**
```
Authorization: Bearer <token>
Cookie: token=<token>
Content-Type: application/json
```

**Body:**
```json
{
  "lawyerId": null
}
```

**Response:**
```json
{
  "_id": "chat_id_123",
  "user": "user_id_123",
  "lawyer": null,
  "messages": [],
  "createdAt": "2025-10-24T...",
  "updatedAt": "2025-10-24T..."
}
```

Copy the `_id` for the next request.

---

### 2. Send a Message
**POST** `/chat/{chatId}/message`

**Headers:**
```
Authorization: Bearer <token>
Cookie: token=<token>
Content-Type: application/json
```

**Body:**
```json
{
  "text": "What is Section 420 of the IPC?",
  "sender": "user",
  "language": "en"
}
```

**Required Fields:**
- `text` (string): Your legal question
- `sender` (string): Must be "user", "lawyer", or "bot"
- `language` (string, optional): "en", "hi", "mr", etc. Default: "en"

**Response:**
```json
{
  "_id": "chat_id_123",
  "user": "user_id_123",
  "lawyer": null,
  "messages": [
    {
      "sender": "user",
      "text": "What is Section 420 of the IPC?",
      "createdAt": "2025-10-24T..."
    },
    {
      "sender": "bot",
      "text": "Section 420 of the IPC covers...",
      "citations": [
        {
          "act": "Indian Penal Code",
          "section": "420",
          "title": "Cheating by personation, etc."
        }
      ],
      "createdAt": "2025-10-24T..."
    }
  ],
  "createdAt": "2025-10-24T...",
  "updatedAt": "2025-10-24T..."
}
```

---

### 3. Get Chat History
**GET** `/chat/{chatId}`

**Headers:**
```
Authorization: Bearer <token>
Cookie: token=<token>
```

**Response:** Returns full chat object with all messages

---

## Example: Complete Workflow

### Step 1: Get Authentication Token
You need a valid JWT token. If you don't have one, create a user first:

**POST** `/users/register`
```json
{
  "email": "test@example.com",
  "password": "password123",
  "name": "Test User",
  "role": "user"
}
```

**POST** `/users/login`
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

This returns a `token` in the response. Copy this token.

### Step 2: Create Chat Session
```bash
curl -X POST http://localhost:3000/chat/start \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"lawyerId": null}'
```

Copy the `_id` from the response.

### Step 3: Send a Message
Replace `CHAT_ID` with the ID from step 2:

```bash
curl -X POST http://localhost:3000/chat/CHAT_ID/message \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "What is the punishment for theft?",
    "sender": "user",
    "language": "en"
  }'
```

### Step 4: Check for AI Response
The bot automatically responds when:
- `sender` is "user"
- `lawyer` is null (no assigned lawyer)
- `GEMINI_API_KEY` is configured

If successful, you'll see a bot message in the response.

---

## Troubleshooting

### Error: "Message text is required"
**Cause:** Missing or empty `text` field
**Solution:** Make sure `text` is provided and not empty

### Error: "Valid sender is required"
**Cause:** Invalid `sender` value
**Solution:** Use only "user", "lawyer", or "bot"

### Error: "Chat not found"
**Cause:** Invalid chat ID
**Solution:** Make sure the chat ID is correct

### Error: "Could not send message"
**Cause:** General server error
**Solution:** Check backend console for detailed error logs:
- Missing GEMINI_API_KEY
- MongoDB connection issue
- Law database query error

### Error: "AI service error. Please try again later."
**Cause:** Gemini API failure
**Solution:** 
- Check GEMINI_API_KEY is correct
- Check internet connection
- Try again (API has 3 automatic retries)

### Error: "AI service temporarily overloaded."
**Cause:** Gemini API 503 Service Unavailable
**Solution:** Automatic retries are active, wait and try again

---

## Response Formats

### Successful Chat Message Response

```json
{
  "_id": "chat_id",
  "user": "user_id",
  "lawyer": null,
  "messages": [
    {
      "_id": "msg_id_1",
      "sender": "user",
      "text": "What is Section 420?",
      "createdAt": "2025-10-24T10:00:00Z"
    },
    {
      "_id": "msg_id_2",
      "sender": "bot",
      "text": "Section 420 of the IPC covers cheating and dishonestly inducing delivery of property...",
      "citations": [
        {
          "lawId": "law_id_123",
          "act": "Indian Penal Code",
          "section": "420",
          "title": "Cheating by personation, etc.",
          "snippet": "Whoever cheats and by means of such cheating...",
          "sourceUrl": "https://..."
        }
      ],
      "createdAt": "2025-10-24T10:00:05Z"
    }
  ],
  "createdAt": "2025-10-24T10:00:00Z",
  "updatedAt": "2025-10-24T10:00:05Z"
}
```

---

## Key Features

✅ **Automatic AI Responses** - Bot responds to user messages automatically  
✅ **Legal Context** - Responses include citations from Indian laws  
✅ **Multilingual** - Support for Hindi (hi), Marathi (mr), and other languages  
✅ **Retry Logic** - Automatic retries on API failures  
✅ **Error Handling** - Graceful error messages if something fails  
✅ **File Upload** - Upload documents for summarization  

---

## Testing with Postman

1. **Create Environment:**
   - `base_url`: http://localhost:3000
   - `token`: [paste your JWT token here]
   - `chatId`: [paste chat ID here]

2. **Create Chat:**
   ```
   POST {{base_url}}/chat/start
   Headers: Authorization: Bearer {{token}}
   Body: {"lawyerId": null}
   ```

3. **Send Message:**
   ```
   POST {{base_url}}/chat/{{chatId}}/message
   Headers: Authorization: Bearer {{token}}
   Body: {
     "text": "What is the Indian Constitution?",
     "sender": "user",
     "language": "en"
   }
   ```

---

## Common Questions

**Q: Why is the bot not responding?**
A: Check if GEMINI_API_KEY is set and valid. Check console logs for specific errors.

**Q: Can I send messages without a lawyer?**
A: Yes! If `lawyer` is null, the bot will respond automatically.

**Q: Do I need law data in the database?**
A: No, the bot can respond without it. But with law data, responses will include citations.

**Q: What languages are supported?**
A: English (en), Hindi (hi), Marathi (mr), Tamil (ta), Telugu (te), Kannada (kn), Malayalam (ml), Bengali (bn)

**Q: How long are responses cached?**
A: Currently, responses are not cached. Each request calls Gemini API fresh.

---

## Performance Tips

1. Keep `text` under 500 characters for faster processing
2. Use specific legal keywords for better law search results
3. Reuse chat sessions for multiple questions
4. Monitor GEMINI_API_KEY usage to avoid quota limits

---

## Support

If you encounter issues:
1. Check the backend console for error logs
2. Verify MongoDB is running
3. Verify GEMINI_API_KEY is correct
4. Check network connectivity
5. Restart the backend server

