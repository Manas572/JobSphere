import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useExpUpdate } from '../Queries/Expupd';

const inputClass = 'w-full rounded-lg border border-[#344456] bg-[#0b1118] px-3.5 py-3 text-sm text-[#f2f6f8] placeholder:text-[#718096] outline-none transition focus:border-[#8db6a5] focus:ring-2 focus:ring-[#8db6a5]/20 disabled:cursor-not-allowed disabled:opacity-45';
const labelClass = 'text-[13px] font-medium text-[#d5dfe7]';

const ExperienceUpdateForm = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const [form, setForm] = useState(state);
    const [error, setError] = useState('');
    const updateExp = useExpUpdate();
    const returnToProfile = () => navigate('/profile', { state: { step: 3 } });

    if (!form) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#0b1118] px-4 text-[#f2f6f8]">
                <div className="w-full max-w-md rounded-2xl border border-[#263748] bg-[#111a27] p-6 text-center shadow-xl shadow-black/20">
                    <h1 className="text-lg font-semibold">Experience details unavailable</h1>
                    <p className="mt-2 text-sm text-[#91a1b1]">Return to your profile and open the entry again.</p>
                    <button type="button" onClick={returnToProfile} className="mt-5 rounded-lg border border-[#405367] px-4 py-2 text-sm font-medium text-[#d5dfe7] transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5]">
                        Back to profile
                    </button>
                </div>
            </main>
        );
    }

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

    const handleSubmit = (e) => {
        e.preventDefault();
        const err = validate(form);
        if (err) return setError(err);
        updateExp.mutate({ id: form.id, formData: form }, {
            onSuccess: returnToProfile,
            onError: () => setError('Failed to update experience.'),
        });
    };

    return (
        <main className="min-h-screen bg-[#0b1118] px-4 py-8 text-[#f2f6f8] sm:px-6 sm:py-12">
            <section className="mx-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-[#263748] bg-[#111a27] shadow-2xl shadow-black/25">
                <header className="border-b border-[#263748] px-5 py-6 sm:px-8 sm:py-7">
                    <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8db6a5]">
                        <span aria-hidden="true" className="h-px w-5 bg-[#8db6a5]/70" />Profile details
                    </p>
                    <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-[28px]">Edit your experience</h1>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-[#91a1b1]">Update the role details shown on your profile.</p>
                </header>

                <form onSubmit={handleSubmit} className="space-y-7 px-5 py-6 sm:px-8 sm:py-8">
                    {error && <div role="alert" className="rounded-lg border border-[#a45e56]/45 bg-[#a45e56]/10 px-4 py-3 text-sm text-[#f0aaa0]">{error}</div>}

                    <section aria-labelledby="experience-role-heading" className="space-y-4">
                        <div className="border-b border-[#263748] pb-3">
                            <h2 id="experience-role-heading" className="text-sm font-semibold text-[#e8eef2]">Role details</h2>
                        </div>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <label htmlFor="company" className={labelClass}>Company <span className="text-[#e2a090]">*</span></label>
                                <input id="company" type="text" name="company" value={form.company || ''} onChange={handleChange} className={inputClass} placeholder="e.g. Northstar Labs" required />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="designation" className={labelClass}>Role <span className="text-[#e2a090]">*</span></label>
                                <input id="designation" type="text" name="designation" value={form.designation || ''} onChange={handleChange} className={inputClass} placeholder="e.g. Product designer" required />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <label htmlFor="employment_type" className={labelClass}>Employment type</label>
                                <input id="employment_type" type="text" name="employment_type" value={form.employment_type || ''} onChange={handleChange} className={inputClass} placeholder="e.g. Full-time" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="location" className={labelClass}>Location</label>
                                <input id="location" type="text" name="location" value={form.location || ''} onChange={handleChange} className={inputClass} placeholder="City or remote" />
                            </div>
                        </div>
                    </section>

                    <section aria-labelledby="experience-dates-heading" className="space-y-4">
                        <div className="border-b border-[#263748] pb-3">
                            <h2 id="experience-dates-heading" className="text-sm font-semibold text-[#e8eef2]">Dates</h2>
                        </div>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <label htmlFor="start_date" className={labelClass}>Start date <span className="text-[#e2a090]">*</span></label>
                                <input id="start_date" type="date" name="start_date" value={form.start_date || ''} onChange={handleChange} className={`${inputClass} [color-scheme:dark]`} required />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="end_date" className={labelClass}>End date</label>
                                <input id="end_date" type="date" name="end_date" value={form.end_date || ''} onChange={handleChange} disabled={form.currently_working} className={`${inputClass} [color-scheme:dark]`} />
                            </div>
                        </div>
                        <label htmlFor="currently_working" className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#344456] bg-[#0b1118]/70 px-4 py-3.5 transition hover:border-[#526b7e]">
                            <input id="currently_working" type="checkbox" name="currently_working" checked={form.currently_working || false} onChange={handleChange} className="mt-0.5 h-4 w-4 shrink-0 accent-[#cfeae0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1118]" />
                            <span>
                                <span className="block text-sm font-medium text-[#d5dfe7]">I currently work here</span>
                                <span className="mt-1 block text-xs leading-5 text-[#8292a2]">The end date is not needed for an ongoing role.</span>
                            </span>
                        </label>
                    </section>

                    <section aria-labelledby="experience-description-heading" className="space-y-4">
                        <div className="border-b border-[#263748] pb-3">
                            <h2 id="experience-description-heading" className="text-sm font-semibold text-[#e8eef2]">Role summary</h2>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="description" className={labelClass}>Description</label>
                            <textarea id="description" name="description" value={form.description || ''} onChange={handleChange} rows="4" className={`${inputClass} min-h-28 resize-y leading-6`} placeholder="Share a few responsibilities, projects, or outcomes" />
                        </div>
                    </section>

                    <footer className="flex flex-col-reverse gap-3 border-t border-[#263748] pt-5 sm:flex-row sm:items-center sm:justify-between">
                        <p className="hidden text-xs text-[#8292a2] sm:block">Changes will appear on your profile.</p>
                        <div className="flex items-center justify-end gap-3">
                            <button type="button" onClick={returnToProfile} className="rounded-lg px-4 py-2.5 text-sm font-medium text-[#a8b5c1] transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5]">Cancel</button>
                            <button type="submit" disabled={updateExp.isPending} className="rounded-lg bg-[#cfeae0] px-5 py-2.5 text-sm font-semibold text-[#131b2b] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cfeae0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111a27] disabled:cursor-wait disabled:opacity-60">
                                {updateExp.isPending ? 'Saving…' : 'Save experience'}
                            </button>
                        </div>
                    </footer>
                </form>
            </section>
        </main>
    );
};

export default ExperienceUpdateForm;
