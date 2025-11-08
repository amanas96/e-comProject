import { Link, useLocation } from "react-router-dom";
import { useCart } from "../hooks/useCartHook";

const Header = () => {
  const { cart } = useCart();
  const location = useLocation();

  const itemCount =
    cart?.items.reduce((acc, item) => acc + item.quantity, 0) || 0;

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shadow-sm transition-all duration-300">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Brand */}
        <Link
          to="/"
          state={{ manual: true }} // ✅ This ensures when clicking “Home”, it stays on intro page (no redirect)
          className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-transparent bg-clip-text tracking-tight"
        >
          ECommerce
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center space-x-6">
          <Link
            to="/"
            state={{ manual: true }}
            className={`font-medium transition-all ${
              location.pathname === "/"
                ? "text-indigo-600 dark:text-indigo-400"
                : "text-gray-700 dark:text-gray-300 hover:text-indigo-600"
            }`}
          >
            Home
          </Link>

          <Link
            to="/home"
            className={`font-medium transition-all ${
              location.pathname === "/home"
                ? "text-indigo-600 dark:text-indigo-400"
                : "text-gray-700 dark:text-gray-300 hover:text-indigo-600"
            }`}
          >
            Products
          </Link>

          <Link
            to="/about"
            className={`font-medium transition-all ${
              location.pathname === "/about"
                ? "text-indigo-600 dark:text-indigo-400"
                : "text-gray-700 dark:text-gray-300 hover:text-indigo-600"
            }`}
          >
            About
          </Link>

          {/* Cart Button */}
          <Link
            to="/checkout"
            className="relative px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-md font-semibold hover:scale-[1.05] hover:shadow-md transition-all"
          >
            <span>Cart</span>
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-sm">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
