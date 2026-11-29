import React from 'react'
import ResumeCreator from '../Components/ResCard'
import NavbarComp from '../Components/NavbarComp'
import Resbelow from '../Components/Resbelow'
import Galaxy from '../Components/Galaxy'
import { useResumeList } from '../Queries/Resume'
import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import Footer from '@/Components/Footer'

const Resume = () => {
  const { data: resumes = [], isPending, isError, error } = useResumeList()
  const publicResumes = resumes.filter((resume) => resume.public === true)

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#0a0a10]">
      <Galaxy
        className="pointer-events-none absolute inset-0 z-0 opacity-30"
        transparent
        density={0.45}
        speed={0.3}
        glowIntensity={0.16}
        twinkleIntensity={0.25}
        mouseInteraction={false}
        mouseRepulsion={false}
      />
      <div className="relative z-10">
        <NavbarComp />
        <ResumeCreator />
        <section className="px-6 py-8 md:px-12 lg:px-24" aria-labelledby="saved-resumes-heading">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 id="saved-resumes-heading" className="text-xl font-semibold text-white">Public resumes</h2>
              <p className="mt-1 text-sm text-gray-500">Open a published resume to view its shareable page.</p>
            </div>
          </div>

          {isPending && <p className="text-sm text-gray-400">Loading your resumes…</p>}
          {isError && <p role="alert" className="text-sm text-red-300">Could not load resumes: {error?.message || 'Please try again.'}</p>}
          {!isPending && !isError && publicResumes.length === 0 && (
            <div className="rounded-2xl border border-gray-800 bg-gray-950/60 p-6 text-sm text-gray-400">
              You do not have any public resumes yet.
            </div>
          )}

          {publicResumes.length > 0 && (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {publicResumes.map((resume) => (
                <Link
                  key={resume.id}
                  to={`/public/resume/${resume.slug}`}
                  className="group rounded-2xl border border-gray-800 bg-gray-950/80 p-5 shadow-lg shadow-black/20 transition-colors hover:border-indigo-500/60"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-white">{resume.title}</h3>
                      <p className="mt-1 text-xs capitalize text-gray-500">{resume.template} template</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-emerald-950 px-2.5 py-1 text-xs text-emerald-300">
                      Public
                    </span>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm text-gray-300 group-hover:text-white">
                    Open public resume <ExternalLink size={15} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
        <Resbelow />
        <Footer />
      </div>
    </main>
  )
}

export default Resume
