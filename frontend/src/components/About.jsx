import React from 'react';
import { 
  Code, 
  Server, 
  Database, 
  Bot, 
  CheckCircle2, 
  Building2, 
  Calendar,
  UserCheck
} from './LucideIcons';
import { Reveal } from './Reveal';

export const About = () => {
  const cards = [
    {
      title: 'Frontend Engineering',
      tech: 'HTML5, CSS3, JavaScript (ES6+), React.js, Tailwind CSS',
      description: 'Crafting responsive, clean, and accessible web interfaces with reusable React components, modern state management, and smooth styling.',
      icon: Code,
      accent: 'text-cyan-400 border-cyan-500/20 bg-cyan-950/20',
    },
    {
      title: 'Backend Architecture',
      tech: 'Node.js, Express.js, RESTful APIs',
      description: 'Designing modular, scalable server-side APIs with token authentication, middleware pipelines, error handlers, and input validation.',
      icon: Server,
      accent: 'text-emerald-400 border-emerald-500/20 bg-emerald-950/20',
    },
    {
      title: 'Database Competence',
      tech: 'MongoDB (NoSQL) & SQL',
      description: 'Hands-on experience developing projects with MongoDB (Mongoose ODM) alongside structured relational SQL database schema design, transactions, and queries.',
      icon: Database,
      accent: 'text-blue-400 border-blue-500/20 bg-blue-950/20',
    },
    {
      title: 'AI Exploration Track',
      tech: 'Autonomous Agents, Tool Calling, Prompting',
      description: 'Actively learning the fundamentals of Agentic AI—understanding how LLMs can reason, execute external tools, and automate workflows.',
      icon: Bot,
      accent: 'text-purple-400 border-purple-500/20 bg-purple-950/20',
    },
  ];

  return (
    <section id="about" className="py-10 sm:py-12 relative bg-[#070b16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-500/30">
              <UserCheck className="w-3.5 h-3.5" />
              <span>Developer Profile</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">Background & Journey</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Bringing 6+ months of practical software house experience in full-stack web engineering 
              with a continuous drive for learning modern AI paradigms.
            </p>
          </div>
        </Reveal>

        {/* LiveTalk Software House Experience Spotlight Banner */}
        <Reveal delay={80}>
          <div className="mb-6 glass-panel p-5 sm:p-6 rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-slate-900/90 to-indigo-950/40 hover:border-cyan-400/50 transition-colors duration-300">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-400">
                  <Building2 className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-xs font-mono font-semibold uppercase text-cyan-400 tracking-wider">
                    Work Experience
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    LiveTalk Software House
                  </h3>
                  <p className="text-sm text-slate-300 font-medium">
                    Full Stack Developer &bull; 6+ Months Practical Experience
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/90 border border-white/10 text-xs sm:text-sm font-mono text-cyan-300">
                <Calendar className="w-4 h-4 text-cyan-400" />
                <span>6+ Months Experience</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Built interactive, responsive web frontend interfaces using React.js and modern JavaScript.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Developed backend API endpoints and business logic with Node.js and Express.js.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Handled database modeling and operations with MongoDB alongside relational database concepts.</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delay={idx * 90}>
                <div className="glass-card h-full p-5 sm:p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all duration-300 relative group overflow-hidden">
                  <div className="flex items-start gap-4">
                    <div className={`p-3.5 rounded-xl border ${card.accent} group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {card.title}
                      </h3>
                      <div className="text-xs font-mono text-cyan-400/90 font-medium">
                        {card.tech}
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed pt-1">
                        {card.description}
                      </p>
                    </div>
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
