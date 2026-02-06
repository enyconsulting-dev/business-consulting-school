import Link from "next/link";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white">
                <span className="material-symbols-outlined">school</span>
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-[#131118]">
                BCS
              </span>
            </Link>
          </div>
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              className="text-sm font-semibold text-gray-600 hover:text-primary transition-colors"
              href="/program"
            >
              Program
            </Link>
            <Link
              className="text-sm font-semibold text-gray-600 hover:text-primary transition-colors"
              href="/syllabus"
            >
              Curriculum
            </Link>
            <Link
              className="text-sm font-semibold text-gray-600 hover:text-primary transition-colors"
              href="/mentorship"
            >
              Mentorship
            </Link>
            <Link
              className="text-sm font-semibold text-gray-600 hover:text-primary transition-colors"
              href="/pricing"
            >
              Pricing
            </Link>
            <Link
              className="text-sm font-semibold text-gray-600 hover:text-primary transition-colors"
              href="/reviews"
            >
              Reviews
            </Link>
          </div>
          {/* CTA */}
          <div className="flex items-center gap-4">
            <Link
              href="/pricing"
              className="hidden md:flex bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg text-sm font-bold transition-all shadow-lg shadow-primary/20"
            >
              Register
            </Link>
            {/* Mobile Menu Button */}
            <button className="md:hidden p-2 rounded-md text-gray-600 hover:text-primary hover:bg-gray-100">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
