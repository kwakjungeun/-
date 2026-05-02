import React, { useState } from 'react';
import { PortfolioData, Project } from '../../types';
import { Plus, Trash2, Save, LogOut, ChevronRight, Image as ImageIcon } from 'lucide-react';

interface AdminDashboardProps {
  data: PortfolioData;
  onUpdate: (data: PortfolioData) => void;
  onExit: () => void;
}

export default function AdminDashboard({ data, onUpdate, onExit }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'general' | 'projects' | 'about'>('projects');
  
  const handleGeneralChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onUpdate({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  const addProject = () => {
    const newProject: Project = {
      id: Math.random().toString(36).substr(2, 9),
      title: "New Project",
      subtitle: "Short description",
      description: "Project Description",
      role: "Designer",
      tags: ["UI", "Brand"],
      images: ["https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop"],
      category: "experimental",
      order: data.projects.length + 1,
      isTeam: false,
      theme: 'light',
      details: {
        overview: "",
        problem: "",
        approach: "",
        design: "",
        outcome: "",
        period: "2024"
      }
    };
    onUpdate({
      ...data,
      projects: [...data.projects, newProject]
    });
  };

  const deleteProject = (id: string) => {
    onUpdate({
      ...data,
      projects: data.projects.filter(p => p.id !== id)
    });
  };

  const updateProjectField = (id: string, field: string, value: any) => {
    onUpdate({
      ...data,
      projects: data.projects.map(p => p.id === id ? { ...p, [field]: value } : p)
    });
  };

  const updateProjectDetailField = (id: string, field: string, value: string) => {
    onUpdate({
      ...data,
      projects: data.projects.map(p => 
        p.id === id ? { ...p, details: { ...p.details, [field]: value } } : p
      )
    });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-brand-bg text-brand-ink">
      {/* Sidebar */}
      <div className="w-64 bg-brand-card border-r border-brand-border flex flex-col">
        <div className="p-6 border-b border-brand-border">
          <h2 className="text-xl font-display font-bold tracking-tighter uppercase">ADMIN PANEL</h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('general')}
            className={`w-full text-left px-4 py-2 rounded-lg text-[11px] font-bold uppercase tracking-widest transition-colors ${activeTab === 'general' ? 'bg-brand-ink text-brand-bg' : 'hover:bg-brand-bg text-brand-muted'}`}
          >
            General Info
          </button>
          <button 
            onClick={() => setActiveTab('projects')}
            className={`w-full text-left px-4 py-2 rounded-lg text-[11px] font-bold uppercase tracking-widest transition-colors ${activeTab === 'projects' ? 'bg-brand-ink text-brand-bg' : 'hover:bg-brand-bg text-brand-muted'}`}
          >
            Projects
          </button>
          <button 
            onClick={() => setActiveTab('about')}
            className={`w-full text-left px-4 py-2 rounded-lg text-[11px] font-bold uppercase tracking-widest transition-colors ${activeTab === 'about' ? 'bg-brand-ink text-brand-bg' : 'hover:bg-brand-bg text-brand-muted'}`}
          >
            About & Experience
          </button>
        </nav>
        <div className="p-4 border-t border-brand-border">
          <button 
            onClick={onExit}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
          >
            <LogOut size={14} /> Exit Admin
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-brand-bg p-12">
        <div className="max-w-4xl mx-auto">
          {activeTab === 'general' && (
            <div className="space-y-8">
               <div>
                <h3 className="text-xl font-display font-bold uppercase tracking-widest mb-6">General Information</h3>
                <div className="space-y-6 bg-brand-card p-8 border border-brand-border rounded-lg">
                  <div className="grid gap-4">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Hero Background Photo</label>
                    <div className="flex items-start gap-6">
                      <div className="w-48 aspect-video bg-brand-bg border border-brand-border rounded overflow-hidden flex-shrink-0">
                        {data.heroImageUrl ? (
                          <img src={data.heroImageUrl} className="w-full h-full object-cover" alt="Hero Background" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-brand-muted">
                            <ImageIcon size={20} />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 space-y-4">
                        <label className="inline-flex items-center gap-2 px-4 py-2 bg-brand-ink text-brand-bg text-[10px] font-bold uppercase tracking-widest rounded cursor-pointer hover:opacity-80 transition-opacity">
                          <input 
                            type="file" 
                            className="hidden" 
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  onUpdate({
                                    ...data,
                                    heroImageUrl: reader.result as string
                                  });
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                          Upload Hero Image
                        </label>
                        <p className="text-[9px] text-brand-muted leading-relaxed uppercase tracking-widest max-w-xs">
                          Recommended: High-resolution landscape image.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="grid gap-4 pt-6 border-t border-brand-border">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Full Name</label>
                    <input 
                      name="name"
                      value={data.name}
                      onChange={handleGeneralChange}
                      className="w-full p-3 bg-brand-bg border border-brand-border rounded-lg focus:border-brand-ink outline-none transition-all"
                    />
                  </div>
                  <div className="grid gap-4">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Job Title</label>
                    <input 
                      name="jobTitle"
                      value={data.jobTitle}
                      onChange={handleGeneralChange}
                      className="w-full p-3 bg-brand-bg border border-brand-border rounded-lg focus:border-brand-ink outline-none transition-all"
                    />
                  </div>
                  <div className="grid gap-4">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">One-Liner Intro</label>
                    <textarea 
                      name="oneLiner"
                      value={data.oneLiner}
                      onChange={handleGeneralChange}
                      rows={3}
                      className="w-full p-3 bg-brand-bg border border-brand-border rounded-lg focus:border-brand-ink outline-none transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-display font-bold uppercase tracking-widest">Manage Projects</h3>
                <button 
                  onClick={addProject}
                  className="flex items-center gap-2 px-4 py-2 bg-brand-accent text-black text-[10px] font-bold uppercase tracking-widest rounded-lg hover:opacity-80 transition-colors"
                >
                  <Plus size={14} /> Add Project
                </button>
              </div>

              <div className="space-y-6">
                {data.projects.map((project) => (
                  <details key={project.id} className="group bg-brand-card border border-brand-border rounded-lg overflow-hidden transition-all">
                    <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-brand-bg rounded-lg overflow-hidden border border-brand-border">
                          <img src={project.images[0] || ""} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm tracking-tight uppercase">{project.title}</h4>
                          <p className="text-[10px] text-brand-muted uppercase tracking-widest">{project.subtitle}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={(e) => {
                            e.preventDefault();
                            deleteProject(project.id);
                          }}
                          className="p-2 text-brand-muted hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                        <ChevronRight size={16} className="text-brand-muted transform group-open:rotate-90 transition-transform" />
                      </div>
                    </summary>
                    
                    <div className="p-8 pt-0 border-t border-brand-border space-y-8">
                       <div className="grid grid-cols-2 gap-6 pt-8">
                          <div className="space-y-2">
                             <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Project Title</label>
                             <input 
                                value={project.title}
                                onChange={(e) => updateProjectField(project.id, 'title', e.target.value)}
                                className="w-full p-2 bg-brand-bg border border-brand-border rounded text-sm outline-none focus:border-brand-ink"
                             />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Short Subtitle</label>
                             <input 
                                value={project.subtitle}
                                onChange={(e) => updateProjectField(project.id, 'subtitle', e.target.value)}
                                className="w-full p-2 bg-brand-bg border border-brand-border rounded text-sm outline-none focus:border-brand-ink"
                             />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Project Date (Period)</label>
                             <input 
                                value={project.details.period}
                                onChange={(e) => updateProjectDetailField(project.id, 'period', e.target.value)}
                                className="w-full p-2 bg-brand-bg border border-brand-border rounded text-sm outline-none focus:border-brand-ink"
                                placeholder="e.g. 2024"
                             />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Description (Internal)</label>
                             <input 
                                value={project.description}
                                onChange={(e) => updateProjectField(project.id, 'description', e.target.value)}
                                className="w-full p-2 bg-brand-bg border border-brand-border rounded text-sm outline-none focus:border-brand-ink"
                             />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Role</label>
                             <input 
                                value={project.role}
                                onChange={(e) => updateProjectField(project.id, 'role', e.target.value)}
                                className="w-full p-2 bg-brand-bg border border-brand-border rounded text-sm outline-none focus:border-brand-ink"
                             />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Keywords (Comma separated)</label>
                             <input 
                                value={project.tags.join(', ')}
                                onChange={(e) => updateProjectField(project.id, 'tags', e.target.value.split(',').map(s => s.trim()))}
                                className="w-full p-2 bg-brand-bg border border-brand-border rounded text-sm outline-none focus:border-brand-ink"
                             />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Project Type</label>
                                <select 
                                   value={project.isTeam ? 'team' : 'individual'}
                                   onChange={(e) => updateProjectField(project.id, 'isTeam', e.target.value === 'team')}
                                   className="w-full p-2 bg-brand-bg border border-brand-border rounded text-sm outline-none focus:border-brand-ink"
                                >
                                   <option value="individual">Individual</option>
                                   <option value="team">Team</option>
                                </select>
                             </div>
                             <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Detail Theme</label>
                                <select 
                                   value={project.theme || 'light'}
                                   onChange={(e) => updateProjectField(project.id, 'theme', e.target.value)}
                                   className="w-full p-2 bg-brand-bg border border-brand-border rounded text-sm outline-none focus:border-brand-ink"
                                >
                                   <option value="light">Light (Original)</option>
                                   <option value="dark">Dark (Black)</option>
                                </select>
                             </div>
                          </div>
                       </div>
                       
                       <div className="space-y-4">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Project Images</label>
                          
                          {/* image list */}
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                             {project.images.map((img, idx) => (
                                <div key={idx} className="relative aspect-video group/img bg-brand-bg border border-brand-border rounded overflow-hidden">
                                   <img src={img} className="w-full h-full object-cover" alt="" />
                                   <button 
                                      onClick={() => {
                                         const newImages = [...project.images];
                                         newImages.splice(idx, 1);
                                         updateProjectField(project.id, 'images', newImages);
                                      }}
                                      className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover/img:opacity-100 transition-opacity"
                                   >
                                      <Trash2 size={12} />
                                   </button>
                                </div>
                             ))}
                             
                             <label className="relative aspect-video flex flex-col items-center justify-center border-2 border-dashed border-brand-border rounded cursor-pointer hover:border-brand-ink transition-colors group/upload">
                                <input 
                                   type="file" 
                                   className="hidden" 
                                   accept="image/*"
                                   multiple
                                   onChange={(e) => {
                                      const files = Array.from(e.target.files || []);
                                      files.forEach(file => {
                                         const reader = new FileReader();
                                         reader.onloadend = () => {
                                            const result = reader.result as string;
                                            // Handle multiple uploads safely
                                            onUpdate({
                                               ...data,
                                               projects: data.projects.map(p => 
                                                  p.id === project.id ? { ...p, images: [...p.images, result] } : p
                                               )
                                            });
                                         };
                                         reader.readAsDataURL(file);
                                      });
                                   }}
                                />
                                <Plus size={20} className="text-brand-muted group-hover/upload:text-brand-ink" />
                                <span className="text-[9px] font-bold uppercase tracking-widest text-brand-muted mt-2 group-hover/upload:text-brand-ink">Upload</span>
                             </label>
                          </div>
                       </div>

                       <div className="grid md:grid-cols-1 gap-12 pt-4">
                          <div className="space-y-6">
                             <h5 className="text-[10px] font-bold uppercase tracking-widest border-b border-brand-border pb-2 text-brand-muted">Project Meta</h5>
                             {/* Narrative section removed as requested by user - Problem, Approach, Outcome no longer displayed */}
                          </div>
                       </div>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="space-y-8">
               <div>
                <h3 className="text-xl font-display font-bold uppercase tracking-widest mb-6">About & Resume Info</h3>
                <div className="space-y-8 bg-brand-card p-8 border border-brand-border rounded-lg">
                  <div className="grid gap-4">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Profile Photo</label>
                    <div className="flex items-start gap-6">
                      <div className="w-32 aspect-[3/4] bg-brand-bg border border-brand-border rounded overflow-hidden flex-shrink-0">
                        {data.about.imageUrl ? (
                          <img src={data.about.imageUrl} className="w-full h-full object-cover" alt="Profile" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-brand-muted">
                            <ImageIcon size={20} />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 space-y-4">
                        <label className="inline-flex items-center gap-2 px-4 py-2 bg-brand-ink text-brand-bg text-[10px] font-bold uppercase tracking-widest rounded cursor-pointer hover:opacity-80 transition-opacity">
                          <input 
                            type="file" 
                            className="hidden" 
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  onUpdate({
                                    ...data,
                                    about: { ...data.about, imageUrl: reader.result as string }
                                  });
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                          Upload Photo
                        </label>
                        <p className="text-[9px] text-brand-muted leading-relaxed uppercase tracking-widest max-w-xs">
                          Recommended: Portrait orientation (3:4 aspect ratio). Images are converted to grayscale on the live site.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="grid gap-4 pt-8 border-t border-brand-border">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Main Intro Message</label>
                    <textarea 
                      value={data.about.intro}
                      onChange={(e) => onUpdate({ ...data, about: { ...data.about, intro: e.target.value } })}
                      rows={3}
                      className="w-full p-3 bg-brand-bg border border-brand-border rounded-lg focus:border-brand-ink outline-none transition-all"
                    />
                  </div>

                  <div className="grid gap-4 pt-8 border-t border-brand-border">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Work Experience</label>
                      <button 
                        onClick={() => {
                          const newExp = { company: "New Company", role: "Role", period: "2024 - Present", description: "Description" };
                          onUpdate({ ...data, about: { ...data.about, workExperience: [...(data.about.workExperience || []), newExp] } });
                        }}
                        className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 hover:text-brand-accent"
                      >
                        <Plus size={12} /> Add Work
                      </button>
                    </div>
                    <div className="space-y-4">
                      {(data.about.workExperience || []).map((exp, idx) => (
                        <div key={idx} className="p-4 border border-brand-border rounded relative group">
                          <button 
                            onClick={() => {
                              const newExp = data.about.workExperience.filter((_, i) => i !== idx);
                              onUpdate({ ...data, about: { ...data.about, workExperience: newExp } });
                            }}
                            className="absolute top-2 right-2 p-1 text-brand-muted hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 size={12} />
                          </button>
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <input 
                              value={exp.company}
                              onChange={(e) => {
                                const newExpArr = [...data.about.workExperience];
                                newExpArr[idx] = { ...newExpArr[idx], company: e.target.value };
                                onUpdate({ ...data, about: { ...data.about, workExperience: newExpArr } });
                              }}
                              className="bg-transparent border-b border-brand-border pb-1 text-sm focus:outline-none focus:border-brand-ink uppercase font-bold"
                              placeholder="Company"
                            />
                            <input 
                              value={exp.role}
                              onChange={(e) => {
                                const newExpArr = [...data.about.workExperience];
                                newExpArr[idx] = { ...newExpArr[idx], role: e.target.value };
                                onUpdate({ ...data, about: { ...data.about, workExperience: newExpArr } });
                              }}
                              className="bg-transparent border-b border-brand-border pb-1 text-sm focus:outline-none focus:border-brand-ink"
                              placeholder="Role"
                            />
                          </div>
                          <input 
                            value={exp.period}
                            onChange={(e) => {
                              const newExpArr = [...data.about.workExperience];
                              newExpArr[idx] = { ...newExpArr[idx], period: e.target.value };
                              onUpdate({ ...data, about: { ...data.about, workExperience: newExpArr } });
                            }}
                            className="bg-transparent border-b border-brand-border pb-1 text-[10px] focus:outline-none focus:border-brand-ink mb-4 w-full"
                            placeholder="Period"
                          />
                          <textarea 
                            value={exp.description}
                            onChange={(e) => {
                              const newExpArr = [...data.about.workExperience];
                              newExpArr[idx] = { ...newExpArr[idx], description: e.target.value };
                              onUpdate({ ...data, about: { ...data.about, workExperience: newExpArr } });
                            }}
                            className="bg-transparent border border-brand-border p-2 text-xs focus:outline-none focus:border-brand-ink w-full min-h-[60px]"
                            placeholder="Description"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 pt-8 border-t border-brand-border">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Other Activities</label>
                      <button 
                        onClick={() => {
                          const newExp = { company: "Activity Name", role: "Role", period: "2024", description: "Description" };
                          onUpdate({ ...data, about: { ...data.about, otherExperience: [...(data.about.otherExperience || []), newExp] } });
                        }}
                        className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 hover:text-brand-accent"
                      >
                        <Plus size={12} /> Add Activity
                      </button>
                    </div>
                    <div className="space-y-4">
                      {(data.about.otherExperience || []).map((exp, idx) => (
                        <div key={idx} className="p-4 border border-brand-border rounded relative group">
                          <button 
                            onClick={() => {
                              const newExp = data.about.otherExperience.filter((_, i) => i !== idx);
                              onUpdate({ ...data, about: { ...data.about, otherExperience: newExp } });
                            }}
                            className="absolute top-2 right-2 p-1 text-brand-muted hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 size={12} />
                          </button>
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <input 
                              value={exp.company}
                              onChange={(e) => {
                                const newExpArr = [...data.about.otherExperience];
                                newExpArr[idx] = { ...newExpArr[idx], company: e.target.value };
                                onUpdate({ ...data, about: { ...data.about, otherExperience: newExpArr } });
                              }}
                              className="bg-transparent border-b border-brand-border pb-1 text-sm focus:outline-none focus:border-brand-ink uppercase font-bold"
                              placeholder="Activity Name"
                            />
                            <input 
                              value={exp.role}
                              onChange={(e) => {
                                const newExpArr = [...data.about.otherExperience];
                                newExpArr[idx] = { ...newExpArr[idx], role: e.target.value };
                                onUpdate({ ...data, about: { ...data.about, otherExperience: newExpArr } });
                              }}
                              className="bg-transparent border-b border-brand-border pb-1 text-sm focus:outline-none focus:border-brand-ink"
                              placeholder="Role"
                            />
                          </div>
                          <input 
                            value={exp.period}
                            onChange={(e) => {
                              const newExpArr = [...data.about.otherExperience];
                              newExpArr[idx] = { ...newExpArr[idx], period: e.target.value };
                              onUpdate({ ...data, about: { ...data.about, otherExperience: newExpArr } });
                            }}
                            className="bg-transparent border-b border-brand-border pb-1 text-[10px] focus:outline-none focus:border-brand-ink mb-4 w-full"
                            placeholder="Period"
                          />
                          <textarea 
                            value={exp.description}
                            onChange={(e) => {
                              const newExpArr = [...data.about.otherExperience];
                              newExpArr[idx] = { ...newExpArr[idx], description: e.target.value };
                              onUpdate({ ...data, about: { ...data.about, otherExperience: newExpArr } });
                            }}
                            className="bg-transparent border border-brand-border p-2 text-xs focus:outline-none focus:border-brand-ink w-full min-h-[60px]"
                            placeholder="Description"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 pt-8 border-t border-brand-border">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Education</label>
                      <button
                        onClick={() => {
                          const newEdu = { school: "School Name", department: "Department", startDate: "", endDate: "" };
                          onUpdate({ ...data, about: { ...data.about, education: [...(data.about.education || []), newEdu] } });
                        }}
                        className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 hover:text-brand-accent"
                      >
                        <Plus size={12} /> Add Education
                      </button>
                    </div>
                    <div className="space-y-4">
                      {(data.about.education || []).map((edu, idx) => (
                        <div key={idx} className="p-4 border border-brand-border rounded relative group">
                          <button
                            onClick={() => {
                              const newEduArr = (data.about.education || []).filter((_, i) => i !== idx);
                              onUpdate({ ...data, about: { ...data.about, education: newEduArr } });
                            }}
                            className="absolute top-2 right-2 p-1 text-brand-muted hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 size={12} />
                          </button>
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="space-y-1">
                              <label className="text-[9px] font-bold uppercase tracking-widest text-brand-muted">School</label>
                              <input
                                value={edu.school}
                                onChange={(e) => {
                                  const newEduArr = [...(data.about.education || [])];
                                  newEduArr[idx] = { ...newEduArr[idx], school: e.target.value };
                                  onUpdate({ ...data, about: { ...data.about, education: newEduArr } });
                                }}
                                className="bg-transparent border-b border-brand-border pb-1 text-sm focus:outline-none focus:border-brand-ink uppercase font-bold w-full"
                                placeholder="School Name"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] font-bold uppercase tracking-widest text-brand-muted">Department</label>
                              <input
                                value={edu.department}
                                onChange={(e) => {
                                  const newEduArr = [...(data.about.education || [])];
                                  newEduArr[idx] = { ...newEduArr[idx], department: e.target.value };
                                  onUpdate({ ...data, about: { ...data.about, education: newEduArr } });
                                }}
                                className="bg-transparent border-b border-brand-border pb-1 text-sm focus:outline-none focus:border-brand-ink w-full"
                                placeholder="Department"
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="text-[9px] font-bold uppercase tracking-widest text-brand-muted">Start Date</label>
                              <input
                                type="date"
                                value={edu.startDate}
                                onChange={(e) => {
                                  const newEduArr = [...(data.about.education || [])];
                                  newEduArr[idx] = { ...newEduArr[idx], startDate: e.target.value };
                                  onUpdate({ ...data, about: { ...data.about, education: newEduArr } });
                                }}
                                className="bg-brand-bg border border-brand-border rounded p-2 text-xs focus:outline-none focus:border-brand-ink w-full"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] font-bold uppercase tracking-widest text-brand-muted">End Date</label>
                              <input
                                type="date"
                                value={edu.endDate}
                                onChange={(e) => {
                                  const newEduArr = [...(data.about.education || [])];
                                  newEduArr[idx] = { ...newEduArr[idx], endDate: e.target.value };
                                  onUpdate({ ...data, about: { ...data.about, education: newEduArr } });
                                }}
                                className="bg-brand-bg border border-brand-border rounded p-2 text-xs focus:outline-none focus:border-brand-ink w-full"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 pt-8 border-t border-brand-border">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Expertise / Skills</label>
                      <button 
                        onClick={() => {
                          onUpdate({ ...data, about: { ...data.about, skills: [...data.about.skills, "New Skill"] } });
                        }}
                        className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 hover:text-brand-accent"
                      >
                        <Plus size={12} /> Add Skill
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {data.about.skills.map((skill, idx) => (
                        <div key={idx} className="flex items-center gap-2 bg-brand-bg border border-brand-border px-3 py-1 rounded">
                          <input 
                            value={skill}
                            onChange={(e) => {
                              const newSkills = [...data.about.skills];
                              newSkills[idx] = e.target.value;
                              onUpdate({ ...data, about: { ...data.about, skills: newSkills } });
                            }}
                            className="bg-transparent text-xs focus:outline-none min-w-[80px]"
                          />
                          <button 
                            onClick={() => {
                              const newSkills = data.about.skills.filter((_, i) => i !== idx);
                              onUpdate({ ...data, about: { ...data.about, skills: newSkills } });
                            }}
                            className="text-brand-muted hover:text-red-500"
                          >
                            <Trash2 size={10} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 pt-8 border-t border-brand-border">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Strengths</label>
                      <button 
                        onClick={() => {
                          const newStr = { title: "New Strength", description: "Description", evidence: "Evidence" };
                          onUpdate({ ...data, about: { ...data.about, strengths: [...data.about.strengths, newStr] } });
                        }}
                        className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 hover:text-brand-accent"
                      >
                        <Plus size={12} /> Add Strength
                      </button>
                    </div>
                    <div className="space-y-4">
                      {data.about.strengths.map((str, idx) => (
                        <div key={idx} className="p-4 border border-brand-border rounded relative group space-y-3">
                          <button 
                            onClick={() => {
                              const newStr = data.about.strengths.filter((_, i) => i !== idx);
                              onUpdate({ ...data, about: { ...data.about, strengths: newStr } });
                            }}
                            className="absolute top-2 right-2 p-1 text-brand-muted hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 size={12} />
                          </button>
                          <input 
                            value={str.title}
                            onChange={(e) => {
                              const newStr = [...data.about.strengths];
                              newStr[idx] = { ...newStr[idx], title: e.target.value };
                              onUpdate({ ...data, about: { ...data.about, strengths: newStr } });
                            }}
                            className="bg-transparent border-b border-brand-border pb-1 text-sm focus:outline-none focus:border-brand-ink font-bold w-full"
                          />
                          <textarea 
                            value={str.description}
                            onChange={(e) => {
                              const newStr = [...data.about.strengths];
                              newStr[idx] = { ...newStr[idx], description: e.target.value };
                              onUpdate({ ...data, about: { ...data.about, strengths: newStr } });
                            }}
                            className="bg-transparent border border-brand-border p-2 text-xs focus:outline-none focus:border-brand-ink w-full min-h-[60px]"
                          />
                          <input 
                            value={str.evidence}
                            onChange={(e) => {
                              const newStr = [...data.about.strengths];
                              newStr[idx] = { ...newStr[idx], evidence: e.target.value };
                              onUpdate({ ...data, about: { ...data.about, strengths: newStr } });
                            }}
                            className="bg-transparent border-b border-brand-border pb-1 text-[10px] focus:outline-none focus:border-brand-ink w-full"
                            placeholder="Evidence / Keywords"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-12 flex justify-end pb-12">
             <button 
              onClick={onExit}
              className="flex items-center gap-2 px-8 py-3 bg-brand-ink text-brand-bg text-[10px] font-bold uppercase tracking-[0.3em] rounded transition-all hover:opacity-80 active:scale-95"
            >
              <Save size={14} /> Commit Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
