# NLP API Reference

## Authentication
All endpoints require JWT token in cookies or Authorization header.

**Required Header**:
```
Cookie: token=your_jwt_token
```

OR

```
Authorization: Bearer your_jwt_token
```

---

## Endpoints

### 1. Classify Legal Query
Categorizes legal queries into specific law domains.

**Endpoint**: `POST /nlp/classify`

**Request**:
```json
{
  "text": "The accused is charged with theft under IPC 379",
  "candidates": ["civil law", "criminal law", "family law", "corporate law", "tax law"],
  "language": "en"
}
```

**Parameters**:
| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| text | string | ✅ Yes | - | Legal query to classify |
| candidates | string[] | ❌ No | [civil, criminal, family, corporate, tax, labor, environmental, IP] | Classification categories |
| language | string | ❌ No | "en" | Language of input text |

**Response** (Success - 200):
```json
{
  "query": "The accused is charged with theft under IPC 379",
  "language": "en",
  "classification": {
    "classifications": [
      { "category": "criminal law", "score": 0.95 },
      { "category": "civil law", "score": 0.04 }
    ],
    "topCategory": "criminal law",
    "topScore": 0.95
  },
  "model": "transformers.js"
}
```

**Response** (Error - 400/500):
```json
{
  "message": "Text is required",
  "error": "error details"
}
```

**cURL Example**:
```bash
curl -X POST http://localhost:3000/nlp/classify \
  -H 'Content-Type: application/json' \
  -H 'Cookie: token=jwt_token' \
  -d '{
    "text": "The accused is charged with theft under IPC 379",
    "language": "en"
  }'
```

**Python Example**:
```python
import requests

url = 'http://localhost:3000/nlp/classify'
headers = {
    'Content-Type': 'application/json',
    'Cookie': 'token=jwt_token'
}
data = {
    'text': 'The accused is charged with theft under IPC 379',
    'language': 'en'
}

response = requests.post(url, json=data, headers=headers)
print(response.json())
```

---

### 2. Extract Legal Entities
Identifies and extracts key legal entities from text.

**Endpoint**: `POST /nlp/extract-entities`

**Request**:
```json
{
  "text": "On 01-01-2024, Mr. Sharma and Ms. Patel signed a contract under Section 2(d) of Contract Act",
  "language": "en"
}
```

**Parameters**:
| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| text | string | ✅ Yes | - | Text to extract entities from |
| language | string | ❌ No | "en" | Language of input text |

**Response** (Success - 200):
```json
{
  "text": "On 01-01-2024, Mr. Sharma and Ms. Patel signed a contract under Section 2(d) of Contract Act",
  "language": "en",
  "entities": {
    "parties": ["Mr. Sharma", "Ms. Patel"],
    "dates": ["01-01-2024"],
    "statutes": ["Contract Act"],
    "sections": ["2(d)"],
    "obligations": [],
    "risks": []
  },
  "model": "transformers.js"
}
```

**Entity Types**:
- **parties**: Names of involved parties (individuals/organizations)
- **dates**: Important dates mentioned
- **statutes**: Acts and laws referenced
- **sections**: Specific sections/clauses
- **obligations**: Duties or requirements
- **risks**: Potential liabilities or risks

**cURL Example**:
```bash
curl -X POST http://localhost:3000/nlp/extract-entities \
  -H 'Content-Type: application/json' \
  -H 'Cookie: token=jwt_token' \
  -d '{
    "text": "On 01-01-2024, Mr. Sharma and Ms. Patel signed a contract",
    "language": "en"
  }'
```

---

### 3. Translate to Indian Languages
Translates English legal text to Indian languages.

**Endpoint**: `POST /nlp/translate`

**Request**:
```json
{
  "text": "The contract shall be valid for one year",
  "targetLanguage": "hi"
}
```

**Parameters**:
| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| text | string | ✅ Yes | - | Text to translate |
| targetLanguage | string | ❌ No | "hi" | Target language code |

**Supported Target Languages**:
| Code | Language |
|------|----------|
| hi | Hindi |
| mr | Marathi |
| ta | Tamil |
| te | Telugu |
| kn | Kannada |
| ml | Malayalam |
| bn | Bengali |

**Response** (Success - 200):
```json
{
  "original": "The contract shall be valid for one year",
  "translated": "यह अनुबंध एक वर्ष के लिए मान्य होगा",
  "targetLanguage": "hi",
  "source": "gemini"
}
```

**cURL Example**:
```bash
curl -X POST http://localhost:3000/nlp/translate \
  -H 'Content-Type: application/json' \
  -H 'Cookie: token=jwt_token' \
  -d '{
    "text": "The contract shall be valid for one year",
    "targetLanguage": "hi"
  }'
```

**Supported Translations**:
```bash
# Hindi
-d '{"text":"sample text","targetLanguage":"hi"}'

# Marathi
-d '{"text":"sample text","targetLanguage":"mr"}'

# Tamil
-d '{"text":"sample text","targetLanguage":"ta"}'

# Telugu
-d '{"text":"sample text","targetLanguage":"te"}'

# Kannada
-d '{"text":"sample text","targetLanguage":"kn"}'

# Malayalam
-d '{"text":"sample text","targetLanguage":"ml"}'

# Bengali
-d '{"text":"sample text","targetLanguage":"bn"}'
```

---

### 4. Complete Legal Analysis
Performs comprehensive analysis combining classification and entity extraction.

**Endpoint**: `POST /nlp/analyze`

**Request**:
```json
{
  "text": "The accused is charged under sections 420 and 406 of IPC",
  "language": "en"
}
```

**Parameters**:
| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| text | string | ✅ Yes | - | Text to analyze |
| language | string | ❌ No | "en" | Language of input text |

**Response** (Success - 200):
```json
{
  "query": "The accused is charged under sections 420 and 406 of IPC",
  "language": "en",
  "classification": {
    "classifications": [
      { "category": "criminal law", "score": 0.92 }
    ],
    "topCategory": "criminal law",
    "topScore": 0.92
  },
  "entities": {
    "parties": [],
    "dates": [],
    "statutes": ["IPC"],
    "sections": ["420", "406"],
    "obligations": [],
    "risks": []
  },
  "timestamp": "2025-10-24T14:11:03Z"
}
```

**cURL Example**:
```bash
curl -X POST http://localhost:3000/nlp/analyze \
  -H 'Content-Type: application/json' \
  -H 'Cookie: token=jwt_token' \
  -d '{
    "text": "The accused is charged under sections 420 and 406 of IPC",
    "language": "en"
  }'
```

---

### 5. List Trained Models
Retrieves all active trained NLP models with metadata.

**Endpoint**: `GET /nlp/models`

**Request**:
```bash
curl -X GET http://localhost:3000/nlp/models \
  -H 'Cookie: token=jwt_token'
```

**Response** (Success - 200):
```json
{
  "count": 3,
  "models": [
    {
      "id": "507f1f77bcf86cd799439011",
      "name": "classification_uuid",
      "type": "classification",
      "accuracy": 0.85,
      "language": "multi",
      "trainingDate": "2025-10-24T14:11:03.000Z",
      "datasetSource": "MILPaC"
    },
    {
      "id": "507f1f77bcf86cd799439012",
      "name": "translation_uuid",
      "type": "translation",
      "accuracy": 0.82,
      "language": "multi",
      "trainingDate": "2025-10-24T14:11:04.000Z",
      "datasetSource": "MILPaC"
    },
    {
      "id": "507f1f77bcf86cd799439013",
      "name": "extraction_uuid",
      "type": "extraction",
      "accuracy": 0.88,
      "language": "multi",
      "trainingDate": "2025-10-24T14:11:05.000Z",
      "datasetSource": "MILPaC"
    }
  ]
}
```

**Response Fields**:
| Field | Type | Description |
|-------|------|-------------|
| id | string | MongoDB object ID |
| name | string | Model name/identifier |
| type | string | classification \| translation \| extraction |
| accuracy | number | Model accuracy (0-1) |
| language | string | Language(s) supported |
| trainingDate | ISO string | When model was trained |
| datasetSource | string | Dataset used for training |

---

### 6. Get Specific Model Details
Retrieves detailed information about a specific model.

**Endpoint**: `GET /nlp/models/:modelId`

**Request**:
```bash
curl -X GET http://localhost:3000/nlp/models/507f1f77bcf86cd799439011 \
  -H 'Cookie: token=jwt_token'
```

**Response** (Success - 200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "modelName": "classification_uuid",
  "modelType": "classification",
  "modelPath": "/path/to/model.json",
  "accuracy": 0.85,
  "trainingDate": "2025-10-24T14:11:03.000Z",
  "datasetSource": "MILPaC",
  "language": "multi",
  "version": "1.0",
  "metadata": {
    "totalSamples": 5,
    "trainingParams": {
      "algorithm": "transformers.js",
      "model": "zero-shot-classification",
      "categories": ["civil law", "criminal law", ...]
    }
  },
  "isActive": true,
  "createdAt": "2025-10-24T14:11:03.000Z",
  "updatedAt": "2025-10-24T14:11:03.000Z"
}
```

**Error** (Not Found - 404):
```json
{
  "message": "Model not found"
}
```

---

### 7. Summarize Legal Text
Creates concise summaries of legal text.

**Endpoint**: `POST /nlp/summarize`

**Request**:
```json
{
  "text": "Long legal document text here...",
  "language": "en",
  "maxSentences": 4
}
```

**Parameters**:
| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| text | string | ✅ Yes | - | Text to summarize |
| language | string | ❌ No | "en" | Language of text |
| maxSentences | number | ❌ No | 5 | Max sentences in summary |

**Response** (Success - 200):
```json
{
  "summary": "The contract between the parties shall be governed by Indian laws. All disputes shall be resolved through arbitration. Parties agree to maintain confidentiality."
}
```

**cURL Example**:
```bash
curl -X POST http://localhost:3000/nlp/summarize \
  -H 'Content-Type: application/json' \
  -H 'Cookie: token=jwt_token' \
  -d '{
    "text": "Long legal text...",
    "language": "en",
    "maxSentences": 3
  }'
```

---

### 8. Extract Entities (Legacy)
Alternative entity extraction endpoint using Gemini API.

**Endpoint**: `POST /nlp/entities`

**Request**:
```json
{
  "text": "The plaintiff, Mr. Khan, filed a case on 15-03-2024",
  "language": "en"
}
```

**Response** (Success - 200):
```json
{
  "entities": {
    "parties": ["Mr. Khan"],
    "dates": ["15-03-2024"],
    "statutes": [],
    "sections": [],
    "obligations": [],
    "risks": []
  }
}
```

---

## Error Responses

### 400 - Bad Request
Missing required field or invalid input.

```json
{
  "message": "Text is required",
  "error": "Error details"
}
```

### 401 - Unauthorized
Invalid or missing JWT token.

```json
{
  "message": "Unauthorized"
}
```

### 404 - Not Found
Requested resource not found.

```json
{
  "message": "Model not found"
}
```

### 500 - Server Error
Processing failed.

```json
{
  "message": "Classification failed",
  "error": "error_message"
}
```

### 503 - Service Unavailable
API not configured.

```json
{
  "message": "AI not configured. Set GEMINI_API_KEY."
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Bad Request |
| 401 | Unauthorized |
| 404 | Not Found |
| 500 | Server Error |
| 503 | Service Unavailable |

---

## Rate Limiting

- **Classification**: ~200ms per request (local) or ~1s (Gemini)
- **Entity Extraction**: ~500ms per request (local) or ~1.5s (Gemini)
- **Translation**: ~1-2s per request (Gemini)
- **Summary**: ~1s per request (Gemini)

**Recommended**: Max 10 requests/second per endpoint

---

## Request/Response Examples

### JavaScript/Node.js
```javascript
const fetch = require('node-fetch');

async function classifyQuery(text) {
  const response = await fetch('http://localhost:3000/nlp/classify', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',  // Includes JWT cookie
    body: JSON.stringify({
      text: text,
      language: 'en'
    })
  });
  
  return await response.json();
}

// Usage
const result = await classifyQuery('charged with theft under IPC 379');
console.log(result.classification.topCategory);  // Output: criminal law
```

### Python
```python
import requests
import json

def classify_query(text):
    url = 'http://localhost:3000/nlp/classify'
    headers = {
        'Content-Type': 'application/json',
        'Cookie': 'token=jwt_token'
    }
    data = {
        'text': text,
        'language': 'en'
    }
    
    response = requests.post(url, headers=headers, json=data)
    return response.json()

# Usage
result = classify_query('charged with theft under IPC 379')
print(result['classification']['topCategory'])  # Output: criminal law
```

### cURL
```bash
#!/bin/bash

# Classification
curl -X POST http://localhost:3000/nlp/classify \
  -H 'Content-Type: application/json' \
  -H 'Cookie: token=jwt_token' \
  -d '{"text":"charged with theft","language":"en"}'

# Entity Extraction
curl -X POST http://localhost:3000/nlp/extract-entities \
  -H 'Content-Type: application/json' \
  -H 'Cookie: token=jwt_token' \
  -d '{"text":"On Jan 15, Mr. Khan filed case","language":"en"}'

# Translation
curl -X POST http://localhost:3000/nlp/translate \
  -H 'Content-Type: application/json' \
  -H 'Cookie: token=jwt_token' \
  -d '{"text":"The contract is valid","targetLanguage":"hi"}'

# Get Models
curl -X GET http://localhost:3000/nlp/models \
  -H 'Cookie: token=jwt_token'
```

---

## Best Practices

### 1. Authentication
Always include JWT token in requests:
```javascript
headers: {
  'Cookie': `token=${jwtToken}`
}
```

### 2. Error Handling
```javascript
try {
  const response = await fetch(endpoint, options);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message);
  }
  return await response.json();
} catch (error) {
  console.error('NLP API Error:', error);
}
```

### 3. Timeout Handling
Set appropriate timeouts:
```javascript
const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), 5000);

try {
  const response = await fetch(endpoint, {
    ...options,
    signal: controller.signal
  });
} finally {
  clearTimeout(timeout);
}
```

### 4. Retry Logic
```javascript
async function retryRequest(fn, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
}
```

### 5. Response Validation
```javascript
function validateResponse(response, endpoint) {
  if (!response.query && endpoint === 'classify') {
    throw new Error('Invalid response format');
  }
  if (!response.entities && endpoint === 'extract') {
    throw new Error('Invalid response format');
  }
}
```

---

## Troubleshooting

### "AI not configured" Error
Set `GEMINI_API_KEY` in `.env` file.

### "Text is required" Error
Ensure `text` field is present and not empty.

### Classification Returns Unexpected Result
This is normal with local models. Check with `model` field in response:
- If `"model": "gemini"`, fallback was used
- If `"model": "transformers.js"`, primary was used

### Translation Fails
Ensure:
1. `GEMINI_API_KEY` is set and valid
2. Target language code is correct (hi, mr, ta, etc.)
3. Input text is not empty

### Entity Extraction Empty
- Text may not contain recognizable legal entities
- Try with text containing legal terms like "Section", "Act", party names, dates

---

## Webhooks / Callbacks

Not currently supported. Use polling with `/nlp/models` to check model status.

---

**Last Updated**: October 24, 2025
**API Version**: 1.0
**Status**: Production Ready
