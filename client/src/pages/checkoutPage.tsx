import { useState } from "react";
import Cart from "../components/cartComponent";
import CheckoutForm from "../components/checkout";
import ReceiptModal from "../components/receiptModal";
import type { Receipt } from "../types";

const CheckoutPage = () => {
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const handleCheckoutSuccess = (newReceipt: Receipt) => {
    setReceipt(newReceipt);
  };

  const handleCloseModal = () => {
    setReceipt(null);
  };

  return (
    <div className="min-h-screen bg-slate-300 py-16 px-6 text-gray-900 flex justify-center items-start">
      <div className="max-w-7xl w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg rounded-3xl shadow-2xl p-10 transition-all">
        <h1 className="text-4xl font-extrabold mb-10 text-center bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Review Your Order
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Cart Section */}
          <div className="lg:col-span-2 bg-white/70 dark:bg-gray-800/70  rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
            <Cart />
          </div>

          {/* Checkout Form Section */}
          <div className="lg:col-span-1">
            <div className="bg-white/70 dark:bg-gray-800/70  rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 lg:sticky lg:top-6 h-fit max-h-[600px] flex flex-col">
              <CheckoutForm onCheckoutSuccess={handleCheckoutSuccess} />
            </div>
          </div>
        </div>

        {receipt && (
          <ReceiptModal receipt={receipt} onClose={handleCloseModal} />
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;
