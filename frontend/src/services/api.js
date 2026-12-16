import axios from 'axios';

// Create Axios client with default config
const API = axios.create({
  baseURL: '/api',
  timeout: 4000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Fallback data in case server is not running or during initial development
import { fallbackProjects, fallbackSkills, fallbackProfile } from './fallbackData';

export const fetchProfile = async () => {
  try {
    const res = await API.get('/profile');
    return res.data?.data || fallbackProfile;
  } catch (error) {
    console.warn('Backend profile API unreachable, using local fallback:', error.message);
    return fallbackProfile;
  }
};

export const fetchSkills = async (grouped = false) => {
  try {
    const res = await API.get(`/skills${grouped ? '?grouped=true' : ''}`);
    return res.data?.data || fallbackSkills;
  } catch (error) {
    console.warn('Backend skills API unreachable, using local fallback:', error.message);
    return fallbackSkills;
  }
};

export const fetchProjects = async (category = 'All', search = '') => {
  try {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.append('category', category);
    if (search) params.append('search', search);

    const res = await API.get(`/projects?${params.toString()}`);
    return res.data?.data || fallbackProjects;
  } catch (error) {
    console.warn('Backend projects API unreachable, using local fallback:', error.message);
    let list = [...fallbackProjects];
    if (category && category !== 'All') {
      list = list.filter((p) => p.category === category);
    }
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }
    return list;
  }
};

export const verifyAdminPassword = async (password) => {
  const res = await API.post('/admin/login', { password });
  return res.data;
};

export const createProject = async (projectData, adminToken) => {
  const res = await API.post('/projects', projectData, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  return res.data;
};

export const deleteProject = async (id, adminToken) => {
  const res = await API.delete(`/projects/${id}`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  return res.data;
};

export const submitContact = async (formData) => {
  const res = await API.post('/contact', formData, { timeout: 15000 });
  return res.data;
};

export const sendAgentChat = async (message, history = []) => {
  const res = await API.post('/agent/chat', { message, history }, { timeout: 15000 });
  return res.data;
};

export const checkApiHealth = async () => {
  try {
    const res = await API.get('/health');
    return res.data;
  } catch {
    return { status: 'offline', database: { connected: false } };
  }
};

export default API;
