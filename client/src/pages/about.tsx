import { motion } from "framer-motion";

const About = () => (
  <div className="min-h-screen flex flex-col justify-center items-center   bg-slate-300 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 transition-colors">
    <motion.h1
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4"
    >
      About the Developer
    </motion.h1>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg p-8 rounded-2xl shadow-lg text-center"
    >
      <h2 className="text-2xl font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
        Aman Sachan{" "}
      </h2>
      <p className="text-gray-700 dark:text-gray-300 text-xl mb-3">
        Passionate MERN developer crafting modern and clean web applications.
      </p>
      <p className="text-gray-800 dark:text-gray-200 font-lg text-xl">
        📧 Email:{" "}
        <a
          href="mailto:baba@example.com"
          className="text-indigo-600 hover:underline"
        >
          amanghatampur@gmil.com
        </a>
      </p>
    </motion.div>
  </div>
);

export default About;
