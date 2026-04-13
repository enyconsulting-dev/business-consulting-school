"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const testimonials = [
  {
    quote: "I was a senior business analyst earning $120K. After the Consulting Accelerator, I launched my own practice and billed $180K in my first year — working fewer hours with more freedom than I ever had as an employee.",
    author: "Former Senior BA",
    location: "Calgary, Canada",
    result: "$180K First Year Revenue",
    program: "Accelerator",
    industry: "Tech",
    milestone: "Six-Figure Pipeline"
  },
  {
    quote: "The proposal templates and negotiation scripts alone were worth the entire investment. I landed a $45,000 consulting contract within 3 weeks of completing the program. The ROI was immediate and massive.",
    author: "Management Consultant",
    location: "Lagos, Nigeria",
    result: "$45K Contract in 3 Weeks",
    program: "Foundation",
    industry: "Finance",
    milestone: "First $10K"
  },
  {
    quote: "Coach Eno’s STORY framework completely transformed how I position myself. I went from chasing clients and underpricing my work to having qualified prospects reach out to me. My pipeline has never been stronger.",
    author: "Independent Consultant",
    location: "London, UK",
    result: "Inbound Client Pipeline Built",
    program: "Accelerator",
    industry: "HR",
    milestone: "Six-Figure Pipeline"
  },
  {
    quote: "I had 15 years of experience but no idea how to package it into consulting offers. The Accelerator gave me the system, the confidence, and the accountability. Within 6 months, I had 3 retainer clients and was earning more than my corporate salary ever paid me.",
    author: "Former Operations Director",
    location: "Atlanta, USA",
    result: "3 Retainer Clients in 6 Months",
    program: "Accelerator",
    industry: "Operations",
    milestone: "Salary Replacement"
  },
  {
    quote: "The Mastermind has been the best investment in my consulting career. Having Eno and a room full of other consultants review my deals, challenge my thinking, and share referrals has been invaluable. My revenue has doubled since joining.",
    author: "Mastermind Member",
    location: "Toronto, Canada",
    result: "Revenue Doubled in 12 Months",
    program: "Mastermind",
    industry: "Healthcare",
    milestone: "Six-Figure Pipeline"
  },
  {
    quote: "I was terrified to leave my corporate job. The Accelerator didn’t just give me skills — it gave me a business. By the time I resigned, I already had enough consulting revenue to replace my salary. That’s the definition of a smooth transition.",
    author: "Former Finance Manager",
    location: "Abuja, Nigeria",
    result: "Salary Replaced Before Resignation",
    program: "Accelerator",
    industry: "Finance",
    milestone: "Salary Replacement"
  },
  {
    quote: "I landed a contract with a Fortune 500 company within 4 months of finishing the Accelerator. The pricing strategy Eno taught me allowed me to charge 3x my previous hourly rate without any hesitation from the client.",
    author: "IT Project Lead",
    location: "Houston, USA",
    result: "3x Rate Increase",
    program: "Accelerator",
    industry: "Tech",
    milestone: "Six-Figure Pipeline"
  },
  {
    quote: "As a HR professional, I didn't think I could consult. The Foundation program showed me how to package my specialized knowledge into HR audit services that companies actually need. I've already signed my second client.",
    author: "HR Specialist",
    location: "Accra, Ghana",
    result: "First 2 Consulting Clients",
    program: "Foundation",
    industry: "HR",
    milestone: "First $10K"
  },
  {
    quote: "The value of the community in BCS is unmatched. Whenever I'm stuck on a proposal or a difficult client conversation, the mastermind group steps in with real-world advice that saves me time and money.",
    author: "Process Improvement Consultant",
    location: "Nairobi, Kenya",
    result: "$20K Project Closed",
    program: "Mastermind",
    industry: "Operations",
    milestone: "First $10K"
  },
  {
    quote: "Switching from a salary to a consulting retainer was the best decision I've ever made. I now have the freedom to travel while providing high-value advisory services to companies in the healthcare sector.",
    author: "Medical Advisor",
    location: "Berlin, Germany",
    result: "First Healthcare Retainer",
    program: "Accelerator",
    industry: "Healthcare",
    milestone: "Salary Replacement"
  }
];

const filters = {
  program: ["All", "Foundation", "Accelerator", "Mastermind"],
  industry: ["All", "Tech", "Finance", "Healthcare", "HR", "Operations"],
  milestone: ["All", "First $10K", "Six-Figure Pipeline", "Salary Replacement"]
};

export default function SuccessStoriesPage() {
  const [activeFilters, setActiveFilters] = useState({
    program: "All",
    industry: "All",
    milestone: "All"
  });

  const filteredTestimonials = testimonials.filter(t => {
    return (activeFilters.program === "All" || t.program === activeFilters.program) &&
           (activeFilters.industry === "All" || t.industry === activeFilters.industry) &&
           (activeFilters.milestone === "All" || t.milestone === activeFilters.milestone);
  });

  return (
    <div className="pt-[68px]">
      {/* ===== HERO ===== */}
      <section className="py-24 bg-white overflow-hidden relative border-b border-black/5">
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="section-eyebrow">Success Stories</span>
            <h1 className="font-serif text-plum-deep text-4xl md:text-6xl leading-tight mb-8">
              From Employee to Consultant. <br /> Real Results. Real Stories.
            </h1>
            <p className="text-gray-bcs-500 text-lg md:text-xl leading-relaxed font-light">
              These are the stories of professionals who stopped trading their expertise for a fixed salary and built consulting practices on their own terms. Use the filters below to find stories relevant to your industry or goals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== FILTERS ===== */}
      <section className="py-12 bg-cream sticky top-[68px] z-[500] border-b border-black/5 shadow-sm">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
            <div className="flex flex-wrap items-center gap-6 justify-center lg:justify-start">
              {Object.entries(filters).map(([key, options]) => (
                <div key={key} className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-bcs-300 ml-1">{key}</span>
                  <div className="bg-white p-1 rounded-xl border border-black/5 flex gap-1 shadow-sm overflow-x-auto no-scrollbar max-w-[90vw]">
                    {options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setActiveFilters(prev => ({ ...prev, [key]: opt }))}
                        className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap ${activeFilters[key as keyof typeof activeFilters] === opt ? 'bg-plum-deep text-gold shadow-lg' : 'text-gray-bcs-300 hover:text-plum-deep'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-gray-bcs-300 text-[10px] font-bold uppercase tracking-widest bg-white/50 px-4 py-3 rounded-xl border border-black/5 flex items-center gap-3">
              <span className="text-plum-deep text-lg">{filteredTestimonials.length}</span> Results Found
            </div>
          </div>
        </div>
      </section>

      {/* ===== VIDEO SECTION PLACEHOLDER ===== */}
      <section className="py-24 bg-plum-deep relative overflow-hidden">
        <div className="diagonal-pattern opacity-[0.03]" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="hero-eyebrow mb-6">Video Success Stories</span>
            <h2 className="font-serif text-white text-3xl md:text-5xl">Words from our Alumni</h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((v) => (
              <motion.div 
                key={v}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: v * 0.1 }}
                className="aspect-video bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center relative group overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-plum/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center border border-gold/40 group-hover:scale-110 group-hover:bg-gold transition-all duration-500 relative z-10">
                  <span className="text-white text-3xl ml-1">▶</span>
                </div>
                <div className="absolute bottom-6 left-6 text-left relative z-10">
                  <p className="text-white font-bold text-sm">Review from Alumni #{v}</p>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mt-1">Video Testimonial</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS GRID ===== */}
      <section className="py-24 bg-white min-h-[600px]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="stories-grid grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredTestimonials.map((t, idx) => (
                <motion.div 
                  key={t.author + idx}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="relative p-10 bg-cream rounded-3xl border border-black/5 hover:border-gold/30 hover:shadow-2xl transition-all group"
                >
                  <div className="absolute top-6 right-6">
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] bg-white px-3 py-1.5 rounded-full border border-black/5 text-gray-bcs-300">
                      {t.program}
                    </span>
                  </div>
                  
                  <div className="mb-10 relative">
                    <span className="text-7xl font-serif text-gold absolute -top-4 -left-4 opacity-10 select-none group-hover:scale-110 transition-transform duration-700">“</span>
                    <blockquote className="text-gray-bcs-500 text-lg leading-relaxed relative z-10 italic">
                      {t.quote}
                    </blockquote>
                  </div>

                  <div className="flex flex-col gap-1 mt-auto">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-plum-deep flex items-center justify-center text-gold font-serif text-xs font-bold">
                        {t.author.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-gray-bcs-800 font-bold text-sm tracking-wide">{t.author}</p>
                        <p className="text-gray-bcs-300 text-[10px] uppercase tracking-widest">{t.location}</p>
                      </div>
                    </div>
                    <div className="mt-6">
                      <div className="inline-flex items-center gap-2 bg-emerald-bg border border-emerald/20 px-3 py-1.5 rounded-lg">
                        <span className="text-emerald text-xs font-black uppercase tracking-widest">{t.result}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          {filteredTestimonials.length === 0 && (
            <div className="py-40 text-center">
              <p className="text-gray-bcs-300 text-lg">No stories match your current filters. Try resetting the filters.</p>
              <button 
                onClick={() => setActiveFilters({ program: "All", industry: "All", milestone: "All" })}
                className="mt-6 text-orchid font-bold uppercase tracking-widest text-[10px] border-b border-orchid/20 pb-1"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ===== BOTTOM CTA ===== */}
      <section className="py-32 relative overflow-hidden text-center bg-cream border-t border-black/5">
        <div className="container mx-auto px-6 max-w-4xl relative z-10 text-plum-deep">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-tight">Ready to Become Our <br /> Next Success Story?</h2>
            <p className="text-gray-bcs-300 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              The fastest path from employee to consultant starts with a system, not a hope. Join the next cohort and build your practice.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/free-training" className="btn btn-gold px-12 py-5 text-sm font-black uppercase tracking-[0.2em] shadow-2xl">
                Start Free Training
              </Link>
              <Link href="/programs" className="text-[11px] font-black uppercase tracking-[0.2em] text-plum-deep/40 hover:text-plum-deep transition-colors">
                Compare Programs →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
