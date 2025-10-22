const jwt = require('jsonwebtoken');

module.exports = (roles = []) => {
  // Allow passing a single role string instead of array
  if (typeof roles === 'string') roles = [roles];

  return (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer '))
      return res.status(401).json({ message: 'No token provided' });

    const token = authHeader.split(' ')[1];

    try {
      const decoded = jwt.verify(token, process.env.SECRET);
      req.user = decoded; // { id, role }

      // Role check
      if (roles.length && !roles.includes(req.user.role))
        return res.status(403).json({ message: 'Access denied: insufficient role' });

      next();
    } catch (err) {
      res.status(403).json({ message: 'Invalid or expired token' });
    }
  };
};
