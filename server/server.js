import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

import authRoutes from './src/routes/authRoutes.js';
import productRoutes from './src/routes/productRoutes.js';
import categoryRoutes from './src/routes/categoryRoutes.js';
import orderRoutes from './src/routes/orderRoutes.js';
import analyticsRoutes from './src/routes/analyticsRoutes.js';

import Product from './src/models/Product.js';
import Category from './src/models/Category.js';
import User from './src/models/User.js';
import { initialProducts, initialCategories, store } from './src/utils/inMemoryStore.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let isMongoConnected = false;

// Connect to MongoDB if available
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/thrinex_ecommerce';

mongoose
  .connect(MONGO_URI, { serverSelectionTimeoutMS: 3000 })
  .then(async () => {
    isMongoConnected = true;
    console.log('✅ Connected to MongoDB Database');

    // Auto-seed MongoDB if empty
    try {
      const prodCount = await Product.countDocuments();
      if (prodCount === 0) {
        console.log('🌱 Seeding initial MongoDB products...');
        const mongoProds = initialProducts.map(({ _id, ...rest }) => rest);
        await Product.insertMany(mongoProds);
      }

      const catCount = await Category.countDocuments();
      if (catCount === 0) {
        console.log('🌱 Seeding initial MongoDB categories...');
        const mongoCats = initialCategories.map(({ _id, ...rest }) => rest);
        await Category.insertMany(mongoCats);
      }

      const adminExists = await User.findOne({ email: 'admin@store.com' });
      if (!adminExists) {
        console.log('🌱 Creating default Admin account (admin@store.com)...');
        const hashedAdminPassword = await bcrypt.hash('password123', 10);
        await User.create({
          name: 'System Admin',
          email: 'admin@store.com',
          password: hashedAdminPassword,
          role: 'admin',
          address: '100 Tech Plaza, Silicon Valley, CA 94025',
          phone: '+1 (555) 019-2831',
          profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
        });
      }

      const customerExists = await User.findOne({ email: 'user@store.com' });
      if (!customerExists) {
        console.log('🌱 Creating default Customer account (user@store.com)...');
        const hashedUserPassword = await bcrypt.hash('password123', 10);
        await User.create({
          name: 'Alex Johnson',
          email: 'user@store.com',
          password: hashedUserPassword,
          role: 'customer',
          address: '742 Evergreen Terrace, Springfield, OR 97477',
          phone: '+1 (555) 432-1098',
          profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
        });
      }

      console.log('🌱 Mongo Seed Complete!');
    } catch (e) {
      console.log('Seed error:', e.message);
    }
  })
  .catch(() => {
    isMongoConnected = false;
    console.log('⚡ MongoDB not detected locally - Seamless In-Memory Storage Active.');
  });

// Attach mongo status middleware
app.use((req, res, next) => {
  req.isMongoConnected = isMongoConnected;
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/analytics', analyticsRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    database: isMongoConnected ? 'MongoDB' : 'In-Memory Store (Fallback Active)',
    timestamp: new Date(),
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Thrinex E-Commerce API Server running on port ${PORT}`);
});
