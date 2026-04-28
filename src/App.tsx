/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_DATA } from './constants';
import { PortfolioData, Project } from './types';
import Hero from './components/sections/Hero';
import SelectedWork from './components/sections/SelectedWork';
import ProjectDetail from './components/sections/ProjectDetail';
import About from './components/sections/About';
import Contact from './components/sections/Contact';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminLogin from './components/admin/AdminLogin';

export default function App() {
  const [data, setData] = useState<PortfolioData>(INITIAL_DATA);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // For now, let's use a simple state. Later we will sync with Firestore.
  
  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  if (isAdminMode) {
    if (!isAuthenticated) {
      return (
        <div className="min-h-screen bg-white">
          <AdminLogin 
            onSuccess={() => setIsAuthenticated(true)} 
            onCancel={() => setIsAdminMode(false)} 
          />
        </div>
      );
    }
    return (
      <div className="min-h-screen bg-gray-50">
        <AdminDashboard 
          data={data} 
          onUpdate={setData} 
          onExit={() => setIsAdminMode(false)} 
        />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-brand-bg text-brand-ink">
      <nav className="fixed top-0 left-0 w-full z-40 bg-brand-bg/90 backdrop-blur-md border-b border-brand-border pointer-events-none">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between pointer-events-auto">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-sm font-display font-medium tracking-tighter cursor-pointer hover:opacity-70 transition-opacity uppercase"
          >
            {data.name}
          </button>
          <div className="flex gap-8 text-[11px] font-medium tracking-widest uppercase text-brand-muted">
            <button 
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-brand-ink transition-colors cursor-pointer"
            >
              Work
            </button>
            <button 
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-brand-ink transition-colors cursor-pointer"
            >
              About
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-brand-ink transition-colors cursor-pointer"
            >
              Contact
            </button>
            <button 
              onClick={() => setIsAdminMode(true)}
              className="hover:text-brand-ink transition-all opacity-40 hover:opacity-100 cursor-pointer"
            >
              Admin
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <Hero data={data} />
        <section id="work" className="py-24 border-t border-brand-border">
          <SelectedWork projects={data.projects} onProjectClick={handleProjectClick} />
        </section>
        <section id="about" className="bg-brand-card text-brand-ink border-y border-brand-border">
          <About data={data.about} />
        </section>
        <section id="contact" className="border-t border-gray-100">
          <Contact data={data.contact} />
        </section>
      </main>

      <footer className="py-20 px-6 text-center border-t border-brand-border">
        <p className="text-[10px] text-brand-muted uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} {data.name}. ALL RIGHTS RESERVED.
        </p>
      </footer>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail 
            project={selectedProject} 
            onClose={closeModal} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
