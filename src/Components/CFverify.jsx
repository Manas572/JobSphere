import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  CheckCircle2,
  Loader2,
  ExternalLink,
  Plus,
  ArrowRight,
  AlertCircle,
  X,
} from 'lucide-react';
import { useInterviewStore } from '../store';
import {
  getCFChallenge,
  getCFProfile,
  getCFUnsolvedProblems,
  verifyCFChallenge,
} from '../Queries/Codeforces';
import BackendApi from '@/AxiInt';

const errorMessage = (error) =>
  error.response?.data?.message ||
  error.response?.data?.detail ||
  error.message ||
  'Could not connect to the Codeforces service.';

const CFVerify = () => {
  const { cf, setCFChallenge, verifyHandle, nextRound } = useInterviewStore();

  const [handle, setHandle] = useState('');
  const [savedHandles, setSavedHandles] = useState([]);
  const [loadingAccounts, setLoadingAccounts] = useState(true);
  const [showNewInput, setShowNewInput] = useState(false);

  const [busy, setBusy] = useState(false);
  const [activeSaved, setActiveSaved] = useState(null);
  const [status, setStatus] = useState({ type: null, text: '' });

  useEffect(() => {
    let mounted = true;
    BackendApi.get('Cfaccounts/')
      .then(({ data }) => {
        if (!mounted) return;
        const list = Array.isArray(data) ? data : [];
        setSavedHandles(list);
        if (list.length === 0) setShowNewInput(true);
      })
      .catch(() => {
        if (mounted) setShowNewInput(true);
      })
      .finally(() => {
        if (mounted) setLoadingAccounts(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const selectSavedHandle = async (savedHandle) => {
    if (busy) return;
    setBusy(true);
    setActiveSaved(savedHandle);
    setStatus({ type: 'info', text: `Loading unsolved problems for ${savedHandle}…` });
    try {
      const { data: problems } = await getCFUnsolvedProblems(savedHandle);
      verifyHandle(savedHandle, problems);
    } catch (error) {
      setStatus({ type: 'error', text: errorMessage(error) });
    } finally {
      setBusy(false);
      setActiveSaved(null);
    }
  };

  const startVerification = async (e) => {
    e.preventDefault();
    const normalizedHandle = handle.trim();
    if (!normalizedHandle || busy) return;

    setBusy(true);
    setStatus({ type: 'info', text: `Checking Codeforces handle "${normalizedHandle}"…` });
    try {
      await getCFProfile(normalizedHandle);
      const { data } = await getCFChallenge();
      const challenge = data['900'];
      if (!challenge) {
        throw new Error('No verification problem is available right now. Please try again.');
      }
      setCFChallenge(normalizedHandle, challenge);
      setStatus({
        type: 'info',
        text: 'Submit the problem below with a compilation error to confirm ownership.',
      });
    } catch (error) {
      setStatus({ type: 'error', text: errorMessage(error) });
    } finally {
      setBusy(false);
    }
  };

  const confirmChallenge = async () => {
    if (busy) return;
    setBusy(true);
    setStatus({ type: 'info', text: 'Checking your latest Codeforces submission…' });
    try {
      await verifyCFChallenge(cf.handle, cf.challenge);
      const { data: problems } = await getCFUnsolvedProblems(cf.handle);
      verifyHandle(cf.handle, problems);
    } catch (error) {
      setStatus({ type: 'error', text: errorMessage(error) });
    } finally {
      setBusy(false);
    }
  };

  const resetChallenge = () => {
    setCFChallenge(null, null);
    setStatus({ type: null, text: '' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky bottom-0 z-20 border-t border-gray-800/80 bg-[#0a0a10]/95 backdrop-blur-md px-4 py-4"
    >
      <div className="max-w-xl mx-auto flex flex-col gap-3">
        <AnimatePresence mode="wait">
          {!cf.challenge ? (
            <motion.div
              key="select-or-input"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="flex flex-col gap-3"
            >
              {/* Saved Verified Handles */}
              {loadingAccounts ? (
                <div className="flex items-center gap-2">
                  <div className="h-8 w-24 rounded-full bg-gray-800/70 animate-pulse" />
                  <div className="h-8 w-28 rounded-full bg-gray-800/50 animate-pulse" />
                </div>
              ) : (
                savedHandles.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-gray-400">
                        Verified Accounts
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowNewInput((prev) => !prev)}
                        className="inline-flex items-center gap-1 text-xs text-[#95BDD7] hover:text-[#B4E1EB] transition-colors"
                      >
                        {showNewInput ? (
                          <>
                            <X className="w-3.5 h-3.5" /> Close
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" /> Link new handle
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {savedHandles.map((saved) => {
                        const isSelecting = activeSaved === saved;
                        return (
                          <button
                            key={saved}
                            type="button"
                            disabled={busy}
                            onClick={() => selectSavedHandle(saved)}
                            className="group inline-flex items-center gap-2 rounded-full border border-gray-800 bg-gray-900/90 px-3.5 py-1.5 text-sm font-medium text-gray-200 hover:border-[#78A4CB]/70 hover:bg-[#78A4CB]/10 hover:text-white transition-all disabled:opacity-50"
                          >
                            {isSelecting ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#B4E1EB]" />
                            ) : (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400/90 group-hover:text-emerald-300" />
                            )}
                            <span>{saved}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-[#B4E1EB] group-hover:translate-x-0.5 transition-all" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )
              )}

              {/* New Handle Form */}
              <AnimatePresence initial={false}>
                {showNewInput && (
                  <motion.form
                    onSubmit={startVerification}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="flex gap-2 pt-0.5">
                      <input
                        value={handle}
                        onChange={(e) => setHandle(e.target.value)}
                        placeholder="Codeforces handle (e.g. tourist)"
                        disabled={busy}
                        className="flex-1 bg-gray-900/90 border border-gray-800 focus:border-[#78A4CB]/70 focus:ring-2 focus:ring-[#78A4CB]/15 rounded-xl px-4 py-2.5 text-sm text-gray-100 placeholder:text-gray-500 outline-none transition-all disabled:opacity-60"
                      />
                      <button
                        type="submit"
                        disabled={!handle.trim() || busy}
                        className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#78A4CB] to-[#95BDD7] text-[#0a0a10] text-sm font-semibold px-4 py-2.5 rounded-xl hover:brightness-105 active:scale-[0.98] transition-all disabled:opacity-40 disabled:pointer-events-none shrink-0"
                      >
                        {busy && !activeSaved ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <ShieldCheck className="w-4 h-4" />
                        )}
                        <span>{busy && !activeSaved ? 'Checking…' : 'Verify'}</span>
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            /* Step 2: Ownership Challenge Card */
            <motion.div
              key="challenge-card"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="rounded-xl border border-[#78A4CB]/30 bg-gray-900/90 p-4 shadow-lg shadow-black/30"
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-800">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#B4E1EB]" />
                  <p className="text-sm font-semibold text-white">
                    Verify <span className="text-[#B4E1EB]">{cf.handle}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetChallenge}
                  disabled={busy}
                  className="text-xs text-gray-400 hover:text-white transition-colors disabled:opacity-50"
                >
                  Change handle
                </button>
              </div>

              <div className="mt-3 flex flex-col gap-2.5 text-xs text-gray-300">
                <div className="flex items-center justify-between gap-3 rounded-lg border border-gray-800 bg-[#0a0a10]/70 px-3 py-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#78A4CB]/20 text-[11px] font-bold text-[#B4E1EB]">
                      1
                    </span>
                    <div className="truncate">
                      <a
                        href={`https://codeforces.com/problemset/problem/${cf.challenge.contestId}/${cf.challenge.index}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B4E1EB] hover:underline truncate"
                      >
                        <span className="truncate">{cf.challenge.name}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                      <p className="text-[11px] text-gray-400">
                        Rated 900 · Submit invalid code to trigger a{' '}
                        <span className="text-amber-300 font-medium">Compilation Error</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={confirmChallenge}
                    disabled={busy}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#78A4CB] to-[#95BDD7] px-4 py-2.5 text-sm font-semibold text-[#0a0a10] hover:brightness-105 active:scale-[0.99] transition-all disabled:opacity-50"
                  >
                    {busy ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Verifying Submission…
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        I Submitted the Compilation Error
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Status / Error Message */}
        <AnimatePresence>
          {status.text && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${
                status.type === 'error'
                  ? 'border border-red-500/30 bg-red-500/10 text-red-300'
                  : 'border border-gray-800 bg-gray-900/60 text-gray-300'
              }`}
            >
              {status.type === 'error' ? (
                <AlertCircle className="w-3.5 h-3.5 shrink-0 text-red-400" />
              ) : (
                <Loader2 className={`w-3.5 h-3.5 shrink-0 text-[#95BDD7] ${busy ? 'animate-spin' : 'hidden'}`} />
              )}
              <span>{status.text}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Secondary Skip Action */}
        <button
          type="button"
          onClick={nextRound}
          disabled={busy}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-gray-800 bg-gray-900/60 px-4 py-2.5 text-sm font-medium text-gray-300 hover:border-[#78A4CB]/50 hover:bg-[#78A4CB]/10 hover:text-[#B4E1EB] transition-all disabled:opacity-40"
        >
          <span>Skip to Round 3</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

export default CFVerify;