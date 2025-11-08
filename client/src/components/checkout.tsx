import React, { useState } from "react";
import { useCart } from "../hooks/useCartHook";
import type { Receipt } from "../types";
import { useNavigate } from "react-router-dom";

interface CheckoutFormProps {
  onCheckoutSuccess: (receipt: Receipt) => void;
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({ onCheckoutSuccess }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { cart, performCheckout, loading, error } = useCart();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Please fill in both name and email.");
      return;
    }

    const receipt = await performCheckout({ name, email });
    if (receipt) {
      onCheckoutSuccess(receipt);
      setName("");
      setEmail("");
      navigate("/order-placed");
    }
  };

  const isDisabled = !cart || cart.items.length === 0 || loading;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Checkout</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
        </div>
        <div className="mb-6">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            required
          />
        </div>
        {error && <div className="text-red-500 text-sm mb-4">{error}</div>}
        <button
          type="submit"
          disabled={isDisabled}
          className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-400 transition"
        >
          {loading
            ? "Processing..."
            : `Place Order ($${cart?.total.toFixed(2) || "0.00"})`}
        </button>
      </form>
    </div>
  );
};

export default CheckoutForm;
