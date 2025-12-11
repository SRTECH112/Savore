"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, UtensilsCrossed } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "Reservations", href: "/reservations" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed w-full z-50 transition-all duration-300 ease-in-out",
        scrolled
          ? "bg-savore-charcoal/95 backdrop-blur-sm py-4 shadow-lg border-b border-savore-gold/20"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 rounded-full border border-savore-gold/50 group-hover:bg-savore-gold/10 transition-colors">
            <UtensilsCrossed className="w-6 h-6 text-savore-gold" />
          </div>
          <span className="text-2xl font-serif font-bold text-savore-off-white tracking-wide">
            Savoré
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-savore-off-white/80 hover:text-savore-gold transition-colors font-sans text-sm tracking-widest uppercase"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/reservations"
            className="px-6 py-2 bg-savore-gold text-savore-charcoal font-bold text-sm tracking-wide uppercase hover:bg-savore-gold/90 transition-colors rounded-sm"
          >
            Book Table
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-savore-off-white p-2 hover:text-savore-gold transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-savore-charcoal border-t border-savore-gold/20 shadow-xl md:hidden"
          >
            <div className="flex flex-col py-8 px-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-savore-off-white hover:text-savore-gold transition-colors font-serif text-xl border-b border-white/5 pb-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/reservations"
                className="mt-4 w-full text-center px-6 py-3 bg-savore-gold text-savore-charcoal font-bold uppercase tracking-wide hover:bg-savore-gold/90 transition-colors rounded-sm"
                onClick={() => setIsOpen(false)}
              >
                Book a Table
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
