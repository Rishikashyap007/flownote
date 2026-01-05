import { AuthUser, LoginResponse, loginUserPayload, registerUserPayload } from "@/types/user";
import axiosClient from "./client"



export const registerUser = async (payload: registerUserPayload) => {
    try {
        const res = await axiosClient.post("/auth/register", payload)
        return res;
    } catch (error) {
        if (error instanceof Error) {
            throw error
        }
        throw new Error("server Error")
    }
}

export const loginUser = async (payload: loginUserPayload): Promise<LoginResponse> => {
    try {
        const res = await axiosClient.post("/auth/login", payload)
        // console.log(res, "login user");
        return res.data;
    } catch (error) {
        if (error instanceof Error) {
            throw error
        }
        throw new Error("server Error")
    }
}

export const logoutUser = async () => {
    try {
        const res = await axiosClient.post("/auth/logout")
        // console.log(res, "logout user");
        return res;
    } catch (error) {
        if (error instanceof Error) {
            throw error
        }
        throw new Error("server Error")
    }
}

export const refreshToken = async () => {
    try {
        const res = await axiosClient.post("/auth/refresh")
        // console.log(res, "refresh user token");
        return res;
    } catch (error) {
        if (error instanceof Error) {
            throw error
        }
        throw new Error("server Error")
    }
}

// export const getAuthUser = async ():AuthUser | null => {
//     const authUser = localStorage.getItem("AuthUser")
//     return authUser ? JSON.parse(authUser) : null
// }

export const getAuthUser = (): AuthUser | null => {
    if (typeof window === "undefined") return null;

    try {
        const data = localStorage.getItem("AuthUser");
        return data ? JSON.parse(data) : null;
    } catch {
        return null;
    }
};