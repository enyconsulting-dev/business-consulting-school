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

const pillars = [
  {
    num: "1",
    title: "Position",
    body: "Define your niche, craft your unique value proposition, and become the obvious choice in your space. Stop competing on price. Start competing on authority, expertise, and results.",
  },
  {
    num: "2",
    title: "Package",
    body: "Turn your expertise into consulting offers that command premium fees. Retainers, project-based engagements, advisory packages, fractional roles — structured for recurring revenue and maximum profit margin.",
  },
  {
    num: "3",
    title: "Price",
    body: "Master the pricing psychology and strategies that let you charge what you’re worth. Rate anchoring, value-based pricing, tiered offer structures, and the psychology of premium positioning.",
  },
  {
    num: "4",
    title: "Pitch",
    body: "Land clients without cold calling or begging for referrals. Discovery calls that diagnose and convert. Proposals that close themselves. A personal brand that makes ideal clients come to you.",
  },
  {
    num: "5",
    title: "Scale",
    body: "Go from solo consultant to consulting practice. Build operational systems, create intellectual property, develop productized services, and generate revenue even when you’re not in the room.",
  },
  {
    num: "6",
    title: "Lead",
    body: "Develop executive presence, build thought leadership positioning, and create a media strategy that transforms you from consultant into industry authority. The ultimate competitive moat.",
  },
];

const testimonials = [
  {
    quote: "I was a senior business analyst earning $120K. After the Consulting Accelerator, I launched my own practice and billed $180K in my first year — working fewer hours with more freedom than I ever had as an employee.",
    author: "Former Senior BA — Calgary, Canada",
    result: "$180K First Year Revenue",
  },
  {
    quote: "The proposal templates and negotiation scripts alone were worth the entire investment. I landed a $45,000 consulting contract within 3 weeks of completing the program. The ROI was immediate and massive.",
    author: "Management Consultant — Lagos, Nigeria",
    result: "$45K Contract in 3 Weeks",
  },
  {
    quote: "Coach Eno’s STORY framework completely transformed how I position myself. I went from chasing clients and underpricing my work to having qualified prospects reach out to me. My pipeline has never been stronger.",
    author: "Independent Consultant — London, UK",
    result: "Inbound Client Pipeline Built",
  },
  {
    quote: "I had 15 years of experience but no idea how to package it into consulting offers. The Accelerator gave me the system, the confidence, and the accountability. Within 6 months, I had 3 retainer clients and was earning more than my corporate salary ever paid me.",
    author: "Former Operations Director — Atlanta, USA",
    result: "3 Retainer Clients in 6 Months",
  },
  {
    quote: "The Mastermind has been the best investment in my consulting career. Having Eno and a room full of other consultants review my deals, challenge my thinking, and share referrals has been invaluable. My revenue has doubled since joining.",
    author: "Mastermind Member — Toronto, Canada",
    result: "Revenue Doubled in 12 Months",
  },
  {
    quote: "I was terrified to leave my corporate job. The Accelerator didn’t just give me skills — it gave me a business. By the time I resigned, I already had enough consulting revenue to replace my salary. That’s the definition of a smooth transition.",
    author: "Former Finance Manager — Abuja, Nigeria",
    result: "Salary Replaced Before Resignation",
  },
];

const resources = [
  {
    id: 1,
    emoji: "🎬",
    title: "Free Masterclass: How to Land Your First Six-Figure Consulting Contract in 90 Days",
    sub: "email + phone capture",
    type: "Masterclass"
  },
  {
    id: 2,
    emoji: "📖",
    title: "100 Proven Consulting Models (PDF)",
    sub: "100 frameworks across 8 categories with fee ranges — email capture",
    type: "PDF"
  },
  {
    id: 3,
    emoji: "📝",
    title: "Corporate Consulting Proposal Template (DOCX)",
    sub: "8-section fill-in-the-blank with 3-tier pricing — email capture",
    type: "DOCX"
  },
  {
    id: 4,
    emoji: "💬",
    title: "Contract Negotiation Scripts (PDF)",
    sub: "8 complete scripts for anchoring, objections, closing — email capture",
    type: "PDF"
  },
  {
    id: 5,
    emoji: "💰",
    title: "Consulting Rate Calculator (Interactive)",
    sub: "calculate your hourly/project rate based on value delivered",
    type: "Interactive Tool"
  },
  {
    id: 6,
    emoji: "📘",
    title: "From Expert to Authority eBook (PDF)",
    sub: "the playbook for building a consulting brand — email capture",
    type: "PDF"
  }
];

export default function HomePage() {
  return (
    <div className="pt-[68px]">
      {/* 1.1 Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-gradient-to-br from-plum-deep via-plum to-black overflow-hidden">
        <div className="diagonal-pattern opacity-[0.03]" />
        
        {/* Animated Glow */}
        <motion.div 
          animate={{ 
            opacity: [0.4, 0.7, 0.4],
            scale: [1, 1.1, 1],
            x: [0, 20, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-radial from-gold/20 to-transparent pointer-events-none"
        />

        <div className="container mx-auto px-6 relative z-10 max-w-7xl">
          <div className="max-w-4xl">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="hero-eyebrow"
            >
              For Professionals Ready to Consult
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="display-h1 text-white mb-8"
            >
              Turn Your Expertise Into a <br className="hidden md:block" />
              <span className="italic text-gold italic">Six-Figure Consulting Practice</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/60 text-lg md:text-xl leading-relaxed mb-10 max-w-3xl font-light"
            >
              Business Consulting School teaches experienced professionals how to package their knowledge, land high-value consulting contracts, and build profitable consulting businesses — without starting from zero, without cold calling, without chasing leads, and without guessing your way through pricing, proposals, and positioning.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/free-training" className="btn btn-gold px-8 py-4 text-sm font-bold uppercase tracking-wider">
                Start Free Training
              </Link>
              <Link href="/programs" className="btn btn-outline px-8 py-4 text-sm font-bold uppercase tracking-wider">
                Explore Programs
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 1.2 The Problem Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div {...fadeUp} className="mb-12">
            <span className="section-eyebrow">The Problem</span>
            <h2 className="section-title text-gray-bcs-800">
              You’re Earning a Salary When Your Expertise Is Worth 3–10x More
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-1 gap-8 max-w-4xl">
            <motion.p {...fadeUp} className="text-gray-bcs-500 text-lg leading-relaxed">
              You have 5, 10, maybe 15+ years of professional experience. You’ve solved hard problems, led teams, managed stakeholders, and delivered results that generated millions in value for organizations that paid you a fraction of that value in salary.
            </motion.p>
            <motion.p {...fadeUp} className="text-gray-bcs-500 text-lg leading-relaxed">
              You’ve thought about consulting. Maybe you’ve even dipped your toe in — a side project here, a referral engagement there. But you don’t have a system. You don’t have a reliable pipeline. You don’t have the positioning, the pricing strategy, or the proposal templates that turn conversations into signed contracts.
            </motion.p>
            <motion.p {...fadeUp} className="text-gray-bcs-500 text-lg leading-relaxed">
              And every month that passes, you’re leaving money on the table. Your expertise has a market rate. The gap between what you earn as an employee and what you could earn as a consultant isn’t small — it’s 3x, 5x, sometimes 10x. That’s not a rounding error. That’s a life-changing difference.
            </motion.p>
            <motion.p {...fadeUp} className="text-gray-bcs-800 text-xl font-bold leading-relaxed">
              Business Consulting School closes that gap. We give you the exact system to go from experienced professional to high-paid consultant — with clients, contracts, and recurring revenue.
            </motion.p>
          </div>
        </div>
      </section>

      {/* 1.3 The Consulting System (6 Pillars) */}
      <section className="py-24 bg-plum-deep text-white">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <motion.div {...fadeUp} className="mb-16">
            <span className="section-eyebrow-gold">The Consulting System</span>
            <h2 className="section-title text-white">Six Pillars of a Profitable Consulting Practice</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((p, idx) => (
              <motion.div 
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="feat-card text-left"
              >
                <div className="text-gold font-serif text-3xl mb-4 font-bold opacity-30">{p.num}</div>
                <h3 className="text-xl font-bold mb-3 text-white">{p.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 1.4 Programs Section */}
      <section className="py-24 bg-plum-deep/95 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-20">
            <span className="section-eyebrow-gold">Our Programs</span>
            <h2 className="section-title text-white">Choose Your Consulting Track</h2>
            <p className="text-white/60 max-w-2xl mx-auto mt-4">
              Three programs. Three levels of depth and support. One proven system. Choose the track that matches where you are and how fast you want to move.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Program 1: Foundation */}
            <motion.div {...fadeUp} className="prog-card c-foundation flex flex-col h-full">
              <div className="p-8 pb-4">
                <div className="text-orchid-lt text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Foundation — 6 Weeks</div>
                <h3 className="font-serif text-2xl text-white mb-4">Consulting Foundations Program</h3>
                <div className="mb-4">
                  <span className="text-white text-4xl font-serif font-bold">$2,997</span>
                  <p className="text-white/40 text-xs mt-1">Regular: $4,997 | Total Value: $12,000+</p>
                </div>
                <div className="inline-block bg-white/5 px-3 py-1 rounded text-[10px] text-white/50 border border-white/10 uppercase tracking-widest mb-6">30 per cohort</div>
              </div>
              <div className="px-8 pb-8 flex-grow">
                <ul className="space-y-3 mb-8">
                  {[
                    "Complete consulting methodology — the ENY Framework for structuring and delivering engagements",
                    "Niche definition and market positioning — find the intersection of your expertise, market demand, and premium pricing",
                    "Offer creation and pricing strategy — build consulting packages that command $5K–$50K+ per engagement",
                    "Proposal writing mastery — the 8-section proposal template used to win $25M+ in contracts",
                    "Client acquisition fundamentals — LinkedIn strategy, referral systems, discovery calls that convert",
                    "100 Consulting Models framework — 100 proven frameworks across 8 categories you can deploy immediately",
                    "Contract negotiation scripts — 8 scripts for anchoring rates, handling objections, closing deals",
                    "8 weekly group coaching sessions with working consultants",
                    "Templates library: proposals, SOWs, invoices, engagement letters, rate cards",
                    "6-month community access and post-program support"
                  ].map((item, id) => (
                    <li key={id} className="flex gap-3 text-white/60 text-xs leading-relaxed">
                      <span className="text-emerald shrink-0 mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/programs" className="btn btn-orchid w-full justify-center py-4 font-bold text-sm tracking-widest uppercase">
                  Enroll Now — 30 Spots
                </Link>
                <div className="mt-4 pt-4 border-t border-white/5 space-y-2">
                  <div className="flex justify-between text-[10px] text-white/40"><span>Pay in full</span> <span className="font-bold text-white">$2,997</span></div>
                  <div className="flex justify-between text-[10px] text-white/40"><span>3 payments</span> <span className="font-bold text-white">$1,100</span></div>
                  <div className="flex justify-between text-[10px] text-white/40"><span>6 payments</span> <span className="font-bold text-white">$550</span></div>
                </div>
              </div>
            </motion.div>

            {/* Program 2: Accelerator */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="prog-card c-accelerator flex flex-col h-full transform scale-105 z-10 shadow-2xl shadow-black/50"
            >
              <div className="absolute top-4 right-4 bg-gold text-plum-deep text-[8px] font-black px-3 py-1 rounded uppercase tracking-[0.15em]">Most Popular</div>
              <div className="p-8 pb-4">
                <div className="text-gold text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Accelerator — 12 Weeks (MOST POPULAR)</div>
                <h3 className="font-serif text-2xl text-white mb-4">Consulting Business Accelerator</h3>
                <div className="mb-4">
                  <span className="text-white text-4xl font-serif font-bold">$4,997</span>
                  <p className="text-white/40 text-xs mt-1">Regular: $9,997 | Total Value: $30,000+</p>
                </div>
                <div className="inline-block bg-gold/10 px-3 py-1 rounded text-[10px] text-gold border border-gold/20 uppercase tracking-widest mb-6">15 per cohort</div>
              </div>
              <div className="px-8 pb-8 flex-grow">
                <p className="text-gold font-bold text-[10px] mb-4 tracking-widest uppercase">Everything in Consulting Foundations PLUS:</p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Complete business setup — legal entity formation, branding, website, business banking, contracts",
                    "Client acquisition frameworks and sales funnels — inbound and outbound systems that generate consistent leads",
                    "Contract negotiation mastery — advanced training with live role-play and deal review",
                    "Personal brand development — LinkedIn optimization, content strategy, thought leadership positioning",
                    "Financial management for consultants — pricing models, cash flow management, tax optimization, invoicing",
                    "Done-with-you business launch — we help you launch your practice with live support",
                    "12 bi-weekly 1:1 coaching sessions with Eno or senior consulting coaches",
                    "12-month premium support and community access"
                  ].map((item, id) => (
                    <li key={id} className="flex gap-3 text-white/80 text-[11px] leading-relaxed">
                      <span className="text-gold shrink-0 mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-emerald-bg p-3 border border-emerald/20 rounded-lg mb-6">
                  <p className="text-[10px] text-emerald font-bold leading-tight">🚀 Graduation goal: Launch consulting practice + achieve first $10K in consulting revenue</p>
                </div>
                <Link href="/programs" className="btn btn-gold w-full justify-center py-4 font-bold text-sm tracking-widest uppercase">
                  Apply Now — 15 Spots
                </Link>
                <div className="mt-4 pt-4 border-t border-white/5 space-y-2">
                  <div className="flex justify-between text-[10px] text-white/40"><span>Pay in full</span> <span className="font-bold text-white">$4,997</span></div>
                  <div className="flex justify-between text-[10px] text-white/40"><span>5 payments</span> <span className="font-bold text-white">$1,100</span></div>
                  <div className="flex justify-between text-[10px] text-white/40"><span>10 payments</span> <span className="font-bold text-white">$550</span></div>
                </div>
              </div>
            </motion.div>

            {/* Program 3: Mastermind */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="prog-card c-mastermind flex flex-col h-full"
            >
              <div className="p-8 pb-4">
                <div className="text-gold-lt text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Mastermind — Ongoing Monthly</div>
                <h3 className="font-serif text-2xl text-white mb-4">Consulting Mastermind</h3>
                <div className="mb-4">
                  <span className="text-white text-4xl font-serif font-bold">$997<span className="text-sm font-normal text-white/40 ml-1">/mo</span></span>
                </div>
                <div className="inline-block bg-white/5 px-3 py-1 rounded text-[10px] text-white/50 border border-white/10 uppercase tracking-widest mb-6">Requires Accelerator graduation</div>
              </div>
              <div className="px-8 pb-8 flex-grow">
                <ul className="space-y-4 mb-8">
                  {[
                    "Monthly group strategy calls with Eno and senior consultants",
                    "Quarterly pipeline audits — review your deals, refine your approach, close more",
                    "Deal review sessions — bring your live proposals and we help you close them",
                    "Guest expert sessions — lawyers, accountants, marketing specialists, and successful consultants",
                    "Annual in-person retreat — 2-day intensive with mastermind members and guest speakers",
                    "Priority referral network — qualified leads shared among mastermind members",
                    "Private community with direct access to peers building consulting practices"
                  ].map((item, id) => (
                    <li key={id} className="flex gap-3 text-white/50 text-[11px] leading-relaxed">
                      <span className="text-gold-lt shrink-0 mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/programs" className="btn btn-outline border-white/20 w-full justify-center py-4 font-bold text-sm tracking-widest uppercase hover:bg-white hover:text-black">
                  Apply to the Mastermind
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 1.5 Free Resources Section */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <span className="section-eyebrow">Free Resources</span>
            <h2 className="section-title text-gray-bcs-800">Start Building Your Practice — For Free</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((res, idx) => (
              <motion.div 
                key={res.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white p-8 rounded-2xl border border-black/5 hover:border-gold/30 hover:shadow-xl transition-all group"
              >
                <div className="text-4xl mb-6">{res.emoji}</div>
                <h3 className="text-gray-bcs-800 font-bold mb-2 group-hover:text-orchid transition-colors">{res.title}</h3>
                <p className="text-gray-bcs-500 text-xs mb-6 font-medium italic">{res.sub}</p>
                <Link href={res.id === 1 ? "/free-training" : "/resources"} className="text-orchid text-xs font-black uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                  Access Now <span className="text-lg">→</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 1.6 Success Stories (Testimonials) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="mb-16">
            <span className="section-eyebrow">Success Stories</span>
            <h2 className="section-title text-gray-bcs-800">From Employee to Consultant. Their Stories.</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div 
                key={idx}
                {...fadeUp}
                transition={{ delay: idx * 0.1 }}
                className="test-card group hover:border-gold/40 hover:shadow-2xl transition-all"
              >
                <div className="mb-6">
                  <span className="text-5xl font-serif text-gold opacity-10 absolute -top-2 -left-2">“</span>
                  <p className="text-gray-bcs-500 text-lg leading-relaxed relative z-10 italic">
                    {t.quote}
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-gray-bcs-800 font-bold text-sm tracking-wide">{t.author}</p>
                  <div className="test-result w-fit">{t.result}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 1.7 Founder Section */}
      <section className="py-24 bg-cream border-t border-black/5 overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Image Placeholder with animations */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-2/5 w-full aspect-[3/4] relative group shrink-0"
            >
               <Image 
                  src="/EnoTr8.png" 
                  alt="Eno Eka"
                  fill
                  className="object-contain object-bottom transition-transform duration-700 group-hover:scale-105"
                  priority
                />

            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-3/5"
            >
              <span className="section-eyebrow">Your Instructor</span>
              <h2 className="section-title text-gray-bcs-800 mb-8 leading-tight">
                Eno Eka Built This System From Experience, Not Theory
              </h2>
              
              <div className="space-y-6 text-gray-bcs-500 text-lg leading-relaxed mb-10">
                <p>
                  Eno Eka landed her first six-figure consulting contract within months of arriving in Canada as a new immigrant — with no local connections, no registered business, and no playbook to follow. She didn’t have a network. She had a strategy.
                </p>
                <p>
                  She built that initial contract into a multi-seven-figure consulting and education empire spanning Canada, the USA, and Nigeria. She led a $6B+ core banking digital transformation — one of Canada’s largest. She’s been featured in Forbes. She’s been named one of Canada’s Top 100 Most Powerful Women. She’s trained over 100,000 professionals.
                </p>
                <p>
                  Every framework, template, script, and strategy in the Consulting School curriculum comes directly from that lived experience. This isn’t consulting theory from a professor who’s never signed a client. This is a system built by someone who has done it, is still doing it, and has taught hundreds of others to do it too.
                </p>
              </div>

              <a href="https://enyconsulting.com/founder" target="_blank" rel="noopener noreferrer" className="btn btn-dark group px-10 py-5">
                Read Eno’s Full Story <span className="group-hover:translate-x-2 transition-transform inline-block ml-2">→</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 1.8 CTA Banner */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-plum to-orchid opacity-90" />
        <div className="diagonal-pattern opacity-[0.05]" />
        
        <div className="container mx-auto px-6 max-w-5xl relative z-10 text-center text-white">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-6xl mb-8"
          >
            Your Expertise Is Already Valuable. <br className="hidden md:block" /> Now Make It Profitable.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/70 text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed font-light"
          >
            Stop trading hours for a salary. Start building a consulting practice that pays you what your expertise is actually worth in the market. The system is proven. The support is real. The only thing missing is your decision.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link href="/free-training" className="btn btn-gold px-12 py-5 text-sm font-black uppercase tracking-widest shadow-2xl">
              Start With Free Training
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
