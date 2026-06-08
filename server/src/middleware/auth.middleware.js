import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { User } from '../models/User.model.js';

/** Verify Bearer access token and attach req.user */
export const verifyToken = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    throw new AppError('No token provided', 401);
  }

  const token = authHeader.split(' ')[1];
  const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

  const user = await User.findById(decoded.id).select('-password').lean();
  if (!user || !user.isActive) {
    throw new AppError('User not found or inactive', 401);
  }

  req.user = user;
  next();
});

/**
 * Require specific role(s) — must be used after verifyToken.
 * @param {...string} roles
 */
export const requireRole = (...roles) =>
  (req, res, next) => {
    if (!req.user) return next(new AppError('Not authenticated', 401));
    if (!roles.includes(req.user.role)) {
      return next(new AppError('Insufficient permissions', 403));
    }
    next();
  };

/** Shorthand guards */
export const adminOnly  = requireRole('superadmin', 'admin');
export const editorUp   = requireRole('superadmin', 'admin', 'editor');
export const superAdmin = requireRole('superadmin');
