import jwt from 'jsonwebtoken';
import { User } from '../models/User.model.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { successResponse } from '../utils/apiResponse.js';
import { AppError } from '../utils/AppError.js';
import { logger } from '../utils/logger.js';

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

const signAccessToken = (id) =>
  jwt.sign({ id }, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES || '15m',
  });

const signRefreshToken = (id) =>
  jwt.sign({ id }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES || '7d',
  });

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, isActive: true }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError('Invalid email or password', 401);
  }

  const accessToken  = signAccessToken(user._id);
  const refreshToken = signRefreshToken(user._id);

  res.cookie('refresh_token', refreshToken, COOKIE_OPTIONS);

  // Update lastLogin
  await User.findByIdAndUpdate(user._id, { lastLogin: new Date() });

  logger.info('User logged in', { userId: user._id, role: user.role });

  res.json(
    successResponse('Login successful', {
      accessToken,
      user: {
        _id:   user._id,
        name:  user.name,
        email: user.email,
        role:  user.role,
      },
    })
  );
});

export const refresh = asyncHandler(async (req, res) => {
  const token = req.cookies?.refresh_token;
  if (!token) throw new AppError('No refresh token', 401);

  const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  const user = await User.findById(decoded.id).select('_id isActive');
  if (!user || !user.isActive) throw new AppError('User not found', 401);

  const accessToken = signAccessToken(user._id);
  res.json(successResponse('Token refreshed', { accessToken }));
});

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie('refresh_token', { ...COOKIE_OPTIONS, maxAge: 0 });
  res.json(successResponse('Logged out'));
});
