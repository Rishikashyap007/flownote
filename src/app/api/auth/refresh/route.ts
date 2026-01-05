import dbConnect from "@/lib/db";
import { ApiError } from "@/lib/response/ApiError";
import { ApiResponse } from "@/lib/response/ApiResponse";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken"
import User from "@/models/User";
import { genrateTokens } from "../login/route";

// to refresh the accessToken by using the refresh token 
// first we will get the refresh token from the cookies and decode that and and get hidden id from it 
// then we will find the assoicted user using that id 
// and then update thier refresh and accesstokens and again set them in the cookies

export async function POST(request: NextRequest) {
    await dbConnect();
    try {
        const cookieStore = await cookies();
        const inComingRefreshToken = cookieStore.get("refreshToken")?.value

        if (!inComingRefreshToken) {
            throw new ApiError(401, "Token is missing")
        }

        const decodedToken = jwt.verify(inComingRefreshToken, process.env.REFRESH_TOKEN_SECRET!)

        if (!decodedToken) {
            throw new ApiError(400, "Inalid or expired Token")
        }

        const user = await User.findById(decodedToken.id)

        if (!user) {
            throw new ApiError(404, "user not found")
        }

        const { accessToken, refreshToken: newRefreshToken } = await genrateTokens(user._id)

        user.refreshToken = newRefreshToken;
        await user.save({ validateBeforeSave: false })

        const response = NextResponse.json(new ApiResponse(201, user, "Token Refreshed successfully!"))

        response.cookies.set("accessToken", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            maxAge: 60 * 15, // 15 minutes
        });

        response.cookies.set("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            maxAge: 60 * 60 * 24 * 30, // 30 days
        });

        return response;


    } catch (error) {
       throw new ApiError(500,error instanceof Error ?error.message :"Inetrnal server Error")
    }
}