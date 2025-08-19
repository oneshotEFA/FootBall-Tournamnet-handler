"use client";

import { motion } from "framer-motion";
import { Button, ButtonTwo } from "./buttons";
import Image from "next/image";

const headingVariant = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.25,
      duration: 0.8,
    },
  }),
};

const paragraphVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.8, duration: 0.6 },
  },
};

type inputs = {
  title_1: string;
  title_2: string;
  title_3: string;
  description: string;
  button_1: string;
  button_2?: string;
  backgroundImage?: string; // ✅ optional prop
};

export default function CustomizableHeader(detail: inputs) {
  return (
    <section
      className="relative py-24 px-4 sm:px-8 md:px-12 lg:px-24 overflow-hidden"
      style={{
        backgroundImage: `url(${detail.backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0.3, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute top-10 left-10 w-72 h-72 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px] bg-purple-700/40 rounded-full blur-[120px] z-0"
      />
      <motion.div
        initial={{ opacity: 0.3, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute bottom-10 right-10 w-80 h-80 sm:w-96 sm:h-96 lg:w-[500px] lg:h-[500px] bg-indigo-600/40 rounded-full blur-[120px] z-0"
      />

      {/* Floating decorative circle */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/3 w-24 h-24 rounded-full bg-gradient-to-tr from-fuchsia-500 to-violet-700 blur-2xl opacity-70"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-start">
        <div className="w-full max-w-5xl">
          <motion.h1
            custom={0}
            variants={headingVariant}
            initial="hidden"
            animate="visible"
            className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent font-extrabold font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl drop-shadow-xl"
          >
            {detail.title_1}
          </motion.h1>

          <motion.h1
            custom={1}
            variants={headingVariant}
            initial="hidden"
            animate="visible"
            className="text-gray-300 relative font-serif font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl lg:pl-24 tracking-wide"
          >
            {detail.title_2}
          </motion.h1>
          <motion.h1
            custom={2}
            variants={headingVariant}
            initial="hidden"
            animate="visible"
            className="text-white font-serif font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
          >
            {detail.title_3}
          </motion.h1>
        </div>

        {/* Description */}
        <motion.div
          variants={paragraphVariant}
          initial="hidden"
          animate="visible"
          className="mt-6 pt-8 w-full max-w-2xl"
        >
          <p className="text-gray-200 font-sans text-lg sm:text-xl leading-relaxed">
            {detail.description}
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button>{detail.button_1}</Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <ButtonTwo>{detail.button_2}</ButtonTwo>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
