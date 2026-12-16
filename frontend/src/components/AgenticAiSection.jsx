import React from 'react';
import { 
  Workflow, 
  Wrench, 
  BrainCircuit, 
  CheckCircle, 
  ShieldCheck,
  BookOpen
} from './LucideIcons';
import { Reveal } from './Reveal';

export const AgenticAiSection = ({ onOpenAgentChat }) => {
  const agentLearningModules = [
    {
      step: '01',
      title: 'Agentic Reasoning & ReAct',
      desc: 'Studying how autonomous agents break complex user goals into manageable step-by-step execution plans.',
      icon: BrainCircuit,
      badge: 'Studying',
    },
    {
      step: '02',
      title: 'Tool & Function Calling',
      desc: 'Learning how to connect LLMs to external tools: executing REST API requests, querying MongoDB, or running SQL queries.',
      icon: Wrench,
      badge: 'Exploring',
    },
    {
      step: '03',
      title: 'Multi-Agent Paradigms',
      desc: 'Exploring multi-agent collaboration patterns (Planner, Coder, Reviewer) and stateful execution graphs.',
      icon: Workflow,
      badge: 'Roadmap',
    },
    {
      step: '04',
      title: 'Prompt Engineering & Guardrails',
      desc: 'Mastering deterministic JSON schemas, system instructions, and self-reflection loops for reliable outputs.',
      icon: ShieldCheck,
      badge: 'Active Focus',
    },
  ];

  return (
    <section id="agentic-ai" className="py-10 sm:py-12 relative bg-[#060913] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-purple-600/10 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-purple-300 bg-purple-950/60 border border-purple-500/30 agentic-glow">
              <BookOpen className="w-4 h-4 text-purple-400" />
              <span>Continuous Learning & AI Roadmap</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Currently Learning <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400">Agentic AI</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              While my hands-on software house experience is rooted in Full Stack Development (MERN + SQL), 
              I am actively expanding my skillset by studying autonomous agent architectures and intelligent workflows.
            </p>
          </div>
        </Reveal>

        {/* 4-Step Learning Roadmap Flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {agentLearningModules.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} delay={idx * 90}>
                <div className="glass-card h-full p-5 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 relative group flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono font-bold text-purple-400 bg-purple-950/60 px-2.5 py-1 rounded-lg border border-purple-500/30">
                        Module {item.step}
                      </span>
                      <span className="text-[10px] uppercase font-bold text-slate-400 px-2 py-0.5 rounded-full bg-slate-800/80">
                        {item.badge}
                      </span>
                    </div>

                    <div className="mb-4 p-3 rounded-xl bg-purple-900/30 border border-purple-500/30 w-fit text-purple-300 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="text-base font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/5 flex items-center gap-1.5 text-[11px] text-purple-300/80 font-mono">
                    <CheckCircle className="w-3.5 h-3.5 text-purple-400" />
                    <span>Learning in Progress</span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={180}>
          <div className="mt-6 flex flex-col items-center gap-3 text-center">
            <p className="text-sm text-slate-300">Have a question about my projects or AI learning roadmap?</p>
            <button
              type="button"
              onClick={onOpenAgentChat}
              className="inline-flex items-center gap-2 rounded-xl border border-purple-500/40 bg-purple-950/60 px-4 py-2.5 text-sm font-semibold text-purple-200 transition-colors hover:border-purple-400 hover:bg-purple-900/70"
            >
              Ask the AI Assistant
            </button>
          </div>
        </Reveal>

      </div>
    </section>
  );
};
