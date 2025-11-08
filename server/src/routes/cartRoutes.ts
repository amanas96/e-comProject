import { Router } from "express";
import {
  getCart,
  addItemToCart,
  removeItemFromCart,
  updateItemQuantity,
  checkout,
} from "../controllers/cartController";
import { mockAuth } from "../middleware/authMiddleware";

const router = Router();

// All cart routes are protected by mock auth
router.use(mockAuth);

// GET /api/cart (get the cart)
// POST /api/cart (add an item)
// PUT /api/cart (update an item's quantity)
router.route("/").get(getCart).post(addItemToCart).put(updateItemQuantity); // <-- THIS IS THE NEW LINE

// DELETE /api/cart/:productId (remove an item)
router.route("/:productId").delete(removeItemFromCart);

// POST /api/cart/checkout
router.route("/checkout").post(checkout);

export default router;
