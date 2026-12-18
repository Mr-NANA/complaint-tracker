// Seed script for creating the initial administrator account
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const mongoose = require('mongoose');
const User = require('../models/userModel');

const seedAdmin = async () => {
  try {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is not configured');
    }
    if (!email || !password) {
      throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD are required');
    }
    if (password.length < 6) {
      throw new Error('ADMIN_PASSWORD must be at least 6 characters');
    }

    await mongoose.connect(process.env.MONGO_URI);

    const normalizedEmail = email.trim().toLowerCase();
    const existingAdmin = await User.findOne({ email: normalizedEmail, role: 'admin' });
    if (existingAdmin) {
      console.log(`Admin already exists: ${normalizedEmail}`);
      return;
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      existingUser.role = 'admin';
      existingUser.password = password;
      await existingUser.save();
      console.log(`Existing user promoted to admin: ${normalizedEmail}`);
      return;
    }

    await User.create({
      name: 'Administrator',
      email: normalizedEmail,
      password,
      role: 'admin'
    });
    console.log(`Admin account created: ${normalizedEmail}`);
  } catch (err) {
    console.error(`Admin seed failed: ${err.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedAdmin();