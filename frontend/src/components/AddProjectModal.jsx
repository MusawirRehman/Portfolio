import React, { useState } from 'react';
import { X, Plus, AlertCircle, FolderGit2 } from './LucideIcons';
import { createProject } from '../services/api';

export const AddProjectModal = ({ isOpen, onClose, onProjectCreated, adminToken, defaultCategory = 'Full Stack' }) => {
  const resolvedCategory = defaultCategory && defaultCategory !== 'All' ? defaultCategory : 'Full Stack';
  const initialState = {
    title: '',
    tagline: '',
    category: resolvedCategory,
    description: '',
    tags: 'React, Node.js, Express, MongoDB',
    features: 'Responsive interface with Tailwind CSS\nModular REST API with error handling\nMongoDB persistence',
    githubUrl: 'https://github.com/MusawirRehman',
    liveUrl: '#',
    metrics: 'Production Ready',
  };

  const [formData, setFormData] = useState(initialState);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title || !formData.description) {
      setError('Title and description are required.');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        title: formData.title,
        tagline: formData.tagline,
        category: formData.category,
        description: formData.description,
        tags: formData.tags.split(',').map((t) => t.trim()).filter(Boolean),
        features: formData.features.split('\n').map((f) => f.trim()).filter(Boolean),
        githubUrl: formData.githubUrl,
        liveUrl: formData.liveUrl,
        metrics: formData.metrics,
      };

      const res = await createProject(payload, adminToken);
      if (res && res.success) {
        onProjectCreated(res.data);
        setFormData(initialState);
        onClose();
      } else {
        throw new Error(res?.message || 'Failed to save project');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error creating project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#090e1a] rounded-3xl border border-cyan-500/30 shadow-2xl p-6 sm:p-8 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Add Real Project</h3>
              <p className="text-xs text-slate-400">Save your verified full-stack or SQL projects directly into MongoDB</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mt-4 p-3.5 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Project Title <span className="text-cyan-400">*</span>
              </label>
              <input
                type="text"
                name="title"
                required
                placeholder="e.g. AI Customer Care Swarm"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400"
              >
                <option value="Full Stack">Full Stack</option>
                <option value="Agentic AI">Agentic AI</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Tagline / Short Summary</label>
            <input
              type="text"
              name="tagline"
              placeholder="e.g. Autonomous agent system with tool execution and SQL persistence."
              value={formData.tagline}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">
              Description <span className="text-cyan-400">*</span>
            </label>
            <textarea
              name="description"
              rows="3"
              required
              placeholder="Describe the architecture, key problem solved, and technologies used..."
              value={formData.description}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 resize-none"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Tech Stack Tags <span className="text-slate-500 font-normal">(comma-separated)</span>
              </label>
              <input
                type="text"
                name="tags"
                placeholder="React, Node.js, Express, MongoDB, SQL"
                value={formData.tags}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Metric / Badge</label>
              <input
                type="text"
                name="metrics"
                placeholder="e.g. Production Ready, 99.9% Uptime"
                value={formData.metrics}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">
              Key Features <span className="text-slate-500 font-normal">(one per line)</span>
            </label>
            <textarea
              name="features"
              rows="2"
              placeholder="Enter feature 1&#10;Enter feature 2"
              value={formData.features}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 resize-none"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">GitHub URL</label>
              <input
                type="text"
                name="githubUrl"
                value={formData.githubUrl}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Live URL</label>
              <input
                type="text"
                name="liveUrl"
                value={formData.liveUrl}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
              />
            </div>
          </div>

          <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/20 transition-all hover:scale-105 disabled:opacity-50 flex items-center gap-1.5"
            >
              {loading ? (
                <span>Saving to MongoDB...</span>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Save Project</span>
                </>
              )}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
