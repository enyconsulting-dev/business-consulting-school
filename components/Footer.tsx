"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="bg-plum-deep text-white/50 pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Column 1 — Brand */}
          <div className="col-span-1 lg:col-span-1">
            <Link href="/" className="font-serif font-bold text-white text-xl mb-6 block">
              Business <span className="text-gold">Consulting</span> School
            </Link>
            <p className="text-sm leading-relaxed mb-4 max-w-xs">
              Teaching experienced professionals how to build profitable consulting practices. A brand of ENY Consulting Inc.
            </p>
            <div className="flex gap-4 mt-8">
              {/* Social icons could go here, but spec doesn't specify them. Keeping it clean. */}
            </div>
          </div>

          {/* Column 2 — Programs */}
          <div>
            <h4 className="text-gray-bcs-300 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">Programs</h4>
            <ul className="space-y-4">
              <li><Link href="/programs" className="text-sm hover:text-gold transition-colors">Consulting Foundations</Link></li>
              <li><Link href="/programs" className="text-sm hover:text-gold transition-colors">Consulting Accelerator</Link></li>
              <li><Link href="/programs" className="text-sm hover:text-gold transition-colors">Consulting Mastermind</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-gold transition-colors">Corporate Consulting</Link></li>
            </ul>
          </div>

          {/* Column 3 — Resources */}
          <div>
            <h4 className="text-gray-bcs-300 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">Resources</h4>
            <ul className="space-y-4">
              <li><Link href="/free-training" className="text-sm hover:text-gold transition-colors">Free Masterclass</Link></li>
              <li><Link href="/resources" className="text-sm hover:text-gold transition-colors">100 Consulting Models</Link></li>
              <li><Link href="/resources" className="text-sm hover:text-gold transition-colors">Proposal Template</Link></li>
              <li><Link href="/resources" className="text-sm hover:text-gold transition-colors">Negotiation Scripts</Link></li>
              <li><Link href="/resources" className="text-sm hover:text-gold transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h4 className="text-gray-bcs-300 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a href="mailto:support@businessconsultingschool.com" className="text-sm hover:text-gold transition-colors block break-words">
                  support@businessconsultingschool.com
                </a>
              </li>
              <li><a href="tel:+15873288469" className="text-sm hover:text-gold transition-colors">+1-587-328-8469</a></li>
              <li><a href="tel:+2349085515969" className="text-sm hover:text-gold transition-colors">+234-908-551-5969</a></li>
              <li><a href="https://wa.me/message/3AIHXB6TNAJ7L1" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-gold transition-colors">WhatsApp</a></li>
              <li><Link href="/contact" className="text-sm hover:text-gold transition-colors font-bold text-white/80 border-b border-gold/30 pb-0.5">Book a Call</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-medium tracking-wider">
          <div className="text-center md:text-left">
            © 2026 Business Consulting School. A brand of ENY Consulting Inc.
          </div>
          <div className="flex gap-8 uppercase">
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
            <Link href="#" className="hover:text-white transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
