"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#home" },
    { name: "Quem Somos", href: "#about" },
    { name: "Serviços", href: "#services" },
    { name: "Contato", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-md shadow-md py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className={`text-2xl font-black tracking-tighter ${scrolled ? "text-red-700" : "text-red-600"}`}>
            COOPSTAR
          </span>
          <span className={`text-sm font-bold tracking-widest uppercase ${scrolled ? "text-zinc-800" : "text-white"}`}>
            Express
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-semibold transition-colors hover:text-red-500 ${
                scrolled ? "text-zinc-700" : "text-zinc-200"
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://wa.me/551150523563"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-red-600 text-white px-5 py-2.5 rounded-full font-bold text-sm hover:bg-red-700 transition shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <Phone size={16} />
            (11) 5052-3563
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden p-2 rounded-lg ${scrolled ? "text-zinc-900" : "text-white"}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 flex flex-col gap-4 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-zinc-800 font-bold text-lg hover:text-red-600"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://wa.me/551150523563"
            className="flex items-center justify-center gap-2 bg-red-600 text-white px-6 py-3 rounded-xl font-bold mt-4"
          >
            <Phone size={20} />
            (11) 5052-3563
          </a>
        </motion.div>
      )}
    </nav>
  );
}
