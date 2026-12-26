import { authApiInstance } from "./api"



export const loginUser = async ( credentials ) => {
    const res = await authApiInstance.post(
        "/auth/login", {
            ...credentials,
            expiresInMin: 30,
        }
    )

    return res.data;
}

export const getCurrentUser = async() => {
    const res = await authApiInstance.get("/auth/me");

    

    return res.data
}

export const refreshToken = async(refreshToken) => {
    const res = await authApiInstance.authApiInstance('/auth/refresh',{
        refreshToken,
        expiresInMin : 30,
    })

    return res.data
}