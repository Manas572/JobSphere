import React from 'react';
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
    .join(', ');
};

const Section = ({ title, children, className = '' }) => (
  <section className={`mt-3 ${className}`}>
    <h2 className="mb-1.5 border-b border-black pb-1 text-[12px] font-semibold tracking-wide text-black">
      {title}
    </h2>
    <div className="text-[10pt] leading-[1.25] text-black">{children}</div>
  </section>
);

const BulletList = ({ items }) => items.length ? (
  <ul className="ml-5 list-disc space-y-0.5 pl-1 text-[9.5pt] leading-[1.25] marker:text-black">
    {items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
  </ul>
) : null;

const ExternalTextLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer" className="text-blue-700 underline decoration-transparent underline-offset-2 hover:decoration-current print:decoration-current">
    {children}
  </a>
);

export default function Minimal({ edu_list = [], exp_list = [], pro_list = [], skill_list = [], per_info, resumeData }) {
  const { title, professional_summary } = useResumeStore();
  const displayTitle = per_info?.full_name || resumeData?.title || title;
  const resumeLabel = per_info?.full_name && resumeData?.title !== per_info.full_name ? resumeData?.title : null;
  const summary = resumeData?.professional_summary ?? professional_summary;
  const email = per_info?.email || per_info?.user?.email;

  const contacts = [
    per_info?.phone_number && { label: per_info.phone_number, href: `tel:${per_info.phone_number}` },
    email && { label: email, href: `mailto:${email}` },
    per_info?.linkedin_url && { label: 'LinkedIn', href: per_info.linkedin_url },
    per_info?.github_url && { label: 'GitHub', href: per_info.github_url },
    per_info?.portfolio_url && { label: 'Portfolio', href: per_info.portfolio_url },
    per_info?.codolio_url && { label: 'Codolio', href: per_info.codolio_url },
  ].filter(Boolean);

  return (
    <article className="mx-auto min-h-[279.4mm] w-full max-w-[215.9mm] bg-white px-[12.7mm] pb-[12mm] pt-[10mm] font-sans text-black shadow-lg print:min-h-0 print:max-w-none print:px-[12.7mm] print:py-[10mm] print:shadow-none">
      <header className="mb-3 text-center">
        <h1 className="text-[24pt] font-semibold uppercase leading-tight tracking-wide text-black">
          {displayTitle || 'Untitled Resume'}
        </h1>
        {resumeLabel && <p className="mt-0.5 text-[10pt] italic text-gray-700">{resumeLabel}</p>}
        {contacts.length > 0 && (
          <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[9pt]">
            {contacts.map(({ label, href }, index) => (
              <React.Fragment key={`${href}-${label}`}>
                {index > 0 && <span className="text-gray-500" aria-hidden="true">|</span>}
                {href.startsWith('http')
                  ? <ExternalTextLink href={href}>{label}</ExternalTextLink>
                  : <a href={href} className="text-blue-700 underline decoration-transparent underline-offset-2 hover:decoration-current print:decoration-current">{label}</a>}
              </React.Fragment>
            ))}
          </div>
        )}
      </header>

      {summary && (
        <Section title="Summary">
          <p className="whitespace-pre-line">{summary}</p>
        </Section>
      )}

      {edu_list.length > 0 && (
        <Section title="Education">
          <div className="space-y-2">
            {edu_list.map((education, index) => (
              <article key={education.id || index} className="break-inside-avoid">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-bold">{education.degree}</h3>
                  <span className="shrink-0 text-right text-[9.5pt]">
                    {getDateRange(education.start_date, education.end_date)}
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 italic text-gray-700">
                  <p>
                    {education.institute}
                    {education.field_of_study && ` · ${education.field_of_study}`}
                  </p>
                  {education.cgpa != null && <p className="shrink-0 not-italic">CGPA: <strong>{education.cgpa}</strong></p>}
                </div>
                {education.description && <p className="mt-0.5 whitespace-pre-line text-[9.5pt]">{education.description}</p>}
              </article>
            ))}
          </div>
        </Section>
      )}

      {exp_list.length > 0 && (
        <Section title="Experience">
          <div className="space-y-2.5">
            {exp_list.map((experience, index) => (
              <article key={experience.id || index} className="break-inside-avoid">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-bold">{experience.designation}</h3>
                  <span className="shrink-0 text-right text-[9.5pt]">
                    {getDateRange(experience.start_date, experience.end_date, experience.currently_working)}
                  </span>
                </div>
                <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3 italic text-gray-700">
                  <p>{experience.company}</p>
                  {experience.location && <p>{experience.location}</p>}
                </div>
                <BulletList items={getDescriptionItems(experience.description)} />
              </article>
            ))}
          </div>
        </Section>
      )}

      {pro_list.length > 0 && (
        <Section title="Projects">
          <div className="space-y-2.5">
            {pro_list.map((project, index) => {
              const techStack = getTechStack(project, skill_list);
              const links = [
                project.github_link && { label: 'GitHub', href: project.github_link },
                project.deployed_link && { label: 'Live Demo', href: project.deployed_link },
              ].filter(Boolean);

              return (
                <article key={project.id || index} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3 className="min-w-0 font-bold">
                      {project.name}
                      {techStack && <span className="font-normal italic text-gray-700"> | {techStack}</span>}
                    </h3>
                    {links.length > 0 && (
                      <div className="flex shrink-0 flex-wrap gap-x-2 text-[9.5pt]">
                        {links.map((link) => (
                          <ExternalTextLink key={link.label} href={link.href}>{link.label}</ExternalTextLink>
                        ))}
                      </div>
                    )}
                  </div>
                  <BulletList items={getDescriptionItems(project.description)} />
                </article>
              );
            })}
          </div>
        </Section>
      )}

      {skill_list.length > 0 && (
        <Section title="Technical Skills">
          <p className="leading-[1.4] text-[9.5pt]">
            {skill_list.map((skill) => skill.name || skill).join(', ')}
          </p>
        </Section>
      )}

    </article>
  );
}
