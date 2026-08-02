import jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET || 'phantombot_jwt_secret_2024';

export interface JwtPayload {
  userId: string;
  username: string;
  avatar: string | null;
}

export function signToken(payload: JwtPayload): string {
  return jwt.sign(payload, secret, { expiresIn: '7d' });
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, secret) as JwtPayload;
  } catch {
    return null;
  }
}

export function getCookieName(): string {
  return 'phantom_session';
}
