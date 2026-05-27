import { useState, useEffect } from "react";
import { Link } from "wouter";
import logo from "@/assets/branding/goalbite-logo.png";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Sticky Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl border-slate-200/50 shadow-sm py-3"
            : "bg-white/95 backdrop-blur-md border-slate-100 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <img src={logo} alt="GoalBite" className="w-9 h-9 rounded-xl object-cover shadow-sm" />
            <span className="font-bold text-slate-900 text-xl tracking-tight">GoalBite</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/features" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">Features</Link>
            <Link href="/how-it-works" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">How It Works</Link>
            <Link href="/pricing" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">Pricing</Link>
            <Link href="/about" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">About</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition px-2 py-2">
              Sign In
            </Link>
            <Link
              href="/signup"
              className="text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-full transition shadow-sm hover:shadow-md"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main className="pt-20">{children}</main>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white pt-20 pb-10 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-6">
              <img src={logo} alt="GoalBite" className="w-9 h-9 rounded-xl object-cover shadow-sm" />
              <span className="font-bold text-slate-900 text-xl tracking-tight">GoalBite</span>
            </div>
            <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
              Precision nutrition intelligence for high performers. Stop guessing, start executing.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Product</h4>
            <ul className="space-y-3">
              <li><Link href="/features" className="text-sm text-slate-500 hover:text-emerald-600 transition">Features</Link></li>
              <li><Link href="/how-it-works" className="text-sm text-slate-500 hover:text-emerald-600 transition">How It Works</Link></li>
              <li><Link href="/pricing" className="text-sm text-slate-500 hover:text-emerald-600 transition">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-sm text-slate-500 hover:text-emerald-600 transition">About</Link></li>
              <li><Link href="/blog" className="text-sm text-slate-500 hover:text-emerald-600 transition">Blog</Link></li>
              <li><Link href="/careers" className="text-sm text-slate-500 hover:text-emerald-600 transition">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Resources</h4>
            <ul className="space-y-3">
              <li><Link href="/docs" className="text-sm text-slate-500 hover:text-emerald-600 transition">Docs</Link></li>
              <li><Link href="/privacy" className="text-sm text-slate-500 hover:text-emerald-600 transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-sm text-slate-500 hover:text-emerald-600 transition">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium text-slate-400">© 2025 GoalBite. All rights reserved.</p>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center hover:bg-slate-100 transition cursor-pointer text-slate-400 hover:text-slate-600">
              <span className="text-xs font-bold">X</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center hover:bg-slate-100 transition cursor-pointer text-slate-400 hover:text-slate-600">
              <span className="text-xs font-bold">in</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
