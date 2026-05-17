import { User } from '../models/User.js';

export async function updateMe(req, res, next) {
  try {
    const fullName =
      typeof req.body.fullName === 'string' ? req.body.fullName.trim() : undefined;

    if (fullName === undefined) {
      return res.status(400).json({ message: 'fullName is required' });
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      { fullName },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user: user.toJSON() });
  } catch (e) {
    next(e);
  }
}

export async function listUsers(_req, res, next) {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({ users: users.map((u) => u.toJSON()) });
  } catch (e) {
    next(e);
  }
}
