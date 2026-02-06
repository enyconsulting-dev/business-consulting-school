import React from "react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description:
    "The premier mentorship program for aspiring high-ticket consultants. Learn from former MBB partners and F500 executives.",
};

export default function Home() {
  return (
    <div className="bg-background-light text-text-dark font-display antialiased overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-accent-gold/10 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Hero Content */}
            <div className="flex flex-col gap-6 text-center lg:text-left">
              <div className="inline-flex items-center justify-center lg:justify-start gap-2 px-3 py-1 rounded-full bg-primary/10 w-fit mx-auto lg:mx-0 border border-primary/20">
                <span className="w-2 h-2 rounded-full bg-accent-gold"></span>
                <span className="text-xs font-bold text-primary uppercase tracking-wider">
                  New Cohort Enrolling Now
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#131118] leading-[1.1] tracking-tight">
                Leverage Your Experience to Build a{" "}
                <span className="text-primary">High-Value</span> Consulting
                Practice
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Transition from executive leadership to a six or seven-figure
                independent consultant with our proven accelerator program. No
                theory, just frameworks.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <button className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl text-base font-bold transition-all shadow-xl shadow-primary/25">
                  <span>Register for Masterclass</span>
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </button>
                <button className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-[#131118] border border-gray-200 px-8 py-4 rounded-xl text-base font-bold transition-all">
                  <span>View Curriculum</span>
                </button>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2 text-sm text-gray-500 pt-2">
                <div className="flex -space-x-2">
                  <div
                    className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 bg-cover bg-center"
                    data-alt="Portrait of a female executive"
                    style={{
                      backgroundImage:
                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAKeaOtFW2RN1wfz3mE7cnVSqjXxOoJTtHo0gZqORUfsyvMEll7AKoIeq4qyoaNU_jeWg8o7l5N_xUetMNjkB0PL-bqBZp_nd38eBU2DrMvj3x4LBx0PXWqndvHudbThoA9j3Ap-wvt8YX6Uel1Lv-HF5RqSgougn8upySqBO4PbJeOzcK8K3FOQL-Tir4J-mrAnNMaBS7060YwPVLiy5zXe7BhkDnSDlBVRx-Nrrx4NnNmcZ1K_x7dzv-xePb6wMdmpS3SQBqijZQp')",
                    }}
                  ></div>
                  <div
                    className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 bg-cover bg-center"
                    data-alt="Portrait of a male consultant"
                    style={{
                      backgroundImage:
                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCJFYXJ1DI-tr5aLHLE07n1pKPY2ePI8WrQZDfLc6DLA7mFN2x9g8oSWEah9J8WLphpPB2pnfWhP5C_MwH9nJicNbVWmvaTPmIlfJRs2LZHfoac5FievJjshylwbb9kewpx-QU3EZ8ry0jPjUSG6Hy8RmeB3aeOMEIFcYcr-ieEOpLj0LdHBNDOBOsn-wNd9lkKCSizgG8LOgU8orTItdRS4vwDBubCQU8sR6NP1c5Nu8ddW3mHh2PhBmq3qlNTF--LV_1vs3IE8nfR')",
                    }}
                  ></div>
                  <div
                    className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 bg-cover bg-center"
                    data-alt="Portrait of a business professional"
                    style={{
                      backgroundImage:
                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDEygagwN4KEKWssal5Z3pqK1LyX1VXH9oPxRD1bEYAKrRVZmLS4J5abNw7-r55XfkrL9alsfou0DpFDOImNGv-jHDKVVgzHi0xpvLig0fkH7mXxNub_If-OKVt2S-paDddHSjyQD9AljtDNj-SkXN1BuQldMXWIpZNRf2U4Ahv6axIQym-bMX_pP1aMQh59QHiz3zZayJtPxJz1XiM-1qKmU-87A8jwZk7b1RqWuGqfv5hdjRwJB8c37expiE_J5Noe3sAvuEeiX1A')",
                    }}
                  ></div>
                </div>
                <p>
                  <span className="font-bold text-[#131118]">500+</span>{" "}
                  Executives Trained
                </p>
              </div>
            </div>
            {/* Hero Image */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent-gold rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] bg-gray-100">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  data-alt="Executive leading a strategy meeting in a modern conference room"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCnGvzK0Yo3A_cRdiTUlBBqR-I-5Pgqr8LfR2xkPS5CiaCgy3i2G6S1HO5xYzQiirrwnBEg-7EuRDbHnJGH5NX2KEPrLxOflgQkQL5ujAIJYak4ijic6tW7dH4gcccrZ6RPiVFt4yYYL5ZwiKEA2RgppuTPTGQaoiX9mLB2skbioVSrg-sq-OHRZ1iJ3RXLKiNWeACP5z7madeyikaeivBzKZsH234SBKkG64yf4XEpaxMaNvskRldICcsXrwy7Qe7NmyzlYlV5QwOM')",
                  }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full p-6">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="material-symbols-outlined text-accent-gold">
                        verified
                      </span>
                      <p className="text-white font-semibold text-sm">
                        Certified Consultant Path
                      </p>
                    </div>
                    <p className="text-white/80 text-xs">
                      Rated 4.9/5 by Fortune 500 Alumni
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-10 border-y border-gray-100 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8">
            Trusted by executives from leading organizations
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Simple SVG logos for demonstration */}
            <div className="h-8 flex items-center text-xl font-bold font-serif text-gray-800">
              Vanguard
            </div>
            <div className="h-8 flex items-center text-xl font-bold text-gray-800 tracking-tighter">
              ORACLE
            </div>
            <div className="h-8 flex items-center text-xl font-bold text-gray-800 italic">
              Deloitte.
            </div>
            <div className="h-8 flex items-center text-xl font-bold text-gray-800">
              McK<span className="text-primary">insey</span>
            </div>
            <div className="h-8 flex items-center text-xl font-bold text-gray-800 tracking-widest">
              TESLA
            </div>
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#131118] mb-4">
              Who This Is For
            </h2>
            <p className="text-gray-600 text-lg">
              We work exclusively with experienced professionals ready to
              productize their expertise.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group relative rounded-2xl overflow-hidden shadow-lg h-[400px] cursor-pointer">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                data-alt="Senior executive woman confidently looking at camera in office"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA7dWH9YRcCXo-eiNAh7AgdOHkv9aO8cWmlCs994iPMZlfrOYJOxWUdBd9OzKYlc5KvvlkDwfk37o9OZUZ4PUISglmRb8wMENS5Pa6-DpMMrSpRFJ4Pn0WedRukalqbCgbJONulJ75dLtGIPxA4DYNbwsqgI2ayBIyxpnUzMBvoH22neIqXN9r-NAhQWTjzfNSAvH3sy89zKpSUS_i-iJyqSKJWPLeGpBXSTPRsUXswOvm1WVQjcHANLnLFeC3OnklEIx767B-gkgBY')",
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-90"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="w-12 h-1 bg-accent-gold mb-4"></div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Senior Executives
                </h3>
                <p className="text-white/90 font-medium">
                  Looking to monetize decades of leadership experience without
                  the corporate politics.
                </p>
              </div>
            </div>
            {/* Card 2 */}
            <div className="group relative rounded-2xl overflow-hidden shadow-lg h-[400px] cursor-pointer">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                data-alt="Male industry expert analyzing data on a tablet"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCjd-hZgkFC4kfxw3QGj7_4cVlHfyDV3FWHTu8GV8bs9ZPBRq4C6gA99XWwK5lwaPuKWs24McdHeEzca4xfGuS5byFdW9csilxBEzlFX9HmTKc94fDh7FdJzhl0vNTTWVmNNr3CMGEMK3MfnGilmpMQUickpHuo3AuznqfzbpD1TNlpWftYS5V6PKQpdllgt12164E--JflkPWcAlSaHXGckipPNJVxPWvuoMgBn4NR1kmcZTrNoOn-UMnmBcvsF48bx4IMp61G3jUM')",
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-90"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="w-12 h-1 bg-accent-gold mb-4"></div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Industry Experts
                </h3>
                <p className="text-white/90 font-medium">
                  Subject matter experts ready to transition from implementation
                  to high-level advisory.
                </p>
              </div>
            </div>
            {/* Card 3 */}
            <div className="group relative rounded-2xl overflow-hidden shadow-lg h-[400px] cursor-pointer">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                data-alt="Specialized professional working on strategy with team"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD1Vf1ND20SaWOmpMBA0JiO2wT6eSKgEr2VYfNSNwVEjfm_TyJABGnEuX0xIQ6CYq1PQohnGwumJV130B-5lRxH9a178Fhx4IRtrGJ_-zUq8Lj_mdZGBpNDOEUtW-EDYqEdupwWwZBL487TNGTljaYgLT6sk7ZSmuHwhTgQTqB7-ZR6QhF1rmnrDPfVfAAVI_z8hz1c_ekat5T_MUwjf3UDxC8WMt4FIgzODZIWIghWBxFdjSZNsktm4oB80ZM00n0-c5PpLxdRJi_V')",
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-90"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="w-12 h-1 bg-accent-gold mb-4"></div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Specialized Consultants
                </h3>
                <p className="text-white/90 font-medium">
                  Existing consultants wanting to scale their rates and attract
                  premium enterprise clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BCS Promise */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="flex flex-col gap-4">
              <div className="w-14 h-14 rounded-xl bg-white text-primary shadow-sm flex items-center justify-center mx-auto md:mx-0 border border-gray-100">
                <span className="material-symbols-outlined text-3xl">
                  token
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#131118]">
                Proven Frameworks
              </h3>
              <p className="text-gray-600">
                Don't reinvent the wheel. Access the exact slide decks,
                proposals, and IP used by Big 4 firms.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="w-14 h-14 rounded-xl bg-white text-primary shadow-sm flex items-center justify-center mx-auto md:mx-0 border border-gray-100">
                <span className="material-symbols-outlined text-3xl">
                  groups
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#131118]">
                Executive Network
              </h3>
              <p className="text-gray-600">
                Join a private community of high-caliber peers. Referrals and
                partnerships happen here daily.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="w-14 h-14 rounded-xl bg-white text-primary shadow-sm flex items-center justify-center mx-auto md:mx-0 border border-gray-100">
                <span className="material-symbols-outlined text-3xl">
                  monetization_on
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#131118]">
                Direct Monetization
              </h3>
              <p className="text-gray-600">
                Focus on revenue-generating activities. We teach you how to
                close high-ticket contracts fast.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Masterclass Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary/5 rounded-[2.5rem] p-8 md:p-16 lg:p-20 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
            <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
              <div className="flex flex-col gap-8">
                <div>
                  <span className="text-accent-gold font-bold uppercase tracking-wider text-sm">
                    The Curriculum
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold text-[#131118] mt-3">
                    Executive to Consultant <br />
                    Masterclass Series
                  </h2>
                </div>
                <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                      1
                    </span>
                    <div>
                      <h4 className="font-bold text-lg text-[#131118]">
                        Defining Your Niche
                      </h4>
                      <p className="text-gray-600">
                        Stop being a generalist. Identify the expensive problem
                        you solve.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                      2
                    </span>
                    <div>
                      <h4 className="font-bold text-lg text-[#131118]">
                        Packaging Your IP
                      </h4>
                      <p className="text-gray-600">
                        Turn your experience into a tangible product that sells
                        itself.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                      3
                    </span>
                    <div>
                      <h4 className="font-bold text-lg text-[#131118]">
                        Client Acquisition Systems
                      </h4>
                      <p className="text-gray-600">
                        Automated outreach strategies that get you in front of
                        decision makers.
                      </p>
                    </div>
                  </div>
                </div>
                <button className="w-fit bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl text-base font-bold transition-all shadow-xl shadow-primary/20 mt-4">
                  See Full Schedule
                </button>
              </div>
              <div className="relative">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-500 border border-gray-100">
                  <div
                    className="bg-gray-100 h-64 bg-cover bg-center"
                    data-alt="Close up of workshop materials, notebooks and pens on a wooden desk"
                    style={{
                      backgroundImage:
                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD898CI9VN11N0mZqLb3punCETn0Y0jF_St_x49qllMTSeasvC5_Wn_65AteQMUoN_ST_TeurXxw6jJoCUhWYMiS8FdtRZfELeLQR5gF9Llu0wImX9u2We860_PPZwB700cIW3o8NH8RQK2NVtPlxPK2JYK6gMMEhojKIbXGI7f03ZH6O4pvEqTSEKduLR3XkH5_5a82c_l-hEfc3Cd6BxH-gOT46YlzuMbRVTsVifKHIkUxJqvfSTcvRRZIB8qHMfq1AzYq1WGaXob')",
                    }}
                  ></div>
                  <div className="p-8">
                    <div className="flex justify-between items-center mb-6">
                      <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
                        Online &amp; Live
                      </div>
                      <div className="flex items-center gap-1 text-gray-500 text-sm">
                        <span className="material-symbols-outlined text-base">
                          schedule
                        </span>
                        <span>8 Weeks</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-2">
                      Cohort #42 Syllabus
                    </h3>
                    <p className="text-gray-500 text-sm mb-6">
                      Complete breakdown of weekly modules, live Q&amp;A
                      sessions, and guest lectures from industry titans.
                    </p>
                    <a
                      className="text-primary font-bold text-sm hover:underline"
                      href="#"
                    >
                      Download PDF Syllabus -&gt;
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Pathway Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#131118]">
              Your Path to Independence
            </h2>
          </div>
          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 z-0"></div>
            <div className="grid md:grid-cols-4 gap-8 relative z-10">
              {/* Step 1 */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-12 h-12 bg-white border-4 border-primary rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform bg-gray-50">
                  <span className="font-bold text-primary">01</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Application</h3>
                <p className="text-gray-500 text-sm">
                  Submit your profile for review by our admissions committee.
                </p>
              </div>
              {/* Step 2 */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-12 h-12 bg-white border-4 border-gray-200 group-hover:border-primary rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-all bg-gray-50">
                  <span className="font-bold text-gray-400 group-hover:text-primary">
                    02
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-2">Strategy Audit</h3>
                <p className="text-gray-500 text-sm">
                  A 1-on-1 call to assess your skills and market potential.
                </p>
              </div>
              {/* Step 3 */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-12 h-12 bg-white border-4 border-gray-200 group-hover:border-primary rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-all bg-gray-50">
                  <span className="font-bold text-gray-400 group-hover:text-primary">
                    03
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-2">The Roadmap</h3>
                <p className="text-gray-500 text-sm">
                  Receive your custom 90-day launch plan.
                </p>
              </div>
              {/* Step 4 */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-12 h-12 bg-primary border-4 border-primary rounded-full flex items-center justify-center mb-6 shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-white text-sm">
                    rocket_launch
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-2 text-primary">Launch</h3>
                <p className="text-gray-500 text-sm">
                  Begin the accelerator and sign your first client.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
