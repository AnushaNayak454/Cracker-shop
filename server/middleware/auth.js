import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import asyncHandler from './asyncHandler.js';

/**
 * Auth guard middleware.
 * Verifies JWT access token from HTTP-only cookie.
 * Attaches user to req.user.
 */
const protect = asyncHandler(async (req, res, next) => {
  let token = req.cookies.accessToken;

  if (!token) {
    const error = new Error('Not authorized — no token provided');
    error.statusCode = 401;
    throw error;
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);

    if (!req.user) {
      const error = new Error('User not found');
      error.statusCode = 401;
      throw error;
    }

    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      // Try to refresh using refresh token
      const refreshToken = req.cookies.refreshToken;
      if (!refreshToken) {
        const error = new Error('Not authorized — token expired');
        error.statusCode = 401;
        throw error;
      }

      try {
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
        const user = await User.findById(decoded.id).select('+refreshToken');

        if (!user || user.refreshToken !== refreshToken) {
          const error = new Error('Invalid refresh token');
          error.statusCode = 401;
          throw error;
        }

        // Generate new access token
        const newAccessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
          expiresIn: process.env.JWT_EXPIRE,
        });

        res.cookie('accessToken', newAccessToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          maxAge: 15 * 60 * 1000, // 15 minutes
        });

        req.user = user;
        next();
      } catch (refreshErr) {
        const error = new Error('Not authorized — please log in again');
        error.statusCode = 401;
        throw error;
      }
    } else {
      throw err;
    }
  }
});

export default protect;
