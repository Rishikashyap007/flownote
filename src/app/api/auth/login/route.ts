import dbConnect from "@/lib/db";
import { ApiError } from "@/lib/response/ApiError";
import { ApiResponse } from "@/lib/response/ApiResponse";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export const genrateTokens = async (id: string) => {
    const user = await User.findById(id)

    const ACCESS_TOKEN_EXPIRY = process.env.ACCESS_TOKEN_EXPIRY!
    const REFRESH_TOKEN_EXPIRY = process.env.REFRESH_TOKEN_EXPIRY!

    console.log(REFRESH_TOKEN_EXPIRY, ACCESS_TOKEN_EXPIRY)
    const accessToken = jwt.sign({
        id: user._id,
        email: user.email
    },
        process.env.ACCESS_TOKEN_SECRET!,
        {
            expiresIn: ACCESS_TOKEN_EXPIRY
        })

    const refreshToken = jwt.sign({
        id: user._id,
    },
        process.env.REFRESH_TOKEN_SECRET!,
        {
            expiresIn: REFRESH_TOKEN_EXPIRY
        })

    return { accessToken, refreshToken }

}


export async function POST(request: NextRequest) {
    await dbConnect()
    try {
        const reqBody = await request.json()
        const { email, password } = reqBody

        if (!email || !password) {
            return NextResponse.json(new ApiResponse(400, null, "All Fields are Required"),{status:400})
        }

        const user = await User.findOne({ email }).select("+password")
        if (!user) {
            return NextResponse.json(new ApiResponse(404, null, "User not found"),{status:404})
        }

        const validPassword = await bcrypt.compare(password, user.password)

        if (!validPassword) {
            return NextResponse.json(new ApiResponse(401, null, "Invalid Password"))
        }

        const { accessToken, refreshToken } = await genrateTokens(user._id)

        const response = NextResponse.json(new ApiResponse(201, user, "User LoggedIn SuccessFully!"))

        response.cookies.set("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 5, 
    });

    response.cookies.set("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });

        return response;
    } catch (error) {
        console.log(error);
        throw new ApiError(500, error instanceof Error ? error.message : "Internal Server Error")
    }

}