import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Profile from '../models/Profile.js';
import Contact from '../models/Contact.js';
import { initialProfile, initialSkills, initialProjects } from './seedData.js';

dotenv.config();

const seedDatabase = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio_db';

  try {
    console.log(`Connecting to MongoDB at: ${uri}...`);
    await mongoose.connect(uri);
    console.log('✔ Connected to MongoDB for seeding.');

    // Clear existing collections
    console.log('Clearing existing collections...');
    await Project.deleteMany({});
    await Skill.deleteMany({});
    await Profile.deleteMany({});

    // Seed Profile
    console.log('Seeding Profile data...');
    await Profile.create(initialProfile);

    // Seed Skills
    console.log(`Seeding ${initialSkills.length} Skills...`);
    await Skill.insertMany(initialSkills);

    // Seed Projects
    console.log(`Seeding ${initialProjects.length} Projects...`);
    await Project.insertMany(initialProjects);

    console.log('\n\x1b[32m✔ SUCCESS: Database seeded with Full Stack & Agentic AI Portfolio data!\x1b[0m\n');
    process.exit(0);
  } catch (error) {
    console.error('\x1b[31m✖ Failed to seed database:\x1b[0m', error.message);
    console.log('\x1b[33mTip: Make sure your MongoDB service is running, or set MONGODB_URI in server/.env\x1b[0m');
    process.exit(1);
  }
};

seedDatabase();
