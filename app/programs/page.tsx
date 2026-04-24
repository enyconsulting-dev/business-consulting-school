"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const foundationItems = [
  "Complete consulting methodology — the ENY Framework for structuring and delivering engagements",
  "Niche definition and market positioning — find the intersection of your expertise, market demand, and premium pricing",
  "Offer creation and pricing strategy — build consulting packages that command $5K–$50K+ per engagement",
  "Proposal writing mastery — the 8-section proposal template used to win $25M+ in contracts",
  "Client acquisition fundamentals — LinkedIn strategy, referral systems, discovery calls that convert",
  "100 Consulting Models framework — 100 proven frameworks across 8 categories you can deploy immediately",
  "Contract negotiation scripts — 8 scripts for anchoring rates, handling objections, closing deals",
  "8 weekly group coaching sessions with working consultants",
  "Templates library: proposals, SOWs, invoices, engagement letters, rate cards",
  "6-month community access and post-program support",
];

const acceleratorItems = [
  "Complete business setup — legal entity formation, branding, website, business banking, contracts",
  "Client acquisition frameworks and sales funnels — inbound and outbound systems that generate consistent leads",
  "Contract negotiation mastery — advanced training with live role-play and deal review",
  "Personal brand development — LinkedIn optimization, content strategy, thought leadership positioning",
  "Financial management for consultants — pricing models, cash flow management, tax optimization, invoicing",
  "Done-with-you business launch — we help you launch your practice with live support",
  "12 bi-weekly 1:1 coaching sessions with Eno or senior consulting coaches",
  "12-month premium support and community access",
];

const mastermindItems = [
  "Monthly group strategy calls with Eno and senior consultants",
  "Quarterly pipeline audits — review your deals, refine your approach, close more",
  "Deal review sessions — bring your live proposals and we help you close them",
  "Guest expert sessions — lawyers, accountants, marketing specialists, and successful consultants",
  "Annual in-person retreat — 2-day intensive with mastermind members and guest speakers",
  "Priority referral network — qualified leads shared among mastermind members",
  "Private community with direct access to peers building consulting practices",
];

export default function ProgramsPage() {
  return (
    <div className="pt-[68px]">
      {/* ===== HERO ===== */}
      <section className="relative py-20 bg-gradient-to-br from-plum-deep to-plum overflow-hidden">
        <div className="diagonal-pattern opacity-[0.03]" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="section-eyebrow-gold">Our Programs</span>
            <h1 className="font-serif text-white text-4xl md:text-6xl leading-tight mb-6">
              Choose Your Consulting Track
            </h1>
            <p className="text-white/60 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-light">
              Three programs. Three levels of depth and support. One proven system. Choose the track that matches where you are and how fast you want to move.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== PROGRAMS GRID ===== */}
      <section className="py-24 bg-plum-deep text-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Program 1: Foundation */}
            <motion.div {...fadeUp} className="prog-card c-foundation flex flex-col h-full bg-plum/60 border border-white/10 rounded-2xl overflow-hidden group hover:border-orchid/40 transition-all">
              <div className="p-10 border-b border-white/5">
                <div className="text-orchid-lt text-[10px] font-bold uppercase tracking-[0.2em] mb-3">Foundation — 6 Weeks</div>
                <h3 className="font-serif text-2xl text-white mb-6">Consulting Foundations Program</h3>
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-white text-4xl font-serif font-bold">$2,997</span>
                  <span className="text-white/30 text-sm line-through">$4,997</span>
                </div>
                <p className="text-white/40 text-xs font-medium uppercase tracking-widest mb-2">Total Value: $12,000+</p>
                <div className="inline-block bg-white/5 px-3 py-1 rounded text-[10px] text-white/50 border border-white/10 uppercase tracking-widest">30 per cohort</div>
              </div>
              <div className="p-10 flex-grow">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-6">Full Curriculum</h4>
                <ul className="space-y-4 mb-10">
                  {foundationItems.map((item, id) => (
                    <li key={id} className="flex gap-4 text-white/60 text-sm leading-relaxed">
                      <span className="text-emerald shrink-0 mt-1 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-10 pt-0 mt-auto">
                <Link href="/contact" className="btn btn-orchid w-full justify-center py-5 font-bold text-sm tracking-widest uppercase mb-6 shadow-xl shadow-orchid/20">
                  Enroll Now — 30 Spots
                </Link>
                <div className="space-y-2">
                  <div className="flex justify-between text-[11px] text-white/40 border-b border-white/5 pb-2"><span>Pay in full</span> <span className="font-bold text-white">$2,997</span></div>
                  <div className="flex justify-between text-[11px] text-white/40 border-b border-white/5 pb-2"><span>3 payments of</span> <span className="font-bold text-white">$1,100</span></div>
                  <div className="flex justify-between text-[11px] text-white/40"><span>6 payments of</span> <span className="font-bold text-white">$550</span></div>
                </div>
              </div>
            </motion.div>

            {/* Program 2: Accelerator */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="prog-card c-accelerator flex flex-col h-full bg-plum/80 border-2 border-gold rounded-2xl overflow-hidden relative lg:-mt-10 lg:mb-10 shadow-2xl shadow-gold/10"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-gold text-plum-deep text-[10px] font-black px-6 py-1.5 rounded-b-xl uppercase tracking-widest">Most Popular</div>
              
              <div className="p-10 pt-14 border-b border-white/10">
                <div className="text-gold text-[10px] font-bold uppercase tracking-[0.2em] mb-3 text-center lg:text-left">Accelerator — 12 Weeks (MOST POPULAR)</div>
                <h3 className="font-serif text-3xl text-white mb-6 text-center lg:text-left">Consulting Business Accelerator</h3>
                <div className="flex items-baseline gap-4 mb-6 justify-center lg:justify-start">
                  <span className="text-gold text-5xl font-serif font-bold">$4,997</span>
                  <span className="text-white/20 text-lg line-through">$9,997</span>
                </div>
                <p className="text-gold/40 text-[11px] font-bold uppercase tracking-widest mb-4">Total Value: $30,000+</p>
                <div className="inline-block bg-gold/10 px-4 py-1.5 rounded text-[11px] text-gold border border-gold/20 uppercase tracking-widest">15 per cohort</div>
              </div>
              
              <div className="p-10 flex-grow">
                <div className="bg-emerald-bg p-4 border border-emerald/20 rounded-xl mb-8">
                  <p className="text-xs text-emerald font-bold leading-tight flex items-center gap-3">
                    <span className="text-xl">🎯</span> Graduation Goal: Launch consulting practice + achieve first $10K initial consulting revenue
                  </p>
                </div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-6">Everything in Foundations PLUS:</h4>
                <ul className="space-y-4 mb-10">
                  {acceleratorItems.map((item, id) => (
                    <li key={id} className="flex gap-4 text-white/80 text-sm leading-relaxed">
                      <span className="text-gold shrink-0 mt-1 font-bold italic">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="p-10 pt-0 mt-auto">
                <Link href="/contact" className="btn btn-gold w-full justify-center py-6 font-black text-sm tracking-[0.2em] uppercase mb-8 shadow-2xl shadow-gold/20 scale-105">
                  Apply Now — 15 Spots
                </Link>
                <p className="text-[10px] text-white/30 text-center mb-6 uppercase tracking-widest">Application-based. Enrollment call within 24 hours.</p>
                <div className="space-y-3 bg-white/5 rounded-xl p-6">
                  <div className="flex justify-between text-xs text-white/50 border-white/5 pb-2"><span>Pay in full</span> <span className="font-bold text-white">$4,997</span></div>
                  <div className="flex justify-between text-xs text-white/50 border-white/5 pb-2"><span>5 payments of</span> <span className="font-bold text-white">$1,100</span></div>
                  <div className="flex justify-between text-xs text-white/50"><span>10 payments of</span> <span className="font-bold text-white">$550</span></div>
                </div>
              </div>
            </motion.div>

            {/* Program 3: Mastermind */}
            <motion.div {...fadeUp} className="prog-card c-mastermind flex flex-col h-full bg-black/60 border border-white/10 rounded-2xl overflow-hidden hover:border-gold/30 transition-all">
              <div className="p-10 border-b border-white/5">
                <div className="text-gold-lt text-[10px] font-bold uppercase tracking-[0.2em] mb-3">Mastermind — Ongoing Monthly</div>
                <h3 className="font-serif text-2xl text-white mb-6">Consulting Mastermind</h3>
                <div className="flex items-baseline gap-2 mb-8">
                  <span className="text-white text-4xl font-serif font-bold">$997</span>
                  <span className="text-white/30 text-base">/monthly</span>
                </div>
                <div className="inline-block bg-white/5 px-3 py-1 rounded text-[10px] text-white/50 border border-white/10 uppercase tracking-widest">Requires Accelerator graduation</div>
              </div>
              <div className="p-10 flex-grow">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-6">Mastermind Access</h4>
                <ul className="space-y-5 mb-10">
                  {mastermindItems.map((item, id) => (
                    <li key={id} className="flex gap-4 text-white/50 text-sm leading-relaxed">
                      <span className="text-gold-lt shrink-0 mt-1 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-10 pt-0 mt-auto text-center">
                <Link href="/contact" className="btn btn-outline border-white/20 w-full justify-center py-5 font-bold text-sm tracking-widest uppercase hover:bg-white hover:text-black">
                  Apply to the Mastermind
                </Link>
                <p className="text-[10px] text-white/20 mt-6 tracking-widest uppercase">Ongoing Strategy & Referrals</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== NOT SURE? SECTION ===== */}
      <section className="py-24 bg-cream border-t border-black/5">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <motion.div {...fadeUp} className="space-y-8">
            <h2 className="font-serif text-3xl md:text-5xl text-plum-deep leading-tight">
              Not Sure Which Program Is Right?
            </h2>
            <p className="text-gray-bcs-500 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-light">
              Book a free 15-minute strategy call with our team. We’ll assess your experience, goals, and timeline, and recommend the program that gives you the fastest path to consulting revenue. No pressure. No obligation.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="https://link.enyconsulting.ca/widget/bookings/enrollment-specialist-call" target="_blank" rel="noopener noreferrer" className="btn btn-gold px-10 py-5 group shadow-2xl">
                Book a Free Strategy Call <span className="inline-block group-hover:translate-x-2 transition-transform ml-2">→</span>
              </a>
              <p className="text-gray-bcs-300 text-xs font-bold uppercase tracking-widest">Enrollment lines open</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
