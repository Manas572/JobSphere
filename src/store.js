import { create } from "zustand";

// Remove tokens saved by older versions; auth tokens now live only in HttpOnly cookies.
if (typeof window !== "undefined") window.localStorage.removeItem("nexthire-storage");

export const useAuthStore = create((set) => ({
  user: null,
  setAuth: (user) => set({ user }),
  logout: () => set({ user: null }),
}));


export const useextskills=create((set)=>({
  extskills:[],
  setextskills:(arr)=>set({extskills:arr})
}))


export const useusedq = create((set) => ({
    used_q: [],
    addQuestion: (id) =>
        set((state) => ({
            used_q: [...state.used_q, id]
        }))
}));


const createResumeDraft = () => ({
  resumeId: null,
  slug: null,
  title: "Untitled Resume",
  accentColor: "#3B82F6",
  isPublic: false,
  professional_summary: "",
  template: "classic",
  included_educations: [],
  included_experiences: [],
  included_projects: [],
  included_skills: [],
});

export const useResumeStore = create((set) => ({
  ...createResumeDraft(),
  setTitle: (title) => set({ title }),
  setAccentColor: (accentColor) => set({ accentColor }),
  setProSum: (professional_summary) => set({ professional_summary }),
  setIsPublic: (isPublic) => set({ isPublic }),
  setTemplate: (template) => set({ template: template.toLowerCase() }),
  setSavedResume: (resume) => set({ resumeId: resume.id, slug: resume.slug }),
  loadResume: (resume) => set({
    resumeId: resume.id,
    slug: resume.slug,
    title: resume.title || "Untitled Resume",
    accentColor: resume.accent_color || "#3B82F6",
    isPublic: Boolean(resume.public),
    professional_summary: resume.professional_summary || "",
    template: (resume.template || "classic").toLowerCase(),
    included_educations: resume.included_educations || [],
    included_experiences: resume.included_experiences || [],
    included_projects: resume.included_projects || [],
    included_skills: resume.included_skills || [],
  }),
  resetResume: () => set(createResumeDraft()),
  toggleList: (field, id) =>
    set((state) => ({
      [field]: state[field].includes(id)
        ? state[field].filter((itemId) => itemId !== id)
        : [...state[field], id],
    })),
}));

const R2_TIME_LIMIT_SECONDS = 2 * 60 * 60;

const getProblemKey = (problem) => `${problem.contestId}-${problem.index}`;

const createInitialCFState = () => ({
  handle: null,
  verified: false,
  problemIndex: 0,
  problems: [],
  challenge: null,
  problemResults: {},
  startedAt: null,
  finishedAt: null,
  skipped: false,
});

export const buildR2EvaluationPayload = (cf) => {
  const problems = (cf?.problems || []).map((problem) => {
    const result = cf?.problemResults?.[getProblemKey(problem)] || {};
    return {
      contestId: problem.contestId,
      index: problem.index,
      name: problem.name,
      rating: problem.rating,
      tags: problem.tags || [],
      status: result.solved ? "solved" : "unsolved",
      verification_attempts: result.attempts || 0,
      last_error: result.solved ? null : (result.lastError || null),
      solved_at: result.solvedAt || null,
      submission: result.submission || null,
    };
  });

  const solvedCount = problems.filter((problem) => problem.status === "solved").length;
  const totalAssigned = problems.length;
  const startMs = cf?.startedAt ? Date.parse(cf.startedAt) : NaN;
  const endMs = cf?.finishedAt ? Date.parse(cf.finishedAt) : Date.now();
  const timeSpentSeconds = Number.isFinite(startMs)
    ? Math.max(0, Math.min(R2_TIME_LIMIT_SECONDS, Math.round((endMs - startMs) / 1000)))
    : null;

  let status = "not_started";
  if (cf?.verified && totalAssigned > 0 && solvedCount === totalAssigned) {
    status = "completed";
  } else if (cf?.skipped) {
    status = solvedCount > 0 ? "partial" : "skipped";
  } else if (cf?.verified) {
    status = solvedCount > 0 ? "partial" : "incomplete";
  }

  return {
    handle: cf?.handle || null,
    verified: Boolean(cf?.verified),
    status,
    skipped: Boolean(cf?.skipped),
    total_assigned: totalAssigned,
    solved_count: solvedCount,
    time_spent_seconds: timeSpentSeconds,
    time_limit_seconds: R2_TIME_LIMIT_SECONDS,
    started_at: cf?.startedAt || null,
    finished_at: cf?.finishedAt || null,
    problems,
  };
};

export const useInterviewStore = create((set) => ({
  round: 1,
  r1Messages: [],
  r1Vector: [],
  r1SkillIndex: 0,
  r1QuestionCount: 0,
  r1ConsecutiveBad: 0,
  r1MediumCount: 0,
  r1UsedQuestionIds: [],
  r1CurrentQuestion: null,
  r1Finished: false,
  r1FinishReason: null,
  r3Messages: [],
  r1Evaluation: null,
  resumeContext: { skills: [], projects: [] },
  cf: createInitialCFState(),

  addMessage: (round, msg) =>
    set((s) =>
      round === 1
        ? { r1Messages: [...s.r1Messages, msg] }
        : { r3Messages: [...s.r3Messages, msg] },
    ),
  setResumeContext: (resumeContext) => set({ resumeContext }),
  setR1Progress: (progress) => set(progress),
  setR1CurrentQuestion: (r1CurrentQuestion) => set({ r1CurrentQuestion }),
  incrementR1QuestionCount: () => set((s) => ({ r1QuestionCount: s.r1QuestionCount + 1 })),
  addR1QuestionId: (id) => set((s) => ({
    r1UsedQuestionIds: s.r1UsedQuestionIds.includes(id)
      ? s.r1UsedQuestionIds
      : [...s.r1UsedQuestionIds, id],
  })),
  addR1Interaction: (interaction) => set((s) => ({ r1Vector: [...s.r1Vector, interaction] })),
  finishRoundOne: (reason = 'completed') => set((s) => ({
    round: Math.max(2, s.round),
    r1CurrentQuestion: null,
    r1Finished: true,
    r1FinishReason: reason,
  })),
  setR1Evaluation: (r1Evaluation) => set({ r1Evaluation }),
  startInterview: () => set({
    round: 1,
    r1Messages: [],
    r1Vector: [],
    r1SkillIndex: 0,
    r1QuestionCount: 0,
    r1ConsecutiveBad: 0,
    r1MediumCount: 0,
    r1UsedQuestionIds: [],
    r1CurrentQuestion: null,
    r1Finished: false,
    r1FinishReason: null,
    r3Messages: [],
    r1Evaluation: null,
    cf: createInitialCFState(),
  }),
  nextRound: () => set((s) => {
    const next = Math.min(3, s.round + 1);
    if (s.round === 2 && next === 3) {
      const skipped = !s.cf.verified || s.cf.problemIndex < s.cf.problems.length;
      return {
        round: next,
        cf: {
          ...s.cf,
          skipped,
          finishedAt: s.cf.finishedAt || new Date().toISOString(),
        },
      };
    }
    return { round: next };
  }),
  setCFChallenge: (handle, challenge) => set((s) => ({ cf: { ...s.cf, handle, challenge } })),
  verifyHandle: (handle, problems) => set({
    cf: {
      ...createInitialCFState(),
      handle,
      verified: true,
      problems: ['1000', '1400', '1700'].map((rating) => problems?.[rating]).filter(Boolean),
      startedAt: new Date().toISOString(),
    },
  }),
  recordCFAttempt: (problem, lastError) => set((s) => {
    if (!problem) return s;
    const key = getProblemKey(problem);
    const prev = s.cf.problemResults[key] || { solved: false, attempts: 0, lastError: null, solvedAt: null, submission: null };
    return {
      cf: {
        ...s.cf,
        problemResults: {
          ...s.cf.problemResults,
          [key]: {
            ...prev,
            attempts: (prev.attempts || 0) + 1,
            lastError: lastError || prev.lastError,
          },
        },
      },
    };
  }),
  passProblem: (submission = null) => set((s) => {
    const current = s.cf.problems[s.cf.problemIndex];
    const nextIndex = s.cf.problemIndex + 1;
    const now = new Date().toISOString();
    const problemResults = { ...s.cf.problemResults };
    if (current) {
      const key = getProblemKey(current);
      const prev = problemResults[key] || { attempts: 0 };
      problemResults[key] = {
        ...prev,
        solved: true,
        attempts: (prev.attempts || 0) + 1,
        lastError: null,
        solvedAt: now,
        submission,
      };
    }
    return {
      cf: {
        ...s.cf,
        problemIndex: nextIndex,
        problemResults,
        finishedAt: nextIndex >= s.cf.problems.length ? now : s.cf.finishedAt,
      },
    };
  }),
  reset: () => set({
    round: 1,
    r1Messages: [],
    r1Vector: [],
    r1SkillIndex: 0,
    r1QuestionCount: 0,
    r1ConsecutiveBad: 0,
    r1MediumCount: 0,
    r1UsedQuestionIds: [],
    r1CurrentQuestion: null,
    r1Finished: false,
    r1FinishReason: null,
    r3Messages: [],
    r1Evaluation: null,
    resumeContext: { skills: [], projects: [] },
    cf: createInitialCFState(),
  }),
}));
