import React, { useState } from 'react';
import WizardLayout from './FormLeft';
import EduCard from './EduCard';
import { useEduRegister } from '../Queries/Edureg';

const inputClass = 'w-full rounded-lg border border-[#344456] bg-[#0b1118] px-3.5 py-3 text-sm text-[#f2f6f8] placeholder:text-[#718096] outline-none transition focus:border-[#8db6a5] focus:ring-2 focus:ring-[#8db6a5]/20';
const emptyForm = { institute: '', degree: '', field_of_study: '', start_date: '', end_date: '', cgpa: '', description: '' };

const EducationForm = ({ onNext, onBack }) => {
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState('');
    const edureg = useEduRegister();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        if (error) setError('');
    };

    const validate = (f) => {
        if (!f.institute || !f.degree || !f.start_date) return 'Institution, Degree, and Start Date are required.';
        if (f.start_date && f.end_date && f.start_date > f.end_date) return 'End date cannot be before start date.';
        if (f.cgpa && Number(f.cgpa) < 0) return 'CGPA cannot be negative.';
        return null;
    };

    const handleSave = () => {
        const err = validate(form);
        if (err) return setError(err);
        edureg.mutate(form, {
            onSuccess: () => setForm(emptyForm),
            onError: () => setError('Failed to save institution')
        });
    };

    const handleSubmit = () => {
        if (form.institute || form.degree) {
            return setError('You have unsaved changes. Save the institution first, or clear the form.');
        }
        if (onNext) onNext();
    };

    return (
        <WizardLayout step={2} title="Education" description="Add the schools, programs, and qualifications on your profile.">
            <h2 className="mb-6 border-b border-[#263748] pb-4 text-lg font-semibold text-white">Education details</h2>
            
            <div className="flex flex-col gap-6">
                <EduCard />

                <div className="border-t border-[#263748] pt-6">
                    <h3 className="mb-4 text-sm font-semibold text-[#e8eef2]">Add institution</h3>
                    {error && <div role="alert" className="mb-4 rounded-lg border border-[#a45e56]/45 bg-[#a45e56]/10 px-4 py-3 text-sm text-[#f0aaa0]">{error}</div>}

                    <div className="flex flex-col gap-5">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="institute" className="text-[13px] font-medium text-[#d5dfe7]">Institute / University <span className="text-[#e2a090]">*</span></label>
                            <input id="institute" type="text" name="institute" value={form.institute} onChange={handleChange} placeholder="e.g., Indian Institute of Information Technology Bhopal" className={inputClass} />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="degree" className="text-[13px] font-medium text-[#d5dfe7]">Degree <span className="text-[#e2a090]">*</span></label>
                                <input id="degree" type="text" name="degree" value={form.degree} onChange={handleChange} placeholder="e.g., Class XII, B.Tech" className={inputClass} />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="field_of_study" className="text-[13px] font-medium text-[#d5dfe7]">Field of study</label>
                                <input id="field_of_study" type="text" name="field_of_study" value={form.field_of_study} onChange={handleChange} placeholder="e.g., Computer Science" className={inputClass} />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="start_date" className="text-[13px] font-medium text-[#d5dfe7]">Start date <span className="text-[#e2a090]">*</span></label>
                                <input id="start_date" type="date" name="start_date" value={form.start_date} onChange={handleChange} className={`${inputClass} [color-scheme:dark]`} />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="end_date" className="text-[13px] font-medium text-[#d5dfe7]">End date</label>
                                <input id="end_date" type="date" name="end_date" value={form.end_date} onChange={handleChange} className={`${inputClass} [color-scheme:dark]`} />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 sm:w-1/2 sm:pr-2.5">
                            <label htmlFor="cgpa" className="text-[13px] font-medium text-[#d5dfe7]">CGPA / Percentage</label>
                            <input id="cgpa" type="number" step="0.01" name="cgpa" value={form.cgpa} onChange={handleChange} placeholder="e.g., 94.5 or 8.4" className={inputClass} />
                        </div>

                        <div className="mt-2 flex flex-col gap-2">
                            <label htmlFor="description" className="text-[13px] font-medium text-[#d5dfe7]">Description / Coursework</label>
                            <textarea id="description" name="description" value={form.description} onChange={handleChange} placeholder="Mention relevant coursework..." rows="3" className={`${inputClass} resize-y leading-6`}></textarea>
                        </div>

                        <div className="mt-2 flex justify-start">
                            <button type="button" onClick={handleSave} disabled={edureg.isPending} className="flex items-center gap-2 rounded-lg border border-[#405367] bg-[#182535] px-4 py-2.5 text-xs font-medium text-[#d5dfe7] transition hover:border-[#8db6a5] hover:bg-[#1c2d3e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5] disabled:opacity-50">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> 
                                {edureg.isPending ? 'Saving…' : 'Save this institution'}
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

export default EducationForm;
