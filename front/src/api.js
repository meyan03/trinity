import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000/api/";

const API = axios.create({
    baseURL: API_BASE_URL,
});

// Add the Authorization header interceptor
API.interceptors.request.use((config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// Add the Token Refresh interceptor
API.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && error.response?.data?.code === "token_not_valid") {
            const refreshToken = localStorage.getItem("refreshToken");

            if (refreshToken) {
                try {
                    const response = await axios.post(`${API_BASE_URL}token/refresh/`, {
                        refresh: refreshToken,
                    });

                    // Save the new access token
                    localStorage.setItem("accessToken", response.data.access);

                    // Retry the original request with the new token
                    originalRequest.headers.Authorization = `Bearer ${response.data.access}`;
                    return API(originalRequest);
                } catch (refreshError) {
                    console.error("Token refresh failed:", refreshError);
                    localStorage.removeItem("accessToken");
                    localStorage.removeItem("refreshToken");
                    window.location.href = "/login"; // Redirect to login if refresh fails
                }
            }
        }
        return Promise.reject(error);
    }
);

export default API;
