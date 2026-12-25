const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const { apiLimiter } = require('./middleware/rateLimiter');

// Load environment variables
dotenv.config();

const app = express();
app.set('trust proxy', 1); // Render/Netlify-style reverse proxies (rate limiting)

// Security HTTP headers
app.use(helmet());

// CORS configuration
const configuredClientUrls = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(',').map((url) => url.trim().replace(/\/$/, ''))
  : [];

const allowedOrigins = [
  ...configuredClientUrls,
  'https://royalkrunchh.in',
  'https://www.royalkrunchh.in',
  'http://localhost:5173',
  'http://localhost:3000',
  'http://127.0.0.1:5173',
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps, curl, server-to-server)
      if (!origin) return callback(null, true);

      const isAllowed =
        allowedOrigins.indexOf(origin) !== -1 ||
        process.env.NODE_ENV === 'development' ||
        /^https:\/\/(deploy-preview-\d+--)?royalkrunchh\.netlify\.app$/.test(origin); // This site + its deploy previews only

      if (isAllowed) {
        callback(null, true);
      } else {
        console.warn(`[CORS] Request blocked from origin: ${origin}`);
        const corsError = new Error('Origin not allowed by CORS'); corsError.statusCode = 403; callback(corsError);
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Apply general rate limiting
app.use('/api/', apiLimiter);

// Mount API routes
app.use('/api', require('./routes/healthRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/bulk-orders', require('./routes/bulkOrderRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));
app.use('/api/faqs', require('./routes/faqRoutes'));
app.use('/api/blogs', require('./routes/blogRoutes'));

// 404 handler for undefined API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint not found: ${req.method} ${req.originalUrl}`,
    errors: ['Endpoint not found'],
  });
});

// Root route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to Royal Krunchh API Server',
    status: 'Operational',
  });
});

// Centralized error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const HOST = '0.0.0.0';

if (require.main === module) {
  connectDB().then(async () => {
    if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
      const bcrypt = require('bcryptjs');
      const Admin = require('./models/Admin');
      const email = process.env.ADMIN_EMAIL.toLowerCase().trim();
      const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD, await bcrypt.genSalt(10));
      await Admin.findOneAndUpdate({ email }, { name: 'Royal Krunchh Admin', email, password: hash, role: 'admin' }, { upsert: true });
      console.log('Admin updated:', email);
    }
  }).catch(e => console.error('Admin update failed:', e.message));
  app.listen(PORT, HOST, () => {
  console.log(`===============================================`);
  console.log(`Royal Krunchh Backend API Server`);
  console.log(`Host: ${HOST}`);
  console.log(`Port: ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Client URL: ${process.env.CLIENT_URL || 'http://localhost:5173'}`);
  console.log(`===============================================`);
  });
}

module.exports = app;

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error(`[UnhandledRejection]: ${err.message}`);
  // In production, we might want to server.close() and exit
});
