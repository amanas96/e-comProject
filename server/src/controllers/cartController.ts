import { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import Cart from "../models/cartModel";
import { fetchSingleProductFromAPI } from "../services/dummyStore";

const calculateTotal = (items: any[]): number => {
  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  return parseFloat(total.toFixed(2));
};

// @desc    Get user's cart
// @route   GET /api/cart
export const getCart = asyncHandler(async (req: Request, res: Response) => {
  const cart = await Cart.findOne({ user: req.user!._id });

  if (!cart) {
    const newCart = await Cart.create({ user: req.user!._id, items: [] });
    res.json({ items: newCart.items, total: 0 });
    return;
  }

  const total = calculateTotal(cart.items);
  res.json({ items: cart.items, total });
});

// @desc    Add item to cart
// @route   POST /api/cart
export const addItemToCart = asyncHandler(
  async (req: Request, res: Response) => {
    const { productId, quantity } = req.body;
    const userId = req.user!._id;

    if (!productId || !quantity || quantity < 1) {
      res.status(400);
      throw new Error("Missing or invalid productId or quantity");
    }

    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      res.status(404);
      throw new Error("Cart not found");
    }

    const existingItem = cart.items.find(
      (item) => item.productId === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      const product = await fetchSingleProductFromAPI(productId);
      if (!product) {
        res.status(404);
        throw new Error("Product not found");
      }

      cart.items.push({
        productId: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity,
      });
    }

    await cart.save();
    const total = calculateTotal(cart.items);
    res.status(200).json({ items: cart.items, total });
  }
);

// @desc    Update item quantity in cart
// @route   PUT /api/cart
export const updateItemQuantity = asyncHandler(
  async (req: Request, res: Response) => {
    const { productId, quantity } = req.body;
    const userId = req.user!._id;

    if (!productId || quantity == null || quantity < 0) {
      res.status(400);
      throw new Error("Missing or invalid productId or quantity");
    }

    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      res.status(404);
      throw new Error("Cart not found");
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.productId === productId
    );

    if (itemIndex > -1) {
      if (quantity > 0) {
        cart.items[itemIndex].quantity = quantity;
      } else {
        cart.items.splice(itemIndex, 1);
      }
    } else if (quantity > 0) {
      const product = await fetchSingleProductFromAPI(productId);
      if (!product) {
        res.status(404);
        throw new Error("Product not found");
      }
      cart.items.push({
        productId: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity,
      });
    }

    await cart.save();
    const total = calculateTotal(cart.items);
    res.status(200).json({ items: cart.items, total });
  }
);

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId
export const removeItemFromCart = asyncHandler(
  async (req: Request, res: Response) => {
    const { productId } = req.params;
    const userId = req.user!._id;

    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      res.status(404);
      throw new Error("Cart not found");
    }

    cart.items = cart.items.filter(
      (item) => item.productId !== Number(productId)
    );

    await cart.save();
    const total = calculateTotal(cart.items);
    res.status(200).json({ items: cart.items, total });
  }
);

// @desc    Mock checkout
// @route   POST /api/cart/checkout
export const checkout = asyncHandler(async (req: Request, res: Response) => {
  const { userInfo } = req.body;
  const userId = req.user!._id;

  const cart = await Cart.findOne({ user: userId });
  if (!cart || cart.items.length === 0) {
    res.status(400);
    throw new Error("Your cart is empty");
  }

  const total = calculateTotal(cart.items);
  const receipt = {
    receiptId: `mock_${Date.now()}`,
    user: userInfo,
    items: cart.items,
    total,
    timestamp: new Date().toISOString(),
  };

  cart.items = [];
  await cart.save();

  res.status(200).json(receipt);
});
