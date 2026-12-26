import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import BackendApi from '../AxiInt';
import { useAuthStore } from '../store';

const checkSession = async () => {
    const response = await BackendApi.post('/api/token/refresh/', {});
    return response.data;
};

export default function ProtectedRoute() {
    const location = useLocation();
    const authUser = useAuthStore((state) => state.user);
    const setAuth = useAuthStore((state) => state.setAuth);
    const clearAuth = useAuthStore((state) => state.logout);
    const session = useQuery({
        queryKey: ['auth-session'],
        queryFn: checkSession,
        retry: false,
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    });
    const sessionUser = session.data?.user;

    useEffect(() => {
        if (session.isError || (session.isSuccess && !sessionUser)) {
            clearAuth();
        } else if (sessionUser) {
            setAuth(sessionUser);
        }
    }, [sessionUser, session.isError, session.isSuccess, setAuth, clearAuth]);

    const isHydratingUser = session.isSuccess && sessionUser && authUser !== sessionUser;
    if (session.isLoading || isHydratingUser) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#0b1118] text-[#91a1b1]">
                <div role="status" className="flex items-center gap-3 text-sm">
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#344456] border-t-[#cfeae0]" />
                    Checking your session…
                </div>
            </main>
        );
    }

    if (session.isError || !sessionUser) {
        return <Navigate to="/login-required" state={{ from: location }} replace />;
    }

    return <Outlet />;
}
