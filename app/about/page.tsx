"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const ecosystemTiers = [
  {
    tier: "Tier 1",
    name: "Business Analysis School",
    body: "Break into tech. Land six-figure roles. Build your foundation.",
    url: "https://businessanalysisschool.com",
    current: false,
    cta: "Visit Business Analysis School"
  },
  {
    tier: "Tier 2",
    name: "Business Consulting School",
    body: "Package your expertise. Launch your consulting practice. Build recurring revenue. [YOU ARE HERE]",
    url: "/",
    current: true,
    cta: null
  },
  {
    tier: "Tier 3",
    name: "Thought Leadership Business School",
    body: "Monetize at the highest level. Speaking, advisory, media, authority.",
    url: "https://thoughtleadershipbusinessschool.com",
    current: false,
    cta: "Visit Thought Leadership Business School"
  }
];

export default function AboutPage() {
  return (
    <div className="pt-[68px]">
      {/* ===== HERO ===== */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <span className="section-eyebrow">About Us</span>
            <h1 className="font-serif text-plum-deep text-4xl md:text-6xl leading-tight mt-4 max-w-4xl">
              Built by a Consultant Who’s Done It, Not Read About It
            </h1>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:w-3/5 space-y-8 text-gray-bcs-500 text-lg md:text-xl leading-relaxed font-light"
            >
              <p>
                Business Consulting School is the second tier of the ENY Consulting education ecosystem — purpose-built for professionals who have already built a strong career foundation and are ready to monetize their expertise through consulting at the highest level.
              </p>
              <p>
                Where Business Analysis School teaches you how to break into tech and earn a six-figure salary, Business Consulting School teaches you how to take that expertise — or any deep professional expertise — and multiply it. Build a consulting practice that generates six figures and beyond, on your terms, with the freedom and flexibility that corporate employment can never offer.
              </p>
              <p>
                Founded by Eno Eka, who landed her first six-figure consulting contract as a brand-new immigrant to Canada. No local business registration. No network. No prior Canadian consulting experience. Just a strategy, relentless execution, and the conviction that expertise creates its own market. She built that one contract into a multi-seven-figure consulting and education empire — and every framework, template, and strategy in this program comes directly from that journey.
              </p>
              <p className="font-bold text-plum-deep">
                Business Consulting School is a brand of ENY Consulting Inc. — an award-winning global business technology and consulting firm with offices in Canada, the USA, and Nigeria.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="lg:w-2/5 w-full sticky top-32"
            >
              <div className="bg-cream p-10 rounded-2xl border border-black/5 relative group overflow-hidden">
                <div className="absolute inset-0 bg-plum/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-full aspect-[4/5] rounded-xl bg-plum-deep overflow-hidden mb-8 border border-gold/20 shadow-2xl relative group-hover:border-gold/50 transition-colors">
                    <Image 
                      src="/Eno glossy Tr.png" 
                      alt="Eno Eka"
                      fill
                      className="object-cover object-top hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <h4 className="text-gray-bcs-800 font-bold text-center mb-2">Eno Eka</h4>
                  <p className="text-gray-bcs-300 text-[10px] uppercase tracking-widest font-black text-center mb-6">Founder, ENY Group</p>
                  <p className="text-gray-bcs-500 text-sm text-center leading-relaxed italic">
                    "Expertise is the only currency that never devalues. My mission is to help you monetize yours at the highest level possible."
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== ENY ECOSYSTEM ===== */}
      <section className="py-24 bg-plum-deep text-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div {...fadeUp} className="text-center mb-20">
            <span className="section-eyebrow-gold uppercase tracking-[0.2em] text-[10px] font-black">Institutional Ecosystem</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-6">The ENY Education Ecosystem</h2>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {ecosystemTiers.map((tier, id) => (
              <motion.div 
                key={id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: id * 0.1 }}
                className={`relative p-10 rounded-2xl border flex flex-col transition-all duration-500 ${tier.current ? 'bg-plum/40 border-gold shadow-2xl shadow-gold/10' : 'bg-white/5 border-white/10 hover:border-white/30'}`}
              >
                {tier.current && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-plum-deep text-[9px] font-black px-4 py-1.5 rounded uppercase tracking-[0.1em]">
                    You Are Here
                  </div>
                )}
                
                <div className={`text-[10px] font-black uppercase tracking-widest mb-4 ${tier.current ? 'text-gold' : 'text-white/40'}`}>
                  {tier.tier}
                </div>
                
                <h3 className="font-serif text-2xl mb-6">{tier.name}</h3>
                <p className={`text-sm leading-relaxed mb-10 ${tier.current ? 'text-white/80' : 'text-white/40'}`}>
                  {tier.body}
                </p>

                {tier.cta && (
                  <div className="mt-auto">
                    <a 
                      href={tier.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50 hover:text-gold transition-colors flex items-center gap-2 group"
                    >
                      {tier.cta} <span className="text-lg group-hover:translate-x-2 transition-transform">→</span>
                    </a>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BOTTOM CTA ===== */}
      <section className="py-32 relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-plum to-orchid" />
        <div className="diagonal-pattern opacity-[0.05]" />
        
        <div className="container mx-auto px-6 max-w-4xl relative z-10 text-white">
          <motion.div {...fadeUp}>
            <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-tight">Ready to Take Your Expertise to the Marketplace?</h2>
            <p className="text-white/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              The fastest path from employee to consultant starts with a system, not a hope. Join the next cohort and build your practice.
            </p>
            <Link href="/free-training" className="btn btn-gold px-12 py-5 text-sm font-black uppercase tracking-[0.2em] shadow-2xl">
              Start Free Training
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
