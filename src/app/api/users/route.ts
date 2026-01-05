import dbConnect from "@/lib/db";
import { ApiError } from "@/lib/response/ApiError";
import { ApiResponse } from "@/lib/response/ApiResponse";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function GET() {
    await dbConnect()
    try {
        const users = await User.find({})
        return NextResponse.json(new ApiResponse(200, users, "Users fetched successfully"))
    } catch (error) {
        console.log(error);
        throw new ApiError(500, error instanceof Error ? error.message : "Internal Server Error")
    }
}

