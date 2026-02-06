export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-20 pb-20 overflow-hidden bg-background-dark">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-primary/20 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-accent-gold/10 rounded-full blur-3xl -z-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-accent-gold font-bold uppercase tracking-widest text-sm mb-4 block">
            About Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight mb-8">
            Empowering the Next Generation of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
              Independent Advisors
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
            We are a collective of former Big 4 partners and executive
            consultants dedicated to helping seasoned professionals break free
            from the corporate ladder.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/5 rounded-3xl -z-10 transform -rotate-2"></div>
              <div className="rounded-2xl overflow-hidden shadow-2xl h-[600px]">
                <div
                  className="h-full w-full bg-cover bg-center"
                  data-alt="Founders discussing strategy in a high-end boardroom"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCnGvzK0Yo3A_cRdiTUlBBqR-I-5Pgqr8LfR2xkPS5CiaCgy3i2G6S1HO5xYzQiirrwnBEg-7EuRDbHnJGH5NX2KEPrLxOflgQkQL5ujAIJYak4ijic6tW7dH4gcccrZ6RPiVFt4yYYL5ZwiKEA2RgppuTPTGQaoiX9mLB2skbioVSrg-sq-OHRZ1iJ3RXLKiNWeACP5z7madeyikaeivBzKZsH234SBKkG64yf4XEpaxMaNvskRldICcsXrwy7Qe7NmyzlYlV5QwOM')",
                  }}
                ></div>
              </div>
              <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-xl shadow-xl max-w-xs hidden lg:block border border-gray-100">
                <span className="text-6xl text-primary/20 font-serif absolute top-4 left-4">
                  &quot;
                </span>
                <p className="relative z-10 text-gray-600 italic mb-4 pt-4">
                  The traditional consulting model is broken. We built the
                  alternative we wished we had.
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full bg-gray-200 bg-cover bg-center"
                    style={{
                      backgroundImage:
                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCJFYXJ1DI-tr5aLHLE07n1pKPY2ePI8WrQZDfLc6DLA7mFN2x9g8oSWEah9J8WLphpPB2pnfWhP5C_MwH9nJicNbVWmvaTPmIlfJRs2LZHfoac5FievJjshylwbb9kewpx-QU3EZ8ry0jPjUSG6Hy8RmeB3aeOMEIFcYcr-ieEOpLj0LdHBNDOBOsn-wNd9lkKCSizgG8LOgU8orTItdRS4vwDBubCQU8sR6NP1c5Nu8ddW3mHh2PhBmq3qlNTF--LV_1vs3IE8nfR')",
                    }}
                  ></div>
                  <div>
                    <p className="font-bold text-sm text-[#131118]">
                      James Sterling
                    </p>
                    <p className="text-xs text-gray-500">Co-Founder, BCS</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#131118] mb-6">
                  Our Story: From Corporate to Freedom
                </h2>
                <div className="w-20 h-1.5 bg-accent-gold rounded-full"></div>
              </div>
              <div className="prose prose-lg text-gray-600">
                <p>
                  In 2018, our founders sat in a glass-walled conference room on
                  the 45th floor of a Manhattan skyscraper. Despite &quot;making
                  it&quot; to Partner level, they felt trapped. The politics,
                  the endless travel, and the realization that their expertise
                  was being sold at a 10x markup while they saw a fraction of
                  the value.
                </p>
                <p className="mt-4">
                  They realized that the most valuable asset wasn&apos;t the
                  firm&apos;s brand name—it was their own intellectual property
                  and ability to solve complex problems.
                </p>
                <p className="mt-4">
                  Business Consulting School was born from a simple mission: to
                  democratize access to elite consulting frameworks and business
                  models. We exist to bridge the gap between being a
                  high-performing employee and a high-revenue independent
                  business owner.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div>
                  <p className="text-4xl font-bold text-primary mb-1">500+</p>
                  <p className="text-sm text-gray-500 font-medium">
                    Alumni Success Stories
                  </p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-primary mb-1">$150M+</p>
                  <p className="text-sm text-gray-500 font-medium">
                    Revenue Generated by Alumni
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#131118] mb-4">
              Our Core Mission
            </h2>
            <p className="text-gray-600 text-lg">
              We operate on a set of non-negotiable principles that prioritize
              value, integrity, and independence above all else.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-background-dark rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-accent-gold text-3xl">
                  diamond
                </span>
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">
                Premium Value
              </h3>
              <p className="text-gray-600">
                We believe that expertise deserves a premium. We teach our
                members to stop competing on price and start competing on value
                and outcomes.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-background-dark rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-accent-gold text-3xl">
                  verified_user
                </span>
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">
                Radical Integrity
              </h3>
              <p className="text-gray-600">
                Consulting is a trust-based business. We advocate for complete
                transparency with clients and delivering results that exceed the
                contract.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-background-dark rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-accent-gold text-3xl">
                  hub
                </span>
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">
                Collective Wisdom
              </h3>
              <p className="text-gray-600">
                No one succeeds in a silo. Our community shares playbooks,
                referrals, and insights, lifting the entire cohort together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-primary font-bold uppercase tracking-wider text-sm">
                Leadership
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#131118] mt-2">
                Meet the Faculty
              </h2>
            </div>
            <p className="text-gray-600 max-w-md md:text-right">
              Decades of experience across Fortune 100 boardrooms, now dedicated
              to your success.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group relative overflow-hidden rounded-xl">
              <div className="aspect-[3/4] bg-gray-200">
                <div
                  className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCJFYXJ1DI-tr5aLHLE07n1pKPY2ePI8WrQZDfLc6DLA7mFN2x9g8oSWEah9J8WLphpPB2pnfWhP5C_MwH9nJicNbVWmvaTPmIlfJRs2LZHfoac5FievJjshylwbb9kewpx-QU3EZ8ry0jPjUSG6Hy8RmeB3aeOMEIFcYcr-ieEOpLj0LdHBNDOBOsn-wNd9lkKCSizgG8LOgU8orTItdRS4vwDBubCQU8sR6NP1c5Nu8ddW3mHh2PhBmq3qlNTF--LV_1vs3IE8nfR')",
                  }}
                ></div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-white font-bold text-lg">James Sterling</h3>
                <p className="text-accent-gold text-sm font-medium">
                  Founder & CEO
                </p>
                <p className="text-gray-300 text-xs mt-2">
                  Ex-Partner at McKinsey. 20 years in Strategy.
                </p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-xl">
              <div className="aspect-[3/4] bg-gray-200">
                <div
                  className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAKeaOtFW2RN1wfz3mE7cnVSqjXxOoJTtHo0gZqORUfsyvMEll7AKoIeq4qyoaNU_jeWg8o7l5N_xUetMNjkB0PL-bqBZp_nd38eBU2DrMvj3x4LBx0PXWqndvHudbThoA9j3Ap-wvt8YX6Uel1Lv-HF5RqSgougn8upySqBO4PbJeOzcK8K3FOQL-Tir4J-mrAnNMaBS7060YwPVLiy5zXe7BhkDnSDlBVRx-Nrrx4NnNmcZ1K_x7dzv-xePb6wMdmpS3SQBqijZQp')",
                  }}
                ></div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-white font-bold text-lg">
                  Elena Rodriguez
                </h3>
                <p className="text-accent-gold text-sm font-medium">
                  Head of Curriculum
                </p>
                <p className="text-gray-300 text-xs mt-2">
                  Specialist in Operational Efficiency & Lean Six Sigma.
                </p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-xl">
              <div className="aspect-[3/4] bg-gray-200">
                <div
                  className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDEygagwN4KEKWssal5Z3pqK1LyX1VXH9oPxRD1bEYAKrRVZmLS4J5abNw7-r55XfkrL9alsfou0DpFDOImNGv-jHDKVVgzHi0xpvLig0fkH7mXxNub_If-OKVt2S-paDddHSjyQD9AljtDNj-SkXN1BuQldMXWIpZNRf2U4Ahv6axIQym-bMX_pP1aMQh59QHiz3zZayJtPxJz1XiM-1qKmU-87A8jwZk7b1RqWuGqfv5hdjRwJB8c37expiE_J5Noe3sAvuEeiX1A')",
                  }}
                ></div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-white font-bold text-lg">Marcus Chen</h3>
                <p className="text-accent-gold text-sm font-medium">
                  Growth Director
                </p>
                <p className="text-gray-300 text-xs mt-2">
                  Former CMO for Tech Startups. Sales Expert.
                </p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-xl">
              <div className="aspect-[3/4] bg-gray-200">
                <div
                  className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA7dWH9YRcCXo-eiNAh7AgdOHkv9aO8cWmlCs994iPMZlfrOYJOxWUdBd9OzKYlc5KvvlkDwfk37o9OZUZ4PUISglmRb8wMENS5Pa6-DpMMrSpRFJ4Pn0WedRukalqbCgbJONulJ75dLtGIPxA4DYNbwsqgI2ayBIyxpnUzMBvoH22neIqXN9r-NAhQWTjzfNSAvH3sy89zKpSUS_i-iJyqSKJWPLeGpBXSTPRsUXswOvm1WVQjcHANLnLFeC3OnklEIx767B-gkgBY')",
                  }}
                ></div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-white font-bold text-lg">Sarah Jenkins</h3>
                <p className="text-accent-gold text-sm font-medium">
                  Community Lead
                </p>
                <p className="text-gray-300 text-xs mt-2">
                  Connecting alumni and facilitating partnerships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Reach Section */}
      <section className="py-20 bg-background-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-no-repeat bg-center bg-contain opacity-5 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Global Reach, Local Impact
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Our alumni are transforming businesses in over 35 countries.
                From London to Singapore, New York to Dubai, the BCS methodology
                is the global standard for independent consulting.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/30">
                    <span className="material-symbols-outlined">public</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl">35+ Countries</h4>
                    <p className="text-sm text-gray-500">
                      Active consultant network
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/30">
                    <span className="material-symbols-outlined">
                      location_city
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl">12 Major Hubs</h4>
                    <p className="text-sm text-gray-500">
                      Regular local meetups & mastermind events
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-[400px] w-full bg-white/5 rounded-2xl border border-white/10 p-4 backdrop-blur-sm flex items-center justify-center">
              <div className="w-full h-full relative">
                <div className="absolute top-[30%] left-[25%] w-3 h-3 bg-accent-gold rounded-full animate-pulse shadow-[0_0_10px_#D4AF37]"></div>
                <div className="absolute top-[32%] left-[20%] w-2 h-2 bg-primary rounded-full opacity-60"></div>
                <div className="absolute top-[25%] left-[48%] w-3 h-3 bg-accent-gold rounded-full animate-pulse shadow-[0_0_10px_#D4AF37] delay-75"></div>
                <div className="absolute top-[28%] left-[52%] w-2 h-2 bg-primary rounded-full opacity-60"></div>
                <div className="absolute top-[45%] left-[55%] w-2 h-2 bg-primary rounded-full opacity-60"></div>
                <div className="absolute top-[50%] left-[75%] w-3 h-3 bg-accent-gold rounded-full animate-pulse shadow-[0_0_10px_#D4AF37] delay-150"></div>
                <div className="absolute top-[60%] left-[82%] w-2 h-2 bg-primary rounded-full opacity-60"></div>
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M 200 120 Q 300 50 400 100 T 600 200"
                    fill="none"
                    stroke="white"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  ></path>
                  <path
                    d="M 400 100 Q 500 150 600 200"
                    fill="none"
                    stroke="white"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  ></path>
                </svg>
                <div className="absolute bottom-6 right-6 bg-black/60 p-4 rounded-lg backdrop-blur-md border border-white/10">
                  <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
                    Live Activity
                  </p>
                  <p className="text-white font-mono text-sm">
                    New member joined:{" "}
                    <span className="text-accent-gold">Toronto, CA</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
