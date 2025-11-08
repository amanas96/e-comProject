import express from "express";
import cors from "cors";
import productRoutes from "./routes/productRoutes";
import cartRoutes from "./routes/cartRoutes";
import { notFound, errorHandler } from "./middleware/errorMiddleware";

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173", // Adjust to your client's port
  })
);
app.use(express.json());

// API Routes
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

export default app;
