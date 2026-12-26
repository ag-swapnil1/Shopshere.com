
import axios from "axios";

export const authApiInstance = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
});

authApiInstance.interceptors.request.use((config) => {
  const user = localStorage.getItem("user");
  const userParsed = JSON.parse(user);
  const token = (user?user.accessToken:null)

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
