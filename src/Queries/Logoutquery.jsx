import { useMutation, useQueryClient } from '@tanstack/react-query';
import BackendApi from '../AxiInt';
import { useAuthStore } from '../store';

const logoutUser = async () => {
    const response = await BackendApi.post('/api/logout/', {});
    return response.data;
};

export function useLogout() {
    const queryClient = useQueryClient();
    const clearAuth = useAuthStore((state) => state.logout);

    return useMutation({
        mutationFn: logoutUser,
        onSuccess: () => {
            clearAuth();
            queryClient.clear();
        },
    });
}
