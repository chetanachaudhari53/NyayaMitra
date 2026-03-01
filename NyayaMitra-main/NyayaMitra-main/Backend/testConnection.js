#!/usr/bin/env node
/**
 * Diagnostic script to test NyayaMitra backend + frontend connectivity
 * Usage: node testConnection.js
 */

const axios = require('axios');

const API_URL = 'http://localhost:3000';

async function test() {
  console.log('🧪 NyayaMitra Connection Diagnostic\n');

  // Test 1: Backend health
  console.log('1️⃣  Testing Backend Health...');
  try {
    const healthRes = await axios.get(`${API_URL}/health`);
    console.log('✅ Backend is running');
    console.log(`   Status: ${healthRes.data.status}`);
    console.log(`   Uptime: ${Math.round(healthRes.data.uptime)}s\n`);
  } catch (err) {
    console.error('❌ Backend is NOT running');
    console.error(`   Error: ${err.message}`);
    console.error('   Fix: Run "npm start" in the Backend folder\n');
    process.exit(1);
  }

  // Test 2: Signup
  console.log('2️⃣  Testing User Signup...');
  const testEmail = `test${Date.now()}@example.com`;
  let userId, token;
  try {
    const signupRes = await axios.post(`${API_URL}/users/signup`, {
      name: 'Test User',
      email: testEmail,
      password: 'testpass123',
      role: 'user',
      language: 'en',
      location: 'Test City',
    });
    console.log('✅ Signup successful\n');
  } catch (err) {
    console.error('❌ Signup failed');
    console.error(`   Error: ${err.response?.data?.message || err.message}\n`);
    process.exit(1);
  }

  // Test 3: Login
  console.log('3️⃣  Testing User Login...');
  try {
    const loginRes = await axios.post(
      `${API_URL}/users/login`,
      {
        email: testEmail,
        password: 'testpass123',
      },
      { withCredentials: true }
    );
    token = loginRes.data.user?.id;
    userId = loginRes.data.user?.id;
    console.log('✅ Login successful');
    console.log(`   User ID: ${userId}\n`);
  } catch (err) {
    console.error('❌ Login failed');
    console.error(`   Error: ${err.response?.data?.message || err.message}\n`);
    process.exit(1);
  }

  // Test 4: Create chat session
  console.log('4️⃣  Testing Chat Session Creation...');
  let chatId;
  try {
    // Get JWT token first
    const meRes = await axios.get(`${API_URL}/users/auth/me`, {
      headers: { 'Authorization': `Bearer ${userId}` },
      withCredentials: true,
    });
    console.log('   Got auth token');

    const chatRes = await axios.post(
      `${API_URL}/chat/start`,
      {},
      {
        headers: { 'Authorization': `Bearer ${userId}` },
        withCredentials: true,
      }
    );
    chatId = chatRes.data._id;
    console.log('✅ Chat session created');
    console.log(`   Chat ID: ${chatId}\n`);
  } catch (err) {
    console.error('❌ Chat creation failed');
    console.error(`   Error: ${err.response?.data?.message || err.message}`);
    console.error(`   Status: ${err.response?.status}`);
    console.error(`   Data: ${JSON.stringify(err.response?.data)}\n`);
    process.exit(1);
  }

  // Test 5: Send message
  console.log('5️⃣  Testing Message Send...');
  try {
    const msgRes = await axios.post(
      `${API_URL}/chat/${chatId}/message`,
      {
        text: 'What is the Indian Penal Code?',
        sender: 'user',
        language: 'en',
      },
      {
        headers: { 'Authorization': `Bearer ${userId}` },
        withCredentials: true,
      }
    );
    console.log('✅ Message sent successfully');
    console.log(`   Messages count: ${msgRes.data.messages?.length || 0}\n`);
  } catch (err) {
    console.error('❌ Message send failed');
    console.error(`   Error: ${err.response?.data?.message || err.message}`);
    console.error(`   Status: ${err.response?.status}`);
    console.error(`   Details: ${JSON.stringify(err.response?.data?.error)}\n`);
    process.exit(1);
  }

  console.log('✅ All tests passed! NyayaMitra is working correctly.\n');
  console.log('📝 Next steps:');
  console.log('   1. Open http://localhost:5173 in your browser');
  console.log('   2. Sign up with a new account');
  console.log('   3. Login and start chatting');
}

test().catch(err => {
  console.error('Unexpected error:', err.message);
  process.exit(1);
});
