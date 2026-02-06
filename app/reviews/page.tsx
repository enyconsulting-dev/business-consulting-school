"use client";

import React, { useState } from "react";

export default function ReviewsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="bg-gray-50 dark:bg-[#161121] text-[#131118] font-display antialiased overflow-x-hidden relative">
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 sm:px-6">
          <div
            className="absolute inset-0 bg-[#161121]/60 backdrop-blur-md transition-opacity"
            onClick={closeModal}
          ></div>
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-gray-100 transform transition-all animate-[fadeIn_0.3s_ease-out]">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary via-purple-500 to-accent-gold"></div>
            <button
              onClick={closeModal}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <div className="p-8 sm:p-10">
              <div className="text-center mb-8">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20">
                  <span className="material-symbols-outlined text-primary text-3xl">
                    diversity_3
                  </span>
                </div>
                <h3 className="text-2xl font-black text-[#131118] mb-2 tracking-tight">
                  Inquire About Mentorship
                </h3>
                <p className="text-gray-600 text-sm max-w-xs mx-auto">
                  Get matched with a veteran consultant for 1-on-1 guidance.
                  Spots are limited.
                </p>
              </div>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label
                    className="block text-sm font-bold text-gray-700 mb-1.5"
                    htmlFor="fullname"
                  >
                    Full Name
                  </label>
                  <input
                    className="block w-full rounded-xl border-gray-200 shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-gray-900 bg-gray-50/50 placeholder-gray-400 sm:text-sm transition-colors"
                    id="fullname"
                    placeholder="Ex. Sarah Miller"
                    type="text"
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-bold text-gray-700 mb-1.5"
                    htmlFor="email"
                  >
                    Work Email
                  </label>
                  <input
                    className="block w-full rounded-xl border-gray-200 shadow-sm focus:border-primary focus:ring-primary py-3 px-4 text-gray-900 bg-gray-50/50 placeholder-gray-400 sm:text-sm transition-colors"
                    id="email"
                    placeholder="name@company.com"
                    type="email"
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-bold text-gray-700 mb-1.5"
                    htmlFor="mobile"
                  >
                    Mobile Number
                  </label>
                  <div className="relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 flex items-center">
                      <label className="sr-only" htmlFor="country">
                        Country
                      </label>
                      <select
                        className="h-full rounded-l-xl border-0 bg-transparent py-0 pl-3 pr-7 text-gray-500 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm font-medium"
                        id="country"
                        name="country"
                      >
                        <option>US</option>
                        <option>CA</option>
                        <option>UK</option>
                      </select>
                    </div>
                    <input
                      className="block w-full rounded-xl border-gray-200 pl-24 focus:border-primary focus:ring-primary py-3 sm:text-sm bg-gray-50/50"
                      id="mobile"
                      name="mobile"
                      placeholder="(555) 987-6543"
                      type="tel"
                    />
                  </div>
                </div>
                <div className="pt-2">
                  <button
                    className="group w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-lg shadow-primary/20 text-sm font-bold text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all"
                    type="button"
                  >
                    Check Eligibility
                    <span className="material-symbols-outlined text-sm ml-2 group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </button>
                </div>
                <div className="flex items-center justify-center gap-2 mt-6">
                  <span className="material-symbols-outlined text-green-500 text-sm">
                    lock
                  </span>
                  <p className="text-xs text-gray-400">
                    Your information is secure. No spam, ever.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Page Content */}
      <section className="relative bg-white pt-16 pb-12 lg:pt-24 lg:pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-accent-gold/5 rounded-full blur-3xl -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 w-fit mx-auto mb-6 border border-primary/20">
            <span className="material-symbols-outlined text-sm text-primary filled">
              verified
            </span>
            <span className="text-xs font-bold text-primary uppercase tracking-wider">
              Elite Mentorship Program
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#131118] mb-6 tracking-tight">
            Personal Guidance.{" "}
            <span className="text-primary">Proven Success.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Don't go it alone. Get 1-on-1 mentorship from veteran consultants
            who have already built 7-figure practices.
          </p>
          <div className="flex justify-center mb-16">
            <button
              onClick={openModal}
              className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-xl shadow-primary/30 transform hover:scale-[1.02]"
            >
              Inquire About Mentorship
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:border-primary/30 transition-colors group">
              <div className="text-3xl md:text-4xl font-black text-primary mb-2 group-hover:scale-110 transition-transform origin-center inline-block">
                1-on-1
              </div>
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                Direct Access
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:border-primary/30 transition-colors group">
              <div className="text-3xl md:text-4xl font-black text-[#131118] mb-2 group-hover:scale-110 transition-transform origin-center inline-block">
                15+ Yrs
              </div>
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                Avg. Mentor Exp
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:border-primary/30 transition-colors group">
              <div className="text-3xl md:text-4xl font-black text-[#131118] mb-2 group-hover:scale-110 transition-transform origin-center inline-block">
                500+
              </div>
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                Success Stories
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:border-primary/30 transition-colors group">
              <div className="text-3xl md:text-4xl font-black text-[#131118] mb-2 group-hover:scale-110 transition-transform origin-center inline-block">
                24/7
              </div>
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                Community Support
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#131118]">
              Mentorship Success Stories
            </h2>
            <p className="text-gray-600 mt-2">
              See what happens when you have the right guidance.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <button className="px-6 py-2 rounded-full bg-primary text-white font-bold text-sm shadow-md shadow-primary/20">
              All Mentors
            </button>
            <button className="px-6 py-2 rounded-full bg-white text-gray-600 hover:text-primary font-bold text-sm border border-gray-200 transition-colors">
              Video Testimonials
            </button>
            <button className="px-6 py-2 rounded-full bg-white text-gray-600 hover:text-primary font-bold text-sm border border-gray-200 transition-colors">
              Career Pivots
            </button>
            <button className="px-6 py-2 rounded-full bg-white text-gray-600 hover:text-primary font-bold text-sm border border-gray-200 transition-colors">
              Agency Growth
            </button>
          </div>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {/* Story 1 */}
            <div className="break-inside-avoid bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="relative rounded-xl overflow-hidden mb-5 group cursor-pointer">
                <div
                  className="aspect-video bg-gray-200 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA7dWH9YRcCXo-eiNAh7AgdOHkv9aO8cWmlCs994iPMZlfrOYJOxWUdBd9OzKYlc5KvvlkDwfk37o9OZUZ4PUISglmRb8wMENS5Pa6-DpMMrSpRFJ4Pn0WedRukalqbCgbJONulJ75dLtGIPxA4DYNbwsqgI2ayBIyxpnUzMBvoH22neIqXN9r-NAhQWTjzfNSAvH3sy89zKpSUS_i-iJyqSKJWPLeGpBXSTPRsUXswOvm1WVQjcHANLnLFeC3OnklEIx767B-gkgBY')",
                  }}
                ></div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm shadow-lg group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-primary text-3xl ml-1">
                      play_arrow
                    </span>
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded">
                  2:14
                </div>
              </div>
              <div className="px-2">
                <div className="flex items-center gap-1 mb-3 text-accent-gold">
                  <span
                    className="material-symbols-outlined text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span
                    className="material-symbols-outlined text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span
                    className="material-symbols-outlined text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span
                    className="material-symbols-outlined text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span
                    className="material-symbols-outlined text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                </div>
                <p className="text-gray-800 font-medium text-lg leading-snug mb-4">
                  "My mentor helped me package my 15 years of supply chain
                  experience into a $50k offer. The guidance was specific and
                  actionable."
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-gray-50">
                  <div
                    className="w-10 h-10 rounded-full bg-gray-200 bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA7dWH9YRcCXo-eiNAh7AgdOHkv9aO8cWmlCs994iPMZlfrOYJOxWUdBd9OzKYlc5KvvlkDwfk37o9OZUZ4PUISglmRb8wMENS5Pa6-DpMMrSpRFJ4Pn0WedRukalqbCgbJONulJ75dLtGIPxA4DYNbwsqgI2ayBIyxpnUzMBvoH22neIqXN9r-NAhQWTjzfNSAvH3sy89zKpSUS_i-iJyqSKJWPLeGpBXSTPRsUXswOvm1WVQjcHANLnLFeC3OnklEIx767B-gkgBY')",
                    }}
                  ></div>
                  <div>
                    <h4 className="text-sm font-bold text-[#131118]">
                      Elena R.
                    </h4>
                    <p className="text-xs text-gray-500">
                      Former Director of Ops @ Amazon
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Story 2 */}
            <div className="break-inside-avoid bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-1 text-accent-gold">
                  <span
                    className="material-symbols-outlined text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span
                    className="material-symbols-outlined text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span
                    className="material-symbols-outlined text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span
                    className="material-symbols-outlined text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span
                    className="material-symbols-outlined text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                </div>
                <span className="text-gray-300 text-4xl serif leading-none h-4 overflow-visible">
                  "
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#131118] mb-3">
                Escaped the 9-5 grind
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                I was skeptical that I could match my VP salary in my first
                year. Following the BCS mentorship roadmap, I replaced my income
                in month 4 and have doubled it since.
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-full bg-gray-200 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCJFYXJ1DI-tr5aLHLE07n1pKPY2ePI8WrQZDfLc6DLA7mFN2x9g8oSWEah9J8WLphpPB2pnfWhP5C_MwH9nJicNbVWmvaTPmIlfJRs2LZHfoac5FievJjshylwbb9kewpx-QU3EZ8ry0jPjUSG6Hy8RmeB3aeOMEIFcYcr-ieEOpLj0LdHBNDOBOsn-wNd9lkKCSizgG8LOgU8orTItdRS4vwDBubCQU8sR6NP1c5Nu8ddW3mHh2PhBmq3qlNTF--LV_1vs3IE8nfR')",
                  }}
                ></div>
                <div>
                  <h4 className="text-sm font-bold text-[#131118]">
                    Marcus Chen
                  </h4>
                  <p className="text-xs text-gray-500">
                    Independent FinTech Advisor
                  </p>
                  <p className="text-[10px] text-primary font-semibold mt-0.5">
                    Verified Mentee
                  </p>
                </div>
              </div>
            </div>

            {/* Story 3 */}
            <div className="break-inside-avoid bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="relative rounded-xl overflow-hidden mb-5 group cursor-pointer">
                <div
                  className="aspect-[4/5] bg-gray-200 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCjd-hZgkFC4kfxw3QGj7_4cVlHfyDV3FWHTu8GV8bs9ZPBRq4C6gA99XWwK5lwaPuKWs24McdHeEzca4xfGuS5byFdW9csilxBEzlFX9HmTKc94fDh7FdJzhl0vNTTWVmNNr3CMGEMK3MfnGilmpMQUickpHuo3AuznqfzbpD1TNlpWftYS5V6PKQpdllgt12164E--JflkPWcAlSaHXGckipPNJVxPWvuoMgBn4NR1kmcZTrNoOn-UMnmBcvsF48bx4IMp61G3jUM')",
                  }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-white/20 border border-white/50 rounded-full flex items-center justify-center backdrop-blur-md shadow-lg group-hover:bg-primary group-hover:border-primary transition-colors">
                    <span className="material-symbols-outlined text-white text-3xl ml-1">
                      play_arrow
                    </span>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-bold text-lg leading-snug">
                    "My mentor helped me close a $120k contract."
                  </p>
                </div>
              </div>
              <div className="px-2 pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full bg-gray-200 bg-cover bg-center"
                      style={{
                        backgroundImage:
                          "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCjd-hZgkFC4kfxw3QGj7_4cVlHfyDV3FWHTu8GV8bs9ZPBRq4C6gA99XWwK5lwaPuKWs24McdHeEzca4xfGuS5byFdW9csilxBEzlFX9HmTKc94fDh7FdJzhl0vNTTWVmNNr3CMGEMK3MfnGilmpMQUickpHuo3AuznqfzbpD1TNlpWftYS5V6PKQpdllgt12164E--JflkPWcAlSaHXGckipPNJVxPWvuoMgBn4NR1kmcZTrNoOn-UMnmBcvsF48bx4IMp61G3jUM')",
                      }}
                    ></div>
                    <div>
                      <h4 className="text-sm font-bold text-[#131118]">
                        James T.
                      </h4>
                      <p className="text-xs text-gray-500">
                        Former Strategy Lead
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 text-accent-gold">
                    <span
                      className="material-symbols-outlined text-sm"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span className="text-sm font-bold ml-1 text-gray-800">
                      5.0
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Story 4 */}
            <div className="break-inside-avoid bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-4 -mt-4"></div>
              <div className="flex items-center gap-1 text-accent-gold mb-4 relative z-10">
                <span
                  className="material-symbols-outlined text-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined text-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined text-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined text-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined text-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed relative z-10">
                "I was tired of giving away my best ideas in boardrooms. BCS
                taught me how to package my specific knowledge into a repeatable
                consulting product. I now work 25 hours a week and earn more
                than I did as a C-suite executive."
              </p>
              <div className="flex items-center gap-3 relative z-10">
                <div
                  className="w-12 h-12 rounded-full bg-gray-200 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDEygagwN4KEKWssal5Z3pqK1LyX1VXH9oPxRD1bEYAKrRVZmLS4J5abNw7-r55XfkrL9alsfou0DpFDOImNGv-jHDKVVgzHi0xpvLig0fkH7mXxNub_If-OKVt2S-paDddHSjyQD9AljtDNj-SkXN1BuQldMXWIpZNRf2U4Ahv6axIQym-bMX_pP1aMQh59QHiz3zZayJtPxJz1XiM-1qKmU-87A8jwZk7b1RqWuGqfv5hdjRwJB8c37expiE_J5Noe3sAvuEeiX1A')",
                  }}
                ></div>
                <div>
                  <h4 className="text-sm font-bold text-[#131118]">
                    Sarah Jenkins
                  </h4>
                  <p className="text-xs text-gray-500">
                    Founder, Jenkins & Co Strategy
                  </p>
                </div>
              </div>
            </div>

            {/* Story 5 */}
            <div className="break-inside-avoid bg-primary rounded-2xl p-8 shadow-lg text-white text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                  <span className="material-symbols-outlined text-3xl">
                    trending_up
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-2">Student Win</h3>
                <p className="text-white/80 mb-6">
                  "Just signed my first retainer client at $8,500/month for 6
                  months. That's $51k booked in my first 30 days."
                </p>
                <div className="inline-block bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10">
                  <p className="text-sm font-bold">David K., Batch #41</p>
                </div>
              </div>
            </div>

            {/* Story 6 */}
            <div className="break-inside-avoid bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="relative rounded-xl overflow-hidden mb-5 group cursor-pointer">
                <div
                  className="aspect-video bg-gray-200 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD1Vf1ND20SaWOmpMBA0JiO2wT6eSKgEr2VYfNSNwVEjfm_TyJABGnEuX0xIQ6CYq1PQohnGwumJV130B-5lRxH9a178Fhx4IRtrGJ_-zUq8Lj_mdZGBpNDOEUtW-EDYqEdupwWwZBL487TNGTljaYgLT6sk7ZSmuHwhTgQTqB7-ZR6QhF1rmnrDPfVfAAVI_z8hz1c_ekat5T_MUwjf3UDxC8WMt4FIgzODZIWIghWBxFdjSZNsktm4oB80ZM00n0-c5PpLxdRJi_V')",
                  }}
                ></div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm shadow-lg group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-primary text-3xl ml-1">
                      play_arrow
                    </span>
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded">
                  5:42
                </div>
              </div>
              <div className="px-2">
                <div className="flex items-center gap-1 mb-3 text-accent-gold">
                  <span
                    className="material-symbols-outlined text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span
                    className="material-symbols-outlined text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span
                    className="material-symbols-outlined text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span
                    className="material-symbols-outlined text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span
                    className="material-symbols-outlined text-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                </div>
                <p className="text-gray-800 font-medium text-lg leading-snug mb-4">
                  "Moving from 'hourly rate' to 'value-based pricing' changed my
                  life. I used to charge $200/hr, now I charge $15k per
                  workshop."
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-gray-50">
                  <div
                    className="w-10 h-10 rounded-full bg-gray-200 bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD1Vf1ND20SaWOmpMBA0JiO2wT6eSKgEr2VYfNSNwVEjfm_TyJABGnEuX0xIQ6CYq1PQohnGwumJV130B-5lRxH9a178Fhx4IRtrGJ_-zUq8Lj_mdZGBpNDOEUtW-EDYqEdupwWwZBL487TNGTljaYgLT6sk7ZSmuHwhTgQTqB7-ZR6QhF1rmnrDPfVfAAVI_z8hz1c_ekat5T_MUwjf3UDxC8WMt4FIgzODZIWIghWBxFdjSZNsktm4oB80ZM00n0-c5PpLxdRJi_V')",
                    }}
                  ></div>
                  <div>
                    <h4 className="text-sm font-bold text-[#131118]">
                      Michael Ross
                    </h4>
                    <p className="text-xs text-gray-500">
                      Leadership Consultant
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Story 7 */}
            <div className="break-inside-avoid bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center gap-1 text-accent-gold mb-4">
                <span
                  className="material-symbols-outlined text-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined text-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined text-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined text-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span
                  className="material-symbols-outlined text-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#131118] mb-2">
                No fluff, just tactics
              </h3>
              <p className="text-gray-600 mb-6">
                "Unlike other 'gurus', BCS gives you the actual templates,
                contracts, and sales scripts. It's a business in a box for
                serious professionals."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                  AR
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#131118]">
                    Amanda R.
                  </h4>
                  <p className="text-xs text-gray-500">Former Marketing VP</p>
                </div>
              </div>
            </div>

            {/* Story 8 */}
            <div className="break-inside-avoid bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div
                className="h-48 bg-cover bg-center relative"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCnGvzK0Yo3A_cRdiTUlBBqR-I-5Pgqr8LfR2xkPS5CiaCgy3i2G6S1HO5xYzQiirrwnBEg-7EuRDbHnJGH5NX2KEPrLxOflgQkQL5ujAIJYak4ijic6tW7dH4gcccrZ6RPiVFt4yYYL5ZwiKEA2RgppuTPTGQaoiX9mLB2skbioVSrg-sq-OHRZ1iJ3RXLKiNWeACP5z7madeyikaeivBzKZsH234SBKkG64yf4XEpaxMaNvskRldICcsXrwy7Qe7NmyzlYlV5QwOM')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
                  <div className="flex items-center gap-1 text-accent-gold mb-1">
                    <span
                      className="material-symbols-outlined text-sm"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span
                      className="material-symbols-outlined text-sm"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span
                      className="material-symbols-outlined text-sm"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span
                      className="material-symbols-outlined text-sm"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span
                      className="material-symbols-outlined text-sm"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  </div>
                  <p className="text-white font-bold text-lg">
                    "The community is incredible."
                  </p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-sm mb-4">
                  "Being around other high-level executives who are also
                  building their practices was the motivation I needed. The
                  networking opportunities alone paid for the course."
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full bg-gray-200 bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAKeaOtFW2RN1wfz3mE7cnVSqjXxOoJTtHo0gZqORUfsyvMEll7AKoIeq4qyoaNU_jeWg8o7l5N_xUetMNjkB0PL-bqBZp_nd38eBU2DrMvj3x4LBx0PXWqndvHudbThoA9j3Ap-wvt8YX6Uel1Lv-HF5RqSgougn8upySqBO4PbJeOzcK8K3FOQL-Tir4J-mrAnNMaBS7060YwPVLiy5zXe7BhkDnSDlBVRx-Nrrx4NnNmcZ1K_x7dzv-xePb6wMdmpS3SQBqijZQp')",
                    }}
                  ></div>
                  <div>
                    <h4 className="text-sm font-bold text-[#131118]">
                      Jennifer Wu
                    </h4>
                    <p className="text-xs text-gray-500">
                      Healthcare Consultant
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-16 text-center">
            <button className="bg-white hover:bg-gray-50 text-[#131118] border border-gray-200 px-8 py-3 rounded-xl text-sm font-bold transition-all shadow-sm">
              Load More Success Stories
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#131118] mb-6">
            Ready to become our next{" "}
            <span className="gold-gradient-text">Mentorship Success?</span>
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Apply today to see if you qualify for the Executive Mentorship
            program. Spaces are limited for the upcoming cohort.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={openModal}
              className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-xl text-lg font-bold transition-all shadow-xl shadow-primary/25"
            >
              <span>Apply Now</span>
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </button>
          </div>
          <p className="mt-6 text-sm text-gray-400">
            100% Satisfaction Guarantee. 14-Day Refund Policy.
          </p>
        </div>
      </section>
    </div>
  );
}
