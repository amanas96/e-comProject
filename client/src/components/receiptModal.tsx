import React from "react";
import type { Receipt } from "../types";

interface ReceiptModalProps {
  receipt: Receipt | null;
  onClose: () => void;
}

const ReceiptModal: React.FC<ReceiptModalProps> = ({ receipt, onClose }) => {
  // Guard clause for null receipt
  if (!receipt) {
    return null;
  }

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Close modal if clicking on the overlay (not the modal content)
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Create a simple text receipt
    const receiptText = `
========================================
RECEIPT
========================================
Receipt ID: ${receipt.receiptId}
Date: ${new Date(receipt.timestamp).toLocaleString()}
Customer: ${receipt.user.name}
Email: ${receipt.user.email}

----------------------------------------
ITEMS
----------------------------------------
${receipt.items
  .map(
    (item) =>
      `${item.title} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}`
  )
  .join("\n")}

----------------------------------------
TOTAL: $${receipt.total.toFixed(2)}
----------------------------------------

Thank you for your purchase!
    `.trim();

    // Create blob and download
    const blob = new Blob([receiptText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `receipt-${receipt.receiptId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="modal-overlay fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={handleOverlayClick}
    >
      <div className="bg-white p-6 md:p-8 rounded-lg shadow-xl max-w-lg w-full mx-4 animate-fade-in">
        {/* Success Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <svg
              className="w-10 h-10 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center text-green-600 mb-2">
          Order Successful!
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Thank you for your purchase
          {receipt.user?.name ? `, ${receipt.user.name}` : ""}!
        </p>
        {receipt.user?.email && (
          <p className="text-center text-sm text-gray-500 mb-6">
            A confirmation email has been sent to{" "}
            <strong>{receipt.user.email}</strong>
          </p>
        )}

        <div className="border-t border-b py-4 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Order Summary</h3>
            <button
              onClick={handleDownload}
              className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
              title="Download receipt"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Download
            </button>
          </div>

          <p className="text-sm text-gray-500">
            Receipt ID: <span className="font-mono">{receipt.receiptId}</span>
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Date: {new Date(receipt.timestamp).toLocaleString()}
          </p>

          <div className="mt-4 space-y-3 max-h-48 overflow-y-auto pr-2">
            {receipt.items.map((item, index) => (
              <div
                key={`${item.productId}-${index}`}
                className="flex justify-between text-sm border-b pb-2 last:border-b-0"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{item.title}</p>
                  <p className="text-gray-500">
                    ${item.price.toFixed(2)} × {item.quantity}
                  </p>
                </div>
                <span className="font-semibold text-gray-900">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center text-2xl font-bold text-gray-900 mb-6 px-2">
          <span>Total Paid:</span>
          <span className="text-green-600">${receipt.total.toFixed(2)}</span>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handlePrint}
            className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition font-medium"
          >
            Print Receipt
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition font-medium"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
