import React, { useState } from 'react';
import WizardLayout from './FormLeft';
import ExpCard from './ExpCard';
import { useExpRegister } from '../Queries/Expreg';

const inputClass = 'w-full rounded-lg border border-[#344456] bg-[#0b1118] px-3.5 py-3 text-sm text-[#f2f6f8] placeholder:text-[#718096] outline-none transition focus:border-[#8db6a5] focus:ring-2 focus:ring-[#8db6a5]/20 disabled:cursor-not-allowed disabled:opacity-45';
const emptyForm = { company: '', designation: '', employment_type: '', location: '', start_date: '', end_date: '', currently_working: false, description: '' };

const ExperienceForm = ({ onNext, onBack }) => {
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState('');
    const expreg = useExpRegister();

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
        if (error) setError('');
    };

    const validate = (f) => {
        if (!f.company || !f.designation || !f.start_date) return 'Company, Role, and Start Date are required.';
        if (!f.currently_working && f.start_date && f.end_date && f.start_date > f.end_date) return 'End date cannot be before start date.';
        return null;
    };

    const handleSave = () => {
        const err = validate(form);
        if (err) return setError(err);
        expreg.mutate(form, {
            onSuccess: () => setForm(emptyForm),
            onError: () => setError('Failed to save experience')
        });
    };

    const handleSubmit = () => {
        if (form.company || form.role) {
            return setError('You have unsaved changes. Save the experience first, or clear the form.');
        }
        if (onNext) onNext();
    };

    return (
        <WizardLayout step={3} title="Experience" description="Add your work history, internships, and roles.">
            <h2 className="mb-6 border-b border-[#263748] pb-4 text-lg font-semibold text-white">Experience details</h2>
            <div className="flex flex-col gap-6">
                <ExpCard />

                <div className="border-t border-[#263748] pt-6">
                    <h3 className="mb-4 text-sm font-semibold text-[#e8eef2]">Add experience</h3>
                    {error && <div role="alert" className="mb-4 rounded-lg border border-[#a45e56]/45 bg-[#a45e56]/10 px-4 py-3 text-sm text-[#f0aaa0]">{error}</div>}

                    <div className="flex flex-col gap-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="company" className="text-[13px] font-medium text-[#d5dfe7]">Company <span className="text-[#e2a090]">*</span></label>
                                <input id="company" type="text" name="company" value={form.company} onChange={handleChange} placeholder="e.g., Google" className={inputClass} />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="designation" className="text-[13px] font-medium text-[#d5dfe7]">Role <span className="text-[#e2a090]">*</span></label>
                                <input id="designation" type="text" name="designation" value={form.designation} onChange={handleChange} placeholder="e.g., Software Engineer" className={inputClass} />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="employment_type" className="text-[13px] font-medium text-[#d5dfe7]">Employment type</label>
                                <select id="employment_type" name="employment_type" value={form.employment_type} onChange={handleChange} className={`${inputClass} appearance-none [color-scheme:dark]`}>
                                    <option value="" disabled>Select Type...</option>
                                    <option value="FULL_TIME">Full Time</option>
                                    <option value="INTERN">Intern</option>
                                    <option value="PART_TIME">Part Time</option>
                                    <option value="CONTRACT">Contract</option>
                                </select>
                            </div>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="location" className="text-[13px] font-medium text-[#d5dfe7]">Location</label>
                                <input id="location" type="text" name="location" value={form.location} onChange={handleChange} placeholder="e.g., San Francisco, CA (Remote)" className={inputClass} />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="start_date" className="text-[13px] font-medium text-[#d5dfe7]">Start date <span className="text-[#e2a090]">*</span></label>
                                <input id="start_date" type="date" name="start_date" value={form.start_date} onChange={handleChange} className={`${inputClass} [color-scheme:dark]`} />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="end_date" className="text-[13px] font-medium text-[#d5dfe7]">End date</label>
                                <input id="end_date" type="date" name="end_date" value={form.end_date} onChange={handleChange} disabled={form.currently_working} className={`${inputClass} [color-scheme:dark]`} />
                            </div>
                        </div>

                        <div className="flex items-center gap-2.5 rounded-lg border border-[#344456] bg-[#0b1118]/70 px-4 py-3.5">
                            <input type="checkbox" id="currently_working" name="currently_working" checked={form.currently_working} onChange={handleChange} className="h-4 w-4 rounded accent-[#cfeae0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1118]" />
                            <label htmlFor="currently_working" className="text-sm font-medium text-[#d5dfe7]">I currently work here</label>
                        </div>

                        <div className="mt-2 flex flex-col gap-2">
                            <label htmlFor="description" className="text-[13px] font-medium text-[#d5dfe7]">Description</label>
                            <textarea id="description" name="description" value={form.description} onChange={handleChange} placeholder="Describe your responsibilities and achievements..." rows="4" className={`${inputClass} min-h-28 resize-y leading-6`}></textarea>
                        </div>

                        <div className="mt-2 flex justify-start">
                            <button type="button" onClick={handleSave} disabled={expreg.isPending} className="flex items-center gap-2 rounded-lg border border-[#405367] bg-[#182535] px-4 py-2.5 text-xs font-medium text-[#d5dfe7] transition hover:border-[#8db6a5] hover:bg-[#1c2d3e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5] disabled:opacity-50">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> 
                                {expreg.isPending ? 'Saving…' : 'Save this experience'}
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

export default ExperienceForm;
