import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import landingImage from "../assets/landing.jpg";
import React from "react";

// --- Icon Components ---
interface IconProps extends React.SVGProps<SVGSVGElement> {}

const IconCheck: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className="w-6 h-6 text-purple-600"
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
    />
  </svg>
);

const IconTruck: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className="w-6 h-6 text-purple-600"
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.125-.504 1.125-1.125V14.25m-17.25 4.5v-1.875a.375.375 0 0 1 .375-.375h1.5a.375.375 0 0 1 .375.375v1.875m17.25 0v-1.875a.375.375 0 0 0-.375-.375h-1.5a.375.375 0 0 0-.375.375v1.875m-17.25 0h.008v.016h.008v-.016m17.25 0h.008v.016h.008v-.016M4.125 12h15.75M12 12V4.875A1.875 1.875 0 0 0 10.125 3H4.875A1.875 1.875 0 0 0 3 4.875V12m18 0V4.875A1.875 1.875 0 0 0 19.125 3h-5.25A1.875 1.875 0 0 0 12 4.875V12"
    />
  </svg>
);

const IconSparkles: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className="w-6 h-6 text-purple-600"
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.813 15.904 9 18.75l-1.045 1.045c-.44.44-1.13.44-1.57 0a1.12 1.12 0 0 1 0-1.57l1.045-1.045L4.125 15l2.83-2.83L9.813 15.904Zm-3.182 3.182L12 12m0 0 3.182-3.182L18.875 12l-2.83 2.83L12 12Zm0 0L8.818 8.818 6.125 6l2.83-2.83L12 6.125l3.182 3.182-5.657 5.657Z"
    />
  </svg>
);

// --- Animation Variants ---
const listVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.6,
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 100 },
  },
};

// --- Landing Page ---
const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-300 text-gray-900 px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-6xl w-full grid md:grid-cols-2"
      >
        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center px-10 py-12 md:px-16">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-extrabold text-purple-700 leading-tight tracking-tight"
          >
            Find Your <br />
            <span className="text-gray-800">Unique Style.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-gray-600 leading-relaxed mt-6"
          >
            Forget the trends. We provide curated collections that celebrate{" "}
            <strong>you</strong>. Explore premium quality apparel, exclusive
            designs, and accessories that complete your look.
          </motion.p>

          {/* FEATURES LIST */}
          <motion.div
            variants={listVariants}
            initial="hidden"
            animate="visible"
            className="mt-8 space-y-4"
          >
            <motion.div
              variants={itemVariants}
              className="flex items-center space-x-3"
            >
              <IconCheck />
              <span className="font-medium text-gray-700">
                Exclusive Collections
              </span>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="flex items-center space-x-3"
            >
              <IconTruck />
              <span className="font-medium text-gray-700">
                Free Shipping on Orders 50+
              </span>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="flex items-center space-x-3"
            >
              <IconSparkles />
              <span className="font-medium text-gray-700">
                Premium Quality Guaranteed
              </span>
            </motion.div>
          </motion.div>

          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow:
                "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
            }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/home")}
            className="self-start mt-10 px-8 py-3 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-semibold text-lg shadow-md hover:shadow-lg transition-all"
          >
            Explore Now
          </motion.button>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="bg-purple-50 flex justify-center items-center p-8 relative min-h-[300px] md:min-h-0"
        >
          <img
            src={landingImage}
            alt="Fashionable apparel"
            className="w-full max-w-md object-contain drop-shadow-lg rounded-2xl"
          />
          <span className="absolute top-8 right-8 bg-white/90 backdrop-blur-sm rounded-full px-4 py-1.5 text-purple-600 font-semibold text-sm shadow-md">
            SALE • TRENDING
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LandingPage;
