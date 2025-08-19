"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import Link from "next/link";

type ButtonProps = {
  children: ReactNode;
  href?: string;
};

const baseMotion = {
  whileTap: { scale: 0.95 },
  whileHover: {
    scale: 1.05,
    transition: { type: "spring" as const, stiffness: 250, damping: 18 },
  },
};

export const Button = ({ children, href }: ButtonProps) => {
  const buttonContent = (
    <motion.button
      {...baseMotion}
      className="relative h-[50px] lg:h-[60px] lg:w-[210px] min-w-[160px] px-6 py-3 rounded-xl 
                 text-sm sm:text-[14px] md:text-[15px] lg:text-base font-semibold 
                 text-white cursor-pointer shadow-lg
                 bg-gradient-to-r from-violet-500 via-violet-400 to-violet-900
                 hover:shadow-violet-500/30 hover:shadow-2xl transition-all duration-300"
    >
      <span className="relative z-10">{children}</span>
      {/* Glow overlay */}
      <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-500 via-violet-400 to-violet-900 blur-lg opacity-50 -z-10" />
    </motion.button>
  );

  return href ? (
    <Link href={href} passHref>
      {buttonContent}
    </Link>
  ) : (
    buttonContent
  );
};

export const ButtonTwo = ({ children, href }: ButtonProps) => {
  const buttonContent = (
    <motion.button
      {...baseMotion}
      whileHover={{
        scale: 1.05,
        boxShadow: "0px 6px 18px rgba(255, 111, 0, 0.45)",
      }}
      className="relative h-[50px] lg:h-[60px] lg:w-[210px] min-w-[160px] px-6 py-3 rounded-xl
                 text-sm sm:text-[14px] md:text-[15px] lg:text-base font-semibold 
                 text-violet-500 border-2 border-violet-500 cursor-pointer
                 backdrop-blur-md bg-white/5
                 hover:bg-violet-500 hover:text-white transition-all duration-300"
    >
      {children}
    </motion.button>
  );

  return href ? (
    <Link href={href} passHref>
      {buttonContent}
    </Link>
  ) : (
    buttonContent
  );
};
