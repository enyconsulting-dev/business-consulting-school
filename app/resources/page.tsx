"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { submitToWebhook } from "@/lib/webhook";

const resources = [
  {
    emoji: "🎬",
    title: "Free Masterclass: How to Land Your First Six-Figure Consulting Contract in 90 Days",
    sub: "email + phone capture",
    desc: "The exact system Eno Eka used to go from new immigrant to six-figure consultant — and has since taught to hundreds of professionals worldwide.",
    type: "Masterclass",
    featured: true
  },
  {
    emoji: "📖",
    title: "100 Proven Consulting Models (PDF)",
    sub: "100 frameworks across 8 categories with fee ranges",
    desc: "The definitive library of consulting frameworks used by the world's top firms, adapted for independent consultants.",
    type: "PDF Library",
    featured: true,
    fileName: "bcs consulting models.pdf"
  },
  {
    emoji: "📝",
    title: "Corporate Consulting Proposal Template (PDF)",
    sub: "8-section fill-in-the-blank with 3-tier pricing",
    desc: "Stop starting from scratch. Use the exact proposal structure that has won over $25M in consulting contracts.",
    type: "Template",
    featured: true,
    fileName: "BCS CONSULTING TEMPLATE.pdf"
  },
  {
    emoji: "💬",
    title: "Contract Negotiation Scripts (PDF)",
    sub: "8 complete scripts for anchoring, objections, closing",
    desc: "Handle the most common pricing objections and learn to anchor your rates for premium value without blinking.",
    type: "Guide",
    featured: false
  },
  {
    emoji: "💰",
    title: "Consulting Rate Calculator (Interactive)",
    sub: "calculate your hourly/project rate based on value delivered",
    desc: "Stop guessing your worth. Our interactive calculator helps you find the sweet spot between market rate and value-based pricing.",
    type: "Interactive Tool",
    featured: false
  },
  {
    emoji: "📘",
    title: "From Expert to Authority eBook (PDF)",
    sub: "the playbook for building a consulting brand",
    desc: "The complete playbook for positioning yourself as the go-to authority in your niche and attracting high-value clients.",
    type: "eBook",
    featured: false,
    fileName: "BCS_From_Expert_to_Authority_eBook.pdf"
  }
];

export default function ResourcesPage() {
  const [selectedResource, setSelectedResource] = useState<typeof resources[0] | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleClose = () => {
    setSelectedResource(null);
    setSubmitted(false);
    setLoading(false);
    setFormData({ fullName: "", email: "" });
  };

  return (
    <div className="pt-[68px]">
      {/* ===== HERO ===== */}
      <section className="bg-cream py-20 border-b border-black/5 overflow-hidden relative">
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="section-eyebrow">Free Resources & Downloads</span>
            <h1 className="font-serif text-plum-deep text-4xl md:text-6xl leading-tight mb-8">
              Tools for Building Your Consulting Practice
            </h1>
            <p className="text-gray-bcs-500 text-lg md:text-xl leading-relaxed font-light">
              Every resource below is designed to give you a piece of the system used by our most successful graduates. High-conversion templates, frameworks, and tools to help you land your first (or next) $10K+ client.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== RESOURCE GRID ===== */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((res, id) => (
              <motion.div 
                key={id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: id * 0.05 }}
                className={`relative bg-white p-10 rounded-2xl border transition-all duration-500 flex flex-col h-full group ${res.featured ? 'border-gold shadow-xl shadow-gold/5' : 'border-black/10 hover:border-gold/30 hover:shadow-2xl'}`}
              >
                {res.featured && (
                  <div className="absolute top-4 right-4 bg-gold text-plum-deep text-[9px] font-black px-3 py-1 rounded uppercase tracking-[0.1em] shadow-lg">
                    Highest Converting
                  </div>
                )}
                
                <div className="text-5xl mb-8 group-hover:scale-110 transition-transform duration-500 inline-block origin-left">{res.emoji}</div>
                
                <div className="flex-grow">
                  <div className="text-orchid text-[10px] uppercase font-bold tracking-widest mb-3">{res.type}</div>
                  <h3 className="text-plum-deep font-bold text-xl mb-4 group-hover:text-orchid transition-colors duration-300 leading-tight">
                    {res.title}
                  </h3>
                  <p className="text-gray-bcs-300 text-xs italic mb-6 leading-relaxed">
                    {res.sub}
                  </p>
                  <p className="text-gray-bcs-500 text-sm leading-relaxed mb-10">
                    {res.desc}
                  </p>
                </div>

                <div className="mt-auto">
                  {res.emoji === "🎬" ? (
                    <Link href="/free-training" className="btn btn-gold w-full justify-center py-4 text-xs font-black uppercase tracking-widest">
                      Watch Masterclass Now →
                    </Link>
                  ) : (
                    <button 
                      onClick={() => setSelectedResource(res)}
                      className="btn btn-dark w-full justify-center py-4 text-xs font-black uppercase tracking-widest group/btn"
                    >
                      Download {res.type} <span className="inline-block translate-x-1 group-hover/btn:translate-x-2 transition-transform ml-2">→</span>
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BOTTOM CTA ===== */}
      <section className="py-24 bg-plum-deep text-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-5xl mb-8">Ready for the Full System?</h2>
            <p className="text-white/50 text-lg mb-12 leading-relaxed">
              These resources give you the tools. Our programs give you the training, the coaching, and the community to turn those tools into a multi-six-figure consulting business.
            </p>
            <Link href="/programs" className="btn btn-gold px-12 py-5 text-sm font-black uppercase tracking-[0.2em] shadow-2xl">
              Explore All Programs
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== GATED MODAL ===== */}
      <AnimatePresence>
        {selectedResource && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="absolute inset-0 bg-plum-deep/90 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <button 
                onClick={handleClose}
                className="absolute top-4 right-4 text-gray-bcs-300 hover:text-plum-deep transition-colors text-xl"
              >
                ✕
              </button>
              
              <div className="bg-cream p-12 text-center border-b border-black/5">
                <div className="text-6xl mb-6">{selectedResource.emoji}</div>
                <h3 className="font-serif text-2xl text-plum-deep mb-2">{submitted ? "Check Your Inbox" : "Instant Access"}</h3>
                <p className="text-gray-bcs-500 text-sm italic">{selectedResource.title}</p>
              </div>
              
              <div className="p-12">
                <AnimatePresence mode="wait">
                  {!submitted ? (
                    <motion.div 
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <p className="text-gray-bcs-800 text-center font-bold mb-8">Enter your best email to receive your download link immediately.</p>
                      <form 
                        onSubmit={async (e) => {
                          e.preventDefault();
                          if (!selectedResource) return;
                          setLoading(true);
                          const success = await submitToWebhook({
                            ...formData,
                            resourceTitle: selectedResource.title,
                            resourceType: selectedResource.type,
                            source: "BCS",
                            tag: "BCS Resource",
                            type: "resource",
                            formName: "Lead Magnet Download",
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
                          placeholder="Your Full Name" 
                          value={formData.fullName}
                          onChange={handleChange}
                          className="w-full bg-cream border border-black/10 rounded-xl px-6 py-4 outline-none focus:border-gold transition-colors text-plum-deep font-sans"
                          required
                          disabled={loading}
                        />
                        <input 
                          type="email" 
                          name="email"
                          placeholder="Your Best Email Address" 
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-cream border border-black/10 rounded-xl px-6 py-4 outline-none focus:border-gold transition-colors text-plum-deep font-sans"
                          required
                          disabled={loading}
                        />
                        <button 
                          type="submit"
                          disabled={loading}
                          className="btn btn-gold w-full justify-center py-5 uppercase font-black tracking-widest mt-4 disabled:opacity-50"
                        >
                          {loading ? "Sending..." : `Send My ${selectedResource.type}`}
                        </button>
                      </form>
                      <p className="text-[10px] text-gray-bcs-300 text-center mt-6 uppercase tracking-widest font-bold">
                        🔒 We respect your privacy. No spam. Instant access.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center"
                    >
                      <div className="text-5xl mb-6">✅</div>
                      <h4 className="font-serif text-xl text-plum-deep mb-4">Your download is on its way.</h4>
                      <p className="text-gray-bcs-500 text-sm leading-relaxed mb-10 font-bold italic">Check your inbox. While you wait, see how our graduates have built profitable consulting practices:</p>
                      
                      {selectedResource.fileName && (
                        <a href={`/${selectedResource.fileName}`} download className="btn btn-gold w-full justify-center py-4 text-xs font-black uppercase tracking-widest mb-4">
                          Download {selectedResource.type} Now →
                        </a>
                      )}
                      
                      <Link href="/success-stories" onClick={handleClose} className="btn btn-dark w-full justify-center py-4 text-xs font-black uppercase tracking-widest">
                        See Success Stories →
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
