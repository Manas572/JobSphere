import React, { useState } from 'react';
import { useExtractSkills } from '../Queries/ExtractSkills';
import IntAnalysis from './IntAnalysis';
import { useextskills } from '../store';
import { useInterviewStore } from '../store';

const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024;

const Inthead = ({ onStart }) => {
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const {extskills,setextskills}=useextskills()
  const setResumeContext = useInterviewStore((state) => state.setResumeContext);
  const { mutate: extractSkills, isPending, data } = useExtractSkills();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    if (!selectedFile.name.toLowerCase().endsWith('.pdf')) {
      setFile(null);
      setFileError('Choose a PDF resume.');
      e.target.value = '';
      return;
    }

    if (selectedFile.size > MAX_RESUME_SIZE_BYTES) {
      setFile(null);
      setFileError('Choose a PDF resume that is 5 MB or smaller.');
      e.target.value = '';
      return;
    }

    setFileError('');
    setFile(selectedFile);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (file) extractSkills(file, {
      onSuccess: (data) => {
        setextskills(data.skills);
        setResumeContext({ skills: data.skills || [], projects: data.projects || [] });
        console.log('Skills extracted:', data.skills);
      }
    });
  };

  return (
    <section className="relative overflow-hidden bg-[#0a0a10]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://i.pinimg.com/736x/24/da/c8/24dac8c49f1c00396a072148ab2349c7.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a10]/60 via-[#0a0a10]/55 to-[#0a0a10]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-[1.08]">
            Interviews that adapt
            <span className="block text-zinc-300">to what you know.</span>
          </h1>

          <p className="mt-5 text-zinc-300 leading-relaxed max-w-md">
            Upload your resume to practice technical questions based on your actual stack and projects.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 max-w-md space-y-3">
            <label
              className={`flex items-center gap-3 px-4 py-3.5 rounded-lg border backdrop-blur-sm cursor-pointer transition-colors ${
                file
                  ? 'border-white/40 bg-white/10'
                  : 'border-white/15 bg-black/40 hover:border-white/30'
              }`}
            >
              <svg className="w-5 h-5 text-zinc-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M7 16a4 4 0 01-.88-7.9A5 5 0 1115.9 6h.1a5 5 0 011 9.9M12 12v9m0-9l-3 3m3-3l3 3" />
              </svg>
              <span className={`text-sm font-medium truncate ${file ? 'text-white' : 'text-zinc-400'}`}>
                {file ? file.name : 'Upload resume (PDF)'}
              </span>
              <input type="file" accept=".pdf" onChange={handleFileChange} className="hidden" />
            </label>
            <p className="text-xs text-zinc-400">PDF only · up to 5 MB</p>
            {fileError && <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">{fileError}</p>}
            <button
              type="submit"
              disabled={!file || isPending}
              className="w-full flex items-center justify-center gap-2 bg-white hover:bg-zinc-200 text-black px-6 py-3.5 rounded-lg font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isPending && (
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              )}
              {isPending ? 'Analyzing resume...' : 'Start Interview'}
            </button>
          </form>
        </div>
        <IntAnalysis file={file} isPending={isPending} data={data} onStart={onStart} />
      </div>
    </section>
  );
};

export default Inthead;
