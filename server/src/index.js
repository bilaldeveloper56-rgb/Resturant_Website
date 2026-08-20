require('dotenv').config();
const http = require('http');
const app = require('./app');
const { connectDB } = require('./config/db');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    
    const server = http.createServer(app);
    server.listen(PORT, () => {
      console.log(`=======================================================`);
      console.log(`🔥 Nisar Charsi Tikka Restaurant Backend Server Online`);
      console.log(`📡 URL: http://localhost:${PORT}`);
      console.log(`⚙️  DATABASE_MODE: ${process.env.DATABASE_MODE || 'demo'}`);
      console.log(`🔐 Demo Admin: ${process.env.ADMIN_EMAIL || 'admin@nisarcharsi.demo'}`);
      console.log(`=======================================================`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
