import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import Admin from '../models/Admin.js';
import { hashAdminPassword, MIN_ADMIN_PASSWORD_LENGTH } from '../middleware/adminAuth.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const main = async () => {
  const username = (process.env.ADMIN_USERNAME || 'portfolio-admin').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio_db';

  if (!password || password.length < MIN_ADMIN_PASSWORD_LENGTH) {
    throw new Error(`Set ADMIN_PASSWORD to a unique password of at least ${MIN_ADMIN_PASSWORD_LENGTH} characters in backend/.env.`);
  }
  if (!/^[a-z0-9._-]{3,64}$/.test(username)) {
    throw new Error('ADMIN_USERNAME must be 3-64 characters and use letters, numbers, dots, underscores, or hyphens.');
  }

  await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
  const passwordHash = await hashAdminPassword(password);

  await Admin.findOneAndUpdate(
    { username },
    { $set: { passwordHash, role: 'admin', isActive: true } },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
  );
  console.log(`Admin account "${username}" saved to the admins collection. The password is stored as a hash.`);
};

main()
  .catch((error) => {
    console.error('Failed to create admin account:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });
