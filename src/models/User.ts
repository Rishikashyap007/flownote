import { model, models, Schema } from "mongoose";

export interface IUser {
    username: string,
    email: string,
    password: string,
    role?: "user" | "admin";
    refreshToken: string,
    createdAt: Date,
    updatedAt: Date
}

const userSchema = new Schema<IUser>({
    username: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false, 
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    refreshToken:{
        type: String,
    }
},{
    timestamps:true
})

const User = models.User || model<IUser>("User", userSchema);

export default User;