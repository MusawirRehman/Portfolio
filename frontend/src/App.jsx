import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { AgenticAiSection } from './components/AgenticAiSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { AddProjectModal } from './components/AddProjectModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AgentChatDrawer } from './components/AgentChatDrawer';
import { fetchProfile, fetchSkills, fetchProjects, deleteProject } from './services/api';
import { fallbackProfile, fallbackSkills, fallbackProjects } from './services/fallbackData';

const ADMIN_TOKEN_STORAGE_KEY = 'portfolio_admin_token';

export function App() {
  const [profile, setProfile] = useState(fallbackProfile);
  const [skills, setSkills] = useState(fallbackSkills);
  const [projects, setProjects] = useState(fallbackProjects);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [adminToken, setAdminToken] = useState(() => {
    sessionStorage.removeItem('portfolio_admin_key');
    return sessionStorage.getItem(ADMIN_TOKEN_STORAGE_KEY) || '';
  });
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('admin') === 'true' && !sessionStorage.getItem(ADMIN_TOKEN_STORAGE_KEY);
  });
  const [isAgentChatOpen, setIsAgentChatOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [highlightedSkill, setHighlightedSkill] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const isAdmin = Boolean(adminToken);

  // Initial Data Load (non-blocking; fallback data renders immediately)
  useEffect(() => {
    let active = true;

    const loadData = async () => {
      try {
        const [pData, sData, prData] = await Promise.all([
          fetchProfile(),
          fetchSkills(),
          fetchProjects(),
        ]);

        if (!active) return;
        if (pData) setProfile(pData);
        if (sData && sData.length > 0) setSkills(sData);
        if (prData && prData.length > 0) setProjects(prData);
      } catch (err) {
        console.warn('Using local fallback state:', err);
      }
    };

    loadData();
    return () => {
      active = false;
    };
  }, []);

  const handleAdminLoginSuccess = (token) => {
    sessionStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, token);
    setAdminToken(token);
  };

  const handleAdminLogout = () => {
    sessionStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
    setAdminToken('');
    setIsAddModalOpen(false);
  };

  const handleProjectCreated = (newProject) => {
    setProjects((prev) => [newProject, ...prev]);
  };

  const handleDeleteProject = async (projectId) => {
    if (!isAdmin) return;
    try {
      const res = await deleteProject(projectId, adminToken);
      if (res && res.success) {
        setProjects((prev) => prev.filter((p) => (p._id || p.slug) !== projectId));
      }
    } catch (err) {
      console.error('Failed to delete project:', err.message);
    }
  };

  const handleSelectStackFilter = (category) => {
    setActiveFilter(category === 'Database & SQL' ? 'Backend' : category);
    setHighlightedSkill(category);
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJumpToSkillCategory = (category, shouldScroll = true) => {
    setHighlightedSkill(category);
    if (shouldScroll) {
      const anchorMap = {
        Frontend: '#skill-frontend',
        Backend: '#skill-backend',
        'Database & SQL': '#skill-database',
        'Full Stack': '#skills',
      };
      const target = anchorMap[category] || '#skills';
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100 flex flex-col relative selection:bg-cyan-500/30 selection:text-cyan-300">
      
      {/* Top Navigation */}
      <Navbar onOpenAgentChat={() => setIsAgentChatOpen(true)} />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero
          profile={profile}
          onOpenAgentChat={() => setIsAgentChatOpen(true)}
          onSelectStackFilter={handleSelectStackFilter}
        />

        <About />

        <Skills skills={skills} highlightedCategory={highlightedSkill} />

        <Projects
          projects={projects}
          onSelectProject={(proj) => setSelectedProject(proj)}
          onOpenAddModal={() => isAdmin && setIsAddModalOpen(true)}
          onDeleteProject={handleDeleteProject}
          isAdmin={isAdmin}
          onOpenAdminLogin={() => setIsAdminModalOpen(true)}
          onAdminLogout={handleAdminLogout}
          onJumpToSkillCategory={handleJumpToSkillCategory}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <AgenticAiSection
          onOpenAgentChat={() => setIsAgentChatOpen(true)}
        />

        <Contact profile={profile} />
      </main>

      {/* Footer */}
      <Footer
        isAdmin={isAdmin}
        onOpenAdminLogin={() => setIsAdminModalOpen(true)}
        onAdminLogout={handleAdminLogout}
      />

      {/* Architectural Inspection Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Admin-Only Project Creation Modal */}
      {isAdmin && (
        <AddProjectModal
        key={activeFilter}
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onProjectCreated={handleProjectCreated}
          adminToken={adminToken}
          defaultCategory={activeFilter}
        />
      )}

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onLoginSuccess={handleAdminLoginSuccess}
      />

      {/* Autonomous Portfolio Agent Chat Drawer */}
      <AgentChatDrawer
        isOpen={isAgentChatOpen}
        onOpen={() => setIsAgentChatOpen(true)}
        onClose={() => setIsAgentChatOpen(false)}
      />
    </div>
  );
}

export default App;
