// register user 
import dbConnect from "@/lib/db"
import { ApiError } from "@/lib/response/ApiError"
import { ApiResponse } from "@/lib/response/ApiResponse"
import User, { IUser } from "@/models/User"
import bcrypt from "bcryptjs"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  await dbConnect()
  try {
    const reqBody = await request.json()
    const { username, email, password } = reqBody

    if (!username || !email || !password) {
      return NextResponse.json(new ApiResponse(400,null, "All fields are Required"))
    }

    const isUserExisted = await User.findOne({ email })

    if (isUserExisted) {
      return NextResponse.json(new ApiResponse(400,null, "User already registered"))
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
      email, username, password: hashedPassword
    })

    return NextResponse.json(new ApiResponse<IUser>(201,user, "user Created successfully!"))
  } catch (error) {
    throw new ApiError(500, error instanceof Error ? error.message : "Internal Server Error")
  }
}