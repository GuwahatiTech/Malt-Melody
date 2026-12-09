import { useEffect, useState } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';
import { ARTIST_CONFIG } from '../data/artist';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Originals', href: '#originals' },
  { label: 'Songs', href: '#songs' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/15 bg-[#090607]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#home"
          className="font-serif text-2xl font-semibold tracking-tight text-[#F7F1E8] transition-colors duration-200 hover:text-[#E8CA6E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
        >
          Malt Melody
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-[#C7B9AE] transition-colors duration-200 hover:text-[#F7F1E8] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#songs"
            className="hidden rounded-lg bg-[#6B152A] px-4 py-2 text-sm font-medium text-[#F7F1E8] border border-[#D4AF37]/35 transition-all duration-200 hover:bg-[#821B34] hover:border-[#E8CA6E]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] sm:inline-flex items-center whitespace-nowrap shrink-0"
          >
            Listen Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D4AF37]/25 bg-[#160A0E] text-[#F7F1E8] transition-colors duration-200 hover:border-[#D4AF37]/60 hover:text-[#E8CA6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-[#D4AF37]/15 bg-[#11070B] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#E5DBD2] transition-colors duration-200 hover:bg-[#240D15] hover:text-[#E8CA6E]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#songs"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-[#090607] transition-colors duration-200 hover:bg-[#E8CA6E]"
            >
              Listen Now
            </a>
            <a
              href={ARTIST_CONFIG.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#6B152A] px-4 py-2 text-sm font-semibold text-[#F7F1E8] transition-colors duration-200 hover:bg-[#821B34]"
            >
              <span>Subscribe to YouTube</span>
              <ExternalLink className="h-4 w-4 text-[#E8CA6E]" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
