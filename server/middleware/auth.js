// ─── Auth Middleware ───────────────────────────────────────────────────────
// Protects routes that require login. Emergency page is always public.

const requireLogin = (req, res, next) => {
  if (req.session && req.session.userId) {
    return next();
  }
  // For API requests return 401 JSON
  if (req.path.startsWith('/api/')) {
    return res.status(401).json({
      success: false,
      message: 'Please login to access this resource.',
      redirect: '/login.html',
    });
  }
  // For page requests redirect to login
  return res.redirect('/login.html');
};

module.exports = { requireLogin };
