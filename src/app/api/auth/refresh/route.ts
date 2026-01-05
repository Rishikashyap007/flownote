import dbConnect from "@/lib/db";
import { ApiError } from "@/lib/response/ApiError";
import { ApiResponse } from "@/lib/response/ApiResponse";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken"
import User from "@/models/User";

// to refresh the accessToken by using the refresh token 
// first we will get the refresh token from the cookies and decode that and and get hidden id from it 
// then we will find the assoicted user using that id 
// and then update thier refresh and accesstokens and again set them in the cookies
export const generateTokens = async (id: string) => {
  const user = await User.findById(id);

  if (!user) {
    throw new ApiError(404, "User not found while generating tokens");
  }

  const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
  const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET;
  const ACCESS_TOKEN_EXPIRY = process.env.ACCESS_TOKEN_EXPIRY;
  const REFRESH_TOKEN_EXPIRY = process.env.REFRESH_TOKEN_EXPIRY;

  if (
    !ACCESS_TOKEN_SECRET ||
    !REFRESH_TOKEN_SECRET ||
    !ACCESS_TOKEN_EXPIRY ||
    !REFRESH_TOKEN_EXPIRY
  ) {
    throw new Error("JWT environment variables are missing");
  }

  const accessToken = jwt.sign(
    {
      id: user._id.toString(),
      email: user.email,
    },
    ACCESS_TOKEN_SECRET,
    {
      expiresIn: "1d",
    }
  );

  const refreshToken = jwt.sign(
    {
      id: user._id.toString(),
    },
    REFRESH_TOKEN_SECRET,
    {
      expiresIn: "10d",
    }
  );

  return { accessToken, refreshToken };
};

export async function POST(request: NextRequest) {
    await dbConnect();
    try {
        const cookieStore = await cookies();
        const inComingRefreshToken = cookieStore.get("refreshToken")?.value

        if (!inComingRefreshToken) {
            throw new ApiError(401, "Token is missing")
        }

        const decodedToken = jwt.verify(inComingRefreshToken, process.env.REFRESH_TOKEN_SECRET!) as { id: string }

        if (!decodedToken) {
            throw new ApiError(400, "Inalid or expired Token")
        }

        const user = await User.findById(decodedToken.id)

        if (!user) {
            throw new ApiError(404, "user not found")
        }

        const { accessToken, refreshToken: newRefreshToken } = await generateTokens(user._id)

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