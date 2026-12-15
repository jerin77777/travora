import Link from 'next/link';

export function MarketingHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between gap-4 px-5">
        <Link href="/" aria-label="Travora home" className="shrink-0">
          <img src="/logo.png" alt="Travora" className="h-9 object-contain" />
        </Link>

        <nav
          className="hidden items-center gap-6 text-sm font-semibold text-slate-600 lg:flex"
          aria-label="Main navigation"
        >
          <Link href="/features" className="hover:text-emerald-700">
            Features
          </Link>
          <Link href="/solutions" className="hover:text-emerald-700">
            Solutions
          </Link>
          <Link href="/compare" className="hover:text-emerald-700">
            Compare
          </Link>
          <Link href="/pricing" className="hover:text-emerald-700">
            Pricing
          </Link>
          <Link href="/resources" className="hover:text-emerald-700">
            Resources
          </Link>
          <Link href="/docs" className="hover:text-emerald-700">
            Docs
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/dashboard"
            className="hidden px-3 py-2 text-sm font-semibold text-slate-700 hover:text-emerald-700 sm:block"
          >
            Sign in
          </Link>
          <Link
            href="/book-demo"
            className="rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-800"
          >
            Book a Demo
          </Link>
        </div>
      </div>

      {/* Accessible mobile/tablet secondary link strip */}
      <nav
        aria-label="Mobile navigation"
        className="flex items-center gap-4 overflow-x-auto border-t border-slate-100 bg-slate-50/80 px-5 py-2 text-xs font-semibold text-slate-600 lg:hidden"
      >
        <Link href="/features" className="shrink-0 hover:text-emerald-700">Features</Link>
        <Link href="/solutions" className="shrink-0 hover:text-emerald-700">Solutions</Link>
        <Link href="/compare" className="shrink-0 hover:text-emerald-700">Compare</Link>
        <Link href="/alternatives" className="shrink-0 hover:text-emerald-700">Alternatives</Link>
        <Link href="/pricing" className="shrink-0 hover:text-emerald-700">Pricing</Link>
        <Link href="/resources" className="shrink-0 hover:text-emerald-700">Resources</Link>
        <Link href="/faq" className="shrink-0 hover:text-emerald-700">FAQ</Link>
        <Link href="/docs" className="shrink-0 hover:text-emerald-700">Docs</Link>
      </nav>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
        <div>
          <img src="/logo-white.png" alt="Travora" className="h-9" />
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
            Fleet operations management software for Indian tour operators, charter bus companies,
            chauffeur services and corporate transport providers.
          </p>
        </div>

        <div>
          <div className="text-sm font-bold text-white">Product</div>
          <div className="mt-4 flex flex-col gap-2.5 text-sm">
            <Link href="/fleet-management-software" className="hover:text-white">Fleet Management Software</Link>
            <Link href="/features" className="hover:text-white">Features</Link>
            <Link href="/pricing" className="hover:text-white">Pricing</Link>
            <Link href="/book-demo" className="hover:text-white">Book a Demo</Link>
            <Link href="/dashboard" className="hover:text-white">Sign in</Link>
          </div>
        </div>

        <div>
          <div className="text-sm font-bold text-white">Solutions</div>
          <div className="mt-4 flex flex-col gap-2.5 text-sm">
            <Link href="/solutions" className="hover:text-white">All Solutions</Link>
            <Link href="/solutions/tour-operators" className="hover:text-white">Tour Operators</Link>
            <Link href="/solutions/charter-bus-companies" className="hover:text-white">Charter Bus Companies</Link>
            <Link href="/solutions/chauffeur-services" className="hover:text-white">Chauffeur Services</Link>
            <Link href="/solutions/corporate-transport" className="hover:text-white">Corporate Transport</Link>
          </div>
        </div>

        <div>
          <div className="text-sm font-bold text-white">Compare</div>
          <div className="mt-4 flex flex-col gap-2.5 text-sm">
            <Link href="/compare" className="hover:text-white">Comparison Hub</Link>
            <Link href="/compare/travora-vs-spreadsheets" className="hover:text-white">Travora vs Spreadsheets</Link>
            <Link href="/compare/travora-vs-loconav" className="hover:text-white">Travora vs Loconav</Link>
            <Link href="/compare/travora-vs-trackobit" className="hover:text-white">Travora vs TrackoBit</Link>
            <Link href="/alternatives" className="hover:text-white">Alternatives Hub</Link>
            <Link href="/alternatives/loconav-alternatives" className="hover:text-white">Loconav Alternatives</Link>
          </div>
        </div>

        <div>
          <div className="text-sm font-bold text-white">Resources &amp; Company</div>
          <div className="mt-4 flex flex-col gap-2.5 text-sm">
            <Link href="/resources" className="hover:text-white">Guides &amp; Templates</Link>
            <Link href="/resources/trip-cost-calculator" className="hover:text-white">Trip Cost Calculator</Link>
            <Link href="/resources/vehicle-maintenance-checklist" className="hover:text-white">Maintenance Checklist</Link>
            <Link href="/resources/driver-assignment-sheet" className="hover:text-white">Driver Assignment Sheet</Link>
            <Link href="/faq" className="hover:text-white">FAQ</Link>
            <Link href="/docs" className="hover:text-white">Documentation</Link>
            <Link href="/about" className="hover:text-white">About Anything Ventures</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto max-w-[1180px] px-5 py-5 text-xs text-slate-500">
          © 2026 Travora. Developed by Anything Ventures.
        </div>
      </div>
    </footer>
  );
}
