const mongoose = require('mongoose');
const dotenv = require('dotenv');
// Instead of requiring the TS model, let's just make a new simple mongoose schema to insert them
// to avoid any TS compilation issues.
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/campus-companion';
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  department: { type: String },
  year: { type: String },
  rollNo: { type: String },
  avatar: { type: String, default: '' },
}, { timestamps: true });

// Avoid overwriting the model if it already exists
const User = mongoose.models.User || mongoose.model('User', userSchema);

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected.');

    await User.deleteMany({ email: { $in: ['admin@college.edu', 'student@college.edu'] } });

    const adminSalt = await bcrypt.genSalt(10);
    const adminHashedPassword = await bcrypt.hash('adminpassword123', adminSalt);

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@college.edu',
      password: adminHashedPassword,
      role: 'admin',
      department: 'Administration',
      year: '',
      rollNo: '',
    });

    const studentSalt = await bcrypt.genSalt(10);
    const studentHashedPassword = await bcrypt.hash('studentpassword123', studentSalt);

    const student = await User.create({
      name: 'Student User',
      email: 'student@college.edu',
      password: studentHashedPassword,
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
