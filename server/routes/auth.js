import express from 'express';
import jwt from 'jsonwebtoken';
import { db } from '../db.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'textile_b2b_secret_key_2026';

// Check Email
router.post('/check-email', (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required' });
    
    const existing = db.findOne('users', u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }
    res.json({ available: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to check email' });
  }
});

// Register User
router.post('/register', (req, res) => {
  try {
    const { name, email, password, role, businessName, businessType, contact, address, categories, preferredFabrics, typicalQuantity, budgetRange } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    const existing = db.findOne('users', u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    const newUserPayload = {
      name,
      email: email.toLowerCase(),
      password, // In real app use bcrypt
      role: role || 'buyer',
      contact: contact || '',
      address: address || '',
      categories: categories || [],
      preferredFabrics: preferredFabrics || [],
      typicalQuantity: typicalQuantity || '100-500 meters',
      budgetRange: budgetRange || '$1,000 - $10,000'
    };

    if (role === 'supplier') {
      newUserPayload.businessName = businessName || `${name}'s Enterprise`;
      newUserPayload.businessType = businessType || 'Fabric Supplier';
    }

    const newUser = db.insert('users', newUserPayload);

    const token = jwt.sign({ id: newUser.id, role: newUser.role, email: newUser.email }, JWT_SECRET, { expiresIn: '7d' });

    const { password: _, ...userWithoutPassword } = newUser;
    res.json({ token, user: userWithoutPassword });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login User
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = db.findOne('users', u => u.email.toLowerCase() === email.toLowerCase());
    if (!user || user.password !== password) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

    const { password: _, ...userWithoutPassword } = user;
    res.json({ token, user: userWithoutPassword });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Get Current User Profile
router.get('/me', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = db.findOne('users', u => u.id === decoded.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    const { password: _, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword });
  } catch (err) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
});

// Update Current User Profile
router.put('/profile', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const existing = db.findOne('users', u => u.id === decoded.id);
    if (!existing) {
      return res.status(404).json({ error: 'User not found' });
    }

    const { id, role, password, ...updatedFields } = req.body;
    
    db.update('users', u => u.id === decoded.id, updatedFields);
    
    const updatedUser = db.findOne('users', u => u.id === decoded.id);
    const { password: _, ...userWithoutPassword } = updatedUser;
    res.json({ user: userWithoutPassword });
  } catch (err) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
});

// GET all users — admin panel
router.get('/users', (req, res) => {
  try {
    const users = db.read('users');
    // Strip passwords
    const safe = users.map(({ password: _, ...u }) => u);
    res.json(safe);
  } catch (err) {
    console.error('Get users error:', err);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// DELETE a user — admin panel
router.delete('/users/:id', (req, res) => {
  try {
    db.delete('users', u => u.id === req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

export default router;
