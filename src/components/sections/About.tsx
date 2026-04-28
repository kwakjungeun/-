import React from 'react';
import { motion } from 'motion/react';
import { AboutData } from '../../types';

interface AboutProps {
  data: AboutData;
}

const formatEducationPeriod = (start: string, end: string) => {
  const format = (value: string) => {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${year}.${month}`;
  };
  const formattedStart = format(start);
  const formattedEnd = format(end);
  if (formattedStart && formattedEnd) return `${formattedStart} - ${formattedEnd}`;
  return formattedStart || formattedEnd;
};

export default function About({ data }: AboutProps) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
        {/* Left: Image (4/12 columns) */}
        <div className="lg:col-span-4 lg:sticky lg:top-32">
          <div className="aspect-[3/4] bg-brand-card border border-brand-border overflow-hidden">
            {data.imageUrl ? (
              <img 
                src={data.imageUrl} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                alt="Profile" 
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-brand-muted italic text-xs">
                No image provided
              </div>
            )}
          </div>
        </div>

        {/* Right: Content (8/12 columns) */}
        <div className="lg:col-span-8">
          <div className="mb-20">
            <h3 className="text-3xl md:text-5xl font-display font-medium tracking-tighter mb-12 leading-[1.45] text-brand-ink uppercase">
              {data.intro}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
              {data.strengths.map((strength, index) => (
                <motion.div
                  key={strength.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="space-y-4"
                >
                  <h4 className="text-xl font-display font-semibold tracking-tight uppercase">{strength.title}</h4>
                  <p className="text-brand-muted leading-[1.45]">
                    {strength.description}
                  </p>
                  <div className="inline-block px-3 py-1 border border-brand-border rounded-full text-[10px] text-brand-muted font-medium uppercase tracking-widest">
                    {strength.evidence}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-24 pt-20 border-t border-brand-border">
            {data.education && data.education.length > 0 && (
              <section>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-muted mb-12">Education</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                  {data.education.map((edu, idx) => (
                    <div key={idx} className="group">
                      <p className="text-[11px] font-mono whitespace-pre text-brand-muted mb-2">
                        {formatEducationPeriod(edu.startDate, edu.endDate)}
                      </p>
                      <h5 className="text-xl font-display font-medium tracking-tight mb-1 uppercase">{edu.school}</h5>
                      <p className="text-sm text-brand-accent uppercase tracking-widest font-bold">{edu.department}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {data.workExperience && data.workExperience.length > 0 && (
              <section>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-muted mb-12">Work Experience</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                  {data.workExperience.map((exp, idx) => (
                    <div key={idx} className="group">
                      <p className="text-[11px] font-mono whitespace-pre text-brand-muted mb-2">{exp.period}</p>
                      <h5 className="text-xl font-display font-medium tracking-tight mb-1 uppercase">{exp.company}</h5>
                      <p className="text-sm text-brand-accent mb-4 uppercase tracking-widest font-bold">{exp.role}</p>
                      <p className="text-sm text-brand-muted leading-relaxed group-hover:text-brand-ink transition-colors">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {data.otherExperience && data.otherExperience.length > 0 && (
              <section>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-muted mb-12">Other Activities</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                  {data.otherExperience.map((exp, idx) => (
                    <div key={idx} className="group">
                      <p className="text-[11px] font-mono whitespace-pre text-brand-muted mb-2">{exp.period}</p>
                      <h5 className="text-xl font-display font-medium tracking-tight mb-1 uppercase">{exp.company}</h5>
                      <p className="text-sm text-brand-accent mb-4 uppercase tracking-widest font-bold">{exp.role}</p>
                      <p className="text-sm text-brand-muted leading-relaxed group-hover:text-brand-ink transition-colors">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-muted mb-8">Expertise</h4>
              <div className="flex flex-wrap gap-4">
                {data.skills.map(skill => (
                  <span 
                    key={skill} 
                    className="px-6 py-3 bg-white/40 backdrop-blur-md border border-white/40 rounded-full text-sm font-display font-medium tracking-tight hover:bg-white/60 transition-all cursor-default uppercase shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
