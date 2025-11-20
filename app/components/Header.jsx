"use client";

import { Building2, Menu, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { twMerge } from "tailwind-merge";
import logo from "../images/BBLOGO.png";
import Image from "next/image";
import logo1 from "../images/Logofinal.png";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileMenuClose = () => {
    setMobileMenuOpen(false);
  };

  return (
    <section className="">
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm border-b border-[#002147]/10">
        <div className="mx-auto bg-white px-10 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link href="#home">
                <Image src={logo1} alt="logo" width={200} height={200} />
              </Link>
            </div>

            <div>
              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-8">
                <Link
                  href="#about"
                  className="text-[#1a1a1a] hover:text-[#002147] transition-colors"
                >
                  About
                </Link>
                <Link
                  href="#portfolio"
                  className="text-[#1a1a1a] hover:text-[#002147] transition-colors"
                >
                  Projects
                </Link>

                <Link
                  href="#services"
                  className="text-[#1a1a1a] hover:text-[#002147] transition-colors"
                >
                  Services
                </Link>
                <button className="text-white px-4 py-2 bg-blue-950">
                  <Link href="#contact">Get in Touch</Link>
                </button>
              </nav>
            </div>

            {/* Mobile Menu Button with Animated Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="inline-flex items-center justify-center rounded-md p-2 md:hidden focus:outline-none focus:ring-2 focus:ring-[#002147]/60"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6 text-[#002147]"
              >
                <line
                  x1="3"
                  y1="6"
                  x2="21"
                  y2="6"
                  className={twMerge(
                    "origin-left transition",
                    mobileMenuOpen && "rotate-45 -translate-y-1"
                  )}
                />
                <line
                  x1="3"
                  y1="12"
                  x2="21"
                  y2="12"
                  className={twMerge(
                    "transition",
                    mobileMenuOpen && "opacity-0"
                  )}
                />
                <line
                  x1="3"
                  y1="18"
                  x2="21"
                  y2="18"
                  className={twMerge(
                    "origin-left transition",
                    mobileMenuOpen && "-rotate-45 translate-y-1"
                  )}
                />
              </svg>
            </button>
          </div>

          {/* Mobile Menu with Animation */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                key="mobile-menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="overflow-hidden md:hidden"
              >
                <nav className="flex flex-col gap-3 pb-4 pt-2">
                  <Link
                    href="#about"
                    className="text-[#1a1a1a] hover:text-[#002147] transition-colors py-2 pl-4"
                    onClick={handleMobileMenuClose}
                  >
                    About
                  </Link>
                  <Link
                    href="#portfolio"
                    className="text-[#1a1a1a] hover:text-[#002147] transition-colors py-2 pl-4"
                    onClick={handleMobileMenuClose}
                  >
                    Projects
                  </Link>
                  <Link
                    href="#services"
                    className="text-[#1a1a1a] hover:text-[#002147] transition-colors py-2 pl-4"
                    onClick={handleMobileMenuClose}
                  >
                    Services
                  </Link>
                  <Link
                    href="#contact"
                    className="text-[#1a1a1a] hover:text-[#002147] transition-colors py-2 pl-4"
                    onClick={handleMobileMenuClose}
                  >
                    Contact
                  </Link>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </section>
  );
}
