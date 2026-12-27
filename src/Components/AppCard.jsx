import { useState } from "react";
import {
  MapPin,
  Banknote,
  Calendar,
  ExternalLink,
  FileText,
  Globe,
  Code2,
  Mail,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const GithubIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 .5C5.648.5.5 5.648.5 12c0 5.084 3.292 9.397 7.868 10.917.575.106.785-.25.785-.556 0-.274-.01-1-.015-1.963-3.2.695-3.876-1.542-3.876-1.542-.523-1.328-1.278-1.682-1.278-1.682-1.044-.714.079-.7.079-.7 1.154.082 1.762 1.186 1.762 1.186 1.026 1.758 2.692 1.25 3.347.956.104-.743.402-1.25.73-1.538-2.555-.29-5.241-1.278-5.241-5.686 0-1.256.449-2.283 1.185-3.088-.119-.29-.513-1.462.112-3.047 0 0 .966-.309 3.164 1.18A11.02 11.02 0 0 1 12 6.036c.978.005 1.962.132 2.881.387 2.196-1.489 3.16-1.18 3.16-1.18.627 1.585.233 2.757.114 3.047.738.805 1.184 1.832 1.184 3.088 0 4.419-2.69 5.393-5.253 5.678.413.356.781 1.057.781 2.13 0 1.538-.014 2.778-.014 3.156 0 .308.208.667.791.554C20.212 21.393 23.5 17.082 23.5 12 23.5 5.648 18.352.5 12 .5Z" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
  </svg>
);

const formatStatusLabel = (status) => {
  if (!status) return "Unknown";
  return status
    .toString()
    .replace(/[_-]+/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const getStatusBadgeStyle = (status) => {
  const s = (status || "").toString().toLowerCase();

  if (s.includes("offer") || s.includes("accept") || s.includes("hire")) {
    return {
      pill: "bg-emerald-500/10 text-emerald-300 ring-1 ring-inset ring-emerald-500/30",
      dot: "bg-emerald-400",
    };
  }
  if (s.includes("shortlist") || s.includes("interview")) {
    return {
      pill: "bg-sky-500/10 text-sky-300 ring-1 ring-inset ring-sky-500/30",
      dot: "bg-sky-400",
    };
  }
  if (s.includes("review") || s.includes("screen") || s.includes("progress")) {
    return {
      pill: "bg-amber-500/10 text-amber-300 ring-1 ring-inset ring-amber-500/30",
      dot: "bg-amber-400",
    };
  }
  if (s.includes("reject") || s.includes("declin") || s.includes("withdraw")) {
    return {
      pill: "bg-rose-500/10 text-rose-300 ring-1 ring-inset ring-rose-500/30",
      dot: "bg-rose-400",
    };
  }
  return {
    pill: "bg-[#2F4A63]/25 text-[#CFEAE0] ring-1 ring-inset ring-[#2F4A63]/60",
    dot: "bg-[#5B91A3]",
  };
};

const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

const formatSalary = (salary) => {
  if (salary === null || salary === undefined || salary === "") return null;
  if (typeof salary === "number") {
    return new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 0,
    }).format(salary);
  }
  return String(salary);
};

const getCompanyInitials = (name) => {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  return parts.length >= 2
    ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    : name.slice(0, 2).toUpperCase();
};

export default function ApplicationCard({ application }) {
  const [expanded, setExpanded] = useState(false);

  const {
    job = {},
    email,
    resume_link,
    portfolio_url,
    linkedin_url,
    github_url,
    codolio_url,
    statustype,
    applied_at,
  } = application || {};

  const statusStyle = getStatusBadgeStyle(statustype);
  const salaryText = formatSalary(job.salary);

  const submittedLinks = [
    { key: "resume", label: "Resume", url: resume_link, icon: FileText },
    { key: "github", label: "GitHub", url: github_url, icon: GithubIcon },
    { key: "linkedin", label: "LinkedIn", url: linkedin_url, icon: LinkedinIcon },
    { key: "portfolio", label: "Portfolio", url: portfolio_url, icon: Globe },
    { key: "codolio", label: "Codolio", url: codolio_url, icon: Code2 },
  ].filter((item) => Boolean(item.url));

  return (
    <article className="rounded-xl border border-[#2F4A63]/50 bg-[#131B2B]/80 backdrop-blur transition-colors hover:border-[#78A4CB]/60">
      <div className="p-5">
        {/* Top Row: Company Monogram, Title, Status */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#2F4A63]/60 bg-[#0a0a10] text-xs font-semibold tracking-wide text-[#CFEAE0]">
              {getCompanyInitials(job.company_name)}
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold tracking-tight text-white">
                {job.title || "Untitled Position"}
              </h3>

              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#91a1b1]">
                {job.company_website ? (
                  <a
                    href={job.company_website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#CFEAE0] underline-offset-4 hover:text-white hover:underline"
                  >
                    <span>{job.company_name || "Unknown Company"}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#5B91A3]" />
                  </a>
                ) : (
                  <span className="font-medium text-[#CFEAE0]">
                    {job.company_name || "Unknown Company"}
                  </span>
                )}
              </div>
            </div>
          </div>

          <span
            className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle.pill}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`} />
            {formatStatusLabel(statustype)}
          </span>
        </div>

        {/* Metadata Strip */}
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#91a1b1]">
          {job.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#5B91A3]" />
              {job.location}
            </span>
          )}

          {salaryText && (
            <span className="inline-flex items-center gap-1.5 text-emerald-300">
              <Banknote className="h-3.5 w-3.5 text-emerald-400" />
              {salaryText}
            </span>
          )}

          {applied_at && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#5B91A3]" />
              Applied {formatDate(applied_at)}
            </span>
          )}

          {email && (
            <span className="inline-flex items-center gap-1.5 truncate">
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#5B91A3]" />
              <span className="truncate">{email}</span>
            </span>
          )}
        </div>

        {/* Footer Row: Submitted Links + Details Toggle */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#2F4A63]/30 pt-3.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {submittedLinks.length > 0 ? (
              submittedLinks.map(({ key, label, url, icon: Icon }) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#2F4A63]/50 bg-[#0a0a10]/70 px-2.5 py-1 text-xs font-medium text-[#CFEAE0] transition-colors hover:border-[#78A4CB]/60 hover:bg-[#1a2538] hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5 text-[#5B91A3]" />
                  {label}
                </a>
              ))
            ) : (
              <span className="text-xs text-[#5B91A3]/70">No links attached</span>
            )}
          </div>

          {job.description && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#95BDD7] transition-colors hover:text-[#CFEAE0] cursor-pointer"
            >
              {expanded ? "Hide job details" : "Job details"}
              {expanded ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Expandable Job Description */}
      {expanded && job.description && (
        <div className="rounded-b-xl border-t border-[#2F4A63]/30 bg-[#0a0a10]/60 px-5 py-4">
          <div className="mb-2 flex items-center justify-between text-xs text-[#5B91A3]">
            <span className="font-medium uppercase tracking-wider text-[#5B91A3]">
              Job Description
            </span>
            {job.created_at && <span>Posted {formatDate(job.created_at)}</span>}
          </div>
          <p className="whitespace-pre-line text-sm leading-relaxed text-[#CFEAE0]/90">
            {job.description}
          </p>
        </div>
      )}
    </article>
  );
}