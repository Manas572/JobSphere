import { useMutation } from '@tanstack/react-query';
import BackendApi from '../AxiInt';

const sendOtp = async (email) => {
    const response = await BackendApi.post('/api/auth/send-otp', { email });
    return response.data;
};

const verifyOtp = async ({ email, code }) => {
    const response = await BackendApi.post('/api/auth/verify-otp', { email, code });
    return response.data;
};

export function useSendOtp() {
    return useMutation({ mutationFn: sendOtp });
}

export function useVerifyOtp() {
    return useMutation({ mutationFn: verifyOtp });
}
