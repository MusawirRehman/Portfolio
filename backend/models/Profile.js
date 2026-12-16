import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: 'Musawir Rehman',
    },
    title: {
      type: String,
      default: 'Full Stack Developer & AI Learner',
    },
    tagline: {
      type: String,
      default: 'Full Stack Web Developer with 6+ months of practical software house experience at LiveTalk Software House, currently learning Agentic AI.',
    },
    about: {
      type: String,
      default:
        'I am Musawir Rehman, a Full Stack Developer with 6+ months of practical hands-on experience at LiveTalk Software House. I specialize in building end-to-end web applications using HTML5, CSS3, JavaScript (ES6+), React, Node.js, Express, MongoDB, and SQL. Currently, I am also actively learning Agentic AI to understand autonomous workflows and tool calling.',
    },
    company: {
      type: String,
      default: 'LiveTalk Software House',
    },
    location: {
      type: String,
      default: 'Pakistan / Remote Available Worldwide',
    },
    email: {
      type: String,
      default: 'musawirrehman0808@gmail.com',
    },
    github: {
      type: String,
      default: 'https://github.com/MusawirRehman',
    },
    linkedin: {
      type: String,
      default: 'https://www.linkedin.com/in/musawir-rehman/',
    },
    twitter: {
      type: String,
      default: 'https://twitter.com',
    },
    experienceYears: {
      type: String,
      default: '6+ Months Practical Experience',
    },
    projectsCompleted: {
      type: String,
      default: 'Real Projects Showcase',
    },
    statusText: {
      type: String,
      default: 'Available for Full-time Roles & High-Impact Projects',
    },
    agenticAiStatus: {
      type: String,
      default: 'Currently Learning & Exploring: Autonomous Agent loops, Tool-calling, and LLM integrations',
    },
    avatarUrl: {
      type: String,
      default: '/profile.jpg',
    },
  },
  {
    timestamps: true,
  }
);

const Profile = mongoose.models.Profile || mongoose.model('Profile', profileSchema);
export default Profile;
