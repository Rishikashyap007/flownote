import { model, models, Schema } from "mongoose";

export interface INote {
    content: string,
    owner: Schema.Types.ObjectId,
    taskId?: Schema.Types.ObjectId,
    createdAt: Date,
    updatedAt: Date
}

const noteSchema = new Schema<INote>({
    content: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
    },
    owner: {
        type: Schema.Types.ObjectId,
        ref:"User"
    },
    taskId: {
        type: Schema.Types.ObjectId,
        ref:"Task"
    }
}, {
    timestamps: true
})

const Note = models.Note || model<INote>("Note", noteSchema)

export default Note