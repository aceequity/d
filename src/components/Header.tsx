import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Service Areas', href: '#service-areas' },
] as const;

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#F8FAFC]/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-8 h-[68px]">
          {/* Zone 1: Clean single-line brand wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[#0B2545] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] rounded-md"
          >
            <BrandMark className="w-8 h-8 shrink-0" />
            <span className="font-display text-lg font-bold tracking-tight">
              {BUSINESS_INFO.name}
            </span>
          </a>

          {/* Zone 2: Clean single-line anchor navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-1 whitespace-nowrap shrink-0 text-slate-600 hover:text-[#0B2545] transition-colors duration-150 relative after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#00A8E8] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-150 after:origin-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Click-to-call & Free Estimate CTA */}
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2545] hover:text-[#0082B8] transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] rounded-md px-2 py-1.5"
              aria-label={`Call Pelican Bay Pools at ${BUSINESS_INFO.phoneDisplay}`}
            >
              <Phone className="w-4 h-4 text-[#00A8E8]" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <a
              href="#estimate"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#0082B8] transition-colors duration-150 rounded-lg whitespace-nowrap shrink-0 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#00A8E8]"
            >
              Free Estimate
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex sm:hidden items-center gap-2 shrink-0">
            <a
              href={BUSINESS_INFO.phoneHref}
              aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B2545] hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8]"
            >
              <Phone className="w-5 h-5 text-[#0082B8]" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B2545] hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden border-t border-slate-200 bg-white shadow-lg"
        >
          <nav
            aria-label="Mobile navigation"
            className="px-4 pt-3 pb-5 space-y-1"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-3 text-base font-medium text-[#1E293B] hover:bg-slate-50 hover:text-[#0B2545] rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-3 border-t border-slate-100 flex flex-col gap-2.5">
              <a
                href={BUSINESS_INFO.phoneHref}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-semibold text-[#0B2545] border border-slate-200 rounded-lg font-mono tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#00A8E8]" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href="#estimate"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center w-full px-4 py-3 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#0082B8] rounded-lg transition-colors"
              >
                Request Free Estimate
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
