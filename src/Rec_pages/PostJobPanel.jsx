import { useEffect, useState } from 'react';
import { AlertCircle, Loader2, X } from 'lucide-react';

const initialForm = { title: '', location: '', salary: '', description: '' };

function formatInrHint(rawValue) {
  const amount = Number(rawValue);
  if (!rawValue || !Number.isFinite(amount) || amount < 1) return '';
  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
  const lpa = amount >= 100000 ? ` · ${(amount / 100000).toFixed(1)} LPA` : '';
  return `${formatted} / year${lpa}`;
}

export default function PostJobPanel({ onClose, onSubmit }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && !submitting) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, submitting]);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (error) setError('');
  };

  const submit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const salary = Number(form.salary);
    if (!form.title.trim() || !form.location.trim() || !form.description.trim() || !salary || salary < 1) {
      setError('Fill in all fields and enter a valid annual salary.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await onSubmit({
        salary,
        title: form.title.trim(),
        location: form.location.trim(),
        description: form.description.trim(),
      });
    } catch (err) {
      setError(err?.message || 'Could not publish this role. Please try again.');
      setSubmitting(false);
    }
  };

  const salaryHint = formatInrHint(form.salary);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-[2px]"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !submitting) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="post-job-title"
        className="flex h-full w-full max-w-xl flex-col border-l border-zinc-800 bg-[#0e0e11] shadow-2xl"
      >
        <header className="flex items-start justify-between gap-4 border-b border-zinc-800/90 px-5 py-4 sm:px-6">
          <div>
            <h2 id="post-job-title" className="text-base font-semibold tracking-tight text-zinc-100">
              New role
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Published listings appear immediately to candidates on NextHire.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close job form"
            className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100 disabled:opacity-40"
          >
            <X size={17} />
          </button>
        </header>

        <form onSubmit={submit} className="flex flex-1 flex-col overflow-y-auto">
          <div className="flex-1 space-y-5 px-5 py-5 sm:px-6">
            <Field
              label="Role title"
              name="title"
              value={form.title}
              onChange={update}
              placeholder="e.g. Senior Backend Engineer"
              disabled={submitting}
              autoFocus
              required
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Location"
                name="location"
                value={form.location}
                onChange={update}
                placeholder="Bengaluru or Remote"
                disabled={submitting}
                required
              />
              <div>
                <Field
                  label="Annual salary (INR)"
                  name="salary"
                  type="number"
                  min="1"
                  step="any"
                  value={form.salary}
                  onChange={update}
                  placeholder="1800000"
                  disabled={submitting}
                  required
                />
                {salaryHint && (
                  <p className="mt-1.5 text-[11px] text-zinc-400 tabular-nums">{salaryHint}</p>
                )}
              </div>
            </div>

            <label className="block">
              <div className="mb-1.5 flex items-baseline justify-between">
                <span className="text-xs font-medium text-zinc-300">Role description</span>
                <span className="text-[11px] text-zinc-500 tabular-nums">
                  {form.description.length} chars
                </span>
              </div>
              <textarea
                name="description"
                value={form.description}
                onChange={update}
                rows={10}
                disabled={submitting}
                required
                placeholder="Outline core responsibilities, tech stack, and what good performance looks like in the first 90 days."
                className="w-full resize-y rounded-md border border-zinc-800 bg-[#09090b] px-3 py-2.5 text-sm leading-6 text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-500 disabled:opacity-50"
              />
            </label>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-md border border-rose-500/30 bg-rose-950/30 px-3 py-2.5 text-xs leading-5 text-rose-200"
              >
                <AlertCircle size={14} className="mt-0.5 shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
            )}
          </div>

          <footer className="flex items-center justify-end gap-2.5 border-t border-zinc-800/90 bg-[#0c0c0f] px-5 py-3.5 sm:px-6">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="h-9 rounded-md px-3.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800/80 hover:text-zinc-100 disabled:opacity-40"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-zinc-100 px-4 text-sm font-medium text-zinc-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting && <Loader2 size={14} className="animate-spin" />}
              {submitting ? 'Publishing...' : 'Publish role'}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}

function Field({ label, name, value, onChange, placeholder, type = 'text', ...props }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-zinc-300">{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="h-9 w-full rounded-md border border-zinc-800 bg-[#09090b] px-3 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-500 disabled:opacity-50"
        {...props}
      />
    </label>
  );
}