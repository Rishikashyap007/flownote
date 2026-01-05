import { verifyUserToken } from "@/lib/helpers/verifyUserToken";
import { ApiError } from "@/lib/response/ApiError";
import { ApiResponse } from "@/lib/response/ApiResponse";
import Note from "@/models/Note";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ noteId: string }> }) {
    try {
        const { noteId } = await params;
        const user = await verifyUserToken(request)

        const reqBody = await request.json()
        const { content } = reqBody;

        const note = await Note.findOneAndUpdate({ _id: noteId, owner: user._id }, {
            $set: {
                content
            }
        }, { new: true })

        if (!note) {
            return NextResponse.json(new ApiError(404, "Note not found"), { status: 404 })
        }

        return NextResponse.json(new ApiResponse(200, note, "note updated successfully!"))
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

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ noteId: string }> }) {
    try {
        const user = await verifyUserToken(request)
        const { noteId } = await params

        const note = await Note.findOneAndDelete({ _id: noteId, owner: user._id })
        if (!note) {
            return NextResponse.json(new ApiError(404, "Note not found"), { status: 404 })
        }

        return NextResponse.json(new ApiResponse(200, null, "note Deleted Successfully!"))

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

export async function GET(request: NextRequest, { params }: { params: Promise<{ noteId: string }> }) {
    try {
        const { noteId } = await params;
        const user = await verifyUserToken(request)

        const note = await Note.findOne({ _id: noteId, owner: user._id })

        if (!note) {
            return NextResponse.json(new ApiError(404, "Note not found"), { status: 404 })
        }

        return NextResponse.json(new ApiResponse(200, note, "Note fetched Successfully"))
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