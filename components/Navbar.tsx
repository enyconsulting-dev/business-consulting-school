"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Free Training", href: "/free-training" },
  { label: "Programs", href: "/programs" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[1000] h-[68px] flex items-center justify-between px-6 md:px-10 bg-plum-deep/97 backdrop-blur-xl border-b border-white/5">
        
        {/* Logo */}
        <Link href="/" className="font-serif font-bold text-white text-lg tracking-tight shrink-0">
          Business <span className="text-gold">Consulting</span> School
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className="font-sans text-[11px] font-bold uppercase tracking-widest text-white/50 hover:text-gold transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
          <Link 
            href="/programs" 
            className="btn btn-gold px-6 py-2.5 text-[11px] font-black uppercase tracking-widest"
          >
            Apply Now
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button 
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white text-2xl p-2 outline-none"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <span>✕</span> : <span>☰</span>}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-[68px] left-0 right-0 bottom-0 z-[999] bg-plum-deep flex flex-col p-10 border-t border-white/5"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-serif text-2xl text-white/70 hover:text-white py-4 border-b border-white/5 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link 
                href="/programs" 
                onClick={() => setMobileOpen(false)}
                className="btn btn-gold w-full justify-center py-5 text-sm font-black uppercase tracking-widest mt-10"
              >
                Apply Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
