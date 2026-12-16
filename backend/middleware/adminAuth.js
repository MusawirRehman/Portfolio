import crypto from 'crypto';
import { promisify } from 'util';
import Admin from '../models/Admin.js';
import { getDbStatus } from '../config/db.js';

const scrypt = promisify(crypto.scrypt);
export const MIN_ADMIN_PASSWORD_LENGTH = 12;
const SESSION_DURATION_SECONDS = 8 * 60 * 60;

export const getAdminUsername = () => (process.env.ADMIN_USERNAME || 'portfolio-admin').trim().toLowerCase();

export const getConfiguredAdminPassword = () => {
  const password = process.env.ADMIN_PASSWORD || '';
  return password.length >= MIN_ADMIN_PASSWORD_LENGTH ? password : '';
};

export const isAdminSessionConfigured = () => (process.env.ADMIN_SESSION_SECRET || '').length >= 32;

export const hashAdminPassword = async (password) => {
  if (typeof password !== 'string' || password.length < MIN_ADMIN_PASSWORD_LENGTH) {
    throw new Error(`Admin password must be at least ${MIN_ADMIN_PASSWORD_LENGTH} characters.`);
  }

  const salt = crypto.randomBytes(16);
  const derivedKey = await scrypt(password, salt, 64);
  return `scrypt$${salt.toString('base64url')}$${derivedKey.toString('base64url')}`;
};

export const verifyAdminPasswordHash = async (password, passwordHash) => {
  if (typeof password !== 'string' || typeof passwordHash !== 'string') return false;
  const [algorithm, encodedSalt, encodedHash, ...extra] = passwordHash.split('$');
  if (algorithm !== 'scrypt' || !encodedSalt || !encodedHash || extra.length > 0) return false;

  const salt = Buffer.from(encodedSalt, 'base64url');
  const expectedHash = Buffer.from(encodedHash, 'base64url');
  if (salt.length !== 16 || expectedHash.length !== 64) return false;

  const actualHash = await scrypt(password, salt, expectedHash.length);
  return crypto.timingSafeEqual(actualHash, expectedHash);
};

export const verifyAdminPassword = async (providedPassword) => {
  if (typeof providedPassword !== 'string' || !providedPassword) return false;

  if (getDbStatus()) {
    const admin = await Admin.findOne({
      username: getAdminUsername(),
      role: 'admin',
      isActive: true,
    }).select('+passwordHash');

    return admin ? verifyAdminPasswordHash(providedPassword, admin.passwordHash) : false;
  }

  const configuredPassword = getConfiguredAdminPassword();
  if (!configuredPassword) return false;
  const provided = Buffer.from(providedPassword);
  const expected = Buffer.from(configuredPassword);
  return provided.length === expected.length && crypto.timingSafeEqual(provided, expected);
};

export const createAdminSession = (username = getAdminUsername()) => {
  const secret = process.env.ADMIN_SESSION_SECRET || '';
  if (secret.length < 32) return null;

  const payload = Buffer.from(JSON.stringify({
    sub: username,
    exp: Math.floor(Date.now() / 1000) + SESSION_DURATION_SECONDS,
  })).toString('base64url');
  const signature = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${signature}`;
};

export const isValidAdminSession = (token) => {
  if (typeof token !== 'string' || !isAdminSessionConfigured()) return false;
  const [payload, signature, ...extra] = token.split('.');
  if (!payload || !signature || extra.length > 0) return false;

  const expectedSignature = crypto.createHmac('sha256', process.env.ADMIN_SESSION_SECRET).update(payload).digest();
  const providedSignature = Buffer.from(signature, 'base64url');
  if (
    providedSignature.length !== expectedSignature.length ||
    !crypto.timingSafeEqual(providedSignature, expectedSignature)
  ) {
    return false;
  }

  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return data.sub === getAdminUsername() && Number.isInteger(data.exp) && data.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
};

export const requireAdmin = (req, res, next) => {
  if (!isAdminSessionConfigured()) {
    return res.status(503).json({
      success: false,
      message: 'Admin access is unavailable until ADMIN_SESSION_SECRET is configured.',
    });
  }

  const bearerHeader = req.headers.authorization || '';
  const token = bearerHeader.startsWith('Bearer ') ? bearerHeader.slice(7).trim() : '';

  if (!isValidAdminSession(token)) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: Admin access is required for this action.',
    });
  }

  next();
};
