import React from 'react';
import { motion } from 'motion/react';
import { Project } from '../../types';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <div 
      className="group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative aspect-video overflow-hidden mb-6 bg-brand-card border border-brand-border group-hover:border-brand-ink transition-colors duration-500">
        <motion.img
          src={project.images[0] || ""}
          alt={project.title}
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
          whileHover={{ scale: 1.05 }}
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
        
        <div className="absolute top-4 right-4 bg-brand-ink text-brand-bg p-2 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight size={16} />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span key={tag} className="text-[9px] font-bold uppercase tracking-widest text-brand-muted border border-brand-border px-2 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        <h3 className="text-base font-display font-bold tracking-tight uppercase">
          {project.title}
        </h3>
        
        <p className="text-[11px] text-brand-muted line-clamp-2 leading-relaxed">
          {project.subtitle}
        </p>
      </div>
    </div>
  );
}
