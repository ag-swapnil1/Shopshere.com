
import axios from "axios";

export const authApiInstance = axios.create({
  baseURL: "https://dummyjson.com",
});

const refreshApi = axios.create({
  baseURL: "https://dummyjson.com",
});

let refreshPromise = null;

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

    originalRequest._retry = true;

    try {
      const refreshToken = localStorage.getItem("refreshToken");

      if (!refreshToken) {
        throw new Error("Refresh token not found");
      }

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

      return authApiInstance(originalRequest);
    } catch (refreshError) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");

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
