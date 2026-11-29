import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Galaxy from './Galaxy';
import OptionWheel from './OptionWheel';
import Folder from '../components/Folder';

const FEATURES = [
  {
    index: '01',
    tag: 'Resume Builder',
    title: 'A resume that reads clearly and gets noticed.',
    description:
      'Build a focused resume from your experience, projects, education, and skills. Preview each change and choose how you share the finished version.',
    points: ['Flexible resume templates', 'Live editing preview', 'Private drafts and public links'],
    href: '/resume',
    cta: 'Open resume builder',
    files: [
      { label: '01 / PROFILE', title: 'Your story', detail: 'Summary and contact details', color: '#d8eee5' },
      { label: '02 / EXPERIENCE', title: 'Work history', detail: 'Roles, outcomes, and dates', color: '#dae9f3' },
      { label: '03 / PROJECTS', title: 'Selected work', detail: 'Projects and technical skills', color: '#efe4ca' },
    ],
  },
  {
    index: '02',
    tag: 'AI Interviews',
    title: 'Practice with questions that respond to you.',
    description:
      'Work through structured interview rounds that cover concepts, coding, and your projects. Review your progress as you move through the session.',
    points: ['Round-based practice', 'Coding round with Codeforces context', 'Project-focused follow-ups'],
    href: '/interview',
    cta: 'Start an interview',
    files: [
      { label: 'ROUND 01 / CONCEPTS', title: 'Core ideas', detail: 'Explain your reasoning', color: '#d8eee5' },
      { label: 'ROUND 02 / CODING', title: 'Problem solving', detail: 'Work through a challenge', color: '#dae9f3' },
      { label: 'ROUND 03 / PROJECT', title: 'Deep dive', detail: 'Discuss choices and trade-offs', color: '#efe4ca' },
    ],
  },
  {
    index: '03',
    tag: 'Job Discovery',
    title: 'Find roles that fit what you bring.',
    description:
      'Explore opportunities with the details that matter close at hand, then follow the application process from your JobSphere account.',
    points: ['Searchable job listings', 'Role and skill details', 'Applications in one place'],
    href: '/jobs',
    cta: 'Browse open roles',
    files: [
      { label: 'ROLE / ENGINEERING', title: 'Backend engineer', detail: 'Python · Django · PostgreSQL', color: '#d8eee5' },
      { label: 'ROLE / PRODUCT', title: 'Full-stack developer', detail: 'React · APIs · TypeScript', color: '#dae9f3' },
      { label: 'APPLICATION', title: 'Your next step', detail: 'Review role details and apply', color: '#efe4ca' },
    ],
  },
];

function FeatureFile({ file }) {
  return (
    <article className="flex h-full flex-col justify-between bg-[#f2f0e8] p-3.5 text-[#18222b]">
      <div className="flex items-start justify-between gap-2">
        <span className="rounded-sm px-1.5 py-1 font-mono text-[7px] font-semibold tracking-wide text-[#293943]" style={{ backgroundColor: file.color }}>
          {file.label}
        </span>
        <span aria-hidden="true" className="mt-1 size-1.5 rounded-full bg-[#78958a]" />
      </div>
      <div>
        <h4 className="text-[14px] font-semibold leading-tight tracking-tight">{file.title}</h4>
        <p className="mt-1.5 text-[9px] leading-snug text-[#66716f]">{file.detail}</p>
      </div>
      <div className="space-y-1.5" aria-hidden="true">
        <div className="h-px w-full bg-[#c9cbc2]" />
        <div className="h-px w-4/5 bg-[#d4d5ce]" />
        <div className="h-px w-3/5 bg-[#d4d5ce]" />
      </div>
    </article>
  );
}

export default function Feature() {
  const [active, setActive] = useState(0);
  const [selectedFile, setSelectedFile] = useState(0);
  const feature = FEATURES[active];
  const activeFile = feature.files[selectedFile] || feature.files[0];

  const handleFeatureChange = (index) => {
    setActive(index);
    setSelectedFile(0);
  };

  return (
    <section className="relative isolate overflow-hidden border-t border-[#2F4A63]/30 bg-[#0a0a10] px-6 py-20 sm:py-24">
      <Galaxy
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-30"
        transparent
        density={0.5}
        speed={0.35}
        glowIntensity={0.18}
        twinkleIntensity={0.32}
        hueShift={140}
        mouseInteraction={false}
      />

      <div className="mx-auto max-w-6xl">
        <header className="mb-12 max-w-2xl md:mb-14">
          <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#82aa9d]">
            <span className="h-px w-6 bg-[#5B91A3]/70" />
            The toolkit
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#F2F6F8] md:text-5xl">
            Make your next move with a clearer plan.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-[#8FA8B8] md:text-base">
            Build your profile, practice how you present it, and find the roles worth pursuing.
          </p>
        </header>

        <div className="grid items-center gap-8 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-10">
          <div className="relative mx-auto h-[300px] w-full max-w-[300px] sm:h-[330px]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-1/2 h-px bg-gradient-to-r from-transparent via-[#5B91A3]/35 to-transparent" />
            <OptionWheel
              items={FEATURES.map((item) => item.tag)}
              defaultSelected={active}
              onChange={handleFeatureChange}
              textColor="#738693"
              activeColor="#d9eee5"
              fontSize={2.15}
              spacing={1.65}
              curve={0.9}
              tilt={6}
              blur={1.2}
              fade={0.28}
              minOpacity={0.12}
              inset={30}
              className="[mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]"
            />
            <p className="absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] text-[#617581]">
              Scroll or drag to explore
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid min-w-0 overflow-hidden rounded-2xl border border-[#2F4A63]/55 bg-[#111923]/90 shadow-[0_24px_90px_rgba(0,0,0,0.28)] md:grid-cols-[1fr_0.88fr]"
            >
              <div className="flex flex-col p-6 sm:p-8 lg:p-9">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[#82aa9d]">
                  <span>{feature.index}</span>
                  <span className="text-[#435b68]">/</span>
                  <span>{feature.tag}</span>
                </div>

                <h3 className="mt-4 max-w-lg text-2xl font-semibold leading-tight tracking-tight text-[#F2F6F8] sm:text-3xl">
                  {feature.title}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-6 text-[#9aabb6]">
                  {feature.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-[#2F4A63]/45 pt-5">
                  {feature.points.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-sm text-[#d5e1e4]">
                      <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center rounded-full border border-[#5B91A3]/55 text-[9px] text-[#9fc5b5]">✓</span>
                      {point}
                    </li>
                  ))}
                </ul>

                <Link
                  to={feature.href}
                  className="group mt-7 inline-flex w-fit items-center gap-2 rounded-lg bg-[#cfeae0] px-4 py-2.5 text-sm font-semibold text-[#131b2b] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cfeae0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111923]"
                >
                  {feature.cta}
                  <svg aria-hidden="true" width="12" height="10" viewBox="0 0 12 10" fill="none" className="transition-transform group-hover:translate-x-0.5">
                    <path d="M.6 4.602h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>

              <div className="relative flex min-h-[350px] flex-col items-center justify-center overflow-hidden border-t border-[#2F4A63]/45 bg-[radial-gradient(ellipse_at_50%_42%,rgba(91,145,163,0.17),transparent_58%),linear-gradient(145deg,rgba(19,32,43,0.86),rgba(10,16,24,0.9))] px-5 py-6 md:min-h-[430px] md:border-l md:border-t-0">
                <div className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#78919f] sm:left-7 sm:top-7">
                  <span className="size-1.5 rounded-full bg-[#9ec6b5] shadow-[0_0_10px_rgba(158,198,181,0.65)]" />
                  In the folder
                </div>
                <div className="absolute right-5 top-5 font-mono text-[9px] tracking-widest text-[#526977] sm:right-7 sm:top-7">
                  {feature.index} / 03
                </div>

                <div className="relative z-10 flex min-h-[290px] items-center justify-center pt-5">
                  <Folder
                    key={active}
                    label={feature.tag}
                    mode="book"
                    variant="solid"
                    color="#628f8a"
                    paperColor="#f2f0e8"
                    layout="spread"
                    size={1.02}
                    openOn="click"
                    draggable={false}
                    zoomOnClick={false}
                    intro={false}
                    tilt={0.35}
                    bounce={0.32}
                    onItemClick={(_, index) => setSelectedFile(index)}
                  >
                    {feature.files.map((file) => (
                      <FeatureFile key={file.title} file={file} />
                    ))}
                  </Folder>
                </div>

                <div className="mt-2 w-full max-w-[290px] border-t border-[#2F4A63]/45 pt-3 text-center">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#6f8794]">Selected file</p>
                  <p className="mt-1 text-xs font-medium text-[#d5e1e4]">{activeFile.title}</p>
                </div>
                <p className="mt-3 font-mono text-[9px] tracking-wide text-[#526977]">Click the folder to open · select a card to preview</p>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
