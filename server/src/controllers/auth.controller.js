import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

const secret = () => {
  const s = process.env.JWT_SECRET;
  if (!s) throw Object.assign(new Error('JWT_SECRET not configured'), { status: 500 });
  return s;
};

function signToken(user) {
  return jwt.sign({ sub: user._id.toString(), role: user.role }, secret(), {
    expiresIn: '7d',
  });
}

function validateRegister(body) {
  const errors = [];
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';

  if (!email) errors.push('email is required');
  if (!password) errors.push('password is required');
  else if (password.length < 8) errors.push('password must be at least 8 characters');

  return { email, password, fullName, errors };
}

export async function register(req, res, next) {
  try {
    const { email, password, fullName, errors } = validateRegister(req.body);
    if (errors.length) {
      return res.status(400).json({ message: 'Invalid input', errors });
    }

    const passwordHash = await User.hashPassword(password);
    const user = await User.create({ email, passwordHash, fullName });
    const token = signToken(user);
    res.status(201).json({ user: user.toJSON(), token });
  } catch (e) {
    next(e);
  }
}

export async function login(req, res, next) {
  try {
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body.password === 'string' ? req.body.password : '';

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email }).select('+passwordHash');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = signToken(user);
    res.json({ user: user.toJSON(), token });
  } catch (e) {
    next(e);
  }
}

export async function me(req, res, next) {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ user: user.toJSON() });
  } catch (e) {
    next(e);
  }
}
