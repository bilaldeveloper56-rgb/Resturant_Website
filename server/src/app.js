const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const settingsRoutes = require('./routes/settingsRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const menuRoutes = require('./routes/menuRoutes');
const enquiryRoutes = require('./routes/enquiryRoutes');
const galleryRoutes = require('./routes/galleryRoutes');

const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const { dbState } = require('./config/db');

const app = express();

// Allowed Origins for CORS (Supporting Vercel, Localhost, Custom Domains)
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'http://127.0.0.1:5173',
  process.env.CLIENT_URL,
  process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null
].filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (e.g. mobile apps, curl, server-to-server)
    if (!origin) return callback(null, true);
    
    // Allow all vercel.app deployments, localhost, and configured client URL
    if (origin.endsWith('.vercel.app') || allowedOrigins.includes(origin) || origin.includes('localhost') || origin.includes('127.0.0.1')) {
      return callback(null, true);
    }
    
    // Fallback allow for general demo
    return callback(null, true);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  optionsSuccessStatus: 200
};

// Global CORS Middleware (handles all preflight and actual requests in Express 5)
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root Route - Health and API Index for Render, Vercel & Up-time monitors
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    service: 'Nisar Charsi Tikka Restaurant Backend API',
    version: '1.0.0',
    databaseMode: dbState.isDemoMode ? 'in-memory-demo' : 'mongodb',
    databaseConnected: dbState.isConnected,
    healthCheck: '/api/health',
    endpoints: {
      health: '/api/health',
      settings: '/api/settings',
      menu: '/api/menu',
      categories: '/api/categories',
      gallery: '/api/gallery',
      enquiries: '/api/enquiries',
      auth: '/api/auth'
    },
    timestamp: new Date().toISOString()
  });
});

// Dedicated Health / Status check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    platform: 'Nisar Charsi Tikka Restaurant Platform Concept Demo',
    databaseMode: dbState.isDemoMode ? 'in-memory-demo' : 'mongodb',
    databaseConnected: dbState.isConnected,
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/gallery', galleryRoutes);

// Error handlers
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
