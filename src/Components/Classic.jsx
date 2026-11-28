import React from 'react';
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
    .join(', ');
};

const Section = ({ title, accent, children, className = '' }) => (
  <section className={`mb-3 ${className}`}>
    <h2
      className="mb-1.5 border-b pb-1 text-[11px] font-bold uppercase tracking-[0.08em]"
      style={{ color: accent, borderColor: accent }}
    >
      {title}
    </h2>
    {children}
  </section>
);

const DateLabel = ({ children }) => children ? (
  <span className="inline-flex shrink-0 items-center gap-1 text-[9px] text-[#5A5A5A]">
    <CalendarDays size={10} aria-hidden="true" />
    {children}
  </span>
) : null;

const BulletList = ({ items }) => items.length ? (
  <ul className="ml-3 list-disc space-y-0.5 pl-1 text-[9.5px] leading-[1.25] marker:text-[#5A5A5A]">
    {items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
  </ul>
) : null;

const compactUrl = (value) => {
  try {
    const url = new URL(value);
    return `${url.host.replace(/^www\./, '')}${url.pathname.replace(/\/$/, '')}`;
  } catch {
    return value;
  }
};

export default function Classic({ edu_list = [], exp_list = [], pro_list = [], skill_list = [], per_info, resumeData }) {
  const { title, accentColor, professional_summary } = useResumeStore();
  const displayTitle = per_info?.full_name || resumeData?.title || title;
  const resumeLabel = per_info?.full_name && resumeData?.title !== per_info.full_name ? resumeData?.title : null;
  const summary = resumeData?.professional_summary ?? professional_summary;
  const accent = resumeData?.accent_color || accentColor || '#1F3A5F';

  const contacts = [
    per_info?.phone_number && { icon: Phone, label: per_info.phone_number, href: `tel:${per_info.phone_number}` },
    (per_info?.email || per_info?.user?.email) && {
      icon: Mail,
      label: per_info.email || per_info.user.email,
      href: `mailto:${per_info.email || per_info.user.email}`,
    },
    per_info?.linkedin_url && { icon: ExternalLink, label: compactUrl(per_info.linkedin_url), href: per_info.linkedin_url },
    per_info?.github_url && { icon: Code2, label: compactUrl(per_info.github_url), href: per_info.github_url },
    per_info?.portfolio_url && { icon: Globe2, label: compactUrl(per_info.portfolio_url), href: per_info.portfolio_url },
  ].filter(Boolean);

  const profiles = [
    { label: 'Portfolio', href: per_info?.portfolio_url, icon: Globe2 },
    { label: 'GitHub', href: per_info?.github_url, icon: Code2 },
    { label: 'LinkedIn', href: per_info?.linkedin_url, icon: ExternalLink },
    { label: 'Codolio', href: per_info?.codolio_url, icon: Code2 },
  ].filter((profile) => profile.href);

  return (
    <article className="mx-auto min-h-[297mm] w-full max-w-[210mm] bg-white px-[11.4mm] pb-[9mm] pt-[10mm] font-sans text-[10px] leading-[1.25] text-black shadow-lg print:min-h-0 print:max-w-none print:px-[11.4mm] print:py-[9mm] print:shadow-none">
      <header className="mb-2 border-b border-[#BFBFBF] pb-2">
        <h1 className="text-[28pt] font-bold uppercase leading-[1.05] tracking-tight" style={{ color: accent }}>
          {displayTitle || 'Untitled Resume'}
        </h1>
        {resumeLabel && <p className="mt-1 text-[11.5px] text-[#5A5A5A]">{resumeLabel}</p>}
        {contacts.length > 0 && (
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[8.5px] text-[#5A5A5A]">
            {contacts.map(({ icon: Icon, label, href }, index) => (
              <React.Fragment key={`${href}-${label}`}>
                {index > 0 && <span className="text-[#BFBFBF]" aria-hidden="true">|</span>}
                <a href={href} className="inline-flex min-w-0 items-center gap-1 hover:underline" style={{ color: accent }}>
                  <Icon size={10} aria-hidden="true" />
                  <span className="break-all">{label}</span>
                </a>
              </React.Fragment>
            ))}
          </div>
        )}
      </header>

      {summary && (
        <Section title="Summary" accent={accent}>
          <p className="whitespace-pre-line text-[9.5px] leading-[1.3]">{summary}</p>
        </Section>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-[63fr_37fr] md:gap-[0.3in] print:grid-cols-[63fr_37fr] print:gap-[0.3in]">
        <div className="min-w-0">
          {exp_list.length > 0 && (
            <Section title="Experience" accent={accent}>
              <div className="space-y-2">
                {exp_list.map((experience, index) => (
                  <article key={experience.id || index} className="break-inside-avoid">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="min-w-0 text-[9.5px] font-bold">{experience.designation}</h3>
                      <DateLabel>{getDateRange(experience.start_date, experience.end_date, experience.currently_working)}</DateLabel>
                    </div>
                    <p className="mb-1 text-[9.5px] font-semibold" style={{ color: accent }}>
                      {experience.company}
                      {experience.location && <span className="font-normal text-[#5A5A5A]"> · {experience.location}</span>}
                    </p>
                    <BulletList items={getDescriptionItems(experience.description)} />
                  </article>
                ))}
              </div>
            </Section>
          )}

          {pro_list.length > 0 && (
            <Section title="Projects" accent={accent}>
              <div className="space-y-2.5">
                {pro_list.map((project, index) => {
                  const techStack = getTechStack(project, skill_list);
                  const links = [
                    project.github_link && { label: 'GitHub', href: project.github_link, icon: Code2 },
                    project.deployed_link && { label: 'Live Demo', href: project.deployed_link, icon: ExternalLink },
                  ].filter(Boolean);

                  return (
                    <article key={project.id || index} className="break-inside-avoid">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                        <div className="min-w-0">
                          <h3 className="inline text-[9.5px] font-bold">{project.name}</h3>
                          {techStack && <span className="text-[8.5px] text-[#5A5A5A]"> · {techStack}</span>}
                        </div>
                        {links.length > 0 && (
                          <div className="flex flex-wrap items-center gap-x-2 text-[8.5px]" style={{ color: accent }}>
                            {links.map(({ label, href, icon: Icon }) => (
                              <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                                <Icon size={9} aria-hidden="true" />{label}
                              </a>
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
        </div>

        <aside className="min-w-0">
          {edu_list.length > 0 && (
            <Section title="Education" accent={accent}>
              <div className="space-y-2">
                {edu_list.map((education, index) => (
                  <article key={education.id || index} className="break-inside-avoid">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-[9.5px] font-bold">{education.degree}</h3>
                      {education.cgpa != null && <span className="shrink-0 text-[8.5px] font-bold text-[#5A5A5A]">{education.cgpa}</span>}
                    </div>
                    <p className="text-[8.5px] font-semibold" style={{ color: accent }}>{education.institute}</p>
                    {education.field_of_study && <p className="text-[8.5px] text-[#5A5A5A]">{education.field_of_study}</p>}
                    <DateLabel>{getDateRange(education.start_date, education.end_date)}</DateLabel>
                    {education.description && <p className="mt-1 whitespace-pre-line text-[8.5px] text-[#5A5A5A]">{education.description}</p>}
                  </article>
                ))}
              </div>
            </Section>
          )}

          {skill_list.length > 0 && (
            <Section title="Skills" accent={accent}>
              <p className="text-[9.5px] leading-[1.4] text-[#5A5A5A]">
                {skill_list.map((skill) => skill.name || skill).join(', ')}
              </p>
            </Section>
          )}

          {profiles.length > 0 && (
            <Section title="Profiles" accent={accent}>
              <div className="space-y-1.5">
                {profiles.map(({ label, href, icon: Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" className="flex min-w-0 items-start gap-1.5 text-[8.5px] hover:underline" style={{ color: accent }}>
                    <Icon size={10} className="mt-px shrink-0" aria-hidden="true" />
                    <span className="min-w-0 break-all"><strong>{label}</strong>: {compactUrl(href)}</span>
                  </a>
                ))}
              </div>
            </Section>
          )}
        </aside>
      </div>
    </article>
  );
}
