import React from 'react';
import { useNavigate } from "react-router-dom";
import { useInterviewStore } from '../store';

const IntAnalysis = ({ file, isPending, data, onStart }) => {
  const navigate = useNavigate();
  const startInterview = useInterviewStore((state) => state.startInterview);
  return (
    <div className="relative">
      <div className="relative rounded-2xl border border-white/10 bg-black/55 backdrop-blur-md p-6">
        <div className="flex items-center justify-between mb-5">
          <p className="text-xs uppercase tracking-widest text-zinc-400">Engine analysis</p>
          <span
            className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${
              isPending
                ? 'bg-white/10 text-zinc-200'
                : data?.skills?.length > 0
                  ? 'bg-white/15 text-white'
                  : 'bg-white/5 text-zinc-400'
            }`}
          >
            {isPending ? 'Reading…' : data?.skills?.length > 0 ? 'Skills found' : 'Waiting for resume'}
          </span>
        </div>
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-black/40 border border-white/10 mb-5">
          <div className="size-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
            <svg className="w-[18px] h-[18px] text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6M9 8h6M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className={`text-sm font-medium truncate ${file ? 'text-white' : 'text-zinc-400'}`}>
              {file ? file.name : 'No file selected'}
            </p>
            <p className="text-[11px] text-zinc-500">{file ? `${(file.size / 1024).toFixed(0)} KB · PDF` : 'PDF format only'}</p>
          </div>
        </div>

        {data?.skills?.length > 0 ? (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs bg-white/5 border border-white/15 text-zinc-200 px-3 py-1.5 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
            <button
              onClick={() => {
                startInterview();
                navigate("/interview/session");
              }}
              className="w-full mt-2 bg-white hover:bg-zinc-200 text-black text-sm font-medium py-3 rounded-lg transition-colors"
            >
              Begin Interview →
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-8 rounded-full bg-white/5" style={{ width: `${85 - i * 18}%` }} />
            ))}
            <p className="text-xs text-zinc-500 pt-1">
              {isPending ? 'Extracting skills from your resume…' : 'Detected skills will appear here after upload.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default IntAnalysis;