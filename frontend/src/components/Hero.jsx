import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Bot, 
  Download, 
  Mail, 
  Building2,
  ExternalLink
} from './LucideIcons';
import { Github, Linkedin } from './Icons';

const TITLES = [
  'Full Stack Developer',
  'MERN & MongoDB Specialist',
  'SQL Developer',
  'Active Agentic AI Learner',
];

export const Hero = ({ profile, onOpenAgentChat, onSelectStackFilter }) => {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prev) => (prev + 1) % TITLES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const corePillars = [
    { label: 'HTML5 & CSS3', category: 'Frontend', color: 'from-orange-500/20 to-amber-500/20 text-orange-300 border-orange-500/30' },
    { label: 'JavaScript (ES6+)', category: 'Frontend', color: 'from-yellow-500/20 to-amber-500/20 text-yellow-300 border-yellow-500/30' },
    { label: 'React.js', category: 'Frontend', color: 'from-cyan-500/20 to-blue-500/20 text-cyan-300 border-cyan-500/30' },
    { label: 'Node.js & Express', category: 'Backend', color: 'from-emerald-500/20 to-teal-500/20 text-emerald-300 border-emerald-500/30' },
    { label: 'MongoDB', category: 'Database & SQL', color: 'from-green-500/20 to-lime-500/20 text-green-300 border-green-500/30' },
    { label: 'SQL', category: 'Database & SQL', color: 'from-blue-500/20 to-indigo-500/20 text-blue-300 border-blue-500/30' },
    { label: 'Agentic AI (Learning Track)', section: '#agentic-ai', color: 'from-purple-500/20 to-pink-500/20 text-purple-300 border-purple-500/30' },
  ];

  const handlePillarClick = (pillar) => {
    if (pillar.section) {
      document.querySelector(pillar.section)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (pillar.category && onSelectStackFilter) {
      onSelectStackFilter(pillar.category);
    }
  };

  const handleDownloadResume = () => {
    const resumeText = `MUSAWIR REHMAN
Full Stack Developer & AI Learner
Email: musawirrehman0808@gmail.com
GitHub: https://github.com/MusawirRehman
Location: Pakistan / Available for Remote Roles

SUMMARY:
Results-driven Full Stack Developer with 6+ months of hands-on practical software house experience at LiveTalk Software House. Proficient in building responsive, production-ready web applications using HTML5, CSS3, JavaScript (ES6+), React.js, Node.js, Express.js, MongoDB, and SQL. Currently expanding knowledge into the frontier of Agentic AI.

PRACTICAL EXPERIENCE:
Full Stack Developer | LiveTalk Software House (6+ Months)
• Developed and maintained modern frontend user interfaces with React.js, JavaScript (ES6+), and CSS3/Tailwind.
• Built and consumed secure RESTful APIs with Node.js and Express.js.
• Handled database operations across MongoDB and SQL databases.
• Collaborated in an agile team environment to deliver scalable client solutions.

TECHNICAL SKILLS:
• Frontend: HTML5, CSS3, JavaScript (ES6+), React.js, Tailwind CSS, Responsive Design
• Backend: Node.js, Express.js, RESTful APIs, JWT Auth, Middleware
• Databases: MongoDB (primary production database used in projects), SQL
• Artificial Intelligence: Actively Learning Agentic AI, Autonomous Workflows, Tool Calling & Prompt Engineering
• Tools: Git, GitHub, Postman, Vite, .env, Linux

PORTFOLIO:
Connected to Live MongoDB Backend API with tested endpoints.`;

    const blob = new Blob([resumeText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Musawir_Rehman_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="relative pt-20 pb-8 sm:pt-24 sm:pb-10 flex items-center overflow-hidden bg-radial-gradient">
      {/* Background Decorative Glow Circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-gradient-to-tr from-cyan-500/10 via-purple-500/15 to-transparent blur-3xl pointer-events-none rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Clean & Organized Developer Information */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-left">
            
            {/* Experience Highlight Pill (Full text, no truncation) */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-xs sm:text-sm text-cyan-300 shadow-sm shadow-cyan-500/20 animate-fade-in-up">
              <Building2 className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="font-semibold text-white">6+ Months Experience at LiveTalk Software House</span>
            </div>

            {/* Main Title & Typing Headline */}
            <div className="space-y-1.5 animate-fade-in-up delay-100">
              <h1 className="text-[1.6rem] sm:text-4xl md:text-5xl xl:text-[3.25rem] font-extrabold tracking-tight text-white leading-tight break-words">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">Musawir Rehman</span>
              </h1>

              <div className="h-8 sm:h-10 flex items-center overflow-hidden">
                <span
                  key={currentTitleIndex}
                  className="text-lg sm:text-2xl md:text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300 animate-title-swap"
                >
                  {TITLES[currentTitleIndex]}
                </span>
              </div>
            </div>

            {/* Subheading & Bio */}
            <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed animate-fade-in-up delay-200">
              Full Stack Developer specializing in <span className="text-cyan-300 font-semibold">HTML, CSS, JavaScript, React, Node.js, Express, MongoDB & SQL</span>. 
              Equipped with 6+ months of hands-on software house experience at LiveTalk Software House, now expanding into Agentic AI workflows.
            </p>

            {/* Direct Email & GitHub Row */}
            <div className="flex flex-wrap items-center gap-2.5 pt-0.5 animate-fade-in-up delay-200">
              <a
                href="mailto:musawirrehman0808@gmail.com"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-white/10 text-xs sm:text-sm text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-all hover:-translate-y-0.5 font-mono"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>musawirrehman0808@gmail.com</span>
              </a>

              <a
                href="https://github.com/MusawirRehman"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass-panel border border-white/10 text-xs text-slate-300 hover:text-white hover:border-cyan-400/40 transition-all hover:-translate-y-0.5 font-mono"
              >
                <Github className="w-3.5 h-3.5 text-cyan-400" />
                <span>github.com/MusawirRehman</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
            </div>

            {/* Core Tech Stack Badges (Interactive) */}
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5 animate-fade-in-up delay-300">
              {corePillars.map((pillar) => (
                <button
                  key={pillar.label}
                  type="button"
                  onClick={() => handlePillarClick(pillar)}
                  className={`px-2.5 py-0.5 rounded-lg text-xs font-mono border bg-gradient-to-r ${pillar.color} backdrop-blur-sm transition-transform hover:scale-105 cursor-pointer`}
                  title={pillar.category ? `Jump to ${pillar.category}` : 'Jump to Agentic AI Roadmap'}
                >
                  {pillar.label}
                </button>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1.5 animate-fade-in-up delay-300">
              <a
                href="#projects"
                className="px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/25 transition-all hover:scale-105 flex items-center gap-2"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenAgentChat}
                className="px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-gradient-to-r from-purple-900/80 to-indigo-900/80 hover:from-purple-800 hover:to-indigo-800 text-purple-100 border border-purple-500/40 shadow-md shadow-purple-500/20 transition-all hover:scale-105 flex items-center gap-2"
              >
                <Bot className="w-4 h-4 text-purple-400" />
                <span>Ask AI Assistant</span>
              </button>

              <button
                onClick={handleDownloadResume}
                className="px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm glass-panel border border-white/10 hover:border-white/25 text-slate-200 hover:text-white transition-all hover:scale-105 flex items-center gap-2"
                title="Download Musawir Rehman's CV"
              >
                <Download className="w-4 h-4 text-slate-400" />
                <span>Download CV</span>
              </button>
            </div>

            {/* Quick Metrics Bar with full text */}
            <div className="pt-2 grid grid-cols-3 gap-2.5 max-w-lg animate-fade-in-up delay-400">
              <div className="glass-panel p-2.5 sm:p-3 rounded-xl border border-white/5 hover:border-cyan-500/30 transition-colors text-center">
                <div className="text-lg sm:text-xl font-extrabold text-cyan-400 font-mono">6+ Months</div>
                <div className="text-[11px] sm:text-xs text-slate-300 mt-0.5 font-medium leading-tight">LiveTalk Software House</div>
              </div>

              <div className="glass-panel p-2.5 sm:p-3 rounded-xl border border-white/5 hover:border-indigo-500/30 transition-colors text-center">
                <div className="text-lg sm:text-xl font-extrabold text-indigo-400 font-mono">MERN & SQL</div>
                <div className="text-[11px] sm:text-xs text-slate-300 mt-0.5 font-medium leading-tight">Full Stack Architecture</div>
              </div>

              <div className="glass-panel p-2.5 sm:p-3 rounded-xl border border-white/5 hover:border-purple-500/30 transition-colors text-center">
                <div className="text-lg sm:text-xl font-extrabold text-purple-400 font-mono">Learning</div>
                <div className="text-[11px] sm:text-xs text-slate-300 mt-0.5 font-medium leading-tight">Agentic AI Workflows</div>
              </div>
            </div>

          </div>

          {/* Right Column: Prominent Profile Picture with User's Uploaded Image */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end animate-fade-in-up delay-200">
            <div className="relative group">
              {/* Radiant Glow Behind Avatar */}
              <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 rounded-3xl blur-xl opacity-60 group-hover:opacity-90 transition duration-700 animate-pulse-slow"></div>

              {/* Main Card Container */}
              <div className="relative w-64 sm:w-72 lg:w-80 p-4 sm:p-5 rounded-3xl glass-panel border border-white/15 shadow-2xl flex flex-col items-center text-center space-y-3 animate-float">
                
                {/* Photo using the user-uploaded picture */}
                <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-2xl overflow-hidden ring-2 ring-cyan-500/40 bg-slate-900 shadow-inner">
                  <img
                    src="/profile.jpg"
                    alt="Musawir Rehman"
                    fetchPriority="high"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = profile?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';
                    }}
                  />

                  {/* Online Status Pill on Photo */}
                  <div className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-slate-950/85 border border-emerald-500/40 backdrop-blur-md flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Available for Hire</span>
                  </div>
                </div>

                {/* Card Caption Info */}
                <div className="w-full space-y-0.5">
                  <h3 className="font-bold text-white text-base sm:text-lg">
                    Musawir Rehman
                  </h3>
                  <p className="text-xs text-cyan-400 font-mono">
                    Full Stack Developer &bull; LiveTalk
                  </p>
                </div>

                {/* Social Buttons */}
                <div className="flex items-center gap-2.5 pt-1.5 border-t border-white/10 w-full justify-center">
                  <a
                    href="https://github.com/MusawirRehman"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
                    title="GitHub: https://github.com/MusawirRehman"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={
                      profile?.linkedin && profile.linkedin !== 'https://linkedin.com'
                        ? profile.linkedin
                        : 'https://www.linkedin.com/in/musawir-rehman/'
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${profile?.email || 'musawirrehman0808@gmail.com'}`}
                    className="p-2 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 hover:text-cyan-300 transition-colors"
                    title="Direct Email"
                    aria-label={`Email ${profile?.name || 'Musawir Rehman'}`}
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
