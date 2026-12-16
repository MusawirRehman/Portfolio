import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    slug: {
      type: String,
      trim: true,
      lowercase: true,
    },
    tagline: {
      type: String,
      default: '',
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
    },
    category: {
      type: String,
      enum: ['Full Stack', 'Frontend', 'Backend', 'Agentic AI'],
      default: 'Full Stack',
    },
    tags: {
      type: [String],
      default: [],
    },
    image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    },
    liveUrl: {
      type: String,
      default: '#',
    },
    githubUrl: {
      type: String,
      default: 'https://github.com',
    },
    features: {
      type: [String],
      default: [],
    },
    metrics: {
      type: String,
      default: 'Production Ready',
    },
    featured: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Virtual or method if needed
const Project = mongoose.models.Project || mongoose.model('Project', projectSchema);
export default Project;
