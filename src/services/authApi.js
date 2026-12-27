import { authApiInstance } from "./api"



export const loginUser = async (credentials) => {
  const res = await authApiInstance.post("/auth/login", {
    ...credentials,
    expiresInMins: 30,
  });

  return res.data;
};

export const getCurrentUser = async() => {
    const res = await authApiInstance.get("/auth/me");
    
    return res.data
}