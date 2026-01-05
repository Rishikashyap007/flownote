// import dbConnect from "@/lib/db";
// import { ApiError } from "@/lib/response/ApiError";
// import { ApiResponse } from "@/lib/response/ApiResponse";
// import User from "@/models/User";
// import bcrypt from "bcryptjs";
// import { NextRequest, NextResponse } from "next/server";
// import jwt from "jsonwebtoken";

// export const genrateTokens = async (id: string) => {
//     const user = await User.findById(id)

//     const ACCESS_TOKEN_EXPIRY = process.env.ACCESS_TOKEN_EXPIRY!
//     const REFRESH_TOKEN_EXPIRY = process.env.REFRESH_TOKEN_EXPIRY!

//     console.log(REFRESH_TOKEN_EXPIRY, ACCESS_TOKEN_EXPIRY)
//     const accessToken = jwt.sign({
//         id: user._id,
//         email: user.email
//     },
//         process.env.ACCESS_TOKEN_SECRET!,
//         {
//             expiresIn: ACCESS_TOKEN_EXPIRY
//         })

//     const refreshToken = jwt.sign({
//         id: user._id,
//     },
//         process.env.REFRESH_TOKEN_SECRET!,
//         {
//             expiresIn: REFRESH_TOKEN_EXPIRY
//         })

//     return { accessToken, refreshToken }

// }


// export async function POST(request: NextRequest) {
//     await dbConnect()
//     try {
//         const reqBody = await request.json()
//         const { email, password } = reqBody

//         if (!email || !password) {
//             return NextResponse.json(new ApiResponse(400, null, "All Fields are Required"),{status:400})
//         }

//         const user = await User.findOne({ email }).select("+password")
//         if (!user) {
//             return NextResponse.json(new ApiResponse(404, null, "User not found"),{status:404})
//         }

//         const validPassword = await bcrypt.compare(password, user.password)

//         if (!validPassword) {
//             return NextResponse.json(new ApiResponse(401, null, "Invalid Password"))
//         }

//         const { accessToken, refreshToken } = await genrateTokens(user._id)

//         const response = NextResponse.json(new ApiResponse(201, user, "User LoggedIn SuccessFully!"))

//         response.cookies.set("accessToken", accessToken, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "strict",
//       path: "/",
//       maxAge: 60 * 5, 
//     });

//     response.cookies.set("refreshToken", refreshToken, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "strict",
//       path: "/",
//       maxAge: 60 * 60 * 24 * 30, // 30 days
//     });

//         return response;
//     } catch (error) {
//         console.log(error);
//         throw new ApiError(500, error instanceof Error ? error.message : "Internal Server Error")
//     }

// }

import dbConnect from "@/lib/db";
import { ApiError } from "@/lib/response/ApiError";
import { ApiResponse } from "@/lib/response/ApiResponse";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

/* =======================
   TOKEN GENERATOR
======================= */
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

/* =======================
   LOGIN ROUTE
======================= */
export async function POST(request: NextRequest) {
  await dbConnect();

  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        new ApiResponse(400, null, "All fields are required"),
        { status: 400 }
      );
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return NextResponse.json(
        new ApiResponse(404, null, "User not found"),
        { status: 404 }
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json(
        new ApiResponse(401, null, "Invalid password"),
        { status: 401 }
      );
    }

    const { accessToken, refreshToken } = await generateTokens(
      user._id.toString()
    );

    const response = NextResponse.json(
      new ApiResponse(200, user, "User logged in successfully")
    );

    response.cookies.set("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 5, // 5 minutes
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
    console.error(error);
    throw new ApiError(
      500,
      error instanceof Error ? error.message : "Internal Server Error"
    );
  }
}
