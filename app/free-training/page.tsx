"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { submitToWebhook } from "@/lib/webhook";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const discovers = [
  "Why consulting is the highest-ROI career move for experienced professionals",
  "The 5 fatal mistakes new consultants make (and how to avoid every one)",
  "How to price your consulting services so clients say yes immediately",
  "The proposal framework that has won $25M+ in consulting contracts",
  "Real case studies of professionals who transitioned from salary to consulting revenue",
];

export default function FreeTrainingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="pt-[68px]">
      {/* ===== HERO WITH FORM ===== */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-plum-deep via-plum to-black overflow-hidden py-20">
        <div className="diagonal-pattern opacity-[0.03]" />
        
        {/* Decorative Glow */}
        <div className="absolute -top-[20%] -right-[5%] w-[50vw] h-[50vw] bg-radial from-gold/10 to-transparent pointer-events-none" />

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Left Column: Content */}
            <div className="lg:w-1/2 text-center lg:text-left">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="hero-eyebrow mb-6 mx-auto lg:mx-0"
              >
                Free Masterclass • Instant Access
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="display-h1 text-white mb-8"
              >
                How to Land Your First <br />
                <span className="italic text-gold italic">Six-Figure Consulting Contract</span> <br />
                in 90 Days
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-white/60 text-lg md:text-xl leading-relaxed font-light mb-10 max-w-xl mx-auto lg:mx-0"
              >
                Learn the exact system Eno Eka used to go from new immigrant to six-figure consultant — and has since taught to hundreds of professionals worldwide. No cold calling. No begging for referrals. Just a system that works.
              </motion.p>
            </div>

            {/* Right Column: Opt-in Form or Success State */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:w-1/2 w-full max-w-[500px]"
            >
              <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-2xl p-10 shadow-2xl relative overflow-hidden min-h-[500px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  {!submitted ? (
                    <motion.div 
                      key="form"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <h3 className="font-serif text-2xl text-white mb-2 text-center">Register for Free Instant Access</h3>
                      <p className="text-white/40 text-sm mb-8 text-center">Watch immediately. No fluff. Just the consulting launch system.</p>
                      
                      <form 
                        onSubmit={async (e) => {
                          e.preventDefault();
                          setLoading(true);
                          const success = await submitToWebhook({
                            ...formData,
                            source: "BCS",
                            tag: "BCS Free Masterclass",
                            type: "free masterclass",
                            formName: "Masterclass Registration",
                          });
                          if (success) {
                            setSubmitted(true);
                          }
                          setLoading(false);
                        }} 
                        className="space-y-4"
                      >
                        <input 
                          type="text" 
                          name="fullName"
                          placeholder="Your full name" 
                          value={formData.fullName}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-5 py-4 text-white placeholder:text-white/20 outline-none focus:border-gold/50 transition-all font-sans"
                          required
                          disabled={loading}
                        />
                        <input 
                          type="email" 
                          name="email"
                          placeholder="Your best email" 
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-5 py-4 text-white placeholder:text-white/20 outline-none focus:border-gold/50 transition-all font-sans"
                          required
                          disabled={loading}
                        />
                        <input 
                          type="tel" 
                          name="phone"
                          placeholder="WhatsApp number preferred" 
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-5 py-4 text-white placeholder:text-white/20 outline-none focus:border-gold/50 transition-all font-sans"
                          required
                          disabled={loading}
                        />
                        <button 
                          type="submit" 
                          disabled={loading}
                          className="btn btn-gold w-full justify-center py-5 text-sm font-black uppercase tracking-widest mt-4 disabled:opacity-50"
                        >
                          {loading ? "Registering..." : "Get Free Access Now"}
                        </button>
                      </form>
                      <p className="text-[10px] text-white/20 mt-6 text-center uppercase tracking-widest font-bold">
                        🔒 Free. Instant access. No credit card required.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center"
                    >
                      <div className="text-5xl mb-6">🎯</div>
                      <h3 className="font-serif text-3xl text-white mb-4">You&rsquo;re in!</h3>
                      <p className="text-gold text-lg mb-6 font-bold uppercase tracking-widest">Check your email for instant access.</p>
                      <div className="bg-white/5 rounded-xl p-6 text-left border border-white/5">
                        <p className="text-white/40 text-[10px] uppercase tracking-widest font-black mb-4">While you wait, here&rsquo;s what you&rsquo;ll discover:</p>
                        <ul className="space-y-4">
                          {discovers.slice(0, 3).map((item, id) => (
                            <li key={id} className="flex gap-3 text-white/70 text-sm leading-relaxed">
                              <span className="text-gold font-bold">✓</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Link href="/programs" className="text-white/30 hover:text-white text-[10px] uppercase font-bold tracking-[0.2em] mt-10 inline-block transition-colors">
                        Explore Full Programs While You Wait →
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== MEET YOUR INSTRUCTOR ===== */}
      <section className="py-24 bg-plum-deep text-white overflow-hidden relative">
        <div className="diagonal-pattern opacity-[0.05]" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/3 w-full max-w-[400px]"
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border-2 border-gold/30 shadow-2xl group">
                <Image 
                  src="/Eno Black n white1.png" 
                  alt="Eno Eka"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum-deep via-transparent to-transparent opacity-60" />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-2/3"
            >
              <span className="section-eyebrow-gold uppercase tracking-[0.2rem] text-[10px] font-black">Your Instructor</span>
              <h2 className="font-serif text-3xl md:text-5xl mt-4 mb-8 leading-tight">
                Built by a Consultant Who’s Done It, Not Read About It
              </h2>
              <div className="space-y-6 text-white/70 text-lg leading-relaxed font-light max-w-3xl">
                <p>
                  Eno Eka landed her first six-figure consulting contract within months of arriving in Canada as a new immigrant — with no local connections, no registered business, and no playbook to follow.
                </p>
                <p>
                  She built that initial contract into a multi-seven-figure empire, led $6B+ digital transformations, and has been featured in Forbes as one of Canada’s Top 100 Most Powerful Women.
                </p>
                <p className="font-serif text-2xl text-gold italic pt-4">
                  "I don't teach theory. I teach the exact system I use every day to land high-value contracts and build recurring revenue."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== WHAT YOU'LL DISCOVER ===== */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row items-start gap-16">
            <motion.div {...fadeUp} className="md:w-1/3 text-center md:text-left">
              <span className="section-eyebrow">The Masterclass</span>
              <h2 className="section-title text-gray-bcs-800">What You’ll Discover</h2>
              <div className="h-1 w-20 bg-gold mt-6 mx-auto md:mx-0" />
            </motion.div>

            <div className="md:w-2/3">
              <div className="space-y-8">
                {discovers.map((item, id) => (
                  <motion.div 
                    key={id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: id * 0.1 }}
                    className="flex gap-6 group"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-plum-deep flex items-center justify-center text-gold font-serif text-xl font-bold group-hover:bg-gold group-hover:text-plum-deep transition-colors duration-500 shadow-lg">
                      {id + 1}
                    </div>
                    <div>
                      <p className="text-gray-bcs-500 text-lg md:text-xl leading-relaxed">
                        {item}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER CTA ===== */}
      <section className="py-24 bg-cream border-t border-black/5">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <motion.div {...fadeUp}>
            <h2 className="font-serif text-3xl md:text-5xl text-plum-deep mb-8">Ready to explore the full program?</h2>
            <p className="text-gray-bcs-500 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
              The free training is the first step. See how the full Consulting Foundations and Accelerator programs take you further.
            </p>
            <Link href="/programs" className="btn btn-dark px-10 py-5 group shadow-xl hover:shadow-2xl">
              View All Programs <span className="inline-block group-hover:translate-x-2 transition-transform ml-2">→</span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
