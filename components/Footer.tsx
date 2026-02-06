import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#1a0b36] text-white py-20 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to define your own worth?
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-md">
              Join the elite network of executives building high-profit
              consulting practices.
            </p>
            <Link
              href="/reviews"
              className="bg-accent-gold hover:bg-[#c29d2b] text-[#1a0b36] px-8 py-4 rounded-xl text-base font-bold transition-all shadow-lg shadow-accent-gold/20 inline-block text-center"
            >
              Apply for Next Cohort
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-lg">Program</h4>
              <Link
                className="text-gray-400 hover:text-white transition-colors"
                href="/syllabus"
              >
                Curriculum
              </Link>
              <Link
                className="text-gray-400 hover:text-white transition-colors"
                href="/mentorship"
              >
                Mentors
              </Link>
              <Link
                className="text-gray-400 hover:text-white transition-colors"
                href="/pricing"
              >
                Pricing
              </Link>
              <Link
                className="text-gray-400 hover:text-white transition-colors"
                href="/pricing"
              >
                FAQ
              </Link>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-lg">Company</h4>
              <Link
                className="text-gray-400 hover:text-white transition-colors"
                href="#"
              >
                About BCS
              </Link>
              <Link
                className="text-gray-400 hover:text-white transition-colors"
                href="#"
              >
                Careers
              </Link>
              <Link
                className="text-gray-400 hover:text-white transition-colors"
                href="#"
              >
                Contact
              </Link>
              <Link
                className="text-gray-400 hover:text-white transition-colors"
                href="#"
              >
                Press
              </Link>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-lg">Social</h4>
              <Link
                className="text-gray-400 hover:text-white transition-colors"
                href="#"
              >
                LinkedIn
              </Link>
              <Link
                className="text-gray-400 hover:text-white transition-colors"
                href="#"
              >
                Twitter
              </Link>
              <Link
                className="text-gray-400 hover:text-white transition-colors"
                href="#"
              >
                YouTube
              </Link>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2026 Business Consulting School. All rights reserved.</p>
          <div className="flex gap-6">
            <Link className="hover:text-white" href="#">
              Privacy Policy
            </Link>
            <Link className="hover:text-white" href="#">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
