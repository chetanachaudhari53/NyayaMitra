const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

const lawyersData = [
  {
    name: 'Disha Sonar',
    email: 'priya.sharma@law.com',
    password: 'password123',
    role: 'lawyer',
    location: 'Delhi',
    specialization: 'Family',
    phone: '+91-9876543210',
    experience: 12,
    casesResolved: 350,
    rating: 98,
  },
  {
    name: 'Chetana Chaudhari',
    email: 'rajesh.kumar@law.com',
    password: 'password123',
    role: 'lawyer',
    location: 'Mumbai',
    specialization: 'Criminal',
    phone: '+91-9876543211',
    experience: 15,
    casesResolved: 450,
    rating: 97,
  },
  {
    name: 'Abhilasha Takale',
    email: 'anjali.desai@law.com',
    password: 'password123',
    role: 'lawyer',
    location: 'Bangalore',
    specialization: 'Property',
    phone: '+91-9876543212',
    experience: 10,
    casesResolved: 280,
    rating: 96,
  },
  {
    name: 'Vikram Singh',
    email: 'vikram.singh@law.com',
    password: 'password123',
    role: 'lawyer',
    location: 'Pune',
    specialization: 'Tax',
    phone: '+91-9876543213',
    experience: 18,
    casesResolved: 520,
    rating: 99,
  },
  {
    name: 'Neha Patel',
    email: 'neha.patel@law.com',
    password: 'password123',
    role: 'lawyer',
    location: 'Ahmedabad',
    specialization: 'Labor',
    phone: '+91-9876543214',
    experience: 8,
    casesResolved: 200,
    rating: 95,
  },
  {
    name: 'Arun Patil',
    email: 'arun.nair@law.com',
    password: 'password123',
    role: 'lawyer',
    location: 'Chennai',
    specialization: 'Cyber',
    phone: '+91-9876543215',
    experience: 7,
    casesResolved: 150,
    rating: 94,
  },
];

async function seedLawyers() {
  try {
    const dbUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/NyayaMitra';
    await mongoose.connect(dbUri);
    console.log('Connected to MongoDB');

    for (const lawyerData of lawyersData) {
      const existingLawyer = await User.findOne({ email: lawyerData.email });
      if (existingLawyer) {
        console.log(`Lawyer ${lawyerData.name} already exists, skipping...`);
        continue;
      }

      const hashedPassword = await bcrypt.hash(lawyerData.password, 10);
      const lawyer = new User({
        ...lawyerData,
        password: hashedPassword,
        verified: true,
        lawyerStatus: 'approved',
        approvedAt: new Date(),
      });
      await lawyer.save();
      console.log(`✓ Added lawyer: ${lawyerData.name}`);
    }

    console.log('✓ Seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding lawyers:', error);
    process.exit(1);
  }
}

seedLawyers();
