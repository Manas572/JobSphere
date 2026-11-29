import React, { useState } from 'react';
import { useSkillinfo } from '../Queries/Skillfetch';

const Skilldropdown = ({ onSelect, variant = 'default' }) => {
    const { data: skills } = useSkillinfo();
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState(variant === 'dark' ? 'Add a technology' : 'Select');
    const isDark = variant === 'dark';
    const handleSelect = (skillObj) => {
        setSelected(skillObj.name);
        if (onSelect) onSelect(skillObj);
        setIsOpen(false);
    };

    return (
        <div className={isDark ? 'relative w-full text-sm' : 'relative flex w-44 flex-col text-sm'}>
            <button type="button" onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                className={isDark
                    ? 'flex w-full items-center justify-between rounded-lg border border-[#344456] bg-[#0b1118] px-3.5 py-3 text-left text-sm text-[#d5dfe7] outline-none transition hover:border-[#526b7e] focus-visible:border-[#8db6a5] focus-visible:ring-2 focus-visible:ring-[#8db6a5]/20'
                    : 'w-full rounded border border-gray-300 bg-white px-4 py-2 pr-2 text-left text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none'}
            >
                <span>{selected}</span>
                <svg className={isDark
                    ? `h-5 w-5 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`
                    : `w-5 h-5 inline float-right transition-transform duration-200 ${isOpen ? 'rotate-0' : '-rotate-90'}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke={isDark ? '#91a1b1' : '#6B7280'} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {isOpen && (
                <ul aria-label="Available technologies" className={isDark
                    ? 'absolute left-0 top-full z-20 mt-2 grid max-h-64 w-full max-w-[calc(100vw-2rem)] grid-cols-2 gap-1 overflow-y-auto rounded-lg border border-[#344456] bg-[#111a27] p-2 shadow-xl shadow-black/35 sm:w-[32rem] sm:grid-cols-3'
                    : 'absolute left-0 top-full z-10 mt-1 grid max-h-64 w-[32rem] grid-cols-4 gap-1 overflow-y-auto rounded border border-gray-300 bg-white py-2 shadow-md'}>
                    {(skills || []).map((skill) => {
                        const name = skill.name || skill;
                        const id = skill.id || skill;
                        return (
                            <li key={id} role="none" className="min-w-0">
                                <button type="button" className={isDark
                                    ? 'w-full truncate rounded-md px-3 py-2 text-left text-sm text-[#c5d0d9] transition hover:bg-[#1b2b3b] hover:text-white focus-visible:bg-[#1b2b3b] focus-visible:outline-none'
                                    : 'w-full cursor-pointer truncate px-3 py-2 text-left hover:bg-indigo-500 hover:text-white'} title={name} onClick={() => handleSelect({ id, name })}>
                                    {name}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}

export default Skilldropdown;
