import { Interface } from "readline";
import { IUser } from "./User";
import { model, models, Schema } from "mongoose";


export interface ITask {
    title: string,
    content: string,
    status: "todo" | "in-progress" | "done",
    owner: Schema.Types.ObjectId,
    createdAt: Date,
    updatedAt: Date,
}

const taskSchema = new Schema<ITask>({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
    },
    content: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
    },
    status: {
        type: String,
        enum: ["todo", "in-progress", "done"],
        default: "todo"
    },
    owner: {
        type: Schema.Types.ObjectId
    }
}, {
    timestamps: true
})

const Task = models.Task || model<ITask>("Task",taskSchema)

export default Task