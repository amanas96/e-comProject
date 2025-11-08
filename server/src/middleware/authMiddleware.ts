import { Request, Response, NextFunction } from "express";
import asyncHandler from "express-async-handler";
import User from "../models/userModel";
import Cart from "../models/cartModel";

export const mockAuth = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.headers["x-user-id"] as string;

    if (!userId) {
      res.status(401);
      throw new Error("Unauthorized: No x-user-id header provided");
    }

    let user = await User.findById(userId);
    if (!user) {
      user = await User.create({ _id: userId, name: "Mock User" });
    }

    // Find or create the cart for the user
    let cart = await Cart.findOne({ user: user._id });
    if (!cart) {
      await Cart.create({ user: user._id, items: [] });
    }

    req.user = user;
    next();
  }
);
