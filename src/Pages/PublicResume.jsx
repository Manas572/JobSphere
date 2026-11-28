import Classic from '../Components/Classic'
import Minimal from '../Components/Minimal'
import Modern from '../Components/Modern'
import { usePublicResume } from '../Queries/Resume'
import { useParams } from 'react-router-dom'

const templates = {
  classic: Classic,
  minimal: Minimal,
  modern: Modern,
}

export default function PublicResume() {
  const { slug } = useParams()
  const { data: resume, isPending, isError } = usePublicResume(slug)

  if (isPending) {
    return <main className="min-h-screen bg-gray-100 p-8 text-center text-gray-600">Loading resume…</main>
  }

  if (isError || !resume) {
    return <main className="min-h-screen bg-gray-100 p-8 text-center text-gray-700">This public resume could not be found.</main>
  }

  const Template = templates[resume.template?.toLowerCase()] || Classic

  return (
    <main className="min-h-screen bg-gray-100 py-8 print:bg-white print:py-0">
      <Template
        resumeData={resume}
        edu_list={resume.included_educations}
        exp_list={resume.included_experiences}
        pro_list={resume.included_projects}
        skill_list={resume.included_skills}
        per_info={resume.personal_info}
      />
    </main>
  )
}
