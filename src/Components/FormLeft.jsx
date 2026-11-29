import React from 'react';

const WizardLayout = ({ step, title, description, children }) => {
    return (
        <>
            <style>
                {`
                    @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap');
                    *{
                        font-family: "Geist", sans-serif;
                    }
                `}
            </style>

            <section className="flex min-h-screen items-center bg-[#0b1118] px-4 py-16 text-[#f2f6f8] sm:px-6 sm:py-20">
                <div className="mx-auto flex w-full max-w-7xl flex-col justify-center gap-10 max-lg:items-center lg:flex-row lg:gap-16">
                    
                    {/* Common Left Side - Context */}
                    <div className="mt-0 flex max-w-sm flex-col lg:shrink-0">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8db6a5] max-lg:text-center">
                            Step {step} of 4
                        </p>
                        <h1 className="mb-4 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl max-lg:text-center">
                            {title}
                        </h1>
                        <p className="text-sm leading-6 text-[#91a1b1] max-lg:text-center sm:text-base">
                            {description}
                        </p>
                        
                        {/* Dynamic Progress Indicators */}
                        <div className="mt-7 flex items-center gap-2.5 max-lg:justify-center">
                            {[1, 2, 3, 4].map((indicator) => (
                                <div 
                                    key={indicator} 
                                    className={`h-1.5 w-8 rounded-full transition-colors duration-300 ${
                                        step >= indicator ? 'bg-[#cfeae0]' : 'bg-[#344456]'
                                    }`}
                                ></div>
                            ))}
                        </div>
                    </div>

                    {/* Right Side - Dynamic Form Passed as Children */}
                    <div className="w-full max-w-2xl rounded-2xl border border-[#263748] bg-[#111a27] p-5 shadow-2xl shadow-black/20 sm:p-7 lg:p-8">
                        {children}
                    </div>
                    
                </div>
            </section>
        </>
    );
};

export default WizardLayout;
