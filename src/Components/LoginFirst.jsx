import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import NavbarComp from './NavbarComp';

// Swap with a local file in /public (e.g. '/aot-art.jpg') for full resolution
const AOT_IMAGE_URL =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLj2tB_DstzP9htTCbIQtT6ghFmf8MVqWnPn2OhFvBWXtPfFQ5NCcZk-I&s=10';

const LoginFirst = () => {
  const location = useLocation();
  const from = location.state?.from;
  const requestedPath = from?.pathname || '/profile';

  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-hidden bg-[#0b0d0b] text-stone-100">
      {/* Subtle forest + amber atmospheric tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 16% 20%, rgba(47, 75, 56, 0.2), transparent 45%),
            radial-gradient(circle at 86% 80%, rgba(181, 83, 42, 0.14), transparent 46%)
          `,
        }}
      />

      <div className="relative z-10">
        <NavbarComp />
      </div>

      <main className="relative z-10 flex-1 flex items-center max-w-5xl w-full mx-auto px-6 md:px-10 py-14">
        <div className="grid md:grid-cols-12 gap-12 items-center w-full">
          {/* Left: Direct auth copy + AoT quote */}
          <div className="md:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#c9a66b]">
              401 · Authentication required
            </p>

            <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-[#f5f1e8] leading-[1.08]">
              Sign in to view this page.
            </h1>

            <p className="mt-4 text-base text-stone-400 leading-relaxed max-w-md">
              You need an account to open{' '}
              <span className="rounded bg-[#1a211b] border border-[#4f775c]/30 px-1.5 py-0.5 text-[#dfd6c3] font-mono text-xs">
                {requestedPath}
              </span>
              . Log in and we&apos;ll send you right back.
            </p>

            {/* Motivational Quote Block */}
            <blockquote className="mt-7 max-w-md border-l-2 border-[#c9a66b]/80 bg-gradient-to-r from-[#171d18]/90 to-transparent pl-4 pr-3 py-3 rounded-r-md">
              <p className="text-sm italic text-[#e7e0d2] leading-relaxed">
                &ldquo;The only thing we&apos;re allowed to do is believe that we
                won&apos;t regret the choice we made.&rdquo;
              </p>
              <footer className="mt-2 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[#9aa89b]">
                <span>— Levi Ackerman</span>
                <span className="text-[#c9a66b]/70">心臓を捧げよ</span>
              </footer>
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/login"
                state={from ? { from } : undefined}
                className="inline-flex items-center justify-center rounded-lg bg-[#2f4b38] border border-[#4f775c]/70 text-[#f5f1e8] px-5 py-2.5 text-sm font-medium hover:bg-[#3a5c45] transition-colors shadow-[0_8px_24px_rgba(47,75,56,0.3)]"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-lg border border-[#c9a66b]/30 bg-[#151814]/80 text-[#e7e0d2] px-5 py-2.5 text-sm font-medium hover:border-[#c9a66b]/65 hover:text-white transition-colors"
              >
                Create account
              </Link>
            </div>

            <div className="mt-6">
              <Link
                to="/"
                className="text-sm text-stone-500 hover:text-[#c9a66b] transition-colors"
              >
                ← Back to home
              </Link>
            </div>
          </div>

          {/* Right: Framed AoT Artwork Card */}
          <div className="md:col-span-6 flex justify-center md:justify-end">
            <figure className="w-full max-w-[360px] rounded-xl bg-[#121512] border border-[#c9a66b]/20 p-3 shadow-[0_28px_80px_rgba(0,0,0,0.72)] transition-colors duration-300 hover:border-[#c9a66b]/40">
              <div className="overflow-hidden rounded-lg border border-stone-800/80 bg-black">
                <img
                  src={AOT_IMAGE_URL}
                  alt="Attack on Titan"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block select-none"
                />
              </div>

              <figcaption className="mt-3 px-1 flex items-center justify-between gap-4 font-mono text-[11px] text-stone-500">
                <span className="truncate">
                  TARGET:{' '}
                  <span className="text-[#dfd6c3]">{requestedPath}</span>
                </span>
                <span className="shrink-0 text-[#c9a66b]/85">進撃の巨人</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LoginFirst;