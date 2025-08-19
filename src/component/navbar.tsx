"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./logo";

export interface NavItem {
  label: string;
  href: string;
}

const navigationItems: NavItem[] = [
  { label: "FootBall", href: "/" },
  { label: "PS(football)", href: "/basketball" },
  { label: "Other Events", href: "/otherEvents" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
];

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <motion.header
      className={`fixed  top-0 left-0 right-0 z-50 transition-all duration-300 `}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div
        className={`container ${isOpen ? `backdrop-blur-sm` : ``} mx-auto px-4 sm:px-6 lg:px-8`}
      >
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center rounded space-x-2">
            <motion.div
              className="w-8 h-8 flex items-center justify-center"
              whileHover={{ scale: 1.1, rotate: 2 }}
              transition={{ duration: 0.2 }}
            >
              <Logo />
            </motion.div>
          </Link>

          <nav className="hidden  backdrop-blur-sm shadow-lg p-6  rounded-xl  lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative font-mono text-[14px] text-sm font-medium transition-colors duration-200 hover:text-violet-500 ${
                  pathname === item.href ? "text-violet-500 " : "text-white"
                } transform duration-500`}
              >
                {item.label}
                {pathname === item.href && (
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-violet-500"
                    layoutId="activeTab"
                    initial={false}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden   text-foreground hover:text-[#FF6F00] transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="lg:hidden  border-t border-border"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="container backdrop-blur-sm  mx-auto px-4 py-4 space-y-4">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block py-2 px-5 text-base font-medium transition-colors duration-200 ${
                    pathname === item.href
                      ? "text-[#ff6f00] decoration-2 underline-offset-7 underline decoration-[#FF6F00] "
                      : "text-white hover:text-[#FF6F00]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navigation;
