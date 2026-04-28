import React from 'react';
import { motion } from 'motion/react';
import { Project } from '../../types';
import { X, ArrowLeft } from 'lucide-react';

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const isDark = project.theme === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`fixed inset-0 z-50 ${isDark ? 'bg-black' : 'bg-brand-bg'} overflow-y-auto`}
    >
      {/* Sticky Header */}
      <nav className={`fixed top-0 left-0 w-full z-10 ${isDark ? 'bg-black/90 border-white/10' : 'bg-brand-bg/90 border-brand-border'} backdrop-blur-md border-b`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button 
            onClick={onClose}
            className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest hover:opacity-70 transition-opacity ${isDark ? 'text-white' : 'text-brand-ink'}`}
          >
            <ArrowLeft size={14} />
            Return
          </button>
          <button 
            onClick={onClose}
            className={`p-2 rounded-full transition-colors ${isDark ? 'hover:bg-white/10 text-white' : 'hover:bg-brand-card text-brand-ink'}`}
          >
            <X size={20} />
          </button>
        </div>
      </nav>

      <div className="pt-20">
        <div className="max-w-5xl mx-auto px-6 py-20">
          {/* Header Info */}
          <div className="mb-24">
            <div className={`flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] mb-6 ${isDark ? 'text-white/60' : 'text-brand-muted'}`}>
              <span className="text-brand-accent">CASE STUDY</span>
              <span>/</span>
              <span>{project.details.period}</span>
            </div>
            <h1 className={`text-4xl md:text-7xl font-display font-medium tracking-tighter mb-8 max-w-2xl uppercase ${isDark ? 'text-white' : 'text-brand-ink'}`}>
              {project.title}
            </h1>
            <p className={`text-xl font-sans leading-tight italic ${isDark ? 'text-white/60' : 'text-brand-muted'}`}>
              &ldquo;{project.subtitle}&rdquo;
            </p>
          </div>

          <div className={`h-[1px] w-full mb-24 ${isDark ? 'bg-white/10' : 'bg-brand-border'}`} />

          {/* Image Gallery */}
          <div className={`flex flex-col mb-24 border overflow-hidden ${isDark ? 'border-white/10' : 'border-brand-border'}`}>
            {project.images.map((img, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className={`w-full aspect-video overflow-hidden ${isDark ? 'bg-white/5' : 'bg-brand-card'}`}
              >
                <img 
                  src={img} 
                  alt={`${project.title} gallery ${idx + 1}`} 
                  className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
                />
              </motion.div>
            ))}
          </div>

          {/* Project Content Sections */}
          <div className="mb-40">
            <div className={`p-12 border transition-colors ${isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-brand-card border-brand-border text-brand-ink'}`}>
               <div className="flex flex-wrap gap-4">
                  {project.tags.map(tag => (
                    <span key={tag} className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 border rounded-full ${isDark ? 'border-white/20 text-white/80' : 'border-brand-border text-brand-muted'}`}>
                      {tag}
                    </span>
                  ))}
               </div>
               <div className="mt-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                  <div className={`text-[10px] font-bold uppercase tracking-widest ${isDark ? 'text-white/60' : 'text-brand-muted'}`}>
                    Role: {project.role}
                  </div>
                  <div className="px-4 py-2 bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-[10px] font-bold uppercase tracking-[0.2em]">
                    {project.isTeam ? 'Team Project' : 'Individual Project'}
                  </div>
               </div>
            </div>
          </div>
          
          <div className="text-center pb-20">
             <button 
                onClick={onClose}
                className={`group inline-flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.2em] h-14 px-12 transition-all ${isDark ? 'bg-white text-black hover:bg-white/80' : 'bg-brand-ink text-brand-bg hover:bg-brand-muted'}`}
              >
                Return
              </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
