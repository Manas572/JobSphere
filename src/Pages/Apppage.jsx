import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Briefcase, AlertCircle, X } from "lucide-react";
import ApplicationCard from "@/Components/AppCard";
import NavbarComp from "@/Components/NavbarComp";
import { useFetchApplications } from "@/Queries/FetchApplications";

const formatStatusLabel = (status) =>
  status
    .toString()
    .replace(/[_-]+/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());

function ApplicationSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-[#2F4A63]/40 bg-[#131B2B]/70 p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="h-10 w-10 rounded-lg bg-[#2F4A63]/30" />
          <div className="space-y-2">
            <div className="h-4 w-48 rounded bg-[#2F4A63]/40" />
            <div className="h-3.5 w-32 rounded bg-[#2F4A63]/25" />
          </div>
        </div>
        <div className="h-6 w-20 rounded-full bg-[#2F4A63]/30" />
      </div>
      <div className="mt-4 flex gap-4">
        <div className="h-3 w-24 rounded bg-[#2F4A63]/25" />
        <div className="h-3 w-20 rounded bg-[#2F4A63]/25" />
        <div className="h-3 w-28 rounded bg-[#2F4A63]/25" />
      </div>
      <div className="mt-4 flex gap-2 border-t border-[#2F4A63]/30 pt-3.5">
        <div className="h-6 w-16 rounded-md bg-[#2F4A63]/25" />
        <div className="h-6 w-16 rounded-md bg-[#2F4A63]/25" />
        <div className="h-6 w-20 rounded-md bg-[#2F4A63]/25" />
      </div>
    </div>
  );
}

export default function ApplicationsPage() {
  const {
    data: applications = [],
    isLoading: loading,
    isError,
    error: queryError,
    refetch,
  } = useFetchApplications();

  const error = isError
    ? queryError?.response?.data?.detail ||
      queryError?.response?.data?.error ||
      queryError?.message ||
      "Please try again."
    : null;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [sortBy, setSortBy] = useState("newest");

  // Dynamically derive available statuses from API payload
  const statusOptions = useMemo(() => {
    const counts = new Map();
    for (const app of applications) {
      if (!app?.statustype) continue;
      const key = String(app.statustype);
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    return Array.from(counts.entries()).map(([value, count]) => ({
      value,
      label: formatStatusLabel(value),
      count,
    }));
  }, [applications]);

  // High-level summary metrics
  const stats = useMemo(() => {
    let inProgress = 0;
    let shortlisted = 0;
    let offers = 0;

    for (const app of applications) {
      const s = (app?.statustype || "").toString().toLowerCase();
      if (s.includes("offer") || s.includes("accept") || s.includes("hire")) {
        offers += 1;
      } else if (s.includes("shortlist") || s.includes("interview")) {
        shortlisted += 1;
      } else if (!s.includes("reject") && !s.includes("declin") && !s.includes("withdraw")) {
        inProgress += 1;
      }
    }

    return [
      { label: "Total Applied", value: applications.length },
      { label: "Active", value: inProgress },
      { label: "Shortlisted / Interview", value: shortlisted },
      { label: "Offers", value: offers },
    ];
  }, [applications]);

  // Filtered and sorted applications
  const filteredApplications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = applications.filter((app) => {
      if (selectedStatus !== "ALL" && String(app.statustype) !== selectedStatus) {
        return false;
      }
      if (!query) return true;

      const title = app?.job?.title?.toLowerCase() || "";
      const company = app?.job?.company_name?.toLowerCase() || "";
      const location = app?.job?.location?.toLowerCase() || "";

      return (
        title.includes(query) ||
        company.includes(query) ||
        location.includes(query)
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "company") {
        return (a?.job?.company_name || "").localeCompare(
          b?.job?.company_name || ""
        );
      }
      const timeA = new Date(a?.applied_at || 0).getTime();
      const timeB = new Date(b?.applied_at || 0).getTime();
      return sortBy === "oldest" ? timeA - timeB : timeB - timeA;
    });
  }, [applications, searchQuery, selectedStatus, sortBy]);

  const hasActiveFilters = searchQuery.trim() !== "" || selectedStatus !== "ALL";

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedStatus("ALL");
  };

  return (
    <div className="min-h-screen bg-[#0a0a10] text-[#CFEAE0]">
      <NavbarComp />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Page Header */}
        <header className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">
              My Applications
            </h1>
            <p className="mt-1 text-sm text-[#91a1b1]">
              Track your submitted roles, links, and current review status.
            </p>
          </div>
          {!loading && !error && (
            <span className="text-xs font-medium text-[#5B91A3] tabular-nums">
              Showing {filteredApplications.length} of {applications.length}
            </span>
          )}
        </header>

        {/* Summary Metrics Strip */}
        <section className="mt-6 grid grid-cols-2 divide-y divide-[#2F4A63]/40 overflow-hidden rounded-xl border border-[#2F4A63]/50 bg-[#131B2B]/80 backdrop-blur sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {stats.map((stat) => (
            <div key={stat.label} className="px-4 py-3.5">
              <p className="text-xs font-medium text-[#5B91A3]">{stat.label}</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-white tabular-nums">
                {loading ? "—" : stat.value}
              </p>
            </div>
          ))}
        </section>

        {/* Search, Status Tabs & Sort Controls */}
        <section className="mt-6 space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B91A3]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by role, company, or location..."
                className="w-full rounded-lg border border-[#2F4A63]/50 bg-[#131B2B]/80 py-2.5 pl-9 pr-8 text-sm text-[#CFEAE0] placeholder:text-[#5B91A3]/70 focus:border-[#78A4CB]/70 focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5B91A3] hover:text-[#CFEAE0] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="relative flex items-center sm:w-48">
              <SlidersHorizontal className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#5B91A3]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort applications"
                className="w-full appearance-none rounded-lg border border-[#2F4A63]/50 bg-[#131B2B]/80 py-2.5 pl-8 pr-8 text-sm text-[#CFEAE0] focus:border-[#78A4CB]/70 focus:outline-none transition-colors"
              >
                <option value="newest" className="bg-[#131B2B] text-[#CFEAE0]">Newest first</option>
                <option value="oldest" className="bg-[#131B2B] text-[#CFEAE0]">Oldest first</option>
                <option value="company" className="bg-[#131B2B] text-[#CFEAE0]">Company (A–Z)</option>
              </select>
            </div>
          </div>

          {/* Dynamic Status Filter Bar */}
          {statusOptions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedStatus("ALL")}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  selectedStatus === "ALL"
                    ? "bg-[#CFEAE0] text-[#131B2B]"
                    : "border border-[#2F4A63]/50 bg-[#131B2B]/70 text-[#91a1b1] hover:border-[#2F4A63] hover:text-[#CFEAE0]"
                }`}
              >
                All ({applications.length})
              </button>

              {statusOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setSelectedStatus(option.value)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    selectedStatus === option.value
                      ? "bg-[#CFEAE0] text-[#131B2B]"
                      : "border border-[#2F4A63]/50 bg-[#131B2B]/70 text-[#91a1b1] hover:border-[#2F4A63] hover:text-[#CFEAE0]"
                  }`}
                >
                  {option.label} ({option.count})
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Main List / States */}
        <main className="mt-6">
          {loading ? (
            <div className="space-y-3">
              <ApplicationSkeleton />
              <ApplicationSkeleton />
              <ApplicationSkeleton />
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 px-6 py-12 text-center">
              <AlertCircle className="h-8 w-8 text-rose-400" />
              <p className="mt-3 text-sm font-medium text-white">
                Could not load your applications
              </p>
              <p className="mt-1 text-xs text-rose-200/80">
                {typeof error === "string" ? error : "Please try again."}
              </p>
              <button
                type="button"
                onClick={() => refetch()}
                className="mt-4 rounded-lg bg-[#CFEAE0] px-4 py-1.5 text-xs font-semibold text-[#131B2B] hover:bg-[#CFEAE0]/90 transition-colors cursor-pointer"
              >
                Retry
              </button>
            </div>
          ) : filteredApplications.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#2F4A63]/60 bg-[#131B2B]/50 px-6 py-14 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#2F4A63]/50 bg-[#131B2B]">
                <Briefcase className="h-5 w-5 text-[#5B91A3]" />
              </div>
              <p className="mt-3 text-sm font-medium text-white">
                {hasActiveFilters
                  ? "No applications match your filters"
                  : "No applications yet"}
              </p>
              <p className="mt-1 max-w-sm text-xs text-[#91a1b1]">
                {hasActiveFilters
                  ? "Try clearing your search query or switching status tabs."
                  : "Once you apply to roles, they will show up here with live status updates."}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 rounded-lg border border-[#2F4A63]/70 bg-[#131B2B] px-3.5 py-1.5 text-xs font-medium text-[#CFEAE0] hover:border-[#78A4CB]/70 hover:text-white transition-colors cursor-pointer"
                >
                  Reset filters
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredApplications.map((application) => (
                <ApplicationCard
                  key={application.id}
                  application={application}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}