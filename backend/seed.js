const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const User = require('./src/models/User');

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Check if admin already exists
    const adminExists = await User.findOne({ email: 'admin@example.com' });
    
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('password123', 10);
      
      await User.create({
        username: 'admin',
        email: 'admin@example.com',
        password: hashedPassword,
        role: 'admin'
      });
      
      console.log('Admin user created successfully!');
      console.log('Email: admin@example.com');
      console.log('Password: password123');
    } else {
      console.log('Admin user already exists');
    }
    
    // Create a regular user
    const userExists = await User.findOne({ email: 'user@example.com' });
    
    if (!userExists) {
      const hashedPassword = await bcrypt.hash('password123', 10);
      
      await User.create({
        username: 'user',
        email: 'user@example.com',
        password: hashedPassword,
        role: 'user'
      });
      
      console.log('Regular user created successfully!');
      console.log('Email: user@example.com');
      console.log('Password: password123');
    } else {
      console.log('Regular user already exists');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedAdmin();