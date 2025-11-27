const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
require('dotenv').config();

async function seedAdmin() {
  try {
    const dbUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/NyayaMitra';
    await mongoose.connect(dbUri);
    console.log('✓ Connected to MongoDB');

    const adminEmail = 'admin@nyayamitra.com';
    const adminPassword = 'Admin@12345';

    const existingAdmin = await User.findOne({ email: adminEmail, role: 'admin' });
    if (existingAdmin) {
      console.log('✓ Admin account already exists');
      console.log(`Email: ${adminEmail}`);
      console.log('Password: (unchanged)');
      await mongoose.disconnect();
      return;
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    const admin = new User({
      name: 'Admin',
      email: adminEmail,
      password: hashedPassword,
      role: 'admin',
      language: 'en',
      verified: true,
      location: 'India',
    });

    await admin.save();
    console.log('✓ Admin account created successfully!');
    console.log('\n📧 Admin Credentials:');
    console.log(`Email: ${adminEmail}`);
    console.log(`Password: ${adminPassword}`);
    console.log('\n⚠️  Change password after first login!');
    
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding admin:', error.message);
    process.exit(1);
  }
}

seedAdmin();
