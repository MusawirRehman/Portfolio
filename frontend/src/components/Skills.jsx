import React from 'react';
import { 
  Layout, 
  Server, 
  Database, 
  Bot, 
  Wrench, 
  CheckCircle2, 
  Cpu
} from './LucideIcons';
import { Reveal } from './Reveal';

export const Skills = ({ highlightedCategory = '' }) => {
  const skillCategories = [
    {
      id: 'skill-frontend',
      filterKey: 'Frontend',
      title: 'Frontend Engineering',
      icon: Layout,
      color: 'from-cyan-500/10 to-blue-500/10 border-cyan-500/30 text-cyan-400',
      badge: 'Core Expertise',
      description: 'Building responsive, fast, and accessible user interfaces with clean state management.',
      skills: [
        { name: 'HTML5 & Semantic UI', level: '98%' },
        { name: 'CSS3 & Modern Styling', level: '95%' },
        { name: 'JavaScript (ES6+)', level: '94%' },
        { name: 'React.js', level: '92%' },
        { name: 'Tailwind CSS', level: '95%' },
      ],
    },
    {
      id: 'skill-backend',
      filterKey: 'Backend',
      title: 'Backend Architecture',
      icon: Server,
      color: 'from-emerald-500/10 to-teal-500/10 border-emerald-500/30 text-emerald-400',
      badge: 'Core Expertise',
      description: 'Engineering secure, modular REST APIs with middleware pipelines and validation.',
      skills: [
        { name: 'Node.js Runtime', level: '92%' },
        { name: 'Express.js Framework', level: '93%' },
        { name: 'RESTful API Design', level: '95%' },
        { name: 'JWT & Authentication', level: '88%' },
      ],
    },
    {
      id: 'skill-database',
      filterKey: 'Database & SQL',
      title: 'Databases & Persistence',
      icon: Database,
      color: 'from-blue-500/10 to-indigo-500/10 border-blue-500/30 text-blue-400',
      badge: 'MongoDB & SQL',
      description: 'Hands-on MongoDB projects with Mongoose ODM, alongside relational SQL databases.',
      skills: [
        { name: 'MongoDB (Primary DB in Projects)', level: '95%' },
        { name: 'Mongoose ODM', level: '93%' },
        { name: 'SQL (MySQL & PostgreSQL)', level: '90%' },
        { name: 'Relational Schema Design', level: '88%' },
      ],
    },
    {
      id: 'skill-agentic',
      filterKey: 'Agentic AI',
      title: 'Agentic AI (Learning Track)',
      icon: Bot,
      color: 'from-purple-500/10 to-pink-500/10 border-purple-500/30 text-purple-400',
      badge: 'Active Study',
      description: 'Exploring autonomous loops, tool calling, and prompt engineering principles.',
      skills: [
        { name: 'Agentic AI Workflows', level: 'Learning' },
        { name: 'Tool & Function Calling', level: 'Exploring' },
        { name: 'Prompt Engineering', level: '85%' },
        { name: 'LLM Integration', level: 'Learning' },
      ],
    },
    {
      id: 'skill-tools',
      filterKey: 'Tools & DevOps',
      title: 'DevOps & Tools',
      icon: Wrench,
      color: 'from-amber-500/10 to-orange-500/10 border-amber-500/30 text-amber-400',
      badge: 'Daily Workflow',
      description: 'Collaborative development, API testing, build optimization, and environments.',
      skills: [
        { name: 'Git & GitHub', level: '92%' },
        { name: 'Postman API Testing', level: '94%' },
        { name: 'Vite & NPM', level: '90%' },
        { name: '.env & Configuration', level: '95%' },
      ],
    },
  ];

  return (
    <section id="skills" className="py-10 sm:py-12 relative bg-[#060913]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-500/30">
              <Cpu className="w-3.5 h-3.5" />
              <span>Technical Stack</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">Capabilities</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Clean categorization of my fullstack engineering toolkit, database systems, and AI exploration.
            </p>
          </div>
        </Reveal>

        {/* Centered Minimized Category Cards Layout */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            const isHighlighted =
              highlightedCategory === cat.filterKey ||
              (highlightedCategory === 'Full Stack' && ['Frontend', 'Backend', 'Database & SQL'].includes(cat.filterKey));
            return (
              <Reveal
                key={cat.title}
                delay={idx * 80}
                className="w-full md:w-[calc(50%-0.65rem)] lg:w-[calc(33.333%-0.85rem)] flex"
              >
                <div
                  id={cat.id}
                  className={`glass-card w-full p-5 rounded-2xl border transition-all duration-300 bg-gradient-to-br ${cat.color} ${
                    isHighlighted ? 'ring-2 ring-cyan-400 shadow-lg shadow-cyan-500/25 scale-[1.01]' : ''
                  } flex flex-col justify-between`}
                >
                  <div>
                    {/* Card Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-white">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-white">
                            {cat.title}
                          </h3>
                          <span className="text-[11px] font-mono text-slate-400">
                            {cat.badge}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  {/* Compact Tech Badges List */}
                  <div className="space-y-2 pt-2 border-t border-white/5">
                    {cat.skills.map((item, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-center justify-between p-2 rounded-lg bg-slate-900/80 border border-white/5 text-xs text-slate-200 hover:border-white/15 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span className="font-medium">{item.name}</span>
                        </div>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-black/40 text-cyan-300 border border-white/10">
                          {item.level}
                        </span>
                      </div>
                    ))}
                  </div>

                </div>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
