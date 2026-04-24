"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { submitToWebhook } from "@/lib/webhook";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    interest: "Consulting Foundations",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="pt-[68px]">
      {/* ===== HERO ===== */}
      <section className="py-24 bg-white overflow-hidden relative border-b border-black/5">
        <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center lg:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="section-eyebrow">Get in Touch</span>
            <h1 className="font-serif text-plum-deep text-4xl md:text-6xl leading-tight mb-8">
              Ready to Build Your Consulting Practice?
            </h1>
            <p className="text-gray-bcs-500 text-lg md:text-xl leading-relaxed font-light">
              Book a call, ask a question, or apply for one of our programs. Whether you’re exploring consulting for the first time or scaling an existing practice, we’re here to help. We respond to all inquiries within 24 business hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== FORM + CONTACT PANEL ===== */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-20">
            
            {/* Left: Inquiry Form or Success State */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-3/5 min-h-[500px]"
            >
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.div 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h2 className="font-serif text-3xl text-plum-deep mb-10">Send Us a Message</h2>
                    <form 
                      onSubmit={async (e) => {
                        e.preventDefault();
                        setLoading(true);
                        const success = await submitToWebhook({
                          ...formData,
                          source: "BCS",
                          tag: "BCS Contact",
                          type: "contact",
                          formName: "Standard Inquiry",
                        });
                        if (success) {
                          setSubmitted(true);
                        }
                        setLoading(false);
                      }} 
                      className="space-y-6"
                    >
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="text-[10px] font-black uppercase tracking-widest text-gray-bcs-300 mb-2 block ml-1">First Name</label>
                          <input 
                            type="text" 
                            name="fullName"
                            placeholder="Your First Name" 
                            value={formData.fullName}
                            onChange={handleChange}
                            className="w-full bg-cream border border-black/5 rounded-xl px-6 py-4 outline-none focus:border-gold transition-colors text-plum-deep"
                            required
                            disabled={loading}
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-black uppercase tracking-widest text-gray-bcs-300 mb-2 block ml-1">Email Address</label>
                          <input 
                            type="email" 
                            name="email"
                            placeholder="you@email.com" 
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full bg-cream border border-black/10 rounded-xl px-6 py-4 outline-none focus:border-gold transition-colors text-plum-deep"
                            required
                            disabled={loading}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-bcs-300 mb-2 block ml-1">Phone (Optional)</label>
                        <input 
                          type="tel" 
                          name="phone"
                          placeholder="+1 (555) 000-0000" 
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-cream border border-black/10 rounded-xl px-6 py-4 outline-none focus:border-gold transition-colors text-plum-deep"
                          disabled={loading}
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-bcs-300 mb-2 block ml-1">I’m Interested In</label>
                        <select 
                          name="interest"
                          value={formData.interest}
                          onChange={handleChange}
                          className="w-full bg-cream border border-black/10 rounded-xl px-6 py-4 outline-none focus:border-gold transition-colors text-plum-deep appearance-none"
                          disabled={loading}
                        >
                          <option>Consulting Foundations</option>
                          <option>Consulting Accelerator</option>
                          <option>Consulting Mastermind</option>
                          <option>Free Resources</option>
                          <option>Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-bcs-300 mb-2 block ml-1">Message</label>
                        <textarea 
                          rows={6} 
                          name="message"
                          placeholder="How can we help you build your practice?" 
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full bg-cream border border-black/10 rounded-xl px-6 py-4 outline-none focus:border-gold transition-colors text-plum-deep resize-none"
                          required
                          disabled={loading}
                        />
                      </div>

                      <button 
                        type="submit" 
                        disabled={loading}
                        className="btn btn-gold px-12 py-5 text-sm font-black uppercase tracking-widest shadow-2xl disabled:opacity-50"
                      >
                        {loading ? "Sending..." : "Send Message"}
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col justify-center h-full text-center lg:text-left"
                  >
                    <div className="text-6xl mb-8">📬</div>
                    <h3 className="font-serif text-4xl text-plum-deep mb-6">Thank you for reaching out.</h3>
                    <p className="text-gray-bcs-500 text-xl leading-relaxed mb-10 font-light">
                      Our team will respond within 24 hours. In the meantime, start with our free masterclass and learn the consulting system used by hundreds of professionals worldwide.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6">
                      <Link href="/free-training" className="btn btn-dark px-10 py-5 text-sm font-black uppercase tracking-widest">
                        Start Free Masterclass →
                      </Link>
                      <button 
                        onClick={() => setSubmitted(false)}
                        className="text-[10px] font-black uppercase tracking-widest text-gray-bcs-300 hover:text-plum-deep transition-colors"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Right: Direct Contact */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-2/5"
            >
              <div className="bg-plum-deep p-12 rounded-3xl border border-white/5 text-white sticky top-32 shadow-2xl">
                <h3 className="font-serif text-2xl mb-10">Direct Contact</h3>
                
                <div className="space-y-8">
                  <div className="group">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gold mb-2 block">General Support</span>
                    <a href="mailto:support@businessconsultingschool.com" className="text-white/60 hover:text-white transition-colors text-lg break-all">
                      support@businessconsultingschool.com
                    </a>
                  </div>
                  
                  <div className="group">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gold mb-2 block">Admissions — Canada</span>
                    <a href="tel:+15873288469" className="text-white/60 hover:text-white transition-colors text-lg">
                      +1-587-328-8469
                    </a>
                  </div>

                  <div className="group">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gold mb-2 block">Admissions — Nigeria</span>
                    <a href="tel:+2349085515969" className="text-white/60 hover:text-white transition-colors text-lg">
                      +234-908-551-5969
                    </a>
                  </div>

                  <div className="group">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gold mb-2 block">WhatsApp Support</span>
                    <a href="https://wa.me/message/3AIHXB6TNAJ7L1" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors text-lg">
                      wa.me/message/3AIHXB6TNAJ7L1
                    </a>
                  </div>
                </div>

                <div className="mt-12 pt-12 border-t border-white/10">
                  <div className="bg-emerald-bg p-4 border border-emerald/20 rounded-xl">
                    <p className="text-emerald text-xs font-bold flex items-center gap-3">
                      <span className="text-xl">⚡</span> We respond within 24 business hours
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== STRATEGY CALL SECTION ===== */}
      <section className="py-24 bg-cream border-t border-black/5">
        <div className="container mx-auto px-6 max-w-7xl text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-12">
          <motion.div {...fadeUp} className="max-w-2xl">
            <h2 className="font-serif text-4xl text-plum-deep mb-6">Book a Free Strategy Call</h2>
            <p className="text-gray-bcs-500 text-lg leading-relaxed">
              Not sure which program is right for you? Book a free 15-minute call. We’ll assess your experience and goals and point you in the right direction. No pressure. No obligation.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="shrink-0"
          >
            <a href="https://link.enyconsulting.ca/widget/bookings/enrollment-specialist-call" target="_blank" rel="noopener noreferrer" className="btn btn-dark px-12 py-5 text-sm font-black uppercase tracking-widest group shadow-xl hover:shadow-2xl">
              Book Your Free Call <span className="inline-block group-hover:translate-x-2 transition-transform ml-2">→</span>
            </a>
            <p className="text-[10px] text-gray-bcs-300 font-bold uppercase tracking-widest mt-6 text-center">Auto-sends prep questionnaire</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
