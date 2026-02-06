import React from "react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Syllabus",
  description:
    "View the comprehensive curriculum covering offer creation, personal branding, sales systems, and scaling strategies.",
};

export default function SyllabusPage() {
  return (
    <div className="bg-gray-50 dark:bg-[#161121] text-[#131118] font-display antialiased overflow-x-hidden">
      <header className="relative bg-[#161121] pt-20 pb-24 lg:pt-32 lg:pb-32 overflow-hidden text-white">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[100px] -z-10"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-accent-gold/10 rounded-full blur-[100px] -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit mx-auto mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-accent-gold animate-pulse"></span>
            <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">
              Updated for 2026 Cohort
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-black mb-8 tracking-tight leading-tight">
            The Executive <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-400">
              Consulting Roadmap
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
            A comprehensive 12-week curriculum designed to extract your
            corporate expertise and package it into a high-ticket independent
            consulting offer.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="flex items-center gap-3 bg-accent-gold hover:bg-[#b89324] text-[#161121] px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg shadow-accent-gold/20 hover:-translate-y-1">
              <span className="material-symbols-outlined">download</span>
              Download Syllabus PDF
            </button>
            <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/10 px-8 py-4 rounded-xl text-lg font-bold transition-all backdrop-blur-sm">
              Watch Program Overview
              <span className="material-symbols-outlined text-sm">
                play_arrow
              </span>
            </button>
          </div>
        </div>
      </header>

      <section className="py-16 lg:py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#131118] mb-4">
              The 3-Phase Framework
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our curriculum is structured to guide you through three distinct
              phases of growth, ensuring you build a solid foundation before
              scaling.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gray-200 to-transparent z-0"></div>

            {/* Phase 1 */}
            <div className="relative z-10 bg-white p-8 rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:border-primary/30 transition-all duration-300 group">
              <div className="w-24 h-24 bg-primary/5 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-4xl text-primary group-hover:text-white transition-colors">
                  foundation
                </span>
              </div>
              <div className="text-center">
                <span className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">
                  Weeks 1-4
                </span>
                <h3 className="text-xl font-black text-[#131118] mb-3">
                  Phase 1: Foundation
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Extract your Intellectual Property (IP), define your unique
                  value proposition, and package your expertise into a
                  high-ticket offer.
                </p>
                <ul className="text-left space-y-2 text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-accent-gold text-base">
                      check_circle
                    </span>
                    IP Extraction
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-accent-gold text-base">
                      check_circle
                    </span>
                    Offer Packaging
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-accent-gold text-base">
                      check_circle
                    </span>
                    Pricing Strategy
                  </li>
                </ul>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="relative z-10 bg-white p-8 rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:border-accent-gold/50 transition-all duration-300 group">
              <div className="w-24 h-24 bg-accent-gold/10 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-accent-gold group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-4xl text-accent-gold group-hover:text-white transition-colors">
                  rocket_launch
                </span>
              </div>
              <div className="text-center">
                <span className="text-xs font-bold text-accent-gold uppercase tracking-wider mb-2 block">
                  Weeks 5-8
                </span>
                <h3 className="text-xl font-black text-[#131118] mb-3">
                  Phase 2: Acquisition
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Validate your offer in the market using organic strategies.
                  Secure your first 3-5 high-paying beta clients without paid
                  ads.
                </p>
                <ul className="text-left space-y-2 text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-accent-gold text-base">
                      check_circle
                    </span>
                    Trojan Horse Method
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-accent-gold text-base">
                      check_circle
                    </span>
                    LinkedIn Authority
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-accent-gold text-base">
                      check_circle
                    </span>
                    Sales Scripting
                  </li>
                </ul>
              </div>
            </div>

            {/* Phase 3 */}
            <div className="relative z-10 bg-white p-8 rounded-2xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:border-primary/30 transition-all duration-300 group">
              <div className="w-24 h-24 bg-primary/5 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-4xl text-primary group-hover:text-white transition-colors">
                  monitoring
                </span>
              </div>
              <div className="text-center">
                <span className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">
                  Weeks 9-12
                </span>
                <h3 className="text-xl font-black text-[#131118] mb-3">
                  Phase 3: Scaling
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Systematize your delivery to handle more clients with less
                  time. Build your personal brand and create long-term recurring
                  revenue.
                </p>
                <ul className="text-left space-y-2 text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-accent-gold text-base">
                      check_circle
                    </span>
                    Automated Delivery
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-accent-gold text-base">
                      check_circle
                    </span>
                    Retainer Models
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-accent-gold text-base">
                      check_circle
                    </span>
                    Hiring & Outsourcing
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-primary font-bold text-sm tracking-wide uppercase mb-2 block">
                Syllabus Breakdown
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-[#131118]">
                Detailed Curriculum
              </h2>
            </div>
            <button className="flex items-center gap-2 text-primary font-bold hover:text-primary/80 transition-colors">
              <span className="material-symbols-outlined">download</span>
              Download PDF
            </button>
          </div>

          <div className="space-y-4">
            {/* Week 1 */}
            <details
              className="group bg-white rounded-xl shadow-sm border border-gray-200 open:ring-2 open:ring-primary/10 open:border-primary/30 transition-all duration-300"
              open
            >
              <summary className="flex justify-between items-center p-6 cursor-pointer select-none">
                <div className="flex items-center gap-4 md:gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 font-bold group-open:bg-primary group-open:text-white transition-colors">
                    01
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-[#131118]">
                      The IP Extraction Framework
                    </h3>
                    <p className="text-sm text-gray-500 group-open:hidden">
                      Week 1 • 4 Lessons
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-400 text-2xl transition-transform duration-300 group-open:rotate-180 group-open:text-primary">
                  expand_more
                </span>
              </summary>
              <div className="px-6 pb-8 pt-2 border-t border-gray-100">
                <p className="text-gray-600 mb-6 max-w-2xl">
                  Learn how to identify the most valuable parts of your
                  corporate experience and structure them into a proprietary
                  methodology that clients are willing to pay a premium for.
                </p>
                <h4 className="text-sm font-bold text-[#131118] uppercase tracking-wide mb-4">
                  Core Lessons
                </h4>
                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <span className="material-symbols-outlined text-primary text-sm mt-0.5">
                      play_circle
                    </span>
                    <div>
                      <span className="block text-sm font-bold text-gray-800">
                        Identifying your "Zone of Genius"
                      </span>
                      <span className="text-xs text-gray-500">
                        Video • 14 mins
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <span className="material-symbols-outlined text-primary text-sm mt-0.5">
                      play_circle
                    </span>
                    <div>
                      <span className="block text-sm font-bold text-gray-800">
                        The Problem-Solution Matrix
                      </span>
                      <span className="text-xs text-gray-500">
                        Video • 22 mins
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <span className="material-symbols-outlined text-primary text-sm mt-0.5">
                      play_circle
                    </span>
                    <div>
                      <span className="block text-sm font-bold text-gray-800">
                        Defining your Avatar
                      </span>
                      <span className="text-xs text-gray-500">
                        Video • 18 mins
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <span className="material-symbols-outlined text-primary text-sm mt-0.5">
                      description
                    </span>
                    <div>
                      <span className="block text-sm font-bold text-gray-800">
                        IP Audit Worksheet
                      </span>
                      <span className="text-xs text-gray-500">
                        Resource PDF
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 bg-primary/5 rounded-lg p-4 border border-primary/10">
                    <div className="flex items-center gap-2 mb-2 text-primary">
                      <span className="material-symbols-outlined text-lg">
                        folder_zip
                      </span>
                      <span className="text-xs font-bold uppercase">
                        Included Resources
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 font-medium">
                      Niche Selector Tool, IP Audit Template, Market Research
                      Scripts
                    </p>
                  </div>
                  <div className="flex-1 bg-accent-gold/10 rounded-lg p-4 border border-accent-gold/20">
                    <div className="flex items-center gap-2 mb-2 text-accent-gold">
                      <span className="material-symbols-outlined text-lg">
                        emoji_events
                      </span>
                      <span className="text-xs font-bold uppercase">
                        Module Outcome
                      </span>
                    </div>
                    <p className="text-sm text-[#131118] font-bold">
                      A clear, validated $20k+ offer hypothesis.
                    </p>
                  </div>
                </div>
              </div>
            </details>

            {/* Week 2-3 */}
            <details className="group bg-white rounded-xl shadow-sm border border-gray-200 open:ring-2 open:ring-primary/10 open:border-primary/30 transition-all duration-300">
              <summary className="flex justify-between items-center p-6 cursor-pointer select-none">
                <div className="flex items-center gap-4 md:gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 font-bold group-open:bg-primary group-open:text-white transition-colors">
                    02
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-[#131118]">
                      Offer Packaging & Pricing
                    </h3>
                    <p className="text-sm text-gray-500 group-open:hidden">
                      Week 2-3 • 5 Lessons
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-400 text-2xl transition-transform duration-300 group-open:rotate-180 group-open:text-primary">
                  expand_more
                </span>
              </summary>
              <div className="px-6 pb-8 pt-2 border-t border-gray-100">
                <p className="text-gray-600 mb-6 max-w-2xl">
                  Stop charging by the hour. We teach you value-based pricing
                  models that allow you to charge based on ROI, not time spent.
                </p>
                <h4 className="text-sm font-bold text-[#131118] uppercase tracking-wide mb-4">
                  Core Lessons
                </h4>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-sm text-gray-700">
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      play_circle
                    </span>
                    Structuring the "Grand Slam" Offer
                  </li>
                  <li className="flex items-center gap-3 text-sm text-gray-700">
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      play_circle
                    </span>
                    Value-Based Pricing Mechanics
                  </li>
                  <li className="flex items-center gap-3 text-sm text-gray-700">
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      play_circle
                    </span>
                    Creating your Sales Deck (Pitch Deck)
                  </li>
                </ul>
                <div className="inline-flex bg-accent-gold/10 px-4 py-2 rounded-lg border border-accent-gold/20 items-center gap-2">
                  <span className="material-symbols-outlined text-accent-gold text-sm">
                    emoji_events
                  </span>
                  <span className="text-sm font-bold text-[#131118]">
                    Outcome: A finished Sales Deck ready for presentation.
                  </span>
                </div>
              </div>
            </details>

            {/* Week 4-6 */}
            <details className="group bg-white rounded-xl shadow-sm border border-gray-200 open:ring-2 open:ring-primary/10 open:border-primary/30 transition-all duration-300">
              <summary className="flex justify-between items-center p-6 cursor-pointer select-none">
                <div className="flex items-center gap-4 md:gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 font-bold group-open:bg-primary group-open:text-white transition-colors">
                    03
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-[#131118]">
                      The "Trojan Horse" Sales Method
                    </h3>
                    <p className="text-sm text-gray-500 group-open:hidden">
                      Week 4-6 • 6 Lessons
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-400 text-2xl transition-transform duration-300 group-open:rotate-180 group-open:text-primary">
                  expand_more
                </span>
              </summary>
              <div className="px-6 pb-8 pt-2 border-t border-gray-100">
                <p className="text-gray-600 mb-6 max-w-2xl">
                  A non-salesy approach to client acquisition. Learn how to open
                  conversations with senior decision-makers by leading with
                  insights, not pitches.
                </p>
                <h4 className="text-sm font-bold text-[#131118] uppercase tracking-wide mb-4">
                  Core Lessons
                </h4>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-sm text-gray-700">
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      play_circle
                    </span>
                    LinkedIn Outreach Strategy
                  </li>
                  <li className="flex items-center gap-3 text-sm text-gray-700">
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      play_circle
                    </span>
                    The "Insight-Led" Conversation
                  </li>
                  <li className="flex items-center gap-3 text-sm text-gray-700">
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      play_circle
                    </span>
                    Objection Handling for Consultants
                  </li>
                </ul>
                <div className="inline-flex bg-accent-gold/10 px-4 py-2 rounded-lg border border-accent-gold/20 items-center gap-2">
                  <span className="material-symbols-outlined text-accent-gold text-sm">
                    emoji_events
                  </span>
                  <span className="text-sm font-bold text-[#131118]">
                    Outcome: 10+ Qualified Meetings Booked.
                  </span>
                </div>
              </div>
            </details>

            {/* Week 7-9 */}
            <details className="group bg-white rounded-xl shadow-sm border border-gray-200 open:ring-2 open:ring-primary/10 open:border-primary/30 transition-all duration-300">
              <summary className="flex justify-between items-center p-6 cursor-pointer select-none">
                <div className="flex items-center gap-4 md:gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 font-bold group-open:bg-primary group-open:text-white transition-colors">
                    04
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-[#131118]">
                      Client Delivery & Systems
                    </h3>
                    <p className="text-sm text-gray-500 group-open:hidden">
                      Week 7-9 • 4 Lessons
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-gray-400 text-2xl transition-transform duration-300 group-open:rotate-180 group-open:text-primary">
                  expand_more
                </span>
              </summary>
              <div className="px-6 pb-8 pt-2 border-t border-gray-100">
                <p className="text-gray-600 mb-6 max-w-2xl">
                  Ensure your clients get results without you working 60 hours a
                  week. Build the systems that allow you to scale.
                </p>
                <h4 className="text-sm font-bold text-[#131118] uppercase tracking-wide mb-4">
                  Core Lessons
                </h4>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-sm text-gray-700">
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      play_circle
                    </span>
                    Onboarding Automation
                  </li>
                  <li className="flex items-center gap-3 text-sm text-gray-700">
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      play_circle
                    </span>
                    Reporting & Accountability Structures
                  </li>
                  <li className="flex items-center gap-3 text-sm text-gray-700">
                    <span className="material-symbols-outlined text-gray-400 text-sm">
                      play_circle
                    </span>
                    Turning One-Offs into Retainers
                  </li>
                </ul>
                <div className="inline-flex bg-accent-gold/10 px-4 py-2 rounded-lg border border-accent-gold/20 items-center gap-2">
                  <span className="material-symbols-outlined text-accent-gold text-sm">
                    emoji_events
                  </span>
                  <span className="text-sm font-bold text-[#131118]">
                    Outcome: A repeatable delivery system.
                  </span>
                </div>
              </div>
            </details>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="material-symbols-outlined text-3xl text-primary">
              school
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-[#131118] mb-6">
            Ready to master this{" "}
            <span className="gold-gradient-text">curriculum?</span>
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            The full 12-week program includes weekly live coaching calls,
            template reviews, and access to our private community of 500+
            executives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-xl text-lg font-bold transition-all shadow-xl shadow-primary/25">
              <span>Apply for the Program</span>
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </button>
            <button className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 px-10 py-4 rounded-xl text-lg font-bold transition-all">
              <span>Talk to an Advisor</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
