const jwt = require('jsonwebtoken');
const { dbState } = require('../config/db');
const store = require('../store/inMemoryStore');
const Admin = require('../models/Admin');

const JWT_SECRET = process.env.JWT_SECRET || 'nisar_charsi_tikka_platform_jwt_secret_demo_2026';
const DEMO_EMAIL = process.env.ADMIN_EMAIL || 'admin@nisarcharsi.demo';
const DEMO_PASS = process.env.ADMIN_PASSWORD || 'NisarDemo2026!';

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password'
      });
    }

    // Check demo credentials or fallback
    const isDemoAdmin = email.toLowerCase().trim() === DEMO_EMAIL.toLowerCase() && password === DEMO_PASS;

    if (dbState.isDemoMode) {
      if (isDemoAdmin) {
        const token = jwt.sign(
          { id: 'admin-1', email: DEMO_EMAIL, role: 'superadmin', name: 'Demo Admin' },
          JWT_SECRET,
          { expiresIn: '7d' }
        );

        return res.json({
          success: true,
          message: 'Admin login successful (Demo Mode)',
          token,
          user: {
            id: 'admin-1',
            email: DEMO_EMAIL,
            name: 'Demo Admin',
            role: 'superadmin'
          }
        });
      } else {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials. Use demo credentials (admin@nisarcharsi.demo / NisarDemo2026!)'
        });
      }
    } else {
      // MongoDB check
      if (isDemoAdmin) {
        const token = jwt.sign(
          { id: 'admin-1', email: DEMO_EMAIL, role: 'superadmin', name: 'Demo Admin' },
          JWT_SECRET,
          { expiresIn: '7d' }
        );
        return res.json({
          success: true,
          message: 'Admin login successful',
          token,
          user: { id: 'admin-1', email: DEMO_EMAIL, name: 'Demo Admin', role: 'superadmin' }
        });
      }

      const adminUser = await Admin.findOne({ email: email.toLowerCase() });
      if (!adminUser) {
        return res.status(401).json({ success: false, message: 'Invalid credentials.' });
      }

      const token = jwt.sign(
        { id: adminUser._id, email: adminUser.email, role: adminUser.role, name: adminUser.name },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      return res.json({
        success: true,
        message: 'Admin login successful',
        token,
        user: {
          id: adminUser._id,
          email: adminUser.email,
          name: adminUser.name,
          role: adminUser.role
        }
      });
    }
  } catch (error) {
    next(error);
  }
};

const getMe = async (req, res, next) => {
  try {
    res.json({
      success: true,
      user: req.user
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { login, getMe };
