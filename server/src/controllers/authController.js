import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { JWT_SECRET } from '../middleware/authMiddleware.js';
import { store } from '../utils/inMemoryStore.js';
import User from '../models/User.js';

const generateToken = (id) => {
  return jwt.sign({ id: String(id) }, JWT_SECRET, { expiresIn: '7d' });
};

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanPassword = String(password).trim();
    const userRole = role === 'admin' ? 'admin' : 'customer';

    if (cleanPassword.length < 4) {
      return res.status(400).json({ message: 'Password must be at least 4 characters long' });
    }

    // 1. Handle Mongo DB
    if (req.isMongoConnected) {
      const userExists = await User.findOne({ email: cleanEmail });
      if (userExists) {
        return res.status(400).json({ message: 'An account with this email already exists. Please log in.' });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(cleanPassword, salt);

      const user = await User.create({
        name: cleanName,
        email: cleanEmail,
        password: hashedPassword,
        role: userRole,
        address: '',
        phone: '',
        profileImage: '',
      });

      return res.status(201).json({
        _id: String(user._id),
        name: user.name,
        email: user.email,
        role: user.role,
        address: user.address || '',
        phone: user.phone || '',
        profileImage: user.profileImage || '',
        token: generateToken(user._id),
      });
    } else {
      // 2. Handle In-Memory Store Fallback
      const userExists = store.users.find((u) => u.email.trim().toLowerCase() === cleanEmail);
      if (userExists) {
        return res.status(400).json({ message: 'An account with this email already exists. Please log in.' });
      }

      const hashedPassword = await bcrypt.hash(cleanPassword, 10);
      const newUser = {
        _id: 'usr_' + Date.now(),
        name: cleanName,
        email: cleanEmail,
        password: hashedPassword,
        role: userRole,
        address: '',
        phone: '',
        profileImage: '',
        createdAt: new Date().toISOString(),
      };

      store.users.push(newUser);

      return res.status(201).json({
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        address: newUser.address,
        phone: newUser.phone,
        profileImage: newUser.profileImage,
        token: generateToken(newUser._id),
      });
    }
  } catch (error) {
    console.error('Register error:', error);
    return res.status(500).json({ message: error.message || 'Server error during registration' });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide both email and password' });
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const cleanPassword = String(password).trim();

    let user;
    if (req.isMongoConnected) {
      user = await User.findOne({ email: cleanEmail });
    } else {
      user = store.users.find((u) => u.email.trim().toLowerCase() === cleanEmail);
    }

    if (!user) {
      return res.status(401).json({ message: 'No account found with this email. Please sign up.' });
    }

    const isMatch = await bcrypt.compare(cleanPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Incorrect password. Please try again.' });
    }

    return res.json({
      _id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
      address: user.address || '',
      phone: user.phone || '',
      profileImage: user.profileImage || '',
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: error.message || 'Server error during login' });
  }
};

export const getUserProfile = async (req, res) => {
  if (req.user) {
    const userObj = req.user._doc || req.user;
    const { password, ...userWithoutPass } = userObj;
    return res.json(userWithoutPass);
  }
  return res.status(404).json({ message: 'User not found' });
};

export const updateUserProfile = async (req, res) => {
  try {
    const { name, address, phone, profileImage } = req.body;

    if (req.isMongoConnected) {
      const user = await User.findById(req.user._id);
      if (user) {
        user.name = name ? String(name).trim() : user.name;
        user.address = address !== undefined ? String(address).trim() : user.address;
        user.phone = phone !== undefined ? String(phone).trim() : user.phone;
        user.profileImage = profileImage !== undefined ? String(profileImage).trim() : user.profileImage;
        const updatedUser = await user.save();
        return res.json({
          _id: String(updatedUser._id),
          name: updatedUser.name,
          email: updatedUser.email,
          role: updatedUser.role,
          address: updatedUser.address,
          phone: updatedUser.phone,
          profileImage: updatedUser.profileImage,
        });
      }
    } else {
      const userIndex = store.users.findIndex((u) => String(u._id) === String(req.user._id));
      if (userIndex !== -1) {
        store.users[userIndex].name = name ? String(name).trim() : store.users[userIndex].name;
        store.users[userIndex].address = address !== undefined ? String(address).trim() : store.users[userIndex].address;
        store.users[userIndex].phone = phone !== undefined ? String(phone).trim() : store.users[userIndex].phone;
        store.users[userIndex].profileImage = profileImage !== undefined ? String(profileImage).trim() : store.users[userIndex].profileImage;
        return res.json({
          _id: String(store.users[userIndex]._id),
          name: store.users[userIndex].name,
          email: store.users[userIndex].email,
          role: store.users[userIndex].role,
          address: store.users[userIndex].address,
          phone: store.users[userIndex].phone,
          profileImage: store.users[userIndex].profileImage,
        });
      }
    }
    return res.status(404).json({ message: 'User not found' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    if (req.isMongoConnected) {
      const users = await User.find({}).select('-password');
      return res.json(users);
    } else {
      const sanitized = store.users.map(({ password, ...u }) => u);
      return res.json(sanitized);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
