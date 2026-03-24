import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

export const signAuthToken = (payload: { userId: string; email: string; role: 'BUYER' | 'SELLER' | 'ADMIN' }) =>
  jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
