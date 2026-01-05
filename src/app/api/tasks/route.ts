import dbConnect from "@/lib/db";
import { verifyUserToken } from "@/lib/helpers/verifyUserToken";
import { ApiError } from "@/lib/response/ApiError";
import { ApiResponse } from "@/lib/response/ApiResponse";
import Task from "@/models/Task";
import { NextRequest, NextResponse } from "next/server";


export async function GET(request: NextRequest) {
    await dbConnect()
    try {

        const user = await verifyUserToken(request)
        const tasks = await Task.find({ owner: user._id })
        return NextResponse.json(new ApiResponse(200, tasks, "Tasks fetched successfully!"))
    } catch (error) {
        console.log(error,"Error while");
        if (error instanceof ApiError) {
            return NextResponse.json(
                {
                    statusCode: error.statusCode,
                    success: false,
                    message: error.message,
                    errors: error.errors,
                    data: null,
                },
                { status: error.statusCode }
            );
        }

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    await dbConnect()
    try {
        const user = await verifyUserToken(request)
        const reqBody = await request.json()
        const { title, content } = reqBody;

        if (!title || !content) {
            return NextResponse.json(new ApiError(400, "All fields are Required"), { status: 400 })
        }

        const task = await Task.create({ title, content, owner: user._id })

        if (!task) {
            return NextResponse.json(new ApiError(404, "Task not found"), { status: 404 })
        }

        return NextResponse.json(new ApiResponse(201, task, "Task created successFully!"))


    } catch (error) {
        if (error instanceof ApiError) {
            return NextResponse.json(
                {
                    statusCode: error.statusCode,
                    success: false,
                    message: error.message,
                    errors: error.errors,
                    data: null,
                },
                { status: error.statusCode }
            );
        }

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
