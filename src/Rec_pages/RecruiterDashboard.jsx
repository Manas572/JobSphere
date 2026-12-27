import { useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { AlertCircle, Check, Clock, Plus, Search, X } from 'lucide-react';
import { useAuthStore } from '../store';
import BackendApi from '../AxiInt';
import { useGetJobCount } from '../Queries/JobCount';
import { useGetApplicationCount } from '../Queries/applicationcount';
import { useGetAppInfo } from '../Queries/applicationinfo';
import { useGetAppDetail } from '../Queries/applicationdetails';
import PostJobPanel from './PostJobPanel';
import RecruiterJobDetail from './RecruiterJobDetail';

export default function RecruiterDashboard() {
  const user = useAuthStore((state) => state.user);
  const recruiterId = user?.recruiter_id;
  const queryClient = useQueryClient();

  const jobsQuery = useGetAppInfo(recruiterId);
  const jobCountQuery = useGetJobCount(recruiterId);
  const applicationCountQuery = useGetApplicationCount(recruiterId);
  const applicationsQuery = useGetAppDetail(recruiterId);

  const jobs = jobsQuery.data || [];
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [search, setSearch] = useState('');
  const [showPostForm, setShowPostForm] = useState(false);
  const [notice, setNotice] = useState(null);

  const isVerified = Boolean(user?.is_verified);
  const companyName = user?.company_name || 'Company unavailable';
  const userEmail = user?.email || '';
  const initials = (companyName !== 'Company unavailable' ? companyName : userEmail || 'N')
    .slice(0, 1)
    .toUpperCase();

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return jobs;
    return jobs.filter(
      (job) =>
        `${job.title || ''}`.toLowerCase().includes(q) ||
        `${job.job_id || ''}`.toLowerCase().includes(q)
    );
  }, [jobs, search]);

  const selectedJob =
    filteredJobs.find((job) => job.job_id === selectedJobId) ||
    jobs.find((job) => job.job_id === selectedJobId) ||
    filteredJobs[0] ||
    null;

  const showNotice = (type, message) => {
    setNotice({ type, message });
    window.setTimeout(() => {
      setNotice((current) => (current?.message === message ? null : current));
    }, 3600);
  };

  const handlePost = async (job) => {
    try {
      await BackendApi.post('createjob/', job);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['appinfo', recruiterId] }),
        queryClient.invalidateQueries({ queryKey: ['job-count', recruiterId] }),
      ]);
      setShowPostForm(false);
      showNotice('success', `Published "${job.title}".`);
    } catch (error) {
      const message =
        error.response?.data?.error ||
        error.response?.data?.detail ||
        'Could not publish this role. Check your connection and try again.';
      throw new Error(message);
    }
  };

  const openRoleCount = jobCountQuery.data?.counts ?? jobs.length;
  const totalApplicants = applicationCountQuery.data?.counts;

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 antialiased selection:bg-zinc-700 selection:text-white">
      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-[#09090b]/90 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <a
              href="/"
              className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-zinc-100"
              aria-label="NextHire home"
            >
              <span className="inline-flex size-6 items-center justify-center rounded bg-zinc-100 text-xs font-bold text-zinc-950">
                N
              </span>
              <span>NextHire</span>
            </a>

            <span className="text-zinc-700" aria-hidden="true">/</span>

            <div className="flex min-w-0 items-center gap-2">
              <span className="truncate text-sm text-zinc-300">{companyName}</span>
              {recruiterId && (
                <span
                  className={`hidden items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium sm:inline-flex ${
                    isVerified
                      ? 'border-zinc-800 bg-zinc-900 text-zinc-300'
                      : 'border-amber-500/20 bg-amber-500/10 text-amber-300'
                  }`}
                >
                  <span
                    className={`size-1.5 rounded-full ${
                      isVerified ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                  />
                  {isVerified ? 'Verified' : 'Pending approval'}
                </span>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {userEmail && (
              <span className="hidden text-xs text-zinc-400 md:block">{userEmail}</span>
            )}
            <span
              className="flex size-7 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-xs font-medium text-zinc-200"
              title={userEmail || companyName}
            >
              {initials}
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
              Open roles
            </h1>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 tabular-nums">
              <span>
                <strong className="font-medium text-zinc-200">
                  {jobCountQuery.isLoading ? '—' : openRoleCount}
                </strong>{' '}
                {openRoleCount === 1 ? 'listing' : 'listings'}
              </span>
              <span className="text-zinc-700" aria-hidden="true">·</span>
              <span>
                <strong className="font-medium text-zinc-200">
                  {applicationCountQuery.isLoading ? '—' : (totalApplicants ?? '—')}
                </strong>{' '}
                total applicants
              </span>
            </div>
          </div>

          {recruiterId && isVerified && (
            <button
              type="button"
              onClick={() => setShowPostForm(true)}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-zinc-100 px-3.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
            >
              <Plus size={15} strokeWidth={2.25} />
              Post role
            </button>
          )}
        </div>

        {notice && (
          <div
            role={notice.type === 'error' ? 'alert' : 'status'}
            className={`mb-5 flex items-center justify-between gap-3 rounded-md border px-3.5 py-2.5 text-sm ${
              notice.type === 'error'
                ? 'border-rose-500/30 bg-rose-950/30 text-rose-200'
                : 'border-zinc-800 bg-zinc-900 text-zinc-200'
            }`}
          >
            <span className="flex items-center gap-2">
              {notice.type === 'error' ? (
                <AlertCircle size={15} className="shrink-0 text-rose-400" />
              ) : (
                <Check size={15} className="shrink-0 text-emerald-400" />
              )}
              {notice.message}
            </span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Dismiss notification"
              className="rounded p-1 text-zinc-500 transition-colors hover:text-zinc-200"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {!recruiterId ? (
          <section className="max-w-lg rounded-lg border border-zinc-800 bg-[#0e0e11] p-6">
            <h2 className="text-base font-medium text-zinc-100">Recruiter profile not loaded</h2>
            <p className="mt-1.5 text-sm leading-6 text-zinc-400">
              Your current session does not contain a recruiter ID. Sign out and sign back in to reload your employer profile.
            </p>
          </section>
        ) : !isVerified ? (
          <section className="max-w-lg rounded-lg border border-zinc-800 bg-[#0e0e11] p-6">
            <div className="flex items-center gap-2 text-xs font-medium text-amber-300">
              <Clock size={14} />
              Verification pending
            </div>
            <h2 className="mt-2.5 text-base font-semibold text-zinc-100">
              {companyName} is waiting for approval
            </h2>
            <p className="mt-1.5 text-sm leading-6 text-zinc-400">
              An administrator reviews each employer account before job publishing is enabled. Once approved, you can create listings and review applicants here.
            </p>
          </section>
        ) : jobsQuery.isLoading ? (
          <div className="grid gap-4 lg:grid-cols-[minmax(320px,420px)_minmax(0,1fr)]">
            <div className="space-y-2 rounded-lg border border-zinc-800/80 bg-[#0e0e11] p-4">
              {[0, 1, 2, 3].map((row) => (
                <div key={row} className="h-14 animate-pulse rounded-md bg-zinc-900" />
              ))}
            </div>
            <div className="h-80 animate-pulse rounded-lg border border-zinc-800/80 bg-[#0e0e11]" />
          </div>
        ) : jobsQuery.isError ? (
          <div
            role="alert"
            className="rounded-lg border border-rose-500/25 bg-rose-950/20 px-4 py-3.5 text-sm text-rose-200"
          >
            Could not load job listings. {jobsQuery.error?.response?.data?.detail || ''}
          </div>
        ) : jobs.length === 0 ? (
          <section className="flex flex-col items-start rounded-lg border border-dashed border-zinc-800 bg-[#0e0e11]/60 px-6 py-12 sm:items-center sm:text-center">
            <h2 className="text-base font-medium text-zinc-100">No active listings</h2>
            <p className="mt-1 max-w-sm text-sm text-zinc-400">
              Publish your first role to start collecting candidate applications and resumes.
            </p>
            <button
              type="button"
              onClick={() => setShowPostForm(true)}
              className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-md bg-zinc-100 px-3.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
            >
              <Plus size={15} strokeWidth={2.25} />
              Post your first role
            </button>
          </section>
        ) : (
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(320px,420px)_minmax(0,1fr)]">
            <section
              aria-label="Job listings"
              className="overflow-hidden rounded-lg border border-zinc-800/90 bg-[#0e0e11]"
            >
              <div className="border-b border-zinc-800/80 p-3">
                <label className="relative block">
                  <Search
                    size={14}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
                  />
                  <span className="sr-only">Filter roles by title or ID</span>
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Filter by title or ID..."
                    className="h-9 w-full rounded-md border border-zinc-800 bg-[#09090b] pl-8 pr-8 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-500 focus:border-zinc-600"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch('')}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-500 hover:text-zinc-200"
                    >
                      <X size={13} />
                    </button>
                  )}
                </label>
              </div>

              <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-900/40 px-4 py-2 text-[11px] font-medium text-zinc-500">
                <span>Role</span>
                <span>Applicants</span>
              </div>

              {filteredJobs.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-zinc-400">
                  No roles matching &ldquo;{search}&rdquo;.
                </div>
              ) : (
                <ul className="divide-y divide-zinc-800/70">
                  {filteredJobs.map((job) => {
                    const isSelected = (selectedJob?.job_id ?? null) === job.job_id;
                    return (
                      <li key={job.job_id ?? job.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedJobId(job.job_id)}
                          aria-pressed={isSelected}
                          className={`group relative flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-zinc-500 ${
                            isSelected ? 'bg-zinc-900/90' : 'hover:bg-zinc-900/40'
                          }`}
                        >
                          {isSelected && (
                            <span
                              className="absolute inset-y-2 left-0 w-0.5 rounded-r bg-zinc-100"
                              aria-hidden="true"
                            />
                          )}
                          <div className="min-w-0">
                            <p
                              className={`truncate text-sm font-medium ${
                                isSelected ? 'text-white' : 'text-zinc-200 group-hover:text-white'
                              }`}
                            >
                              {job.title}
                            </p>
                            <p className="mt-0.5 font-mono text-[11px] text-zinc-500">
                              #{job.job_id}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded px-2 py-0.5 text-xs font-medium tabular-nums ${
                              isSelected
                                ? 'bg-zinc-800 text-zinc-100'
                                : 'bg-zinc-900 text-zinc-400 group-hover:text-zinc-200'
                            }`}
                          >
                            {job.application_count ?? 0}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}

              <div className="border-t border-zinc-800/80 px-4 py-2.5 text-[11px] text-zinc-500 tabular-nums">
                {filteredJobs.length} of {jobs.length} {jobs.length === 1 ? 'role' : 'roles'}
              </div>
            </section>

            <RecruiterJobDetail
              job={selectedJob}
              companyName={companyName}
              applications={applicationsQuery.data || []}
              applicationsLoading={applicationsQuery.isLoading}
            />
          </div>
        )}
      </main>

      {showPostForm && (
        <PostJobPanel onClose={() => setShowPostForm(false)} onSubmit={handlePost} />
      )}
    </div>
  );
}