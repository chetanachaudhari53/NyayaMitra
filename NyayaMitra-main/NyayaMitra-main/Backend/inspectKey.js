require('dotenv').config();
const key = process.env.GEMINI_API_KEY;
if (!key) {
    console.log('KEY MISSING');
} else {
    console.log('KEY length:', key.length);
    console.log('KEY starts with:', key.substring(0, 5));
    console.log('KEY ends with:', key.substring(key.length - 5));
    console.log('KEY has spaces?', key !== key.trim());
}
