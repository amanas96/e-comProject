import { motion } from "framer-motion";
import ProductList from "../components/productList";

const HomePage = () => {
  return (
    <div className="min-h-screen   bg-slate-300 text-gray-900 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 py-16 px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl text-gray-800 md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text  mb-4">
            Explore Our Collection
          </h1>
          <p className="text-gray-800 dark:text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Discover the latest trends in fashion, crafted for style and
            comfort. Every piece made for humans — designed for you.
          </p>
          <div className="mt-8 flex justify-center space-x-3">
            <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce delay-150"></div>
            <div className="w-3 h-3 bg-pink-500 rounded-full animate-bounce delay-300"></div>
          </div>
        </motion.div>

        {/* Product List Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className=" dark:bg-gray-800/80 backdrop-blur-md shadow-2xl rounded-3xl p-8 "
        >
          <ProductList />
        </motion.div>
      </div>
    </div>
  );
};

export default HomePage;
