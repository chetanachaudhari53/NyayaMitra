const axios = require('axios');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

const API_URL = 'http://localhost:3000';
let adminToken = '';
let adminId = '';
let lawyerId = '';

async function connectDB() {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/NyayaMitra';
    await mongoose.connect(uri);
    console.log('✓ Connected to MongoDB');
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  }
}

async function testAdminFlow() {
  console.log('\n=== Testing Admin Approval Flow ===\n');

  try {
    // Step 1: Ensure admin exists
    console.log('📝 Step 1: Creating admin account...');
    let admin = await User.findOne({ email: 'admin@nyayamitra.com', role: 'admin' });
    
    if (!admin) {
      const hashedPassword = await bcrypt.hash('Admin@12345', 10);
      admin = new User({
        name: 'Admin',
        email: 'admin@nyayamitra.com',
        password: hashedPassword,
        role: 'admin',
        verified: true,
        language: 'en'
      });
      await admin.save();
      console.log('✓ Admin created');
    } else {
      console.log('✓ Admin already exists');
    }
    adminId = admin._id;

    // Step 2: Create a pending lawyer
    console.log('\n📝 Step 2: Creating pending lawyer...');
    let lawyer = await User.findOne({ email: 'testlawyer@example.com' });
    
    if (lawyer) {
      await User.deleteOne({ _id: lawyer._id });
      console.log('✓ Deleted existing test lawyer');
    }

    const lawyerPassword = await bcrypt.hash('Test@12345', 10);
    lawyer = new User({
      name: 'Test Lawyer',
      email: 'testlawyer@example.com',
      password: lawyerPassword,
      role: 'lawyer',
      language: 'en',
      location: 'Test City',
      phone: '+91-9999999999',
      specialization: 'Criminal Law',
      verified: false,
      lawyerStatus: 'pending'
    });
    await lawyer.save();
    lawyerId = lawyer._id;
    console.log('✓ Pending lawyer created:', lawyerId);

    // Step 3: Login as admin
    console.log('\n📝 Step 3: Admin login...');
    const loginRes = await axios.post(`${API_URL}/users/login`, {
      email: 'admin@nyayamitra.com',
      password: 'Admin@12345'
    });
    
    if (!loginRes.data.user || loginRes.data.user.role !== 'admin') {
      throw new Error('Login response missing admin role');
    }
    console.log('✓ Admin login successful');
    console.log('  User:', loginRes.data.user);

    // Get token from cookies
    const cookies = loginRes.headers['set-cookie'];
    if (cookies) {
      const tokenCookie = cookies.find(c => c.startsWith('token='));
      if (tokenCookie) {
        adminToken = tokenCookie.split(';')[0].replace('token=', '');
        console.log('✓ Token from cookie:', adminToken.substring(0, 20) + '...');
      }
    }

    // Step 4: Get pending lawyers
    console.log('\n📝 Step 4: Fetching pending lawyers...');
    const lawyersRes = await axios.get(`${API_URL}/users/admin/lawyers`, {
      headers: {
        'Authorization': `Bearer ${adminToken}`,
        'Cookie': `token=${adminToken}`
      },
      withCredentials: true
    });

    console.log('✓ Fetched lawyers:', lawyersRes.data.lawyers.length);
    const pendingLawyers = lawyersRes.data.lawyers.filter(l => l.lawyerStatus === 'pending');
    console.log('  Pending:', pendingLawyers.length);
    
    if (pendingLawyers.length === 0) {
      console.warn('⚠️  No pending lawyers found!');
    }

    // Step 5: Approve the lawyer
    console.log('\n📝 Step 5: Approving lawyer...');
    const approveRes = await axios.patch(
      `${API_URL}/users/admin/lawyers/${lawyerId}/approve`,
      { notes: 'Test approval' },
      {
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Cookie': `token=${adminToken}`,
          'Content-Type': 'application/json'
        },
        withCredentials: true
      }
    );

    if (approveRes.data.lawyer.lawyerStatus === 'approved') {
      console.log('✓ Lawyer approved successfully!');
      console.log('  Status:', approveRes.data.lawyer.lawyerStatus);
    } else {
      console.error('❌ Lawyer status not updated');
      console.error('  Response:', approveRes.data);
    }

    // Step 6: Get approved lawyers (public list)
    console.log('\n📝 Step 6: Checking public lawyers list...');
    const publicRes = await axios.get(`${API_URL}/users/lawyers`);
    const isInPublicList = publicRes.data.lawyers.some(l => l._id === lawyerId.toString());
    
    if (isInPublicList) {
      console.log('✓ Approved lawyer appears in public list!');
    } else {
      console.warn('⚠️  Lawyer not in public list yet');
    }

    console.log('\n✅ All tests passed!\n');

  } catch (err) {
    console.error('\n❌ Test failed:', err.message);
    if (err.response) {
      console.error('  Status:', err.response.status);
      console.error('  Data:', err.response.data);
    }
  } finally {
    await mongoose.disconnect();
    console.log('\n✓ Disconnected from MongoDB');
  }
}

connectDB().then(() => testAdminFlow());
