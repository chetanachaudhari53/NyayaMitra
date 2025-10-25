require('dotenv').config();
const axios = require('axios');
const jwt = require('jsonwebtoken');

const BASE_URL = 'http://localhost:3000';
const API_SECRET = 'NyayaMitra_secret';

async function testChatAPI() {
  try {
    console.log('🧪 Testing Chat API...\n');

    const testUser = {
      id: '507f1f77bcf86cd799439011',
      email: 'test@example.com',
      role: 'user'
    };

    const token = jwt.sign(testUser, API_SECRET);
    console.log('✅ Generated JWT token for testing\n');

    const headers = {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };

    console.log('📌 Test 1: Create Chat Session');
    console.log('POST /chat/start\n');
    
    let chatResponse;
    try {
      chatResponse = await axios.post(`${BASE_URL}/chat/start`, 
        { lawyerId: null },
        { headers }
      );
      console.log('✅ Chat created:', chatResponse.data._id);
      console.log('Response:', JSON.stringify(chatResponse.data, null, 2));
    } catch (err) {
      console.error('❌ Failed to create chat:', err.response?.data?.message || err.message);
      return;
    }

    const chatId = chatResponse.data._id;
    console.log('\n---\n');

    console.log('📌 Test 2: Send Message (Valid)');
    console.log(`POST /chat/${chatId}/message\n`);
    console.log('Body:', JSON.stringify({
      text: 'What is Section 420 of the Indian Penal Code?',
      sender: 'user',
      language: 'en'
    }, null, 2));

    try {
      const messageResponse = await axios.post(
        `${BASE_URL}/chat/${chatId}/message`,
        {
          text: 'What is Section 420 of the Indian Penal Code?',
          sender: 'user',
          language: 'en'
        },
        { headers, timeout: 30000 }
      );

      console.log('\n✅ Message sent successfully');
      console.log('Messages count:', messageResponse.data.messages.length);
      
      messageResponse.data.messages.forEach((msg, idx) => {
        console.log(`\nMessage ${idx + 1}:`);
        console.log(`  Sender: ${msg.sender}`);
        console.log(`  Text: ${msg.text.substring(0, 100)}${msg.text.length > 100 ? '...' : ''}`);
        if (msg.citations && msg.citations.length > 0) {
          console.log(`  Citations: ${msg.citations.length}`);
        }
      });
    } catch (err) {
      console.error('❌ Failed to send message:', err.response?.data?.message || err.message);
      if (err.response?.data?.error) {
        console.error('Error details:', err.response.data.error);
      }
      return;
    }

    console.log('\n---\n');

    console.log('📌 Test 3: Test Invalid Sender');
    console.log(`POST /chat/${chatId}/message with invalid sender\n`);

    try {
      await axios.post(
        `${BASE_URL}/chat/${chatId}/message`,
        {
          text: 'Test question',
          sender: 'invalid',
          language: 'en'
        },
        { headers }
      );
      console.error('❌ Should have rejected invalid sender');
    } catch (err) {
      if (err.response?.status === 400) {
        console.log('✅ Correctly rejected invalid sender');
        console.log('Response:', err.response.data.message);
      } else {
        console.error('❌ Unexpected error:', err.message);
      }
    }

    console.log('\n---\n');

    console.log('📌 Test 4: Test Empty Message');
    console.log(`POST /chat/${chatId}/message with empty text\n`);

    try {
      await axios.post(
        `${BASE_URL}/chat/${chatId}/message`,
        {
          text: '',
          sender: 'user',
          language: 'en'
        },
        { headers }
      );
      console.error('❌ Should have rejected empty text');
    } catch (err) {
      if (err.response?.status === 400) {
        console.log('✅ Correctly rejected empty text');
        console.log('Response:', err.response.data.message);
      } else {
        console.error('❌ Unexpected error:', err.message);
      }
    }

    console.log('\n---\n');

    console.log('📌 Test 5: Get Chat History');
    console.log(`GET /chat/${chatId}\n`);

    try {
      const chatHistory = await axios.get(
        `${BASE_URL}/chat/${chatId}`,
        { headers }
      );
      console.log('✅ Chat history retrieved');
      console.log('Total messages:', chatHistory.data.messages.length);
      console.log('Chat ID:', chatHistory.data._id);
    } catch (err) {
      console.error('❌ Failed to get chat history:', err.message);
    }

    console.log('\n---\n');
    console.log('✅ All tests completed!');

  } catch (error) {
    console.error('Fatal error:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
  }
}

if (!process.env.GEMINI_API_KEY) {
  console.warn('⚠️  Warning: GEMINI_API_KEY not set in .env');
  console.warn('Chat will work but AI responses may not be available\n');
}

console.log('🔗 Testing API at:', BASE_URL);
console.log('Make sure backend is running: npm start\n');

testChatAPI().then(() => {
  console.log('\n✅ Test suite finished');
  process.exit(0);
}).catch(err => {
  console.error('\n❌ Test suite error:', err);
  process.exit(1);
});
