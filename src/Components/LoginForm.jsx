import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Wrongs from './Wrongs';
import { useAuthStore } from '../store';
import BackendApi from '../AxiInt';

export default function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [err, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const setAuth = useAuthStore((state) => state.setAuth);
    const location = useLocation();
    const navigate = useNavigate();

    async function handlesubmit(e) {
        e.preventDefault();
        if (isLoading) return; 
        setIsLoading(true);
        setError("");

        try {
            const response = await BackendApi.post("/api/token/", {
                email,
                password
            });

            setAuth(response.data.user);
            const from = location.state?.from;
            const requestedPath = from?.pathname?.startsWith('/') && !from.pathname.startsWith('//')
                ? `${from.pathname}${from.search || ''}${from.hash || ''}`
                : null;
            const defaultPath = response.data.user?.role === 'RECRUITER' ? '/recruiter' : '/';
            navigate(requestedPath || defaultPath, { replace: true });
        } catch (error) {
            setError(error.response?.data?.detail || "Login failed");
            setIsLoading(false); 
        }
    }

    return (
        <div className="flex min-h-[700px] h-screen w-full bg-gray-900">
            <div className="w-full hidden md:inline-block">
                <img className="h-full w-full object-cover" src="https://i.etsystatic.com/65553175/r/il/4a3d9e/8103649191/il_fullxfull.8103649191_pa3f.jpg" alt="leftSideImage" />
            </div>

            <div className="w-full flex flex-col items-center justify-center overflow-y-auto py-10">
                <form className="md:w-96 w-80 flex flex-col items-center justify-center" onSubmit={handlesubmit}>
                    <h2 className="text-4xl text-white font-medium">Sign in</h2>
                    <div className="flex items-center gap-4 w-full my-5">
                        <div className="w-full h-px bg-gray-700"></div>
                        <p className="w-full text-nowrap text-sm text-gray-400">sign in with email</p>
                        <div className="w-full h-px bg-gray-700"></div>
                    </div>

                    <div className="flex items-center w-full bg-gray-800/50 border border-gray-700 focus-within:border-gray-500 transition-colors h-12 rounded-full overflow-hidden pl-6 gap-2 mb-4">
                        <svg width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M0 .55.571 0H15.43l.57.55v9.9l-.571.55H.57L0 10.45zm1.143 1.138V9.9h13.714V1.69l-6.503 4.8h-.697zM13.749 1.1H2.25L8 5.356z" fill="#9CA3AF" />
                        </svg>
                        <input
                            type="email"
                            placeholder="Email id"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={isLoading}
                            className="bg-transparent text-gray-200 placeholder-gray-500 outline-none text-sm w-full h-full disabled:opacity-50"
                            required
                        />
                    </div>

                    <div className="flex items-center w-full bg-gray-800/50 border border-gray-700 focus-within:border-gray-500 transition-colors h-12 rounded-full overflow-hidden pl-6 gap-2">
                        <svg width="13" height="17" viewBox="0 0 13 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13 8.5c0-.938-.729-1.7-1.625-1.7h-.812V4.25C10.563 1.907 8.74 0 6.5 0S2.438 1.907 2.438 4.25V6.8h-.813C.729 6.8 0 7.562 0 8.5v6.8c0 .938.729 1.7 1.625 1.7h9.75c.896 0 1.625-.762 1.625-1.7zM4.063 4.25c0-1.406 1.093-2.55 2.437-2.55s2.438 1.144 2.438 2.55V6.8H4.061z" fill="#9CA3AF" />
                        </svg>
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={isLoading}
                            className="bg-transparent text-gray-200 placeholder-gray-500 outline-none text-sm w-full h-full disabled:opacity-50"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`mt-8 w-full h-11 rounded-full text-white transition-colors ${
                            isLoading
                                ? "bg-gray-600 cursor-not-allowed"
                                : "bg-indigo-600 hover:bg-indigo-500 cursor-pointer"
                        }`}
                    >
                        {isLoading ? "Logging in..." : "Login"}
                    </button>

                    <p className="text-gray-400 text-sm mt-4">
                        Don’t have an account?{" "}
                        <Link to="/register" className="text-indigo-400 hover:text-indigo-300 hover:underline transition-colors">
                            Sign up
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}