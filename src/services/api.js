
import axios from "axios";

export const authApiInstance = axios.create({
  baseURL: "https://dummyjson.com",
});

// Separate Axios instance: refresh requests must not trigger
// the normal response interceptor.
const refreshApi = axios.create({
  baseURL: "https://dummyjson.com",
});

let refreshPromise = null;

// Attach access token to every normal API request.
authApiInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem("accessToken");

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle expired access tokens.
authApiInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry
    ) {
      return Promise.reject(error);
    }

    // Prevent retrying the same request indefinitely.
    originalRequest._retry = true;

    try {
      const refreshToken = localStorage.getItem("refreshToken");

      if (!refreshToken) {
        throw new Error("Refresh token not found");
      }

      // If another request is already refreshing, wait for it.
      if (!refreshPromise) {
        refreshPromise = refreshApi
          .post("/auth/refresh", {
            refreshToken,
            expiresInMins: 30,
          })
          .then((response) => {
            const newAccessToken = response.data.accessToken;
            const newRefreshToken = response.data.refreshToken;

            if (!newAccessToken || !newRefreshToken) {
              throw new Error("Invalid refresh response");
            }

            localStorage.setItem("accessToken", newAccessToken);
            localStorage.setItem("refreshToken", newRefreshToken);

            // Notify AuthContext that the access token changed.
            window.dispatchEvent(
              new Event("shopsphere:tokens-refreshed")
            );

            return newAccessToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newAccessToken = await refreshPromise;

      originalRequest.headers = {
        ...originalRequest.headers,
        Authorization: `Bearer ${newAccessToken}`,
      };

      // Retry the original request.
      return authApiInstance(originalRequest);
    } catch (refreshError) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");

      // Tell AuthContext to clear its React state.
      window.dispatchEvent(
        new Event("shopsphere:session-expired")
      );

      return Promise.reject(refreshError);
    }
  }
);


export const productAllApi = axios.create({
  baseURL : "https://dummyjson.com"
})

const refreshProductAllApi = axios.create({
  baseURL : "https://dummyjson.com"
})