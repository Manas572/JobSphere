import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Skilldropdown from './Skilldropdown';
import { useSkillinfo } from '../Queries/Skillfetch';
import { useProUpdate } from '../Queries/Proupd';

const inputClass = 'w-full rounded-lg border border-[#344456] bg-[#0b1118] px-3.5 py-3 text-sm text-[#f2f6f8] placeholder:text-[#718096] outline-none transition focus:border-[#8db6a5] focus:ring-2 focus:ring-[#8db6a5]/20';
const labelClass = 'text-[13px] font-medium text-[#d5dfe7]';

const ProjectUpdateForm = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const [form, setForm] = useState(state || {});
    const [techStack, setTechStack] = useState(state?.tech_stack || []);
    const [error, setError] = useState('');
    const updateProj = useProUpdate();
    const { data: availableSkills } = useSkillinfo();
    
    const returnToProfile = () => navigate('/profile', { state: { step: 4 } });

    if (!state) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#0b1118] px-4 text-[#f2f6f8]">
                <div className="w-full max-w-md rounded-2xl border border-[#263748] bg-[#111a27] p-6 text-center shadow-xl shadow-black/20">
                    <h1 className="text-lg font-semibold">Project details unavailable</h1>
                    <p className="mt-2 text-sm text-[#91a1b1]">Return to your profile and open the entry again.</p>
                    <button type="button" onClick={returnToProfile} className="mt-5 rounded-lg border border-[#405367] px-4 py-2 text-sm font-medium text-[#d5dfe7] transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5]">
                        Back to profile
                    </button>
                </div>
            </main>
        );
    }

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

    const handleSubmit = (e) => {
        e.preventDefault();
        const err = validate(form);
        if (err) return setError(err);
        const payload = { ...form, tech_stack: techStack.map(s => s.id || s) };
        updateProj.mutate({ id: form.id, formData: payload }, {
            onSuccess: returnToProfile,
            onError: () => setError('Failed to update project.'),
        });
    };

    return (
        <main className="min-h-screen bg-[#0b1118] px-4 py-8 text-[#f2f6f8] sm:px-6 sm:py-12">
            <section className="mx-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-[#263748] bg-[#111a27] shadow-2xl shadow-black/25">
                <header className="border-b border-[#263748] px-5 py-6 sm:px-8 sm:py-7">
                    <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8db6a5]">
                        <span aria-hidden="true" className="h-px w-5 bg-[#8db6a5]/70" />Profile details
                    </p>
                    <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-[28px]">Edit your project</h1>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-[#91a1b1]">Update the links and technologies shown on your profile.</p>
                </header>

                <form onSubmit={handleSubmit} className="space-y-7 px-5 py-6 sm:px-8 sm:py-8">
                    {error && <div role="alert" className="rounded-lg border border-[#a45e56]/45 bg-[#a45e56]/10 px-4 py-3 text-sm text-[#f0aaa0]">{error}</div>}

                    <section aria-labelledby="project-basics-heading" className="space-y-4">
                        <div className="border-b border-[#263748] pb-3">
                            <h2 id="project-basics-heading" className="text-sm font-semibold text-[#e8eef2]">Project details</h2>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="name" className={labelClass}>Project name <span className="text-[#e2a090]">*</span></label>
                            <input id="name" type="text" name="name" value={form.name || ''} onChange={handleChange} className={inputClass} placeholder="e.g. Neighborhood Pantry" required />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="description" className={labelClass}>Description <span className="text-[#e2a090]">*</span></label>
                            <textarea id="description" name="description" value={form.description || ''} onChange={handleChange} rows="4" className={`${inputClass} min-h-28 resize-y leading-6`} placeholder="What does it do, and what did you contribute?" required />
                        </div>
                    </section>

                    <section aria-labelledby="project-links-heading" className="space-y-4">
                        <div className="border-b border-[#263748] pb-3">
                            <h2 id="project-links-heading" className="text-sm font-semibold text-[#e8eef2]">Project links</h2>
                        </div>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <label htmlFor="github_link" className={labelClass}>GitHub URL <span className="text-[#e2a090]">*</span></label>
                                <input id="github_link" type="url" name="github_link" value={form.github_link || ''} onChange={handleChange} className={inputClass} placeholder="https://github.com/…" required />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="deployed_link" className={labelClass}>Live project URL</label>
                                <input id="deployed_link" type="url" name="deployed_link" value={form.deployed_link || ''} onChange={handleChange} className={inputClass} placeholder="https://…" />
                            </div>
                        </div>
                    </section>

                    <section aria-labelledby="project-stack-heading" className="space-y-4">
                        <div className="border-b border-[#263748] pb-3">
                            <h2 id="project-stack-heading" className="text-sm font-semibold text-[#e8eef2]">Tools and technologies</h2>
                        </div>
                        <Skilldropdown variant="dark" onSelect={handleAddSkill} />

                        {techStack.length > 0 ? (
                            <ul aria-label="Selected technologies" className="flex min-h-12 flex-wrap gap-2 rounded-lg border border-[#263748] bg-[#0b1118]/65 p-3">
                                {techStack.map(skill => {
                                    const skillId = skill.id || skill;
                                    const matchedSkill = (availableSkills || []).find(s => s.id === skillId);
                                    const displayName = matchedSkill ? matchedSkill.name : (skill.name || skill);
                                    return (
                                        <li key={skillId} className="inline-flex items-center gap-2 rounded-md border border-[#405367] bg-[#182535] px-2.5 py-1.5 text-xs font-medium text-[#d5dfe7]">
                                            {displayName}
                                            <button type="button" aria-label={`Remove ${displayName}`} onClick={() => removeSkill(skillId)} className="rounded p-0.5 text-[#91a1b1] transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5]">
                                                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        ) : (
                            <p className="text-xs text-[#8292a2]">No technologies selected yet.</p>
                        )}
                    </section>

                    <footer className="flex flex-col-reverse gap-3 border-t border-[#263748] pt-5 sm:flex-row sm:items-center sm:justify-between">
                        <p className="hidden text-xs text-[#8292a2] sm:block">Changes will appear on your profile.</p>
                        <div className="flex items-center justify-end gap-3">
                            <button type="button" onClick={returnToProfile} className="rounded-lg px-4 py-2.5 text-sm font-medium text-[#a8b5c1] transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5]">Cancel</button>
                            <button type="submit" disabled={updateProj.isPending} className="rounded-lg bg-[#cfeae0] px-5 py-2.5 text-sm font-semibold text-[#131b2b] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cfeae0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111a27] disabled:cursor-wait disabled:opacity-60">
                                {updateProj.isPending ? 'Saving…' : 'Save project'}
                            </button>
                        </div>
                    </footer>
                </form>
            </section>
        </main>
    );
};

export default ProjectUpdateForm;
