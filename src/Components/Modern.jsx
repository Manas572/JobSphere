import {
  CalendarDays,
  Code2,
  ExternalLink,
  Globe2,
  Mail,
  Phone,
} from 'lucide-react';
import { useResumeStore } from '../store';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const formatMonthYear = (value) => {
  if (!value) return '';
  const [year, month] = String(value).slice(0, 10).split('-');
  const monthName = MONTHS[Number(month) - 1];
  return year && monthName ? `${monthName} ${year}` : String(value);
};

const getDateRange = (start, end, currentlyWorking = false) => {
  const from = formatMonthYear(start);
  const to = currentlyWorking ? 'Present' : formatMonthYear(end);
  return [from, to].filter(Boolean).join(' – ');
};

const getDescriptionItems = (description) =>
  String(description || '')
    .split(/\n+/)
    .map((item) => item.replace(/^\s*(?:[-•*]+\s*)/, '').trim())
    .filter(Boolean);

const getTechStack = (project, skills = []) => {
  const stack = project.techstack ?? project.tech_stack;
  const items = Array.isArray(stack) ? stack : stack ? [stack] : [];

  return items
    .map((item) => {
      if (typeof item === 'string') return item;
      if (typeof item === 'number') return skills.find((skill) => skill.id === item)?.name;
      return item?.name;
    })
    .filter(Boolean)
    .join(' · ');
};

const SectionTitle = ({ children, accent, light = false }) => (
  <h2
    className={`mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] ${light ? 'text-white' : 'text-slate-900'}`}
  >
    <span className="h-4 w-1 rounded-full" style={{ backgroundColor: accent }} aria-hidden="true" />
    {children}
  </h2>
);

const BulletList = ({ items }) => items.length ? (
  <ul className="mt-1 space-y-1 pl-4 text-[9.5px] leading-[1.35] text-slate-600 marker:text-slate-400">
    {items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
  </ul>
) : null;

const CompactLink = ({ href, label, icon: Icon, accent }) => (
  <a
    href={href}
    target={href.startsWith('http') ? '_blank' : undefined}
    rel={href.startsWith('http') ? 'noreferrer' : undefined}
    className="flex min-w-0 items-start gap-2 rounded-lg py-1 text-[9px] text-slate-600 transition-colors hover:text-slate-950 print:text-slate-700"
  >
    <Icon size={12} className="mt-px shrink-0" style={{ color: accent }} aria-hidden="true" />
    <span className="min-w-0 break-all">{label}</span>
  </a>
);

export default function Modern({ edu_list = [], exp_list = [], pro_list = [], skill_list = [], per_info, resumeData }) {
  const { accentColor, title, professional_summary } = useResumeStore();
  const displayTitle = per_info?.full_name || resumeData?.title || title;
  const resumeLabel = per_info?.full_name && resumeData?.title !== per_info.full_name ? resumeData?.title : null;
  const summary = resumeData?.professional_summary ?? professional_summary;
  const accent = resumeData?.accent_color || accentColor || '#3B82F6';
  const email = per_info?.email || per_info?.user?.email;

  const contacts = [
    per_info?.phone_number && { href: `tel:${per_info.phone_number}`, label: per_info.phone_number, icon: Phone },
    email && { href: `mailto:${email}`, label: email, icon: Mail },
    per_info?.linkedin_url && { href: per_info.linkedin_url, label: 'LinkedIn', icon: ExternalLink },
    per_info?.github_url && { href: per_info.github_url, label: 'GitHub', icon: Code2 },
    per_info?.portfolio_url && { href: per_info.portfolio_url, label: 'Portfolio', icon: Globe2 },
    per_info?.codolio_url && { href: per_info.codolio_url, label: 'Codolio', icon: Code2 },
  ].filter(Boolean);

  return (
    <article className="mx-auto min-h-[297mm] w-full max-w-[210mm] overflow-hidden bg-white font-sans text-slate-900 shadow-xl print:min-h-0 print:max-w-none print:shadow-none">
      <div className="h-1.5 w-full" style={{ backgroundColor: accent }} />

      <header className="flex items-center justify-between gap-5 px-[11mm] pb-[7mm] pt-[9mm] print:px-[11mm] print:pb-[6mm] print:pt-[8mm]">
        <div className="min-w-0">
          <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.22em]" style={{ color: accent }}>
            Resume
          </p>
          <h1 className="break-words text-[25pt] font-bold leading-[1.05] tracking-tight text-slate-950">
            {displayTitle || 'Untitled Resume'}
          </h1>
          {resumeLabel && <p className="mt-1.5 text-[11px] font-medium text-slate-500">{resumeLabel}</p>}
        </div>
        {per_info?.profile_image && (
          <img
            src={per_info.profile_image}
            alt="Profile"
            className="h-[20mm] w-[20mm] shrink-0 rounded-2xl object-cover ring-2 ring-white shadow-md print:shadow-none"
          />
        )}
      </header>

      <div className="grid grid-cols-1 md:grid-cols-[32fr_68fr] print:grid-cols-[32fr_68fr]">
        <aside
          className="px-[8mm] py-[7mm] print:px-[8mm] print:py-[7mm]"
          style={{ backgroundColor: '#F3F6FA', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
        >
          {contacts.length > 0 && (
            <section className="mb-5">
              <SectionTitle accent={accent}>Contact</SectionTitle>
              <div className="space-y-0.5">
                {contacts.map((contact) => (
                  <CompactLink key={`${contact.href}-${contact.label}`} {...contact} accent={accent} />
                ))}
              </div>
            </section>
          )}

          {edu_list.length > 0 && (
            <section className="mb-5">
              <SectionTitle accent={accent}>Education</SectionTitle>
              <div className="space-y-3">
                {edu_list.map((education, index) => (
                  <article key={education.id || index} className="break-inside-avoid">
                    <h3 className="text-[10px] font-bold leading-snug text-slate-900">{education.degree}</h3>
                    <p className="mt-0.5 text-[9px] font-medium text-slate-600">{education.institute}</p>
                    {education.field_of_study && <p className="text-[8.5px] text-slate-500">{education.field_of_study}</p>}
                    <div className="mt-1 flex flex-wrap items-center justify-between gap-1 text-[8px] text-slate-500">
                      {(education.start_date || education.end_date) && (
                        <span className="inline-flex items-center gap-1"><CalendarDays size={9} aria-hidden="true" />{getDateRange(education.start_date, education.end_date)}</span>
                      )}
                      {education.cgpa != null && <span className="font-semibold">CGPA {education.cgpa}</span>}
                    </div>
                    {education.description && <p className="mt-1 whitespace-pre-line text-[8.5px] leading-relaxed text-slate-600">{education.description}</p>}
                  </article>
                ))}
              </div>
            </section>
          )}

          {skill_list.length > 0 && (
            <section>
              <SectionTitle accent={accent}>Skills</SectionTitle>
              <div className="flex flex-wrap gap-1.5">
                {skill_list.map((skill, index) => (
                  <span
                    key={skill.id || index}
                    className="rounded-full border border-slate-200 bg-white px-2 py-1 text-[8.5px] font-medium text-slate-700 print:border-slate-300"
                  >
                    {skill.name || skill}
                  </span>
                ))}
              </div>
            </section>
          )}
        </aside>

        <main className="min-w-0 px-[9mm] py-[7mm] print:px-[9mm] print:py-[7mm]">
          {summary && (
            <section className="mb-5 break-inside-avoid">
              <SectionTitle accent={accent}>Summary</SectionTitle>
              <p className="whitespace-pre-line text-[9.5px] leading-[1.5] text-slate-600">{summary}</p>
            </section>
          )}

          {exp_list.length > 0 && (
            <section className="mb-5">
              <SectionTitle accent={accent}>Experience</SectionTitle>
              <div className="relative ml-1 space-y-4 border-l border-slate-200 pl-4">
                {exp_list.map((experience, index) => (
                  <article key={experience.id || index} className="relative break-inside-avoid">
                    <span className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full border-2 border-white" style={{ backgroundColor: accent }} aria-hidden="true" />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <h3 className="text-[10.5px] font-bold text-slate-900">{experience.designation}</h3>
                      <span className="inline-flex items-center gap-1 text-[8.5px] font-medium text-slate-500">
                        {(experience.start_date || experience.end_date || experience.currently_working) && <CalendarDays size={9} aria-hidden="true" />}
                        {getDateRange(experience.start_date, experience.end_date, experience.currently_working)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[9px] font-semibold" style={{ color: accent }}>
                      {experience.company}
                      {experience.location && <span className="font-normal text-slate-500"> · {experience.location}</span>}
                    </p>
                    <BulletList items={getDescriptionItems(experience.description)} />
                  </article>
                ))}
              </div>
            </section>
          )}

          {pro_list.length > 0 && (
            <section>
              <SectionTitle accent={accent}>Selected Projects</SectionTitle>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 print:grid-cols-2">
                {pro_list.map((project, index) => {
                  const techStack = getTechStack(project, skill_list);
                  const links = [
                    project.github_link && { href: project.github_link, label: 'GitHub', icon: Code2 },
                    project.deployed_link && { href: project.deployed_link, label: 'Live', icon: ExternalLink },
                  ].filter(Boolean);

                  return (
                    <article key={project.id || index} className="break-inside-avoid rounded-xl border border-slate-200 p-3 print:rounded-lg print:p-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[9.5px] font-bold leading-snug text-slate-900">{project.name || 'Project'}</h3>
                        <div className="flex shrink-0 items-center gap-1.5">
                          {links.map(({ href, label, icon: Icon }) => (
                            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`${label}: ${project.name}`} className="text-slate-500 hover:text-slate-900 print:text-slate-700">
                              <Icon size={12} aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </div>
                      {techStack && <p className="mt-1 text-[8px] font-medium" style={{ color: accent }}>{techStack}</p>}
                      <BulletList items={getDescriptionItems(project.description)} />
                    </article>
                  );
                })}
              </div>
            </section>
          )}
        </main>
      </div>
    </article>
  );
}
