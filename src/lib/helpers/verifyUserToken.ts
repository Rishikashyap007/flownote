import { NextRequest, NextResponse } from "next/server"
import { ApiError } from "../response/ApiError"
import User from "@/models/User";
import jwt from "jsonwebtoken"

export const verifyUserToken = async (request: NextRequest) => {
    try {
        const token = request.cookies.get("accessToken")?.value
        console.log(token, "accc");
        if (!token) {
            throw new ApiError(401, "Unauthorized access. Please log in again.")
        }

        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!) as { id: string }

        if (!decodedToken) {
            throw new ApiError(404, "user not found")
        }

        const user = await User.findById(decodedToken.id)

        return user;
    } catch (error) {
        console.log(error,"error in mid");
        // if (error instanceof ApiError) {
            throw error;
        // }
       
    }
}