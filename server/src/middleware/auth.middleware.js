import jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET;

export function requireAuth(req, res, next) {
  if (!secret) {
    return res.status(500).json({ message: 'Server missing JWT_SECRET' });
  }

  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  try {
    const payload = jwt.verify(token, secret);
    req.userId = payload.sub;
    req.userRole = payload.role;
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

export function requireAdmin(req, res, next) {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ message: 'Admin only' });
  }
  next();
}
