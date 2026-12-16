import React from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Plus, 
  Search, 
  Sparkles, 
  Layers, 
  CheckCircle2,
  Eye,
  Code2,
  Cpu,
  Trash2,
  LogOut,
  ShieldCheck,
  Lock,
  ArrowRight
} from './LucideIcons';
import { Github } from './Icons';
import { Reveal } from './Reveal';

const CATEGORY_META = {
  All: {
    title: 'All Portfolio Projects',
    desc: 'Browse all full-stack applications, frontend experiences, and backend APIs.',
    stack: ['React.js', 'Node.js', 'Express', 'MongoDB'],
    skillAnchor: '#skills',
  },
  'Full Stack': {
    title: 'Full Stack Applications',
    desc: 'Complete applications that combine frontend interfaces, backend APIs, and data storage.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    skillAnchor: '#skill-frontend',
  },
  Frontend: {
    title: 'Frontend Engineering',
    desc: 'Responsive, animated, component-driven web interfaces built with modern JavaScript, React.js & Tailwind CSS.',
    stack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS'],
    skillAnchor: '#skill-frontend',
  },
  Backend: {
    title: 'Backend & API Architecture',
    desc: 'Scalable Node.js & Express.js servers featuring modular routing, JWT security, validation & SMTP email pipelines.',
    stack: ['Node.js', 'Express.js', 'RESTful APIs', 'Middleware', 'Nodemailer'],
    skillAnchor: '#skill-backend',
  },
};

export const Projects = ({ 
  projects = [], 
  onSelectProject, 
  onOpenAddModal,
  onDeleteProject,
  isAdmin = false,
  onOpenAdminLogin,
  onAdminLogout,
  onJumpToSkillCategory,
  activeFilter, 
  setActiveFilter, 
  searchQuery, 
  setSearchQuery 
}) => {
  const filterTabs = [
    { label: 'All', icon: Sparkles },
    { label: 'Full Stack', icon: Layers },
    { label: 'Frontend', icon: Code2 },
    { label: 'Backend', icon: Cpu },
  ];

  const belongsToCategory = (project, category) => {
    if (category === 'All') return true;
    if (category === 'Frontend' || category === 'Backend') {
      return project.category === category ||
        project.category === 'Full Stack' ||
        (category === 'Backend' && project.category === 'Database & SQL');
    }
    return project.category === category;
  };

  const getCategoryCount = (label) => {
    return projects.filter((project) => belongsToCategory(project, label)).length;
  };

  const filteredProjects = projects.filter((project) => {
    const matchesFilter = belongsToCategory(project, activeFilter);
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      project.title.toLowerCase().includes(q) ||
      project.description.toLowerCase().includes(q) ||
      (project.tags && project.tags.some((t) => t.toLowerCase().includes(q)));

    return matchesFilter && matchesSearch;
  });

  const activeMeta = CATEGORY_META[activeFilter] || CATEGORY_META.All;

  const handleTabClick = (label) => {
    setActiveFilter(label);
    if (onJumpToSkillCategory && label !== 'All') {
      // Also highlight matching skill card subtly without hijacking scroll
      onJumpToSkillCategory(label, false);
    } else if (onJumpToSkillCategory) {
      onJumpToSkillCategory('', false);
    }
  };

  const handleGoToCategoryWork = () => {
    if (onJumpToSkillCategory) {
      onJumpToSkillCategory(activeFilter, true);
    } else {
      document.querySelector(activeMeta.skillAnchor)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="projects" className="py-10 sm:py-12 relative bg-[#070b16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-500/30">
                <FolderGit2 className="w-3.5 h-3.5" />
                <span>Real World Portfolio</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                My <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">Projects</span>
              </h2>
              <p className="text-slate-400 text-sm sm:text-base max-w-xl">
                Full-stack applications, frontend experiences, and backend APIs built by Musawir Rehman.
              </p>
            </div>

            {/* Admin Controls (Visitors see only a discrete Admin lock icon; only logged-in Admin sees Add/Delete) */}
            {isAdmin ? (
              <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
                <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-emerald-300 bg-emerald-950/50 border border-emerald-500/30">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Admin Active</span>
                </span>
                <button
                  onClick={onOpenAddModal}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-md shadow-cyan-500/20 transition-all hover:scale-105"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Project</span>
                </button>
                <button
                  onClick={onAdminLogout}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 transition-colors"
                  title="Exit Admin Mode"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAdminLogin}
                className="self-start md:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-mono text-slate-400 hover:text-cyan-300 bg-slate-900/70 hover:bg-slate-900 border border-white/10 hover:border-cyan-500/30 transition-all"
                title="Owner Admin Login to Add Projects"
              >
                <Lock className="w-3 h-3" />
                <span>Admin</span>
              </button>
            )}
          </div>
        </Reveal>

        {/* Interactive Category Tabs & Search Bar */}
        <Reveal delay={60}>
          <div className="glass-panel p-2.5 rounded-2xl border border-white/10 mb-5 flex flex-col lg:flex-row items-center justify-between gap-3">
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 w-full lg:w-auto">
              {filterTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeFilter === tab.label;
                const count = getCategoryCount(tab.label);
                return (
                  <button
                    key={tab.label}
                    onClick={() => handleTabClick(tab.label)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                      isActive
                        ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                    {count > 0 && (
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                          isActive ? 'bg-slate-950/20 text-slate-950' : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by tag, tech, or title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-900/90 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
              />
            </div>
          </div>
        </Reveal>

        {/* Active Category Focus Strip */}
        {activeFilter !== 'All' && (
          <div className="mb-5 p-4 rounded-2xl glass-panel border border-cyan-500/25 bg-gradient-to-r from-cyan-950/30 via-slate-900/80 to-indigo-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-white">{activeMeta.title}</span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                  {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'}
                </span>
              </div>
              <p className="text-xs text-slate-300">{activeMeta.desc}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeMeta.stack.map((tech) => (
                  <span key={tech} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900/90 text-cyan-300 border border-white/10">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleGoToCategoryWork}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-500/30 transition-all"
              >
                <span>View {activeFilter} Skills</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              {isAdmin && (
                <button
                  onClick={onOpenAddModal}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add {activeFilter}</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Projects View */}
        {filteredProjects.length === 0 ? (
          <Reveal delay={80}>
            <div className="text-center py-9 sm:py-10 glass-panel rounded-3xl border border-dashed border-cyan-500/30 p-6 sm:p-8 space-y-3.5 max-w-2xl mx-auto">
              <div className="w-12 h-12 rounded-2xl bg-cyan-950/60 border border-cyan-500/40 text-cyan-400 mx-auto flex items-center justify-center">
                <FolderGit2 className="w-6 h-6" />
              </div>

              {isAdmin ? (
                <>
                  <div className="space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {activeFilter === 'All'
                        ? 'No Projects Added Yet (Admin Mode)'
                        : `No ${activeFilter} Projects Added Yet`}
                    </h3>
                    <p className="text-slate-300 text-sm max-w-lg mx-auto leading-relaxed">
                      Add your {activeFilter === 'All' ? 'real' : activeFilter} projects here—once saved, visitors will see them displayed cleanly as interactive project cards.
                    </p>
                  </div>
                  <div className="pt-1">
                    <button
                      onClick={onOpenAddModal}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/30 transition-all hover:scale-105"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add {activeFilter === 'All' ? 'Your First' : activeFilter} Project</span>
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {searchQuery
                        ? 'No Matching Projects Found'
                        : activeFilter !== 'All'
                        ? `${activeFilter} Projects Coming Soon`
                        : 'Projects Showcase Coming Soon'}
                    </h3>
                    <p className="text-slate-300 text-sm max-w-lg mx-auto leading-relaxed">
                      {searchQuery
                        ? 'Try clearing your search query or selecting the "All" category filter.'
                        : activeFilter !== 'All'
                        ? `Musawir Rehman's ${activeFilter} projects will appear here as cards once published. You can explore his ${activeFilter} skills or visit GitHub!`
                        : 'Musawir Rehman is curating his verified full-stack & MongoDB projects here. Meanwhile, explore his code directly on GitHub!'}
                    </p>
                  </div>
                  <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
                    {activeFilter !== 'All' && (
                      <button
                        onClick={handleGoToCategoryWork}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all hover:scale-105"
                      >
                        <span>Go to {activeFilter} Skills</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <a
                      href="https://github.com/MusawirRehman"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-500/30 transition-all hover:scale-105"
                    >
                      <Github className="w-4 h-4" />
                      <span>Visit github.com/MusawirRehman</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </>
              )}
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project, idx) => {
              const isAgentic = project.category === 'Agentic AI';
              const projectId = project._id || project.slug;

              return (
                <Reveal key={projectId || project.title} delay={idx * 70} className="h-full">
                  <article className="glass-card relative h-[500px] w-full rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-500/40 flex flex-col transition-all duration-300">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`View details for ${project.title}`}
                      className="group flex min-h-0 w-full flex-1 flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400/60"
                    >
                      <div className="relative h-44 w-full shrink-0 overflow-hidden bg-slate-900">
                        <img
                          src={project.image || '/projects/weather-now.svg'}
                          alt={`${project.title} preview`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-transparent to-transparent"></div>
                        <div className="absolute top-3 left-3">
                          <span
                            className={`text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full border backdrop-blur-md ${
                              isAgentic
                                ? 'bg-purple-950/80 text-purple-300 border-purple-500/40'
                                : 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40'
                            }`}
                          >
                            {project.category}
                          </span>
                        </div>
                        {project.metrics && (
                          <div className={`absolute top-3 ${isAdmin && projectId ? 'right-12' : 'right-3'}`}>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/60 text-slate-300 border border-white/10">
                              {project.metrics}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="p-5 min-h-0 flex-1 flex flex-col justify-between space-y-3.5">
                        <div className="space-y-1.5">
                          <h3 className="text-lg font-bold text-white line-clamp-2 group-hover:text-cyan-300 transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-slate-300 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                            {project.description}
                          </p>
                        </div>

                        {project.features && project.features.length > 0 && (
                          <div className="space-y-1 pt-0.5">
                            {project.features.slice(0, 2).map((feat, fIdx) => (
                              <div key={fIdx} className="flex items-center gap-1.5 text-[11px] text-slate-300">
                                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                                <span className="line-clamp-1">{feat}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex max-h-14 flex-wrap gap-1.5 overflow-hidden pt-2 border-t border-white/5">
                          {project.tags?.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded-md text-[10px] font-mono text-slate-300 bg-slate-800/80 border border-white/5"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </button>

                    {isAdmin && projectId && (
                      <button
                        type="button"
                        onClick={() => onDeleteProject(projectId)}
                        aria-label={`Delete ${project.title}`}
                        className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-red-950/85 hover:bg-red-800 text-red-300 border border-red-500/40 transition-colors"
                        title="Delete Project (Admin)"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <div className="space-y-2.5 px-5 pb-5 pt-2.5 border-t border-white/10">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-white/10 hover:border-cyan-500/40 text-[11px] font-mono text-slate-300 hover:text-cyan-300 transition-colors"
                          title={`Open GitHub Repository: ${project.githubUrl}`}
                        >
                          <span className="flex items-center gap-1.5 min-w-0">
                            <Github className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                            <span className="truncate">{project.githubUrl.replace(/^https?:\/\//, '')}</span>
                          </span>
                          <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                        </a>
                      )}

                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 rounded"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Details</span>
                        </button>

                        {project.liveUrl && project.liveUrl !== '#' && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-[11px] font-semibold text-cyan-300 hover:bg-cyan-900/60 transition-colors"
                            title="Live Demo"
                          >
                            <span>Live</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
