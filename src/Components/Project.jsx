import React, { useState } from 'react';
import WizardLayout from './FormLeft';

import Skilldropdown from './Skilldropdown';
import { useProRegister } from '../Queries/Proreg';
import { useSkillinfo } from '../Queries/Skillfetch';
import ProjectCard from './ProCard';

const inputClass = 'w-full rounded-lg border border-[#344456] bg-[#0b1118] px-3.5 py-3 text-sm text-[#f2f6f8] placeholder:text-[#718096] outline-none transition focus:border-[#8db6a5] focus:ring-2 focus:ring-[#8db6a5]/20';
const emptyForm = { name: '', description: '', github_link: '', deployed_link: '' };

const ProjectForm = ({ onNext, onBack, step = 3 }) => {
    const [form, setForm] = useState(emptyForm);
    const [techStack, setTechStack] = useState([]);
    const [error, setError] = useState('');
    const projreg = useProRegister();
    const { data: availableSkills } = useSkillinfo();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        if (error) setError('');
    };

    const handleAddSkill = (newSkillObj) => {
        if (newSkillObj && !techStack.some(s => (s.id || s) === (newSkillObj.id || newSkillObj))) {
            setTechStack([...techStack, newSkillObj]);
        }
    };

    const removeSkill = (skillIdToRemove) => {
        setTechStack(techStack.filter(s => (s.id || s) !== skillIdToRemove));
    };

    const validate = (f) => {
        if (!f.name || !f.github_link || !f.description) return 'Name, Description, and GitHub link are required.';
        return null;
    };

    const handleSave = () => {
        const err = validate(form);
        if (err) return setError(err);
        
        const payload = { ...form, tech_stack: techStack.map(s => s.id || s) };
        projreg.mutate(payload, {
            onSuccess: () => { setForm(emptyForm); setTechStack([]); },
            onError: () => setError('Failed to save project')
        });
    };

    const handleSubmit = () => {
        if (form.name) return setError('You have unsaved changes. Save the project first, or clear the form.');
        if (onNext) onNext();
    };

    return (
        <WizardLayout step={4} title="Projects" description="Add your projects, links, and the tools you used.">
            <h2 className="mb-6 border-b border-[#263748] pb-4 text-lg font-semibold text-white">Project details</h2>
            
            <div className="flex flex-col gap-6">
                <ProjectCard />

                <div className="border-t border-[#263748] pt-6">
                    <h3 className="mb-4 text-sm font-semibold text-[#e8eef2]">Add project</h3>
                    {error && <div role="alert" className="mb-4 rounded-lg border border-[#a45e56]/45 bg-[#a45e56]/10 px-4 py-3 text-sm text-[#f0aaa0]">{error}</div>}

                    <div className="flex flex-col gap-5">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="name" className="text-[13px] font-medium text-[#d5dfe7]">Project name <span className="text-[#e2a090]">*</span></label>
                            <input id="name" type="text" name="name" value={form.name} onChange={handleChange} placeholder="e.g., E-commerce API" className={inputClass} />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="github_link" className="text-[13px] font-medium text-[#d5dfe7]">GitHub link <span className="text-[#e2a090]">*</span></label>
                                <input id="github_link" type="url" name="github_link" value={form.github_link} onChange={handleChange} placeholder="https://github.com/..." className={inputClass} />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="deployed_link" className="text-[13px] font-medium text-[#d5dfe7]">Deployed link</label>
                                <input id="deployed_link" type="url" name="deployed_link" value={form.deployed_link} onChange={handleChange} placeholder="https://..." className={inputClass} />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[13px] font-medium text-[#d5dfe7]">Tech stack</label>
                            <Skilldropdown variant="dark" onSelect={handleAddSkill} />
                            
                            {techStack.length > 0 && (
                                <div className="flex min-h-12 flex-wrap gap-2 rounded-lg border border-[#263748] bg-[#0b1118]/65 p-3">
                                    {techStack.map(skill => {
                                        const skillId = skill.id || skill;
                                        const matchedSkill = (availableSkills || []).find(s => s.id === skillId);
                                        const displayName = matchedSkill ? matchedSkill.name : (skill.name || skill);
                                        return (
                                            <span key={skillId} className="inline-flex items-center gap-2 rounded-md border border-[#405367] bg-[#182535] px-2.5 py-1.5 text-xs font-medium text-[#d5dfe7]">
                                                {displayName}
                                                <button type="button" aria-label={`Remove ${displayName}`} onClick={() => removeSkill(skillId)} className="rounded p-0.5 text-[#91a1b1] transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5]">
                                                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                </button>
                                            </span>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        <div className="mt-2 flex flex-col gap-2">
                            <label htmlFor="description" className="text-[13px] font-medium text-[#d5dfe7]">Description <span className="text-[#e2a090]">*</span></label>
                            <textarea id="description" name="description" value={form.description} onChange={handleChange} placeholder="What did you build and why?" rows="3" className={`${inputClass} min-h-24 resize-y leading-6`}></textarea>
                        </div>

                        <div className="mt-2 flex justify-start">
                            <button type="button" onClick={handleSave} disabled={projreg.isPending} className="flex items-center gap-2 rounded-lg border border-[#405367] bg-[#182535] px-4 py-2.5 text-xs font-medium text-[#d5dfe7] transition hover:border-[#8db6a5] hover:bg-[#1c2d3e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5] disabled:opacity-50">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> 
                                {projreg.isPending ? 'Saving…' : 'Save this project'}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#263748] pt-5">
                    <button type="button" onClick={onBack} className="rounded-lg px-4 py-2.5 text-sm font-medium text-[#a8b5c1] transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5]">← Back</button>
                    <button type="button" onClick={handleSubmit} className="rounded-lg bg-[#cfeae0] px-5 py-2.5 text-sm font-semibold text-[#131b2b] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cfeae0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111a27]">Save & continue</button>
                </div>
            </div>
        </WizardLayout>
    );
};

export default ProjectForm;
