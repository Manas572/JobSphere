import axios from "axios";

const { hostname } = window.location;
const isLocal = ["localhost", "127.0.0.1"].includes(hostname);

const backendBaseURL = isLocal
  ? "/backend/"
  : import.meta.env.VITE_API_URL || "https://next-hire-backend-oaeq.onrender.com/";

const BackendApi = axios.create({
  baseURL: backendBaseURL,
  timeout: 30000, 
  withCredentials: true,
});

let csrfToken = null;
let csrfTokenRequest = null;

const getCsrfToken = async () => {
  if (csrfToken) return csrfToken;

  if (!csrfTokenRequest) {
    csrfTokenRequest = BackendApi.get('/api/csrf/')
      .then((response) => {
        csrfToken = response.data.csrfToken;
        return csrfToken;
      })
      .finally(() => {
        csrfTokenRequest = null;
      });
  }

  return csrfTokenRequest;
};

BackendApi.interceptors.request.use(async (config) => {
  const method = (config.method || 'get').toLowerCase();
  if (['post', 'put', 'patch', 'delete'].includes(method)) {
    const token = await getCsrfToken();
    config.headers = config.headers || {};
    config.headers['X-CSRFToken'] = token;
  }
  return config;
});

BackendApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    const isAuthRequest = originalRequest?.url?.includes("/api/token/");
    if (error.response?.status === 401 && !originalRequest?._retry && !isAuthRequest) {
      originalRequest._retry = true;

      try {
        await BackendApi.post("/api/token/refresh/", {});
        return BackendApi(originalRequest);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default BackendApi;
