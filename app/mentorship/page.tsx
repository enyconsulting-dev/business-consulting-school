import React from "react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentorship",
  description:
    "Meet our mentors - active industry practitioners from top consulting firms and Fortune 500 companies.",
};

export default function MentorshipPage() {
  return (
    <div className="bg-gray-50 dark:bg-[#161121] text-[#131118] font-display antialiased overflow-x-hidden">
      <section className="relative bg-white pt-16 pb-12 lg:pt-24 lg:pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-accent-gold/5 rounded-full blur-3xl -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-gold/10 w-fit mx-auto mb-6 border border-accent-gold/30">
            <span className="material-symbols-outlined text-sm text-accent-gold filled">
              diamond
            </span>
            <span className="text-xs font-bold text-accent-gold uppercase tracking-wider">
              Exclusive Access Unlocked
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#131118] mb-6 tracking-tight leading-tight">
            Master the Game with <br className="hidden md:block" />
            <span className="text-primary">Executive Mentors</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            You've qualified for our premium tier. Get matched with a former MBB
            consultant or Fortune 500 executive who has already walked the path
            you're on.
          </p>
        </div>
      </section>

      <section className="py-12 bg-gray-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#131118] mb-4">
              Meet Your Potential Mentors
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our mentors are not career coaches; they are active industry
              practitioners with decades of high-level experience.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Elena Rodriguez */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
              <div className="h-24 bg-gradient-to-r from-gray-900 to-gray-800 relative">
                <div className="absolute -bottom-10 left-6 p-1 bg-white rounded-full">
                  <div
                    className="w-20 h-20 rounded-full bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA7dWH9YRcCXo-eiNAh7AgdOHkv9aO8cWmlCs994iPMZlfrOYJOxWUdBd9OzKYlc5KvvlkDwfk37o9OZUZ4PUISglmRb8wMENS5Pa6-DpMMrSpRFJ4Pn0WedRukalqbCgbJONulJ75dLtGIPxA4DYNbwsqgI2ayBIyxpnUzMBvoH22neIqXN9r-NAhQWTjzfNSAvH3sy89zKpSUS_i-iJyqSKJWPLeGpBXSTPRsUXswOvm1WVQjcHANLnLFeC3OnklEIx767B-gkgBY')",
                    }}
                  ></div>
                </div>
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                  <span className="text-xs font-bold text-white tracking-wide">
                    STRATEGY
                  </span>
                </div>
              </div>
              <div className="pt-12 pb-8 px-6">
                <h3 className="text-xl font-bold text-[#131118]">
                  Elena Rodriguez
                </h3>
                <p className="text-primary font-semibold text-sm mb-4">
                  Managing Partner
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-gray-100 text-xs font-bold text-gray-600 border border-gray-200">
                    Ex-McKinsey
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-gray-100 text-xs font-bold text-gray-600 border border-gray-200">
                    Ex-Google VP
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  "I help consultants package their IP into 7-figure offers. My
                  specialty is moving from hourly billing to value-based
                  retainers."
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <div className="flex items-center gap-1 text-accent-gold">
                    <span
                      className="material-symbols-outlined text-sm"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span className="text-sm font-bold text-gray-700">5.0</span>
                  </div>
                  <span className="text-xs font-semibold text-gray-400">
                    12 mentees this cohort
                  </span>
                </div>
              </div>
            </div>

            {/* Marcus Chen */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
              <div className="h-24 bg-gradient-to-r from-[#005587] to-[#003d61] relative">
                <div className="absolute -bottom-10 left-6 p-1 bg-white rounded-full">
                  <div
                    className="w-20 h-20 rounded-full bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCJFYXJ1DI-tr5aLHLE07n1pKPY2ePI8WrQZDfLc6DLA7mFN2x9g8oSWEah9J8WLphpPB2pnfWhP5C_MwH9nJicNbVWmvaTPmIlfJRs2LZHfoac5FievJjshylwbb9kewpx-QU3EZ8ry0jPjUSG6Hy8RmeB3aeOMEIFcYcr-ieEOpLj0LdHBNDOBOsn-wNd9lkKCSizgG8LOgU8orTItdRS4vwDBubCQU8sR6NP1c5Nu8ddW3mHh2PhBmq3qlNTF--LV_1vs3IE8nfR')",
                    }}
                  ></div>
                </div>
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                  <span className="text-xs font-bold text-white tracking-wide">
                    OPERATIONS
                  </span>
                </div>
              </div>
              <div className="pt-12 pb-8 px-6">
                <h3 className="text-xl font-bold text-[#131118]">
                  Marcus Chen
                </h3>
                <p className="text-primary font-semibold text-sm mb-4">
                  Operations Director
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-gray-100 text-xs font-bold text-gray-600 border border-gray-200">
                    Ex-Deloitte
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-gray-100 text-xs font-bold text-gray-600 border border-gray-200">
                    Supply Chain Expert
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  "Specializing in operational efficiency and lean six sigma
                  implementations. I'll help you productize your operational
                  knowledge."
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <div className="flex items-center gap-1 text-accent-gold">
                    <span
                      className="material-symbols-outlined text-sm"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span className="text-sm font-bold text-gray-700">4.9</span>
                  </div>
                  <span className="text-xs font-semibold text-gray-400">
                    8 mentees this cohort
                  </span>
                </div>
              </div>
            </div>

            {/* Sarah Jenkins */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
              <div className="h-24 bg-gradient-to-r from-[#2d6a4f] to-[#1b4332] relative">
                <div className="absolute -bottom-10 left-6 p-1 bg-white rounded-full">
                  <div
                    className="w-20 h-20 rounded-full bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDEygagwN4KEKWssal5Z3pqK1LyX1VXH9oPxRD1bEYAKrRVZmLS4J5abNw7-r55XfkrL9alsfou0DpFDOImNGv-jHDKVVgzHi0xpvLig0fkH7mXxNub_If-OKVt2S-paDddHSjyQD9AljtDNj-SkXN1BuQldMXWIpZNRf2U4Ahv6axIQym-bMX_pP1aMQh59QHiz3zZayJtPxJz1XiM-1qKmU-87A8jwZk7b1RqWuGqfv5hdjRwJB8c37expiE_J5Noe3sAvuEeiX1A')",
                    }}
                  ></div>
                </div>
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                  <span className="text-xs font-bold text-white tracking-wide">
                    LEADERSHIP
                  </span>
                </div>
              </div>
              <div className="pt-12 pb-8 px-6">
                <h3 className="text-xl font-bold text-[#131118]">
                  Sarah Jenkins
                </h3>
                <p className="text-primary font-semibold text-sm mb-4">
                  Executive Coach
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-gray-100 text-xs font-bold text-gray-600 border border-gray-200">
                    Ex-BCG Principal
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-gray-100 text-xs font-bold text-gray-600 border border-gray-200">
                    Board Advisor
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  "My focus is on helping you navigate C-suite politics and
                  landing high-ticket advisory roles. Let's build your
                  authority."
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <div className="flex items-center gap-1 text-accent-gold">
                    <span
                      className="material-symbols-outlined text-sm"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span className="text-sm font-bold text-gray-700">5.0</span>
                  </div>
                  <span className="text-xs font-semibold text-gray-400">
                    Full (Waitlist Only)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-3 py-1 rounded bg-primary/10 text-primary font-bold text-xs uppercase tracking-wide mb-4">
                The Process
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-[#131118] mb-6">
                Personalized Matching & <br />
                <span className="text-primary">Weekly Cadence</span>
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                We don't believe in cookie-cutter advice. Your mentorship
                journey is tailored to your specific industry background and
                consulting goals.
              </p>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary border border-primary/10">
                    <span className="material-symbols-outlined">
                      person_search
                    </span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">
                      1. Profile Deep-Dive
                    </h4>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      We analyze your corporate history, skills, and income
                      goals to identify your unique value proposition in the
                      market.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary border border-primary/10">
                    <span className="material-symbols-outlined">handshake</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">
                      2. Executive Match
                    </h4>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      You are paired with a mentor who has successfully built a
                      consulting practice in your specific niche (e.g., Tech,
                      Finance, Ops).
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary border border-primary/10">
                    <span className="material-symbols-outlined">
                      calendar_clock
                    </span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">
                      3. Weekly 1:1 Strategy
                    </h4>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      Meet weekly via Zoom to review your progress, refine your
                      offer, and role-play sales calls before you get on the
                      phone with real clients.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent-gold/20 rounded-3xl blur-2xl transform rotate-3"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-100 p-8">
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                  <h3 className="font-bold text-lg text-gray-800">
                    Mentorship Roadmap
                  </h3>
                  <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded">
                    Active
                  </span>
                </div>
                <div className="space-y-6 relative">
                  <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-gray-100"></div>
                  <div className="flex gap-4 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30 flex-shrink-0 border-2 border-white">
                      1
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 w-full border border-gray-100">
                      <div className="flex justify-between mb-1">
                        <h5 className="font-bold text-gray-900 text-sm">
                          Week 1-2: Offer Structuring
                        </h5>
                        <span className="text-xs text-gray-400">Done</span>
                      </div>
                      <p className="text-xs text-gray-500">
                        Packaging your expertise into a high-ticket offer.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center shadow-md border-2 border-primary flex-shrink-0">
                      2
                    </div>
                    <div className="bg-white rounded-lg p-4 w-full border border-primary/20 shadow-sm ring-1 ring-primary/10">
                      <div className="flex justify-between mb-1">
                        <h5 className="font-bold text-primary text-sm">
                          Week 3-4: Go-to-Market
                        </h5>
                        <span className="text-xs text-primary font-bold">
                          Current
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        Launching your outreach campaigns on LinkedIn.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center border-2 border-white flex-shrink-0">
                      3
                    </div>
                    <div className="bg-white rounded-lg p-4 w-full border border-gray-100 opacity-60">
                      <div className="flex justify-between mb-1">
                        <h5 className="font-bold text-gray-900 text-sm">
                          Week 5-8: Sales Mastery
                        </h5>
                        <span className="text-xs text-gray-400">Locked</span>
                      </div>
                      <p className="text-xs text-gray-500">
                        Closing your first 3 retainer clients.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-[#131118] mb-4">
              Book Your Discovery Call
            </h2>
            <p className="text-gray-600 max-w-lg mx-auto">
              Speak with an admissions advisor to verify your eligibility and
              discuss which executive mentor is the best fit for your
              background.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col md:flex-row h-auto md:h-[600px]">
            <div className="md:w-1/3 bg-[#131118] p-8 text-white flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/20 rounded-full blur-3xl -mr-12 -mt-12 pointer-events-none"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-accent-gold">
                    school
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-2">Discovery Call</h3>
                <p className="text-gray-400 text-sm mb-8">
                  BCS Executive Program
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm">
                    <span className="material-symbols-outlined text-gray-400">
                      schedule
                    </span>
                    <span>30 Minutes</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="material-symbols-outlined text-gray-400">
                      videocam
                    </span>
                    <span>Zoom Video</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="material-symbols-outlined text-gray-400">
                      group
                    </span>
                    <span>1-on-1 Session</span>
                  </div>
                </div>
              </div>
              <div className="relative z-10 mt-8 pt-8 border-t border-white/10">
                <p className="text-xs text-gray-400 italic">
                  "This call clarified exactly how my corporate skills translate
                  to consulting."
                </p>
                <p className="text-xs font-bold mt-2 text-accent-gold">
                  - Recent Applicant
                </p>
              </div>
            </div>
            <div className="md:w-2/3 p-6 md:p-8 bg-white relative">
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-bold text-lg text-gray-900">
                  Select a Date & Time
                </h4>
                <div className="flex gap-1">
                  <button className="p-1 hover:bg-gray-100 rounded text-gray-400">
                    <span className="material-symbols-outlined">
                      chevron_left
                    </span>
                  </button>
                  <span className="font-bold text-sm flex items-center">
                    October 2023
                  </span>
                  <button className="p-1 hover:bg-gray-100 rounded text-gray-600">
                    <span className="material-symbols-outlined">
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>
              <div className="flex gap-4 h-full pb-8">
                <div className="w-1/3 border-r border-gray-100 pr-4 space-y-2">
                  <div className="p-3 rounded-lg text-center cursor-pointer hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-colors">
                    <div className="text-xs text-gray-500 uppercase font-bold">
                      Mon
                    </div>
                    <div className="text-lg font-bold text-gray-900">16</div>
                  </div>
                  <div className="p-3 rounded-lg text-center bg-primary text-white shadow-md shadow-primary/30">
                    <div className="text-xs text-white/80 uppercase font-bold">
                      Tue
                    </div>
                    <div className="text-lg font-bold">17</div>
                  </div>
                  <div className="p-3 rounded-lg text-center cursor-pointer hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-colors">
                    <div className="text-xs text-gray-500 uppercase font-bold">
                      Wed
                    </div>
                    <div className="text-lg font-bold text-gray-900">18</div>
                  </div>
                  <div className="p-3 rounded-lg text-center cursor-pointer hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-colors">
                    <div className="text-xs text-gray-500 uppercase font-bold">
                      Thu
                    </div>
                    <div className="text-lg font-bold text-gray-900">19</div>
                  </div>
                </div>
                <div className="w-2/3 space-y-3 overflow-y-auto max-h-[400px] custom-scrollbar pr-2">
                  <button className="w-full py-3 px-4 rounded border border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all text-sm flex justify-between group">
                    <span>09:00 AM</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                      Confirm
                    </span>
                  </button>
                  <button className="w-full py-3 px-4 rounded border border-gray-200 text-gray-600 font-bold hover:border-primary hover:text-primary transition-all text-sm text-left">
                    10:30 AM
                  </button>
                  <button className="w-full py-3 px-4 rounded border border-gray-200 text-gray-600 font-bold hover:border-primary hover:text-primary transition-all text-sm text-left">
                    01:00 PM
                  </button>
                  <button className="w-full py-3 px-4 rounded border border-gray-200 text-gray-600 font-bold hover:border-primary hover:text-primary transition-all text-sm text-left">
                    02:30 PM
                  </button>
                  <button className="w-full py-3 px-4 rounded border border-gray-200 text-gray-600 font-bold hover:border-primary hover:text-primary transition-all text-sm text-left">
                    04:00 PM
                  </button>
                </div>
              </div>
            </div>
          </div>
          <p className="text-center mt-6 text-sm text-gray-400">
            Times are shown in your local timezone.
          </p>
        </div>
      </section>
    </div>
  );
}
