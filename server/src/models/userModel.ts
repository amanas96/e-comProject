import mongoose, { Schema } from "mongoose";
import { IUser } from "../types";

const UserSchema: Schema = new Schema(
  {
    _id: { type: String, required: true },
    name: { type: String, default: "Mock User" },
  },
  {
    timestamps: true,

    _id: false,
  }
);

export default mongoose.model<IUser>("User", UserSchema);
