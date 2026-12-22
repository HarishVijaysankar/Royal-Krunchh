const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      const admin = await Admin.findById(decoded.id).select('-password');
      if (!admin) {
        return res.status(401).json({
          success: false,
          message: 'Not authorized, admin account not found',
        });
      }

      req.user = admin;
      return next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized, token invalid or expired',
      });
    }
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, no token provided',
    });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user && (req.user.role === 'admin' || req.user.role === 'superadmin')) {
    next();
  } else {
    res.status(403).json({
      success: false,
      message: 'Access denied: Requires administrator privileges',
    });
  }
};

// Public lists are open, but ?all=true (admin view incl. inactive/unpublished)
// must require a valid admin token.
const requireAdminIfAll = (req, res, next) => {
  if (req.query.all !== 'true') return next();
  return protect(req, res, () => adminOnly(req, res, next));
};

module.exports = {
  protect,
  adminOnly,
  requireAdminIfAll,
};
