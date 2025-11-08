import { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import { fetchProductsFromAPI } from "../services/dummyStore";

export const getProducts = asyncHandler(async (req: Request, res: Response) => {
  const products = await fetchProductsFromAPI();
  res.json(products);
});
