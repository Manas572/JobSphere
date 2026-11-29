import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import BackendApi from "../AxiInt";

export const resumeKeys = {
  all: ["resumes"],
  publicList: ["publicResumes"],
  detail: (id) => ["resume", String(id)],
  public: (slug) => ["publicResume", slug],
};

const listResumes = async () => {
  const { data } = await BackendApi.get("createresume/");
  return Array.isArray(data) ? data : data.results || [];
};

const getResume = async (id) => {
  const { data } = await BackendApi.get(`resume/${id}/`);
  return data;
};

const getPublicResume = async (slug) => {
  const { data } = await BackendApi.get(`public/resume/${encodeURIComponent(slug)}/`);
  return data;
};

const listPublicResumes = async () => {
  const { data } = await BackendApi.get("public/resumes/");
  return Array.isArray(data) ? data : data.results || [];
};

export function useResumeList() {
  return useQuery({ queryKey: resumeKeys.all, queryFn: listResumes });
}

export function usePublicResumeList() {
  return useQuery({ queryKey: resumeKeys.publicList, queryFn: listPublicResumes });
}

export function useResumeDetail(id) {
  return useQuery({
    queryKey: resumeKeys.detail(id),
    queryFn: () => getResume(id),
    enabled: Boolean(id),
  });
}

export function usePublicResume(slug) {
  return useQuery({
    queryKey: resumeKeys.public(slug),
    queryFn: () => getPublicResume(slug),
    enabled: Boolean(slug),
    retry: false,
  });
}

export function useSaveResume() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, payload }) => {
      const { data } = id
        ? await BackendApi.patch(`resume/${id}/`, payload)
        : await BackendApi.post("createresume/", payload);
      return data;
    },
    onSuccess: (resume) => {
      queryClient.setQueryData(resumeKeys.detail(resume.id), resume);
      queryClient.invalidateQueries({ queryKey: resumeKeys.all });
      queryClient.invalidateQueries({ queryKey: resumeKeys.publicList });
      if (resume.slug) {
        queryClient.invalidateQueries({ queryKey: resumeKeys.public(resume.slug) });
      }
    },
  });
}

export function useDeleteResume() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      await BackendApi.delete(`resume/${id}/`);
      return id;
    },
    onSuccess: (id) => {
      queryClient.removeQueries({ queryKey: resumeKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: resumeKeys.all });
      queryClient.invalidateQueries({ queryKey: resumeKeys.publicList });
    },
  });
}
