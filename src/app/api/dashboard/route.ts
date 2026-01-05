import dbConnect from "@/lib/db";
import { verifyUserToken } from "@/lib/helpers/verifyUserToken";
import { ApiError } from "@/lib/response/ApiError";
import { ApiResponse } from "@/lib/response/ApiResponse";
import Note from "@/models/Note";
import Task from "@/models/Task";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  await dbConnect();

  try {
    const user  = await verifyUserToken(request);

    const [
      tasksCount,
      notesCount,
      completedTaskCount,
      pendingTaskCount,
    ] = await Promise.all([
      Task.countDocuments({ owner: user._id }),
      Note.countDocuments({ owner: user._id }),
      Task.countDocuments({ owner: user._id, status: "done" }),
      Task.countDocuments({
        owner: user._id,
        status: { $ne: "done" },
      }),
    ]);

    return NextResponse.json(
      new ApiResponse(200, {
        tasksCount,
        notesCount,
        completedTaskCount,
        pendingTaskCount,
      })
    );
  } catch (error) {
    console.error(error);
    throw new ApiError(
      500,
      error instanceof Error ? error.message : "Internal Server Error"
    );
  }
}
