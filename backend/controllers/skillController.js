import Skill from '../models/Skill.js';
import { initialSkills } from '../seed/seedData.js';
import { getDbStatus, waitForDb } from '../config/db.js';

let memorySkills = [...initialSkills];

// @desc    Get all skills (grouped by category or flat list)
// @route   GET /api/skills
export const getSkills = async (req, res) => {
  try {
    await waitForDb();
    const { grouped } = req.query;

    let skillsList = [];
    if (getDbStatus()) {
      skillsList = await Skill.find().sort({ order: 1, proficiency: -1 });
    } else {
      skillsList = [...memorySkills];
    }

    if (grouped === 'true') {
      const groupedData = skillsList.reduce((acc, skill) => {
        const cat = skill.category || 'Other';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(skill);
        return acc;
      }, {});

      return res.status(200).json({
        success: true,
        source: getDbStatus() ? 'mongodb' : 'memory_fallback',
        data: groupedData,
      });
    }

    return res.status(200).json({
      success: true,
      source: getDbStatus() ? 'mongodb' : 'memory_fallback',
      count: skillsList.length,
      data: skillsList,
    });
  } catch (error) {
    console.error('[Skills Retrieval Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve skills',
    });
  }
};

// @desc    Add a new skill
// @route   POST /api/skills
export const createSkill = async (req, res) => {
  try {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const { name, category, proficiency, icon, description, isHighlight } = body;
    if (typeof name !== 'string' || !name.trim() || typeof category !== 'string' || !category.trim()) {
      return res.status(400).json({ success: false, message: 'Name and category are required' });
    }

    const allowedCategories = ['Frontend', 'Backend', 'Database & SQL', 'Agentic AI', 'Tools & DevOps'];
    const normalizedName = name.trim();
    const normalizedCategory = category.trim();
    const normalizedProficiency = proficiency === undefined ? 85 : Number(proficiency);
    if (
      normalizedName.length > 100 ||
      !allowedCategories.includes(normalizedCategory) ||
      !Number.isInteger(normalizedProficiency) ||
      normalizedProficiency < 1 ||
      normalizedProficiency > 100 ||
      (icon !== undefined && (typeof icon !== 'string' || icon.length > 50)) ||
      (description !== undefined && (typeof description !== 'string' || description.length > 500)) ||
      (isHighlight !== undefined && typeof isHighlight !== 'boolean')
    ) {
      return res.status(400).json({ success: false, message: 'Skill fields are invalid.' });
    }

    const newSkill = {
      name: normalizedName,
      category: normalizedCategory,
      proficiency: normalizedProficiency,
      icon: typeof icon === 'string' && icon.trim() ? icon.trim() : 'Code',
      description: typeof description === 'string' ? description.trim() : '',
      isHighlight: isHighlight === true,
    };

    if (getDbStatus()) {
      const created = await Skill.create(newSkill);
      return res.status(201).json({ success: true, data: created });
    }

    const mockSkill = { ...newSkill, _id: 'skill_' + Date.now() };
    memorySkills.push(mockSkill);
    return res.status(201).json({ success: true, data: mockSkill });
  } catch (error) {
    console.error('[Skill Creation Error]:', error);
    return res.status(500).json({ success: false, message: 'Failed to create skill.' });
  }
};
