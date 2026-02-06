import React from "react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Program",
  description:
    "Our 12-week intensive accelerator designed to help you package, price, and sell your expertise.",
};

export default function ProgramPage() {
  return (
    <>
      <header className="relative pt-16 pb-16 lg:pt-24 lg:pb-20 overflow-hidden bg-gray-50">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-200 shadow-sm w-fit mx-auto mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">
              Accepting Applications for Fall Cohort
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#131118] leading-[1.1] tracking-tight mb-6">
            Master the Business of{" "}
            <span className="text-primary">Consulting</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
            An intensive 12-week accelerator designed to transform
            high-performing executives into independent consultants with
            scalable 7-figure practices.
          </p>
        </div>
      </header>
      <section className="py-20 lg:py-32 bg-white scroll-mt-20" id="curriculum">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4 lg:relative">
              <div className="sticky top-24 space-y-6">
                <span className="text-primary font-bold uppercase tracking-wider text-sm">
                  The Curriculum
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#131118] mt-2 mb-4">
                  12 Weeks of Intensive Execution
                </h2>
                <p className="text-gray-600 mb-8">
                  We move beyond theory. Every module is designed to produce a
                  tangible asset for your business, from your IP framework to
                  your first signed contract.
                </p>
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">
                      download
                    </span>
                    Syllabus
                  </h4>
                  <p className="text-sm text-gray-500 mb-4">
                    Get the detailed week-by-week breakdown including guest
                    lecturer schedule.
                  </p>
                  <button className="w-full bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 font-bold py-3 rounded-lg transition-colors text-sm">
                    Download PDF Guide
                  </button>
                </div>
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="relative pl-8 border-l-2 border-gray-100 space-y-12">
                <div className="relative">
                  <span className="absolute -left-[41px] top-0 flex items-center justify-center w-5 h-5 bg-primary rounded-full ring-4 ring-white"></span>
                  <div className="mb-4">
                    <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      Phase 1: Foundation (Weeks 1-4)
                    </span>
                  </div>
                  <div className="group bg-white rounded-2xl border border-gray-200 hover:border-primary/30 shadow-sm hover:shadow-lg hover:shadow-primary/5 transition-all p-6 cursor-pointer">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          Defining Your High-Ticket Offer
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-4">
                          Identify your "Zone of Genius" and package it into a
                          premium offering. We analyze market demand and
                          position you as the only logical solution for your
                          ideal client.
                        </p>
                        <ul className="space-y-2">
                          <li className="flex items-center gap-2 text-sm text-gray-700">
                            <span className="material-symbols-outlined text-green-500 text-lg">
                              check_circle
                            </span>
                            <span>Niche Selection &amp; Validation</span>
                          </li>
                          <li className="flex items-center gap-2 text-sm text-gray-700">
                            <span className="material-symbols-outlined text-green-500 text-lg">
                              check_circle
                            </span>
                            <span>Pricing Models &amp; Value Ladder</span>
                          </li>
                        </ul>
                      </div>
                      <div className="shrink-0 hidden sm:block">
                        <span className="material-symbols-outlined text-gray-300 text-4xl group-hover:text-primary transition-colors">
                          diamond
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <span className="absolute -left-[41px] top-0 flex items-center justify-center w-5 h-5 bg-primary rounded-full ring-4 ring-white"></span>
                  <div className="mb-4">
                    <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      Phase 2: Authority (Weeks 5-8)
                    </span>
                  </div>
                  <div className="group bg-white rounded-2xl border border-gray-200 hover:border-primary/30 shadow-sm hover:shadow-lg hover:shadow-primary/5 transition-all p-6 cursor-pointer">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          IP Development &amp; Personal Brand
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-4">
                          Transform your experience into proprietary frameworks.
                          Build a digital presence that commands respect before
                          you even enter the room.
                        </p>
                        <ul className="space-y-2">
                          <li className="flex items-center gap-2 text-sm text-gray-700">
                            <span className="material-symbols-outlined text-green-500 text-lg">
                              check_circle
                            </span>
                            <span>Framework Visualization</span>
                          </li>
                          <li className="flex items-center gap-2 text-sm text-gray-700">
                            <span className="material-symbols-outlined text-green-500 text-lg">
                              check_circle
                            </span>
                            <span>LinkedIn Authority System</span>
                          </li>
                        </ul>
                      </div>
                      <div className="shrink-0 hidden sm:block">
                        <span className="material-symbols-outlined text-gray-300 text-4xl group-hover:text-primary transition-colors">
                          architecture
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <span className="absolute -left-[41px] top-0 flex items-center justify-center w-5 h-5 bg-primary rounded-full ring-4 ring-white"></span>
                  <div className="mb-4">
                    <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      Phase 3: Acquisition (Weeks 9-12)
                    </span>
                  </div>
                  <div className="group bg-white rounded-2xl border border-gray-200 hover:border-primary/30 shadow-sm hover:shadow-lg hover:shadow-primary/5 transition-all p-6 cursor-pointer">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          Sales Systems &amp; Scaling
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-4">
                          Implement automated outreach and master the
                          consultative sales process. Learn to close 5-6 figure
                          deals without being "salesy".
                        </p>
                        <ul className="space-y-2">
                          <li className="flex items-center gap-2 text-sm text-gray-700">
                            <span className="material-symbols-outlined text-green-500 text-lg">
                              check_circle
                            </span>
                            <span>Outbound Prospecting Engine</span>
                          </li>
                          <li className="flex items-center gap-2 text-sm text-gray-700">
                            <span className="material-symbols-outlined text-green-500 text-lg">
                              check_circle
                            </span>
                            <span>Contract Negotiation &amp; Onboarding</span>
                          </li>
                        </ul>
                      </div>
                      <div className="shrink-0 hidden sm:block">
                        <span className="material-symbols-outlined text-gray-300 text-4xl group-hover:text-primary transition-colors">
                          rocket_launch
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="py-20 lg:py-28 bg-gray-50 border-t border-gray-200 scroll-mt-20"
        id="mentors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold uppercase tracking-wider text-sm">
              Mentorship
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#131118] mt-2 mb-4">
              Learn From Industry Titans
            </h2>
            <p className="text-gray-600">
              Our mentors are not career academics. They are active consultants
              who have built and exited 7+ figure firms in the last 5 years.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div
                className="h-64 bg-gray-200 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA7dWH9YRcCXo-eiNAh7AgdOHkv9aO8cWmlCs994iPMZlfrOYJOxWUdBd9OzKYlc5KvvlkDwfk37o9OZUZ4PUISglmRb8wMENS5Pa6-DpMMrSpRFJ4Pn0WedRukalqbCgbJONulJ75dLtGIPxA4DYNbwsqgI2ayBIyxpnUzMBvoH22neIqXN9r-NAhQWTjzfNSAvH3sy89zKpSUS_i-iJyqSKJWPLeGpBXSTPRsUXswOvm1WVQjcHANLnLFeC3OnklEIx767B-gkgBY')",
                }}
              ></div>
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-900">
                  Sarah Jenkins
                </h3>
                <p className="text-primary text-sm font-medium mb-3">
                  Ex-Partner, McKinsey
                </p>
                <p className="text-gray-500 text-sm mb-4">
                  Specializes in organizational transformation and pricing
                  strategy for F500 clients.
                </p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600 font-semibold">
                    Strategy
                  </span>
                  <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600 font-semibold">
                    Pricing
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div
                className="h-64 bg-gray-200 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCjd-hZgkFC4kfxw3QGj7_4cVlHfyDV3FWHTu8GV8bs9ZPBRq4C6gA99XWwK5lwaPuKWs24McdHeEzca4xfGuS5byFdW9csilxBEzlFX9HmTKc94fDh7FdJzhl0vNTTWVmNNr3CMGEMK3MfnGilmpMQUickpHuo3AuznqfzbpD1TNlpWftYS5V6PKQpdllgt12164E--JflkPWcAlSaHXGckipPNJVxPWvuoMgBn4NR1kmcZTrNoOn-UMnmBcvsF48bx4IMp61G3jUM')",
                }}
              ></div>
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-900">David Chen</h3>
                <p className="text-primary text-sm font-medium mb-3">
                  Founder, Apex Digital
                </p>
                <p className="text-gray-500 text-sm mb-4">
                  Scaled his boutique digital transformation agency to $12M ARR
                  before exit.
                </p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600 font-semibold">
                    Scale
                  </span>
                  <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600 font-semibold">
                    M&amp;A
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div
                className="h-64 bg-gray-200 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD1Vf1ND20SaWOmpMBA0JiO2wT6eSKgEr2VYfNSNwVEjfm_TyJABGnEuX0xIQ6CYq1PQohnGwumJV130B-5lRxH9a178Fhx4IRtrGJ_-zUq8Lj_mdZGBpNDOEUtW-EDYqEdupwWwZBL487TNGTljaYgLT6sk7ZSmuHwhTgQTqB7-ZR6QhF1rmnrDPfVfAAVI_z8hz1c_ekat5T_MUwjf3UDxC8WMt4FIgzODZIWIghWBxFdjSZNsktm4oB80ZM00n0-c5PpLxdRJi_V')",
                }}
              ></div>
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-900">
                  Elena Rodriguez
                </h3>
                <p className="text-primary text-sm font-medium mb-3">
                  Former CMO, Oracle Div.
                </p>
                <p className="text-gray-500 text-sm mb-4">
                  Expert in building personal brands for executives
                  transitioning to advisory.
                </p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600 font-semibold">
                    Brand
                  </span>
                  <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600 font-semibold">
                    Marketing
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div
                className="h-64 bg-gray-200 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCJFYXJ1DI-tr5aLHLE07n1pKPY2ePI8WrQZDfLc6DLA7mFN2x9g8oSWEah9J8WLphpPB2pnfWhP5C_MwH9nJicNbVWmvaTPmIlfJRs2LZHfoac5FievJjshylwbb9kewpx-QU3EZ8ry0jPjUSG6Hy8RmeB3aeOMEIFcYcr-ieEOpLj0LdHBNDOBOsn-wNd9lkKCSizgG8LOgU8orTItdRS4vwDBubCQU8sR6NP1c5Nu8ddW3mHh2PhBmq3qlNTF--LV_1vs3IE8nfR')",
                }}
              ></div>
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-900">
                  Marcus Thorne
                </h3>
                <p className="text-primary text-sm font-medium mb-3">
                  Sales Systems Architect
                </p>
                <p className="text-gray-500 text-sm mb-4">
                  Helps consultants build automated lead generation engines that
                  run 24/7.
                </p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600 font-semibold">
                    Sales
                  </span>
                  <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600 font-semibold">
                    Systems
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="py-20 lg:py-32 bg-white relative scroll-mt-20"
        id="pricing"
      >
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[500px] h-[500px] bg-accent-gold/5 rounded-full blur-3xl -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold uppercase tracking-wider text-sm">
              Program Options
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#131118] mt-2 mb-4">
              Choose Your Path
            </h2>
            <p className="text-gray-600">
              Most executives choose the Elite Accelerator for the personalized
              guidance and network access.
            </p>
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-[768px] grid grid-cols-3 gap-0 border border-gray-200 rounded-2xl overflow-hidden">
              <div className="p-8 bg-gray-50 border-r border-b border-gray-200 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-gray-400">Features</h3>
              </div>
              <div className="p-8 bg-white border-r border-b border-gray-200 text-center relative">
                <h3 className="text-2xl font-bold text-gray-900">Self-Paced</h3>
                <p className="text-sm text-gray-500 mt-1">
                  For independent learners
                </p>
              </div>
              <div className="p-8 bg-primary/5 border-b border-primary/10 text-center relative">
                <div className="absolute top-0 right-0 bg-accent-gold text-white text-[10px] font-bold px-3 py-1 uppercase rounded-bl-lg">
                  Recommended
                </div>
                <h3 className="text-2xl font-bold text-primary">
                  Elite Accelerator
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Full mentorship &amp; access
                </p>
              </div>
              <div className="p-6 bg-gray-50 border-r border-b border-gray-200 font-medium text-gray-700">
                Full Curriculum Access
              </div>
              <div className="p-6 bg-white border-r border-b border-gray-200 text-center text-gray-700">
                Lifetime Access
              </div>
              <div className="p-6 bg-primary/5 border-b border-primary/10 text-center font-bold text-primary">
                Lifetime Access + Updates
              </div>
              <div className="p-6 bg-gray-50 border-r border-b border-gray-200 font-medium text-gray-700">
                Live Q&amp;A Sessions
              </div>
              <div className="p-6 bg-white border-r border-b border-gray-200 text-center text-gray-700">
                Monthly Group Call
              </div>
              <div className="p-6 bg-primary/5 border-b border-primary/10 text-center font-bold text-primary">
                Weekly Live Coaching
              </div>
              <div className="p-6 bg-gray-50 border-r border-b border-gray-200 font-medium text-gray-700">
                1-on-1 Mentorship
              </div>
              <div className="p-6 bg-white border-r border-b border-gray-200 text-center text-gray-300">
                <span className="material-symbols-outlined">remove</span>
              </div>
              <div className="p-6 bg-primary/5 border-b border-primary/10 text-center font-bold text-primary flex justify-center">
                <span className="material-symbols-outlined text-green-600">
                  check
                </span>
              </div>
              <div className="p-6 bg-gray-50 border-r border-b border-gray-200 font-medium text-gray-700">
                Templates &amp; Legal Docs
              </div>
              <div className="p-6 bg-white border-r border-b border-gray-200 text-center text-gray-700">
                Standard Pack
              </div>
              <div className="p-6 bg-primary/5 border-b border-primary/10 text-center font-bold text-primary">
                Premium Library
              </div>
              <div className="p-6 bg-gray-50 border-r border-b border-gray-200 font-medium text-gray-700">
                Community Access
              </div>
              <div className="p-6 bg-white border-r border-b border-gray-200 text-center text-gray-700">
                General Forum
              </div>
              <div className="p-6 bg-primary/5 border-b border-primary/10 text-center font-bold text-primary">
                Private Executive Circle
              </div>
              <div className="p-8 bg-gray-50 border-r border-gray-200"></div>
              <div className="p-8 bg-white border-r border-gray-200 text-center">
                <button className="w-full py-3 px-6 rounded-lg border-2 border-gray-200 text-gray-700 font-bold hover:border-gray-400 transition-colors">
                  Enroll for $2,497
                </button>
              </div>
              <div className="p-8 bg-primary/5 text-center">
                <button className="w-full py-3 px-6 rounded-lg bg-primary text-white font-bold hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all">
                  Apply for Accelerator
                </button>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Need a custom enterprise solution for your team?{" "}
              <a className="text-primary font-bold hover:underline" href="#">
                Contact Sales
              </a>
            </p>
          </div>
        </div>
      </section>
      <section className="py-20 bg-[#161121] relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')]"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Applications Closing Soon
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
            The next cohort begins October 15th. We limit intake to ensure every
            participant receives personalized attention from our mentors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="w-full sm:w-auto bg-accent-gold hover:bg-[#c29d2b] text-[#1a0b36] px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-xl shadow-accent-gold/20">
              Apply Now
            </button>
            <button className="w-full sm:w-auto bg-transparent border border-white/20 text-white hover:bg-white/5 px-8 py-4 rounded-xl text-lg font-bold transition-all">
              Schedule Admissions Call
            </button>
          </div>
          <p className="mt-6 text-sm text-gray-500">
            No application fee. 100% money-back guarantee for first 14 days.
          </p>
        </div>
      </section>
    </>
  );
}
