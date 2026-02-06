import React from "react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Choose the right mentorship tier for your goals. Self-paced and elite accelerator options available.",
};

export default function PricingPage() {
  return (
    <div className="bg-[#161121] text-[#131118] font-display antialiased overflow-x-hidden">
      <section className="relative pt-16 pb-12 lg:pt-24 lg:pb-16 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-accent-gold/5 rounded-full blur-3xl -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight">
            Invest In Your <span className="text-primary">Freedom.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-16 leading-relaxed">
            Choose the program that fits your goals. Whether you prefer
            self-paced learning or hands-on mentorship, we have a path for you.
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto items-start">
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 relative group">
              <div className="text-left">
                <h3 className="text-2xl font-bold text-gray-900">
                  Self-Paced Professional
                </h3>
                <p className="text-gray-500 mt-2 text-sm leading-relaxed">
                  Perfect for disciplined executors who want the blueprint and
                  resources to build at their own speed.
                </p>
                <div className="my-6">
                  <span className="text-4xl font-extrabold text-gray-900">
                    $1,995
                  </span>
                  <span className="text-gray-400 text-sm font-medium">
                    / lifetime access
                  </span>
                </div>
                <button className="w-full bg-[#131118] hover:bg-gray-800 text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-gray-200 mb-8">
                  Join Professional
                </button>
                <div className="space-y-4">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                    What's Included
                  </p>
                  <ul className="space-y-4 text-left">
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-accent-gold shrink-0">
                        check_circle
                      </span>
                      <span className="text-gray-700 text-sm font-medium">
                        Full Core Curriculum (60+ Hours)
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-accent-gold shrink-0">
                        check_circle
                      </span>
                      <span className="text-gray-700 text-sm font-medium">
                        Templates, Scripts & Legal Contracts
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-accent-gold shrink-0">
                        check_circle
                      </span>
                      <span className="text-gray-700 text-sm font-medium">
                        Weekly Q&A Call Recordings
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-accent-gold shrink-0">
                        check_circle
                      </span>
                      <span className="text-gray-700 text-sm font-medium">
                        Alumni Community Access
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-accent-gold shrink-0">
                        check_circle
                      </span>
                      <span className="text-gray-700 text-sm font-medium">
                        Lifetime Course Updates
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 border-2 border-primary shadow-[0_0_50px_-15px_rgba(84,23,207,0.2)] relative transform md:-translate-y-4 z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent-gold text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide shadow-md">
                Most Popular
              </div>
              <div className="text-left">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      Elite Accelerator
                    </h3>
                    <p className="text-gray-500 mt-2 text-sm leading-relaxed">
                      Hands-on mentorship, pipeline reviews, and personalized
                      strategy to guarantee your launch.
                    </p>
                  </div>
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <span className="material-symbols-outlined text-primary text-2xl">
                      diamond
                    </span>
                  </div>
                </div>
                <div className="my-6">
                  <span className="text-4xl font-extrabold text-primary">
                    $4,995
                  </span>
                  <span className="text-gray-400 text-sm font-medium">
                    / one-time payment
                  </span>
                </div>
                <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-all shadow-xl shadow-primary/25 mb-8 text-lg">
                  Apply for Accelerator
                </button>
                <div className="space-y-4">
                  <p className="text-xs font-bold text-primary uppercase tracking-wider mb-4">
                    Everything in Professional, plus:
                  </p>
                  <ul className="space-y-4 text-left">
                    <li className="flex items-start gap-3">
                      <span
                        className="material-symbols-outlined text-accent-gold shrink-0"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                      <span className="text-gray-900 text-sm font-bold">
                        1-on-1 Strategy Calls (Monthly)
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span
                        className="material-symbols-outlined text-accent-gold shrink-0"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                      <span className="text-gray-900 text-sm font-bold">
                        Direct Mentor Access (Slack)
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span
                        className="material-symbols-outlined text-accent-gold shrink-0"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                      <span className="text-gray-900 text-sm font-bold">
                        Offer & Pipeline Reviews
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span
                        className="material-symbols-outlined text-accent-gold shrink-0"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                      <span className="text-gray-900 text-sm font-bold">
                        Mock Sales Calls & Negotiation Support
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span
                        className="material-symbols-outlined text-accent-gold shrink-0"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                      <span className="text-gray-900 text-sm font-bold">
                        Done-For-You LinkedIn Profile Audit
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span
                        className="material-symbols-outlined text-accent-gold shrink-0"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                      <span className="text-gray-900 text-sm font-bold">
                        Priority Support Channel
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-gray-100 max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 grayscale opacity-60 text-white">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-2xl">lock</span>
                <span className="text-sm font-bold">Secure Checkout</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-2xl">
                  verified_user
                </span>
                <span className="text-sm font-bold">Money-Back Guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-2xl">
                  credit_card
                </span>
                <span className="text-sm font-bold">All Major Cards</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-2xl">
                  workspace_premium
                </span>
                <span className="text-sm font-bold">Certified Program</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-[#131118] mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600">
              Common questions about enrollment and the program.
            </p>
          </div>
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-[#131118] mb-2 flex items-center justify-between">
                What is the time commitment?
                <span className="material-symbols-outlined text-gray-400">
                  expand_more
                </span>
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                Most students spend 3-5 hours per week on the material. The
                Self-Paced track allows you to go completely at your own speed,
                while the Accelerator is designed to get you launched within 8
                weeks.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-[#131118] mb-2 flex items-center justify-between">
                Can I upgrade from Professional to Elite?
                <span className="material-symbols-outlined text-gray-400">
                  expand_more
                </span>
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                Yes, you can upgrade at any time by paying the difference,
                provided there are spots available in the current Accelerator
                cohort.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-[#131118] mb-2 flex items-center justify-between">
                Is there a refund policy?
                <span className="material-symbols-outlined text-gray-400">
                  expand_more
                </span>
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                We offer a 14-day action-based refund guarantee. If you complete
                the first two modules and don't feel the value is there, we'll
                refund your investment in full.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-[#131118] mb-2 flex items-center justify-between">
                Do I need previous consulting experience?
                <span className="material-symbols-outlined text-gray-400">
                  expand_more
                </span>
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                No. The program is designed to take your existing corporate
                skills and expertise and package them into a consulting offer.
                We teach you the business side of consulting.
              </p>
            </div>
          </div>
          <div className="text-center mt-10">
            <p className="text-gray-500 text-sm mb-4">Still have questions?</p>
            <a className="text-primary font-bold hover:underline" href="#">
              Contact our admissions team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
