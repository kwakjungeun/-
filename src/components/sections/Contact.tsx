import React from 'react';
import { motion } from 'motion/react';
import { PortfolioData } from '../../types';
import { Mail, Github, Linkedin, ExternalLink } from 'lucide-react';

interface ContactProps {
  data: PortfolioData['contact'];
}

export default function Contact({ data }: ContactProps) {
  return (
    <section className="max-w-4xl mx-auto px-6 py-40">
      <div className="flex flex-col items-start text-left">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-12">
          04 / Get in Touch
        </h2>
        
        <a 
          href={`mailto:${data.email}`}
          className="text-4xl md:text-7xl font-display font-medium tracking-tighter hover:text-brand-muted transition-colors mb-16 break-all uppercase"
        >
          {data.email}
        </a>

        <div className="flex flex-wrap gap-12 text-[10px] font-bold uppercase tracking-[0.2em]">
          <a href={data.pdfUrl} download className="flex items-center gap-2 hover:line-through transition-all opacity-60 hover:opacity-100">
            Download PDF <ExternalLink size={12} />
          </a>
          {data.github && (
            <a href={`https://${data.github}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:line-through transition-all opacity-60 hover:opacity-100">
              Github <Github size={12} />
            </a>
          )}
          {data.linkedin && (
            <a href={`https://${data.linkedin}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:line-through transition-all opacity-60 hover:opacity-100">
              LinkedIn <Linkedin size={12} />
            </a>
          )}
        </div>

        <div className="mt-32 w-full h-[1px] bg-brand-border" />
        <div className="mt-4 flex items-center gap-2 text-[10px] text-brand-muted uppercase tracking-widest">
           <div className="w-2 h-2 bg-brand-accent rounded-full animate-pulse" />
           Available for new projects
        </div>
      </div>
    </section>
  );
}
