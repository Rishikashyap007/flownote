import dbConnect from "@/lib/db"
import { verifyUserToken } from "@/lib/helpers/verifyUserToken"
import { ApiError } from "@/lib/response/ApiError";
import { ApiResponse } from "@/lib/response/ApiResponse";
import Task from "@/models/Task";
import { NextRequest, NextResponse } from "next/server";


export async function PATCH(request: NextRequest, { params }: { params: Promise<{ taskId: string }> }) {
    await dbConnect()
    try {
        const { taskId } = await params
        console.log(taskId);
        const user = await verifyUserToken(request)
        const reqBody = await request.json()
        const { title, content, status } = reqBody

        const task = await Task.findOneAndUpdate({ _id: taskId, owner: user._id }, {
            $set: {
                title, content, status
            }
        }, { new: true }).select("-password -refreshToken")


        if (!task) {
            return NextResponse.json(new ApiError(404, "Task not found or not authorized"), { status: 404 });
        }



        return NextResponse.json(new ApiResponse(200, task, "Task updated succcessFully"))
    } catch (error) {
        if (error instanceof ApiError) {
            return NextResponse.json(
                { message: error.message },
                { status: error.statusCode }
            );
        }

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ taskId: string }> }) {
    try {
        const { taskId } = await params

        const user = await verifyUserToken(request)

        const task = await Task.findByIdAndDelete({ _id: taskId, owner: user._id })
        if (!task) {
            return NextResponse.json(new ApiError(404, "Task not found or not authorized"), { status: 404 })
        }

        return NextResponse.json(new ApiResponse(200, task, "Task Deleted SuccessFully!"))
    } catch (error) {
        if (error instanceof ApiError) {
            return NextResponse.json(
                { message: error.message },
                { status: error.statusCode }
            );
        }

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );

    }
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ taskId: string }> }) {
    try {
        const { taskId } = await params
        console.log(taskId);
        const user = await verifyUserToken(request)

        const task = await Task.findOne({ _id: taskId, owner: user._id })

        return NextResponse.json(new ApiResponse(200, task, "Task fetched successfully!"))
    } catch (error) {
        if (error instanceof ApiError) {
            return NextResponse.json(
                { message: error.message },
                { status: error.statusCode }
            );
        }

        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );

    }
}