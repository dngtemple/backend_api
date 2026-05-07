const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ success: false, message: 'Not authorized, no token' });
    return;
  }

  const token = authHeader.split(' ')[1];

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    res.status(401).json({ success: false, message: 'Not authorized, invalid token' });
    return;
  }

  User.findById(decoded.id)
    .select('-password')
    .then((user) => {
      if (!user) {
        res.status(401).json({ success: false, message: 'User not found' });
        return;
      }
      req.user = user;
      next();
    })
    .catch(() => {
      res.status(500).json({ success: false, message: 'Server error' });
    });
};

module.exports = { protect };
