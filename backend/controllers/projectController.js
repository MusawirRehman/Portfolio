import Project from '../models/Project.js';
import { initialProjects } from '../seed/seedData.js';
import { getDbStatus, waitForDb } from '../config/db.js';

// In-memory cache fallback when MongoDB is offline
let memoryProjects = [...initialProjects];

const normalizeProject = (project) => {
  const data = typeof project.toObject === 'function' ? project.toObject() : { ...project };
  if (data.category === 'Database & SQL') {
    data.category = 'Backend';
  }
  return data;
};

const matchesCategory = (project, category) => {
  if (!category || category === 'All') return true;
  if (category === 'Frontend' || category === 'Backend') {
    return project.category === category ||
      project.category === 'Full Stack' ||
      (category === 'Backend' && project.category === 'Database & SQL');
  }
  return project.category === category;
};

export const getProjectsForAgent = async () => {
  await waitForDb();
  if (getDbStatus()) {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    return projects.map(normalizeProject);
  }
  return memoryProjects.map(normalizeProject);
};

// @desc    Get all projects (with optional category filter)
// @route   GET /api/projects
export const getProjects = async (req, res) => {
  try {
    await waitForDb();
    const { category, search } = req.query;
    if (search !== undefined && typeof search !== 'string') {
      return res.status(400).json({ success: false, message: 'Search must be a single text value.' });
    }
    if (typeof search === 'string' && search.length > 100) {
      return res.status(400).json({ success: false, message: 'Search cannot exceed 100 characters.' });
    }
    const searchTerm = typeof search === 'string' ? search.trim() : '';
    const escapedSearch = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    if (getDbStatus()) {
      let query = {};
      if (category && category !== 'All') {
        query.category = category === 'Frontend'
          ? { $in: ['Frontend', 'Full Stack'] }
          : category === 'Backend'
          ? { $in: ['Backend', 'Full Stack', 'Database & SQL'] }
          : category;
      }
      if (searchTerm) {
        query.$or = [
          { title: { $regex: escapedSearch, $options: 'i' } },
          { description: { $regex: escapedSearch, $options: 'i' } },
          { tags: { $in: [new RegExp(escapedSearch, 'i')] } },
        ];
      }

      const projects = await Project.find(query).sort({ order: 1, createdAt: -1 });
      const normalizedProjects = projects.map(normalizeProject);
      return res.status(200).json({
        success: true,
        source: 'mongodb',
        count: normalizedProjects.length,
        data: normalizedProjects,
      });
    }

    // In-memory fallback
    let filtered = [...memoryProjects];
    if (category && category !== 'All') {
      filtered = filtered.filter((project) => matchesCategory(project, category));
    }
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.tags && p.tags.some((t) => t.toLowerCase().includes(q)))
      );
    }

    return res.status(200).json({
      success: true,
      source: 'memory_fallback',
      count: filtered.length,
      data: filtered.map(normalizeProject),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch projects',
      error: error.message,
    });
  }
};

// @desc    Get single project by ID or slug
// @route   GET /api/projects/:idOrSlug
export const getProjectByIdOrSlug = async (req, res) => {
  try {
    const { idOrSlug } = req.params;

    if (getDbStatus()) {
      let project;
      if (idOrSlug.match(/^[0-9a-fA-F]{24}$/)) {
        project = await Project.findById(idOrSlug);
      }
      if (!project) {
        project = await Project.findOne({ slug: idOrSlug });
      }

      if (!project) {
        return res.status(404).json({ success: false, message: 'Project not found' });
      }
      return res.status(200).json({ success: true, data: normalizeProject(project) });
    }

    const project = memoryProjects.find((p) => p.slug === idOrSlug || p._id === idOrSlug);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    return res.status(200).json({ success: true, data: normalizeProject(project) });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Create new project
// @route   POST /api/projects
export const createProject = async (req, res) => {
  try {
    const { title, description, category, tags, liveUrl, githubUrl, image, features, metrics } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title and description are required',
      });
    }

    const allowedCategories = ['Full Stack', 'Frontend', 'Backend', 'Agentic AI'];
    if (category && !allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: `Category must be one of: ${allowedCategories.join(', ')}`,
      });
    }

    const slug = req.body.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const newProjectData = {
      title,
      slug,
      tagline: req.body.tagline || '',
      description,
      category: category || 'Full Stack',
      tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map((t) => t.trim()) : []),
      image: image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
      liveUrl: liveUrl || '#',
      githubUrl: githubUrl || 'https://github.com',
      features: Array.isArray(features) ? features : (features ? features.split('\n').filter(Boolean) : []),
      metrics: metrics || 'Active Build',
      featured: req.body.featured !== undefined ? req.body.featured : true,
      order: req.body.order || 0,
    };

    if (getDbStatus()) {
      const created = await Project.create(newProjectData);
      return res.status(201).json({
        success: true,
        message: 'Project created successfully in MongoDB',
        data: created,
      });
    }

    const mockCreated = {
      ...newProjectData,
      _id: 'mock_' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    memoryProjects.unshift(mockCreated);

    return res.status(201).json({
      success: true,
      message: 'Project created (in-memory mode, connect MongoDB to persist permanently)',
      data: mockCreated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Delete project
// @route   DELETE /api/projects/:idOrSlug
export const deleteProject = async (req, res) => {
  try {
    const id = req.params.id || req.params.idOrSlug;
    if (getDbStatus()) {
      let deleted = null;
      if (id.match(/^[0-9a-fA-F]{24}$/)) {
        deleted = await Project.findByIdAndDelete(id);
      }
      if (!deleted) {
        deleted = await Project.findOneAndDelete({ slug: id });
      }
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Project not found' });
      }
      return res.status(200).json({ success: true, message: 'Project removed' });
    }
    const before = memoryProjects.length;
    memoryProjects = memoryProjects.filter((p) => p._id !== id && p.slug !== id);
    if (memoryProjects.length === before) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    return res.status(200).json({ success: true, message: 'Project removed' });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
