import React from 'react';
import { useNavigate } from 'react-router-dom';
import Wrongs from './Wrongs';
import { useeduinfo } from '../Queries/Edulist';

const EduCard = () => {
    const { data: eduinfo, isLoading, error, refetch } = useeduinfo(); 
    const navigate = useNavigate();

    if (isLoading) return <p className="text-sm text-[#91a1b1]">Loading saved education…</p>;
    if (error) return <Wrongs msg="unable to fetch edu info" onClose={refetch} />;
    if (!eduinfo?.length) return null;

    function handleEdit(edu) {
    navigate(`/edu/${edu.id}`, {
        state: edu,
    });
}
    
    async function del(id) {
        // will call del api
    }

    return (
        <div className="flex flex-col gap-3 w-full">
            {eduinfo.map((edu) => (
                <div
                    key={edu.id}
                    className="flex w-full flex-col rounded-xl border border-[#263748] bg-[#0b1118]/70 p-4 transition-colors hover:border-[#405367]"
                >
                    <div className="mb-4">
                            <h2 className="text-sm font-semibold text-[#f2f6f8]">
                            {edu.institute}
                        </h2>
                        <p className="mt-1 text-xs text-[#91a1b1]">
                            {edu.degree} {edu.field_of_study && `- ${edu.field_of_study}`}
                        </p>
                    </div>
                    
                    <div className="flex w-full border-t border-[#263748] pt-2">
                        <button type="button" className="flex w-1/2 items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-medium text-[#a8b5c1] transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5]" onClick={() => handleEdit(edu)}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                            </svg>
                            Edit
                        </button>
                        <button type="button" className="flex w-1/2 items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-medium text-[#d78f87] transition hover:bg-[#a45e56]/10 hover:text-[#f0aaa0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a45e56]" onClick={() => del(edu.id)}>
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
}

export default EduCard;
