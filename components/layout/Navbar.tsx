"use client";

import { useState, useEffect } from "react";
import { Phone, Menu, X, Leaf, MessageCircle } from "lucide-react";
import { NavLink } from "@/lib/types";
import { buildWhatsAppLink, buildCallLink } from "@/lib/utils";

interface NavbarProps {
  productName: string;
  navLinks: NavLink[];
  phone: string;
  phoneDisplay: string;
}

export default function Navbar({
  productName,
  navLinks,
  phone,
  phoneDisplay,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const whatsappLink = buildWhatsAppLink(
    phone,
    `Hi! I want to know more about ${productName}.`
  );
  const callLink = buildCallLink(phone);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm shadow-forest-200/50 border-b border-forest-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-forest-600 rounded-full flex items-center justify-center group-hover:bg-forest-700 transition-colors">
              <Leaf size={16} className="text-white" />
            </div>
            <span className="font-display text-xl font-semibold text-forest-800 tracking-wide">
              {productName}
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-forest-700 hover:text-forest-900 transition-colors relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[2px] after:bg-forest-500 after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Group */}
          <div className="hidden md:flex items-center gap-2">
            <p className="text-xs text-forest-600 font-medium mr-1">Talk to our Expert</p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-semibold px-3 py-2 rounded-full transition-all hover:scale-105 active:scale-95"
            >
              <MessageCircle size={14} />
              WhatsApp
            </a>
            <a
              href={callLink}
              className="flex items-center gap-1.5 bg-forest-600 hover:bg-forest-700 text-white text-xs font-semibold px-3 py-2 rounded-full transition-all hover:scale-105 active:scale-95"
            >
              <Phone size={14} />
              {phoneDisplay}
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-forest-700 hover:text-forest-900 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-[400px]" : "max-h-0"
        }`}
      >
        <div className="bg-white/98 backdrop-blur-md border-t border-forest-100 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium text-forest-700 hover:text-forest-900 py-2 border-b border-forest-50 last:border-0 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-2 pt-2">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 bg-green-500 text-white text-sm font-semibold px-3 py-2.5 rounded-full"
            >
              <MessageCircle size={15} />
              WhatsApp
            </a>
            <a
              href={callLink}
              className="flex-1 flex items-center justify-center gap-1.5 bg-forest-600 text-white text-sm font-semibold px-3 py-2.5 rounded-full"
            >
              <Phone size={15} />
              Call Us
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
