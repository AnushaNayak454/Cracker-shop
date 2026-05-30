/**
 * Admin guard middleware.
 * Must be used AFTER the auth (protect) middleware.
 * Returns 403 if user is not an admin.
 */
const adminGuard = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    const error = new Error('Access denied — admin only');
    error.statusCode = 403;
    throw error;
  }
};

export default adminGuard;
