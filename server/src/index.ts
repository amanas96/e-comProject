import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";

import app from "./app";
import { connectDB } from "./config/db";

import productRoutes from "./routes/productRoutes";
import cartRoutes from "./routes/cartRoutes";

const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("🚀 Mock E-Com API is running...");
});

app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);

app.listen(PORT, () => {
  console.log(
    ` Server running in ${process.env.NODE_ENV} mode at http://localhost:${PORT}`
  );
});
