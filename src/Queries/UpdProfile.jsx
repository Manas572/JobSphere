import { useMutation, useQueryClient } from "@tanstack/react-query";
import BackendApi from "../AxiInt";

const getErrorMessage = (value) => {
    if (Array.isArray(value)) return value.map(getErrorMessage).filter(Boolean).join(" ");
    if (typeof value === "string") return value;
    if (value && typeof value.message === "string") return value.message;
    return "";
};

export function getPersonalInfoErrorDetails(error, fieldNames = []) {
    const data = error?.response?.data;
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return {
            fieldErrors: {},
            formError: "Could not save your profile. Please check your connection and try again.",
        };
    }

    const fieldErrors = {};
    const otherErrors = [];
    for (const [key, value] of Object.entries(data)) {
        const message = getErrorMessage(value);
        if (!message) continue;
        if (fieldNames.includes(key)) fieldErrors[key] = message;
        else otherErrors.push(message);
    }

    return {
        fieldErrors,
        formError: otherErrors.join(" ") || (
            Object.keys(fieldErrors).length
                ? "Please correct the highlighted fields."
                : "Could not save your profile. Please try again."
        ),
    };
}

const updatePersonalInfo = async (formData) => {
    const res = await BackendApi.patch("me/", formData);
    return res.data;
};

export function useUpdatePersonalInfo() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updatePersonalInfo,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["personalInfo"],
            });

            queryClient.invalidateQueries({
                queryKey: ["skills"],
            });
        },
    });
}
