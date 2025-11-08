import React, { createContext, useState, useEffect, useCallback } from "react";
import type { ReactNode } from "react";
import api from "../api";
import type { Cart, CartItem, Product, Receipt } from "../types";

interface CartContextType {
  cart: Cart | null;
  loading: boolean; // This is for initial fetch & checkout
  error: string | null;
  addToCart: (product: Product, quantity: number) => Promise<void>;
  removeFromCart: (productId: number) => Promise<void>;
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  performCheckout: (userDetails: {
    name: string;
    email: string;
  }) => Promise<Receipt | null>;
  clearCart: () => void;
}

export const CartContext = createContext<CartContextType | undefined>(
  undefined
);

export const CartProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCart = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get<Cart>("/cart");
      setCart(data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch cart");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (product: Product, quantity: number) => {
    setError(null);
    try {
      const { data } = await api.post<Cart>("/cart", {
        productId: product.id,
        quantity: quantity,
      });
      setCart(data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to add item");

      throw err;
    }
  };

  const removeFromCart = async (productId: number) => {
    setError(null);
    try {
      const { data } = await api.delete<Cart>(`/cart/${productId}`);
      setCart(data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to remove item");

      throw err;
    }
  };

  const updateQuantity = async (productId: number, quantity: number) => {
    setError(null);
    try {
      const { data } = await api.put<Cart>("/cart", { productId, quantity });
      setCart(data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update quantity");

      throw err;
    }
  };

  const performCheckout = async (userDetails: {
    name: string;
    email: string;
  }): Promise<Receipt | null> => {
    setLoading(true);
    setError(null);

    try {
      // Validate cart before checkout
      if (!cart || cart.items.length === 0) {
        throw new Error("Cart is empty");
      }

      console.log("Starting checkout with cart:", cart);
      console.log("User details:", userDetails);

      const response = await api.post<Receipt>("/cart/checkout", {
        userInfo: userDetails, // Backend gets cart from database
      });

      console.log("Checkout response received:", response);
      console.log("Response data:", response.data);

      const receipt = response.data;

      // Validate receipt has required fields
      if (!receipt || !receipt.receiptId) {
        throw new Error("Invalid receipt data received");
      }

      // Clear cart on successful checkout
      setCart({ items: [], total: 0 });

      return receipt;
    } catch (err: any) {
      console.error("Checkout error:", err);
      console.error("Error response:", err.response?.data);
      console.error("Error status:", err.response?.status);
      console.error("Full error object:", {
        message: err.message,
        response: err.response,
        request: err.request,
        config: err.config,
      });

      // More detailed error message based on error type
      let errorMessage = "Checkout failed - please try again";

      if (err.response) {
        // Server responded with error status
        errorMessage =
          err.response.data?.message || `Server error: ${err.response.status}`;
      } else if (err.request) {
        // Request made but no response received
        errorMessage = "Network error - please check your connection";
      } else {
        // Error in request setup
        errorMessage = err.message || errorMessage;
      }

      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const clearCart = () => {
    setCart({ items: [], total: 0 });
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        error,
        addToCart,
        removeFromCart,
        updateQuantity,
        performCheckout,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
