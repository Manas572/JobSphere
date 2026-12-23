import React, { useState, useEffect } from 'react';
import WizardLayout from './FormLeft';
import { getPersonalInfoErrorDetails, useUpdatePersonalInfo } from '../Queries/UpdProfile';
import { useSkillinfo } from '../Queries/Skillfetch'; 
import Skilldropdown from './Skilldropdown';

const inputClass = 'w-full rounded-lg border border-[#344456] bg-[#0b1118] px-3.5 py-3 text-sm text-[#f2f6f8] placeholder:text-[#718096] outline-none transition focus:border-[#8db6a5] focus:ring-2 focus:ring-[#8db6a5]/20';

const fields = [
    { name: 'phone_number', label: 'Phone Number', type: 'text', placeholder: '+91 9876543210' },
    { name: 'profile_image', label: 'Profile Image (URL)', type: 'url', placeholder: 'https://example.com/image.jpg' },
    { name: 'resume_link', label: 'Resume Link (URL)', type: 'url', placeholder: 'Google Drive or Notion link' },
    { name: 'portfolio_url', label: 'Portfolio URL', type: 'url', placeholder: 'https://yourportfolio.com' },
    { name: 'linkedin_url', label: 'LinkedIn URL', type: 'url', placeholder: 'https://linkedin.com/in/username' },
    { name: 'github_url', label: 'GitHub URL', type: 'url', placeholder: 'https://github.com/username' },
    { name: 'codolio_url', label: 'Codolio URL', type: 'url', placeholder: 'https://codolio.com/profile/username' }
];

const PersonalInfoForm = ({ initialData, onNext }) => {
    const [formData, setFormData] = useState({
        phone_number: '', profile_image: '', resume_link: '',
        portfolio_url: '', linkedin_url: '', github_url: '', codolio_url: '',
    });
    const [skills, setSkills] = useState([]);
    const [fieldErrors, setFieldErrors] = useState({});
    const [formError, setFormError] = useState('');
    const updateProfile = useUpdatePersonalInfo();
    
    const { data: availableSkills } = useSkillinfo(); 

    useEffect(() => {
        if (!initialData) return;
        setFormData({
            phone_number: "", profile_image: "", resume_link: "",
            portfolio_url: "", linkedin_url: "", github_url: "", codolio_url: "",
            ...initialData,
        });
        setSkills(initialData.skills || []);
    }, [initialData]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((current) => ({ ...current, [name]: value }));
        setFieldErrors((current) => {
            if (!current[name]) return current;
            const next = { ...current };
            delete next[name];
            return next;
        });
        setFormError('');
    };

    const handleAddSkill = (newSkillObj) => {
        if (newSkillObj && !skills.some(s => (s.id || s) === (newSkillObj.id || newSkillObj))) {
            setSkills([...skills, newSkillObj]);
        }
    };

    const removeSkill = (skillIdToRemove) => {
        setSkills(skills.filter(s => (s.id || s) !== skillIdToRemove));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const skillPayload = skills.map(s => s.id || s);
        setFieldErrors({});
        setFormError('');

        updateProfile.mutate({ ...formData, skills: skillPayload }, {
            onSuccess: (data) => { if (onNext) onNext(data); },
            onError: (error) => {
                const details = getPersonalInfoErrorDetails(error, fields.map((field) => field.name));
                setFieldErrors(details.fieldErrors);
                setFormError(details.formError);
            },
        });
    };

    return (
        <WizardLayout step={1} title="Personal profile" description="Add your contact details, resume, and profile links.">
            <h2 className="mb-6 border-b border-[#263748] pb-4 text-lg font-semibold text-white">Basic information</h2>
            
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                {formError && <p role="alert" className="rounded-lg border border-[#a45e56]/45 bg-[#a45e56]/10 px-4 py-3 text-sm text-[#f0aaa0]">{formError}</p>}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {fields.map(({ name, label, type, placeholder }) => (
                        <div key={name} className={`flex flex-col gap-2 ${name === 'codolio_url' ? 'sm:col-span-2' : ''}`}>
                            <label htmlFor={name} className="text-[13px] font-medium text-[#d5dfe7]">{label}</label>
                            <input id={name} type={type} name={name} value={formData[name] || ''} onChange={handleInputChange} placeholder={placeholder} aria-invalid={Boolean(fieldErrors[name])} aria-describedby={fieldErrors[name] ? `${name}-error` : undefined} className={`${inputClass} ${fieldErrors[name] ? 'border-[#a45e56] focus:border-[#a45e56] focus:ring-[#a45e56]/20' : ''}`} />
                            {fieldErrors[name] && <p id={`${name}-error`} role="alert" className="text-sm text-[#f0aaa0]">{fieldErrors[name]}</p>}
                        </div>
                    ))}
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-[13px] font-medium text-[#d5dfe7]">Skills</label>
                    
                    <Skilldropdown variant="dark" onSelect={handleAddSkill} />
                    
                    {skills.length > 0 && (
                        <div className="flex min-h-12 flex-wrap gap-2 rounded-lg border border-[#263748] bg-[#0b1118]/65 p-3">
                            {skills.map(skill => {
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
                                )
                            })}
                        </div>
                    )}
                </div>

                <div className="mt-4 flex justify-end">
                    <button type="submit" disabled={updateProfile.isPending} className="w-full cursor-pointer rounded-lg bg-[#cfeae0] px-5 py-3 text-sm font-semibold text-[#131b2b] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cfeae0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111a27] disabled:cursor-wait disabled:opacity-60 sm:w-auto">
                        {updateProfile.isPending ? 'Saving…' : 'Save & Continue'}
                    </button>
                </div>
            </form>
        </WizardLayout>
    );
};

export default PersonalInfoForm;
