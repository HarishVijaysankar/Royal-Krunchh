const rateLimit = require('express-rate-limit');

// General API rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300, // Limit each IP to 300 requests per 15 minutes
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes',
    errors: ['Rate limit exceeded'],
  },
});

// Enquiry limiter for bulk orders & contact forms to prevent spam
const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20, // Max 20 submissions per 15 minutes per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many submissions from this IP, please wait a few minutes before trying again',
    errors: ['Submission rate limit reached'],
  },
});

// Auth limiter for login attempts
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15, // Max 15 login attempts per 15 minutes
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many login attempts, please try again after 15 minutes',
    errors: ['Too many login attempts'],
  },
});

module.exports = {
  apiLimiter,
  enquiryLimiter,
  authLimiter,
};
