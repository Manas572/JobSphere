import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Inbox } from 'lucide-react';

const STATUS_DOT = {
  shortlisted: 'bg-emerald-400',
  accepted: 'bg-emerald-400',
  hired: 'bg-emerald-400',
  interview: 'bg-sky-400',
  interviewing: 'bg-sky-400',
  reviewing: 'bg-amber-400',
  pending: 'bg-amber-400',
  applied: 'bg-zinc-400',
  rejected: 'bg-rose-400',
};

function getStatusDot(status) {
  const key = `${status || ''}`.trim().toLowerCase();
  return STATUS_DOT[key] || 'bg-zinc-500';
}

function formatAppliedDate(value) {
  if (!value) return 'Date unavailable';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Date unavailable';
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function RecruiterJobDetail({
  job,
  companyName,
  applications = [],
  applicationsLoading,
}) {
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [copiedEmail, setCopiedEmail] = useState('');

  useEffect(() => {
    setStatusFilter('ALL');
  }, [job?.job_id]);

  const jobApplications = useMemo(() => {
    if (!job) return [];
    return applications.filter((application) =>
      application.job_id !== undefined && job.job_id !== undefined
        ? application.job_id === job.job_id
        : application.job_title === job.title
    );
  }, [applications, job]);

  const statusCounts = useMemo(() => {
    const counts = new Map();
    for (const app of jobApplications) {
      const label = app.status || 'Unknown';
      counts.set(label, (counts.get(label) || 0) + 1);
    }
    return Array.from(counts.entries());
  }, [jobApplications]);

  const visibleApplications = useMemo(() => {
    if (statusFilter === 'ALL') return jobApplications;
    return jobApplications.filter((app) => (app.status || 'Unknown') === statusFilter);
  }, [jobApplications, statusFilter]);

  const copyEmail = async (email) => {
    if (!email || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      window.setTimeout(() => {
        setCopiedEmail((current) => (current === email ? '' : current));
      }, 1800);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  if (!job) {
    return (
      <div className="hidden min-h-72 flex-col items-center justify-center rounded-lg border border-dashed border-zinc-800 bg-[#0e0e11]/40 px-6 text-center text-sm text-zinc-500 lg:flex">
        Select a role on the left to inspect its applicant queue.
      </div>
    );
  }

  const applicantCount = job.application_count ?? jobApplications.length;

  return (
    <article className="overflow-hidden rounded-lg border border-zinc-800/90 bg-[#0e0e11]">
      <header className="border-b border-zinc-800/80 px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <span className="truncate">{companyName}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">ID {job.job_id}</span>
            </div>
            <h2 className="mt-1 text-lg font-semibold tracking-tight text-zinc-100 sm:text-xl">
              {job.title}
            </h2>
          </div>

          <span className="shrink-0 rounded-md border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 text-xs font-medium text-zinc-300 tabular-nums">
            {applicantCount} {applicantCount === 1 ? 'applicant' : 'applicants'}
          </span>
        </div>

        {statusCounts.length > 1 && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter applicants by status">
            <FilterChip
              active={statusFilter === 'ALL'}
              onClick={() => setStatusFilter('ALL')}
              label="All"
              count={jobApplications.length}
            />
            {statusCounts.map(([status, count]) => (
              <FilterChip
                key={status}
                active={statusFilter === status}
                onClick={() => setStatusFilter(status)}
                label={status}
                count={count}
                dotClass={getStatusDot(status)}
              />
            ))}
          </div>
        )}
      </header>

      <div className="px-5 py-4 sm:px-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xs font-medium text-zinc-400">
            Applicants
            {statusFilter !== 'ALL' && (
              <span className="ml-1.5 text-zinc-500">({visibleApplications.length})</span>
            )}
          </h3>
        </div>

        {applicationsLoading ? (
          <div className="space-y-2.5 py-2">
            {[0, 1, 2].map((item) => (
              <div key={item} className="h-16 animate-pulse rounded-md bg-zinc-900/90" />
            ))}
          </div>
        ) : visibleApplications.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-zinc-800/90 px-4 py-12 text-center">
            <Inbox size={18} className="text-zinc-600" />
            <p className="mt-2.5 text-sm text-zinc-400">
              {jobApplications.length === 0
                ? 'No candidates have applied to this role yet.'
                : `No applicants with status "${statusFilter}".`}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-zinc-800/70">
            {visibleApplications.map((application, index) => {
              const email = application.candidate_email || 'Unknown candidate';
              const initial = email.slice(0, 1).toUpperCase();
              const isCopied = copiedEmail === email;
              const links = [
                { label: 'Portfolio', href: application.portfolio_url },
                { label: 'GitHub', href: application.github_url },
                { label: 'LinkedIn', href: application.linkedin_url },
                { label: 'Codolio', href: application.codolio_url },
              ].filter((item) => Boolean(item.href));

              return (
                <li
                  key={`${email}-${application.applied_at || index}-${index}`}
                  className="py-4 first:pt-1 last:pb-1"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div className="flex min-w-0 items-start gap-3">
                      <span
                        className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-xs font-medium text-zinc-300"
                        aria-hidden="true"
                      >
                        {initial}
                      </span>

                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate text-sm font-medium text-zinc-100">{email}</p>
                          {application.candidate_email && (
                            <button
                              type="button"
                              onClick={() => copyEmail(email)}
                              aria-label={`Copy ${email}`}
                              title={isCopied ? 'Copied' : 'Copy email'}
                              className="rounded p-1 text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-zinc-200"
                            >
                              {isCopied ? (
                                <Check size={12} className="text-emerald-400" />
                              ) : (
                                <Copy size={12} />
                              )}
                            </button>
                          )}
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-400">
                          <span className="inline-flex items-center gap-1.5 text-zinc-300">
                            <span
                              className={`size-1.5 rounded-full ${getStatusDot(application.status)}`}
                              aria-hidden="true"
                            />
                            {application.status || 'Applied'}
                          </span>
                          <span className="text-zinc-700" aria-hidden="true">·</span>
                          <span className="tabular-nums text-zinc-500">
                            {formatAppliedDate(application.applied_at)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {application.resume_link && (
                      <a
                        href={application.resume_link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 self-start rounded-md border border-zinc-700/90 bg-zinc-900 px-3 text-xs font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800 sm:self-center"
                      >
                        <FileText size={13} className="text-zinc-400" />
                        Resume
                        <ArrowUpRight size={13} className="text-zinc-400" />
                      </a>
                    )}
                  </div>

                  {links.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5 pl-11">
                      {links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded border border-zinc-800/90 bg-zinc-950/60 px-2 py-0.5 text-[11px] text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
                        >
                          {link.label}
                          <ArrowUpRight size={11} className="text-zinc-600" />
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </article>
  );
}

function FilterChip({ active, onClick, label, count, dotClass }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
        active
          ? 'border-zinc-700 bg-zinc-800 text-zinc-100'
          : 'border-zinc-800/80 bg-transparent text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
      }`}
    >
      {dotClass && <span className={`size-1.5 rounded-full ${dotClass}`} aria-hidden="true" />}
      <span>{label}</span>
      <span className="text-[11px] text-zinc-500 tabular-nums">{count}</span>
    </button>
  );
}