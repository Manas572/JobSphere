import React, { useEffect, useRef, useState } from 'react';
import { useReportGeneration } from '../Queries/ReportGeneration';

const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024;

const severityStyles = {
    high: 'border-[#a45e56]/50 bg-[#a45e56]/10 text-[#f0aaa0]',
    medium: 'border-[#b3874d]/50 bg-[#b3874d]/10 text-[#e5c28b]',
    low: 'border-[#405367] bg-[#182535] text-[#b8c8d4]',
};

const getErrorMessage = (error) => {
    const data = error?.response?.data;
    if (typeof data?.detail === 'string') return data.detail;
    if (typeof data?.detail?.[0] === 'string') return data.detail[0];
    if (typeof data?.error === 'string') return data.error;
    if (typeof data?.resume_file?.[0] === 'string') return data.resume_file[0];
    if (typeof data?.non_field_errors?.[0] === 'string') return data.non_field_errors[0];
    return 'We couldn’t generate the report. Please try again.';
};

function QuestionGroup({ title, questions }) {
    if (!questions?.length) return null;

    return (
        <section className="space-y-3">
            <h3 className="text-base font-semibold text-white">{title}</h3>
            <div className="space-y-3">
                {questions.map((item, index) => (
                    <article key={`${title}-${index}`} className="rounded-xl border border-[#263748] bg-[#0b1118]/70 p-4">
                        <h4 className="text-sm font-semibold leading-6 text-[#e8eef2]">{item.question}</h4>
                        <p className="mt-3 text-sm leading-6 text-[#91a1b1]">
                            <span className="font-medium text-[#c5d0d9]">Why it matters: </span>{item.intention}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-[#91a1b1]">
                            <span className="font-medium text-[#c5d0d9]">Answer guide: </span>{item.answer}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
}

function ReportResults({ report }) {
    return (
        <div className="space-y-7">
            <section className="flex flex-wrap items-center gap-4 rounded-xl border border-[#405367] bg-[#0b1118]/70 p-4">
                <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#8db6a5]/60 bg-[#8db6a5]/10">
                    <span className="text-2xl font-semibold leading-none text-[#cfeae0]">{report.match_score}</span>
                    <span className="mt-1 text-[10px] uppercase tracking-wider text-[#91a1b1]">out of 100</span>
                </div>
                <div>
                    <h3 className="text-base font-semibold text-white">Resume match</h3>
                    <p className="mt-1 max-w-xl text-sm leading-6 text-[#91a1b1]">
                        Based on the experience and skills shown in your resume compared with this job description.
                    </p>
                </div>
            </section>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <section className="space-y-3">
                    <h3 className="text-base font-semibold text-white">Skills to strengthen</h3>
                    <div className="space-y-2">
                        {(report.skill_gaps || []).map((gap, index) => (
                            <div key={`${gap.skill}-${index}`} className="flex items-center justify-between gap-3 rounded-lg border border-[#263748] bg-[#0b1118]/70 px-3.5 py-3">
                                <span className="text-sm text-[#d5dfe7]">{gap.skill}</span>
                                <span className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${severityStyles[gap.severity] || severityStyles.low}`}>
                                    {gap.severity}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="space-y-3">
                    <h3 className="text-base font-semibold text-white">Three-day preparation plan</h3>
                    <div className="space-y-2">
                        {(report.preparation_plan || []).map((item, index) => (
                            <article key={`${item.day}-${index}`} className="rounded-lg border border-[#263748] bg-[#0b1118]/70 px-3.5 py-3">
                                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#8db6a5]">Day {item.day} · {item.focus}</p>
                                <p className="mt-1.5 text-sm leading-5 text-[#d5dfe7]">{item.task}</p>
                            </article>
                        ))}
                    </div>
                </section>
            </div>

            <QuestionGroup title="Technical interview questions" questions={report.technical_questions} />
            <QuestionGroup title="Behavioral interview questions" questions={report.behavioral_questions} />
        </div>
    );
}

export default function Analysebtn({ jobId }) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedFileName, setSelectedFileName] = useState('');
    const [fileError, setFileError] = useState('');
    const fileInputRef = useRef(null);
    const reportMutation = useReportGeneration();

    useEffect(() => {
        if (!isOpen) return undefined;
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') setIsOpen(false);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    const handleFileChange = (event) => {
        const file = event.target.files?.[0];
        event.target.value = '';
        if (!file) return;

        setFileError('');
        if (!file.name.toLowerCase().endsWith('.pdf')) {
            setFileError('Choose a PDF resume.');
            return;
        }
        if (file.size > MAX_RESUME_SIZE_BYTES) {
            setFileError('Choose a PDF resume that is 5 MB or smaller.');
            return;
        }
        if (!jobId) {
            setFileError('This job could not be identified. Refresh the page and try again.');
            return;
        }

        setSelectedFileName(file.name);
        reportMutation.reset();
        reportMutation.mutate({ jobId, resumeFile: file });
    };

    const requestFile = () => {
        setFileError('');
        fileInputRef.current?.click();
    };

    const report = reportMutation.data;

    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="rounded-full border border-[#405367] bg-[#111a27] px-6 py-3 text-sm font-semibold text-[#cfeae0] transition hover:border-[#8db6a5] hover:bg-[#182535] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5] active:scale-[0.98]"
            >
                {reportMutation.isPending ? 'Report in progress' : report ? 'View report' : 'Analyze match'}
            </button>

            {isOpen && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
                    onClick={(event) => {
                        if (event.target === event.currentTarget) setIsOpen(false);
                    }}
                >
                    <section role="dialog" aria-modal="true" aria-labelledby="report-dialog-title" className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#344456] bg-[#111a27] shadow-2xl shadow-black/50">
                        <header className="flex items-start justify-between gap-4 border-b border-[#263748] px-5 py-4 sm:px-6">
                            <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8db6a5]">Resume analysis</p>
                                <h2 id="report-dialog-title" className="mt-1 text-lg font-semibold text-white sm:text-xl">
                                    {report ? 'Your job match report' : 'Analyze your match'}
                                </h2>
                            </div>
                            <button type="button" aria-label="Close report" onClick={() => setIsOpen(false)} className="rounded-lg p-2 text-[#91a1b1] transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5]">
                                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
                            </button>
                        </header>

                        <div className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
                            <input ref={fileInputRef} type="file" accept="application/pdf,.pdf" onChange={handleFileChange} className="sr-only" aria-label="Choose a PDF resume" />

                            {reportMutation.isPending ? (
                                <div role="status" className="flex min-h-56 flex-col items-center justify-center text-center">
                                    <span className="h-9 w-9 animate-spin rounded-full border-2 border-[#344456] border-t-[#cfeae0]" />
                                    <p className="mt-5 text-sm font-medium text-[#e8eef2]">Reading your resume and preparing the report…</p>
                                    <p className="mt-1 max-w-md break-all text-xs text-[#8292a2]">{selectedFileName}</p>
                                </div>
                            ) : reportMutation.isSuccess && report ? (
                                <div className="space-y-5">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <p className="text-xs text-[#8292a2]">Report generated from {selectedFileName || 'your uploaded resume'}.</p>
                                        <button type="button" onClick={requestFile} className="rounded-lg border border-[#405367] px-3.5 py-2 text-xs font-medium text-[#d5dfe7] transition hover:border-[#8db6a5] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8db6a5]">
                                            Analyze another PDF
                                        </button>
                                    </div>
                                    {fileError && <p role="alert" className="rounded-lg border border-[#a45e56]/45 bg-[#a45e56]/10 px-4 py-3 text-sm text-[#f0aaa0]">{fileError}</p>}
                                    <ReportResults report={report} />
                                </div>
                            ) : (
                                <div className="mx-auto flex min-h-56 max-w-lg flex-col items-center justify-center text-center">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#405367] bg-[#182535] text-[#cfeae0]">
                                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                            <path d="M14 2v6h6M8 13h8M8 17h8" />
                                        </svg>
                                    </div>
                                    <h3 className="mt-4 text-base font-semibold text-white">Upload a PDF resume</h3>
                                    <p className="mt-2 text-sm leading-6 text-[#91a1b1]">We’ll compare its experience and skills with this job description and prepare interview questions and a study plan.</p>
                                    <p className="mt-2 text-xs text-[#8292a2]">PDF only · up to 5 MB</p>
                                    {fileError && <p role="alert" className="mt-4 rounded-lg border border-[#a45e56]/45 bg-[#a45e56]/10 px-4 py-3 text-sm text-[#f0aaa0]">{fileError}</p>}
                                    {reportMutation.isError && <p role="alert" className="mt-4 rounded-lg border border-[#a45e56]/45 bg-[#a45e56]/10 px-4 py-3 text-sm text-[#f0aaa0]">{getErrorMessage(reportMutation.error)}</p>}
                                    <button type="button" onClick={requestFile} className="mt-5 rounded-lg bg-[#cfeae0] px-5 py-2.5 text-sm font-semibold text-[#131b2b] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cfeae0]">
                                        Choose resume
                                    </button>
                                </div>
                            )}
                        </div>
                    </section>
                </div>
            )}
        </>
    );
}
