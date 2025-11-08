// import { useNavigate } from "react-router-dom";
// import Cart from "../components/cartComponent";
// import { useCart } from "../hooks/useCartHook";

// const CartPage = () => {
//   const navigate = useNavigate();
//   const { cart } = useCart();

//   const handleProceedToCheckout = () => {
//     if (cart && cart.items.length > 0) {
//       navigate("/checkout");
//     }
//   };

//   const isCartEmpty = !cart || cart.items.length === 0;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-indigo-700 py-16 px-6">
//       <div className="max-w-5xl mx-auto bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg rounded-3xl shadow-2xl p-10">
//         <h1 className="text-4xl font-extrabold mb-10 text-center bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
//           Shopping Cart
//         </h1>

//         {/* Cart Component */}
//         <div className="mb-8">
//           <Cart />
//         </div>

//         {/* Cart Summary & Checkout Button */}
//         {!isCartEmpty && (
//           <div className="bg-gradient-to-br from-white to-indigo-50  dark:bg-gray-800/70 mx-4 p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
//             <div className="flex justify-between items-center mb-6">
//               <span className="text-2xl font-bold text-gray-900 dark:text-white">
//                 Total:
//               </span>
//               <span className="text-3xl font-extrabold text-green-600">
//                 ${cart?.total.toFixed(2)}
//               </span>
//             </div>

//             <div className="flex gap-4">
//               <button
//                 onClick={() => navigate("/")}
//                 className="flex-1 px-8 py-4 bg-gradient-to-r from-indigo-600 via-white-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-[1.02] active:scale-[0.99] transition-all duration-300"
//               >
//                 Continue Shopping
//               </button>
//               <button
//                 onClick={handleProceedToCheckout}
//                 className=" flex-1 px-8 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-[1.02] active:scale-[0.99] transition-all duration-300"
//               >
//                 Proceed to Checkout
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Empty Cart Message */}
//         {isCartEmpty && (
//           <div className="text-center py-12">
//             <svg
//               className="w-24 h-24 mx-auto text-gray-400 mb-4"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
//               />
//             </svg>
//             <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
//               Your cart is empty
//             </h2>
//             <button
//               onClick={() => navigate("/")}
//               className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all"
//             >
//               Start Shopping
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CartPage;
