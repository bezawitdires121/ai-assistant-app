import jwt from 'jsonwebtoken';
import { db } from '../services/db.js';

export const protect = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      error: { message: 'No authentication token provided' },
    });
  }

  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    console.error('[auth] JWT verification failed:', err.name);

    return res.status(401).json({
      error: {
        message:
          err.name === 'TokenExpiredError'
            ? 'Your session has expired. Please log in again.'
            : 'Invalid authentication token. Please log in again.',
      },
    });
  }

  try {
    await db.read();

    const user = db.data.users.find((u) => u._id === decoded.id);

    if (!user) {
      console.error('[auth] User not found for token ID:', decoded.id);

      return res.status(401).json({
        error: { message: 'User not found. Please log in again.' },
      });
    }

    req.user = {
      _id: user._id,
      name: user.name,
      email: user.email,
    };

    next();
  } catch (err) {
    console.error('[auth] Database error:', err.message);
    return res.status(500).json({
      error: { message: 'Authentication service temporarily unavailable.' },
    });
  }
};
