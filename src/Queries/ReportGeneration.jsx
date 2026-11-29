import { useMutation } from '@tanstack/react-query';
import BackendApi from '../AxiInt';

const generateReport = async ({ jobId, resumeFile }) => {
    const formData = new FormData();
    formData.append('resume_file', resumeFile);

    const response = await BackendApi.post(`report/${jobId}/`, formData, {
        timeout: 120000,
    });
    return response.data;
};

export function useReportGeneration() {
    return useMutation({ mutationFn: generateReport });
}
