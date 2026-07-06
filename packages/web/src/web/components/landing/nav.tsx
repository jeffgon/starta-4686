import { Link } from "wouter";

export function LandingNav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0a1015]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4 md:px-10">
        <Link to="/">
          <span className="font-display text-xl tracking-tight text-white">Strata</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-[#cecfd0] md:flex">
          <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
          <a href="#benefits" className="hover:text-white transition-colors">Benefits</a>
          <a href="#who-we-serve" className="hover:text-white transition-colors">Who we serve</a>
          <a href="#why-us" className="hover:text-white transition-colors">Why Strata</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/app">
            <span className="hidden text-sm text-[#cecfd0] hover:text-white transition-colors md:inline cursor-pointer">
              Sign in
            </span>
          </Link>
          <a
            href="#contact"
            className="rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
          >
            Talk to us
          </a>
        </div>
      </div>
    </header>
  );
}
