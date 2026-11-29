import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import NavbarComp from './NavbarComp';

const LoginFirst = () => {
  const location = useLocation();
  const from = location.state?.from;
  const requestedPath = from?.pathname || '/profile';

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#0a0a0a] text-zinc-100">
      <NavbarComp />

      <main className="flex-1 flex items-center max-w-5xl w-full mx-auto px-6 md:px-10 py-16">
        <div className="grid md:grid-cols-12 gap-14 md:gap-10 items-center w-full">
          {/* Left: Plain, direct copy */}
          <div className="md:col-span-6">
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.08]">
              Sign in to view this page.
            </h1>

            <p className="mt-4 text-base text-zinc-400 leading-relaxed max-w-sm">
              You need an account to open{' '}
              <span className="text-zinc-200 font-mono text-sm">{requestedPath}</span>.
              Log in and we&apos;ll send you right back.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/login"
                state={from ? { from } : undefined}
                className="inline-flex items-center justify-center rounded-lg bg-white text-black px-5 py-2.5 text-sm font-medium hover:bg-zinc-200 transition-colors"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-lg border border-zinc-800 text-zinc-200 px-5 py-2.5 text-sm font-medium hover:border-zinc-600 hover:text-white transition-colors"
              >
                Create account
              </Link>
            </div>

            <div className="mt-6">
              <Link
                to="/"
                className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                ← Back to home
              </Link>
            </div>
          </div>

          {/* Right: Matte PVC Visitor Pass */}
          <div className="md:col-span-6 flex justify-center md:justify-end">
            <div className="relative w-full max-w-[310px] rounded-2xl bg-[#f3f2ee] text-[#111111] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.65)] md:-rotate-2 hover:rotate-0 transition-transform duration-300">
              {/* Die-cut lanyard slot */}
              <div className="mx-auto mb-6 h-2.5 w-14 rounded-full bg-[#0a0a0a] shadow-inner" />

              {/* Top printed bar */}
              <div className="flex items-center justify-between pb-4 border-b border-black/15">
                <span className="text-xs font-bold tracking-tight uppercase">
                  NextHire
                </span>
                <span className="text-[10px] font-mono font-semibold uppercase tracking-widest px-2 py-0.5 border border-black/80 rounded-sm">
                  Visitor
                </span>
              </div>

              {/* Main badge stamp */}
              <div className="py-7">
                <p className="text-[10px] font-mono uppercase tracking-widest text-black/50">
                  Holder
                </p>
                <p className="mt-1 text-3xl font-bold tracking-tight leading-none">
                  GUEST
                </p>
                <p className="mt-2 text-xs text-black/60">
                  No active session found.
                </p>
              </div>

              {/* Printed access details */}
              <div className="border-t border-b border-black/15 py-3.5 space-y-2 font-mono text-[11px]">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-black/45">DESTINATION</span>
                  <span className="font-medium truncate">{requestedPath}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-black/45">CLEARANCE</span>
                  <span className="font-medium">NONE</span>
                </div>
              </div>

              {/* Bottom barcode */}
              <div className="mt-5 flex items-end justify-between gap-4">
                <svg
                  viewBox="0 0 180 28"
                  className="h-7 w-44 text-[#111111]"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x="0" y="0" width="3" height="28" />
                  <rect x="6" y="0" width="1.5" height="28" />
                  <rect x="11" y="0" width="4" height="28" />
                  <rect x="19" y="0" width="2" height="28" />
                  <rect x="24" y="0" width="1.5" height="28" />
                  <rect x="29" y="0" width="5" height="28" />
                  <rect x="38" y="0" width="2" height="28" />
                  <rect x="43" y="0" width="3" height="28" />
                  <rect x="50" y="0" width="1.5" height="28" />
                  <rect x="55" y="0" width="4" height="28" />
                  <rect x="63" y="0" width="2" height="28" />
                  <rect x="68" y="0" width="5" height="28" />
                  <rect x="77" y="0" width="1.5" height="28" />
                  <rect x="82" y="0" width="3" height="28" />
                  <rect x="89" y="0" width="2" height="28" />
                  <rect x="95" y="0" width="4" height="28" />
                  <rect x="103" y="0" width="1.5" height="28" />
                  <rect x="108" y="0" width="3" height="28" />
                  <rect x="115" y="0" width="5" height="28" />
                  <rect x="124" y="0" width="2" height="28" />
                  <rect x="130" y="0" width="1.5" height="28" />
                  <rect x="135" y="0" width="4" height="28" />
                  <rect x="143" y="0" width="2" height="28" />
                  <rect x="149" y="0" width="3" height="28" />
                  <rect x="156" y="0" width="1.5" height="28" />
                  <rect x="162" y="0" width="4" height="28" />
                  <rect x="170" y="0" width="2" height="28" />
                  <rect x="176" y="0" width="4" height="28" />
                </svg>
                <span className="font-mono text-[10px] text-black/50">
                  NH-401
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LoginFirst;