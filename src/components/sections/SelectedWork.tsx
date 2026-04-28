import React from 'react';
import { motion } from 'motion/react';
import { Project } from '../../types';
import ProjectCard from './ProjectCard';

interface SelectedWorkProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
}

export default function SelectedWork({ projects, onProjectClick }: SelectedWorkProps) {
  // Sort projects by order (provided by data structure)
  const sortedProjects = [...projects].sort((a, b) => a.order - b.order);

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-16">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-4">
          Selected Work
        </h2>
        <div className="h-[1px] w-full bg-brand-border" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {sortedProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <ProjectCard project={project} onClick={() => onProjectClick(project)} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
