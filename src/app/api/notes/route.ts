import { verifyUserToken } from "@/lib/helpers/verifyUserToken";
import { ApiError } from "@/lib/response/ApiError";
import { ApiResponse } from "@/lib/response/ApiResponse";
import Note from "@/models/Note";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        const user = await verifyUserToken(request)
        const searchParams = request.nextUrl.searchParams;
        const taskId = searchParams.get("taskId");
        const type = searchParams.get("type");


        const query: { owner: string, taskId?: string | null } = {
            owner: user._id,
        }
        if (type === "personal") {
            query.taskId = null
        }

        if (taskId) {
            query.taskId = taskId
        }

        // console.log(query);
        const notes = await Note.find(query)

        if (!notes) {
            return NextResponse.json(new ApiError(404, "Notes not found"), { status: 404 })
        }

        return NextResponse.json(new ApiResponse(200, notes, "Notes fetched Successfully!"))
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

export async function POST(request: NextRequest) {
    try {
        const user = await verifyUserToken(request)
        const reqBody = await request.json()
        const { content, taskId } = reqBody;
        console.log(taskId);

        if (!content) {
            return NextResponse.json(new ApiError(400, "Content is required to create an note"), { status: 400 })
        }

        const note = await Note.create({
            content,
            owner: user._id,
            taskId: taskId || null
        })


        return NextResponse.json(new ApiResponse(200, note, "Note created Successfully!"))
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