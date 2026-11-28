import React, { useLayoutEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Controls from '../Components/Controls'
import Preview from '../Components/Preview'
import { useResumeDetail } from '../Queries/Resume'
import { useResumeStore } from '../store'

const ResCreate = () => {
  const { id } = useParams()
  const { data: resume, isPending, isError, error } = useResumeDetail(id)
  const loadResume = useResumeStore((state) => state.loadResume)
  const resetResume = useResumeStore((state) => state.resetResume)

  useLayoutEffect(() => {
    if (id && resume) loadResume(resume)
  }, [id, resume, loadResume])

  useLayoutEffect(() => {
    if (!id) resetResume()
  }, [id, resetResume])

  if (id && isPending) {
    return <div className="min-h-screen bg-black p-8 text-zinc-300">Loading resume…</div>
  }

  if (id && isError) {
    return (
      <div className="min-h-screen bg-black p-8 text-zinc-200">
        <p className="mb-4">Could not load this resume: {error?.message || 'Please try again.'}</p>
        <Link to="/resume" className="text-blue-300 hover:underline">Back to resumes</Link>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      <Controls />
      <Preview />
    </div>
  )
}

export default ResCreate
