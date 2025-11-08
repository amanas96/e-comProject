import { useState } from "react";
import { useCart } from "../hooks/useCartHook";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    loading: cartLoading,
    error,
  } = useCart();
  const [updatingProductId, setUpdatingProductId] = useState<number | null>(
    null
  );
  const navigate = useNavigate();

  const handleUpdateQuantity = async (
    productId: number,
    newQuantity: number
  ) => {
    setUpdatingProductId(productId);
    try {
      await updateQuantity(productId, newQuantity);
    } catch (err) {
      console.error("Failed to update item:", err);
    } finally {
      setUpdatingProductId(null);
    }
  };

  const handleRemoveItem = async (productId: number) => {
    setUpdatingProductId(productId);
    try {
      await removeFromCart(productId);
    } catch (err) {
      console.error("Failed to remove item:", err);
    } finally {
      setUpdatingProductId(null);
    }
  };

  if (cartLoading && !cart)
    return (
      <div className="flex justify-center items-center h-48">
        <div className="h-10 w-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

  if (error) return <p className="text-red-500 text-center">{error}</p>;

  if (!cart || cart.items.length === 0)
    return (
      <div className="bg-gradient-to-br from-white to-indigo-50 dark:from-gray-900 dark:to-gray-800 rounded-2xl p-10 text-center shadow-lg transition-all duration-300">
        <h2 className="text-3xl font-semibold text-gray-900 dark:text-gray-100 mb-3">
          Your Cart
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Your cart is currently empty.
        </p>
        <button
          onClick={() => navigate("/home")}
          className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-md"
        >
          Continue Shopping
        </button>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto bg-gradient-to-br from-white to-indigo-50 dark:from-gray-900 dark:to-gray-800 p-8 rounded-2xl shadow-lg transition-all duration-300">
      <h2 className="text-3xl font-semibold mb-6 text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700 pb-3">
        🛒 Your Cart
      </h2>

      <div className="space-y-5 mb-8">
        <AnimatePresence>
          {cart.items.map((item) => {
            const isUpdating = updatingProductId === item.productId;

            return (
              <motion.div
                key={item.productId}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/70 dark:bg-gray-800/80 backdrop-blur-lg p-4 rounded-xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-4 flex-1">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-contain rounded-lg border border-gray-200 dark:border-gray-700"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-lg line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      ${item.price.toFixed(2)} each
                    </p>
                    <p className="font-semibold text-indigo-700 dark:text-indigo-400 text-base mt-1">
                      Total: ${(item.quantity * item.price).toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Quantity + Remove */}
                <div className="flex items-center sm:justify-end gap-3">
                  <button
                    onClick={() =>
                      handleUpdateQuantity(item.productId, item.quantity - 1)
                    }
                    disabled={isUpdating || cartLoading || item.quantity <= 1}
                    className="w-8 h-8 flex items-center justify-center rounded-md bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 transition"
                  >
                    −
                  </button>
                  <span className="font-medium text-lg text-gray-800 dark:text-gray-100 w-8 text-center">
                    {isUpdating ? "…" : item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      handleUpdateQuantity(item.productId, item.quantity + 1)
                    }
                    disabled={isUpdating || cartLoading}
                    className="w-8 h-8 flex items-center justify-center rounded-md bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 transition"
                  >
                    +
                  </button>

                  <button
                    onClick={() => handleRemoveItem(item.productId)}
                    disabled={isUpdating || cartLoading}
                    className="p-2 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-500 disabled:text-gray-300 transition"
                    title="Remove item"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* <div className="flex justify-between items-center bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 p-4 rounded-xl border border-indigo-200/40 dark:border-indigo-700/40">
        <span className="text-gray-800 dark:text-gray-200 text-lg font-semibold">
          Total:
        </span>
        <span className="text-2xl font-bold text-indigo-700 dark:text-indigo-400">
          ${cart.total.toFixed(2)}
        </span>
      </div> */}

      <div className="mt-8 text-right">
        {/* <button className="px-8 py-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-[1.02] active:scale-[0.99] transition-all duration-300">
          Proceed to Checkout
        </button> */}
      </div>
    </div>
  );
};

export default Cart;
