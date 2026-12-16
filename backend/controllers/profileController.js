import Profile from '../models/Profile.js';
import { initialProfile } from '../seed/seedData.js';
import { getDbStatus, waitForDb } from '../config/db.js';

let memoryProfile = { ...initialProfile };

// @desc    Get developer profile details
// @route   GET /api/profile
export const getProfile = async (req, res) => {
  try {
    await waitForDb();
    if (getDbStatus()) {
      let profile = await Profile.findOne();
      if (!profile) {
        profile = await Profile.create(initialProfile);
      }
      return res.status(200).json({
        success: true,
        source: 'mongodb',
        data: profile,
      });
    }

    return res.status(200).json({
      success: true,
      source: 'memory_fallback',
      data: memoryProfile,
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Update developer profile
// @route   PUT /api/profile
export const updateProfile = async (req, res) => {
  try {
    if (getDbStatus()) {
      let profile = await Profile.findOne();
      if (!profile) {
        profile = await Profile.create({ ...initialProfile, ...req.body });
      } else {
        profile = await Profile.findByIdAndUpdate(profile._id, req.body, { new: true });
      }
      return res.status(200).json({ success: true, data: profile });
    }

    memoryProfile = { ...memoryProfile, ...req.body };
    return res.status(200).json({ success: true, data: memoryProfile });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
