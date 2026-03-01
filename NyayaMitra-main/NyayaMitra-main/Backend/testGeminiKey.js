require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

(async () => {
  const raw = process.env.GEMINI_API_KEY;
  if (!raw) {
    console.error('GEMINI_API_KEY is not set in the environment or .env');
    process.exit(1);
  }
  const key = String(raw).trim().replace(/^"|"$/g, '');

  console.log('Testing Gemini key (length:', key.length + ')');

  let client;
  try {
    client = new GoogleGenerativeAI(key);
  } catch (initErr) {
    console.error('Failed to initialize GoogleGenerativeAI:', initErr && initErr.message ? initErr.message : initErr);
    process.exit(2);
  }

  try {
    // Use a very small prompt to validate the key. This will surface API key errors quickly.
    const model = client.getGenerativeModel({ model: 'gemini-2.0-flash' });
    console.log('Invoking generateContent with a tiny prompt...');
    const res = await model.generateContent('Hello from NyayaMitra key test');
    console.log('Response received. This indicates the key is valid.');
    // Don't dump full response to avoid leaking sensitive content
    process.exit(0);
  } catch (err) {
    console.error('API call failed. Error summary:');
    console.error('Message:', err?.message || err);
    if (err?.status) console.error('Status code:', err.status);
    if (err?.response) console.error('Response:', JSON.stringify(err.response?.data || err.response, null, 2));
    process.exit(3);
  }
})();
