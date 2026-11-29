import React from "react";

const AppLoading = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0b1118] p-6">
      <div
        role="status"
        className="w-full max-w-4xl animate-pulse space-y-8 md:flex md:items-center md:space-x-8 md:space-y-0"
      >
        <div className="flex h-48 w-full items-center justify-center rounded-lg border border-[#263748] bg-[#111a27] sm:w-96">
          <svg
            className="h-11 w-11 text-[#405367]"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="m3 16 5-7 6 6.5m6.5 2.5L16 13l-4.286 6M14 10h.01M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"
            />
          </svg>
        </div>

        <div className="w-full">
          <div className="mb-4 h-2.5 w-48 rounded-full bg-[#182535]"></div>
          <div className="mb-2.5 h-2 max-w-[480px] rounded-full bg-[#182535]"></div>
          <div className="mb-2.5 h-2 rounded-full bg-[#182535]"></div>
          <div className="mb-2.5 h-2 max-w-[440px] rounded-full bg-[#182535]"></div>
          <div className="mb-2.5 h-2 max-w-[460px] rounded-full bg-[#182535]"></div>
          <div className="h-2 max-w-[360px] rounded-full bg-[#182535]"></div>
        </div>

        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
};

export default AppLoading;
