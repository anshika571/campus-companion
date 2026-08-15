import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/User';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/campus-companion';

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected.');

    // Remove existing users with these emails to avoid duplicates
    await User.deleteMany({ email: { $in: ['admin@college.edu', 'student@college.edu'] } });

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@college.edu',
      password: 'adminpassword123',
      role: 'admin',
      department: 'Administration',
      year: '',
      rollNo: '',
    });

    const student = await User.create({
      name: 'Student User',
      email: 'student@college.edu',
      password: 'studentpassword123',
      role: 'student',
      department: 'Computer Science',
      year: '1st Year',
      rollNo: 'CS2026001',
    });

    console.log('Users created successfully.');
    console.log('Admin:', admin.email);
    console.log('Student:', student.email);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
