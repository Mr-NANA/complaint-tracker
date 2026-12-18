// middleware/authMiddleware.js
// Protects admin routes by verifying JWT (placeholder to be implemented later)
const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (!token) {
    return res.status(401).json({ success: false, middleware: 'No token provided' });
  }
  next();
};

module.exports = { protect };