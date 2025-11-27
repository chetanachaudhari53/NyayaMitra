const mongoose = require('mongoose');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function run() {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/NyayaMitra';
    if (!uri) {
      console.error('❌ Missing MONGODB_URI in .env');
      process.exit(1);
    }
    await mongoose.connect(uri);
    console.log('✓ Connected to MongoDB');

    const plainPassword = 'Lawyer@12345';
    const hashed = await bcrypt.hash(plainPassword, 10);

    const lawyers = [
      {
        name: 'Disha Sonar',
        email: 'disha@example.com',
        password: hashed,
        role: 'lawyer',
        language: 'en',
        location: 'Delhi',
        phone: '+91-9876543210',
        specialization: 'Family Law',
        experience: 12,
        casesResolved: 350,
        rating: 98,
        verified: true,
        lawyerStatus: 'approved',
        approvedAt: new Date(),
      },
      {
        name: 'Chetana Chaudhari',
        email: 'chetana@example.com',
        password: hashed,
        role: 'lawyer',
        language: 'mr',
        location: 'Nagpur',
        phone: '+91-9876543211',
        specialization: 'Criminal Law',
        experience: 15,
        casesResolved: 450,
        rating: 97,
        verified: true,
        lawyerStatus: 'approved',
        approvedAt: new Date(),
      },
      {
        name: 'Abhilasha Takale',
        email: 'abhilasha@example.com',
        password: hashed,
        role: 'lawyer',
        language: 'hi',
        location: 'Pune',
        phone: '+91-9876543212',
        specialization: 'Property Law',
        experience: 10,
        casesResolved: 280,
        rating: 96,
        verified: true,
        lawyerStatus: 'approved',
        approvedAt: new Date(),
      },
    ];

    const existingCount = await User.countDocuments({ role: 'lawyer' });
    if (existingCount > 0) {
      console.log(`ℹ️  ${existingCount} lawyer(s) already exist. Skipping seeding.`);
    } else {
      await User.insertMany(lawyers);
      console.log('✓ Seeded 3 approved lawyers');
      console.log(`Password for all lawyers: ${plainPassword}`);
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

run();
