import { useQuery } from "@tanstack/react-query";
import BackendApi from "../AxiInt";

const getApplications = async () => {
    const res = await BackendApi.get("allapplications/");
    return Array.isArray(res.data) ? res.data : [];
};

export function useFetchApplications() {
    return useQuery({
        queryKey: ["applications"],
        queryFn: getApplications,
    });
}
