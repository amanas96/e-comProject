import mongoose, { Schema } from "mongoose";
import { ICart } from "../types";

const CartItemSchema: Schema = new Schema(
  {
    productId: { type: Number, required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1, default: 1 },
  },
  {
    _id: false,
  }
);

const CartSchema: Schema = new Schema(
  {
    user: { type: String, ref: "User", required: true, unique: true },
    items: [CartItemSchema],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ICart>("Cart", CartSchema);
