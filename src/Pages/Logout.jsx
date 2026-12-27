import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, LogOut } from 'lucide-react';
import NavbarComp from '../Components/NavbarComp';
import { useLogout } from '../Queries/Logoutquery';

const Logout = () => {
    const navigate = useNavigate();
    const { mutate: logout, isPending, isError, error } = useLogout();

    const handleCancel = () => {
        if (window.history.length > 1) {
            navigate(-1);
        } else {
            navigate('/');
        }
    };

    const handleConfirmLogout = () => {
        logout(undefined, {
            onSuccess: () => {
                navigate('/login', { replace: true });
            },
        });
    };

    const errorMessage =
        error?.response?.data?.detail ||
        error?.response?.data?.message ||
        'Could not log you out. Please try again.';

    return (
        <div className="min-h-screen flex flex-col bg-[#0a0a10] text-[#CFEAE0]">
            <NavbarComp />

            <main className="flex-1 flex items-center justify-center px-4 py-12">
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="logout-title"
                    className="w-full max-w-md rounded-2xl border border-[#2F4A63]/60 bg-[#131B2B]/90 backdrop-blur p-6 sm:p-8 shadow-2xl shadow-black/50"
                >
                    <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-300">
                        <LogOut className="h-5 w-5" />
                    </div>

                    <h1 id="logout-title" className="text-center text-xl font-semibold text-white">
                        Are you sure you want to logout?
                    </h1>
                    <p className="mt-2 text-center text-sm text-[#91a1b1]">
                        You will be signed out of your session and will need to log in again to access your profile, jobs, and interviews.
                    </p>

                    {isError && (
                        <p
                            role="alert"
                            className="mt-4 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-center text-sm text-rose-300"
                        >
                            {errorMessage}
                        </p>
                    )}

                    <div className="mt-6 flex items-center gap-3">
                        <button
                            type="button"
                            onClick={handleCancel}
                            disabled={isPending}
                            className="flex-1 rounded-lg border border-[#2F4A63]/70 bg-transparent px-4 py-2.5 text-sm font-medium text-[#CFEAE0] hover:bg-[#1a2538] transition-colors cursor-pointer disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={handleConfirmLogout}
                            disabled={isPending}
                            className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-rose-500 hover:bg-rose-400 active:scale-[0.98] px-4 py-2.5 text-sm font-semibold text-white transition-all cursor-pointer disabled:opacity-60"
                        >
                            {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                            {isPending ? 'Logging out…' : 'Logout'}
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Logout;
