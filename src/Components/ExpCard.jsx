import React from 'react';
import { useNavigate } from 'react-router-dom';
import Wrongs from './Wrongs';
import { useexpinfo } from '../Queries/Explist';

const ExpCard = () => {
    const { data: expinfo, isLoading, error, refetch } = useexpinfo();
    const navigate = useNavigate();

    if (isLoading) return <p className="text-sm text-[#91a1b1]">Loading saved experience…</p>;
    if (error) return <Wrongs msg="unable to fetch experience info" onClose={refetch} />;
    if (!expinfo?.length) return null;
    function handleEdit(exp) {
        navigate(`/exp/${exp.id}`, { state: exp });
    }

    async function del(id) {
        // will call del api
    }

    return (
        <div className="flex flex-col gap-3 w-full">
            {expinfo.map((exp) => (
                <div
                    key={exp.id}
                    className="flex w-full flex-col rounded-xl border border-[#263748] bg-[#0b1118]/70 p-4 transition-colors hover:border-[#405367]"
                >
                    <div className="mb-4">
                        <h2 className="text-sm font-semibold text-[#f2f6f8]">
                            {exp.company}
                        </h2>
                        <p className="mt-1 text-xs text-[#91a1b1]">
                            {exp.role} {exp.employment_type && `- ${exp.employment_type}`}
                        </p>
                    </div>

                    <div className="flex w-full border-t border-[#263748] pt-2">
                        <button type="button" className="flex w-1/2 items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-medium text-[#a8b5c1] transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5]" onClick={() => handleEdit(exp)}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                            </svg>
                            Edit
                        </button>
                        <button type="button" className="flex w-1/2 items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-medium text-[#d78f87] transition hover:bg-[#a45e56]/10 hover:text-[#f0aaa0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a45e56]" onClick={() => del(exp.id)}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ExpCard;
