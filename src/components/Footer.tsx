import { ARTIST_CONFIG } from '../data/artist';

export function Footer() {
  return (
    <footer className="border-t border-[#D4AF37]/15 bg-[#090607] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <a
            href="#home"
            className="font-serif text-xl font-semibold text-[#F7F1E8] transition-colors duration-200 hover:text-[#E8CA6E]"
          >
            Malt Melody
          </a>
          <p className="mt-1 text-xs text-[#9E8C80]">
            © 2026 Malt Melody · Songs by Kamalakshi Devi (Liza)
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 text-sm text-[#C7B9AE]">
          <a href="#home" className="transition-colors duration-200 hover:text-[#E8CA6E]">
            Home
          </a>
          <a href="#originals" className="transition-colors duration-200 hover:text-[#E8CA6E]">
            Originals
          </a>
          <a href="#songs" className="transition-colors duration-200 hover:text-[#E8CA6E]">
            Songs
          </a>
          <a href="#journey" className="transition-colors duration-200 hover:text-[#E8CA6E]">
            Journey
          </a>
          <a href="#contact" className="transition-colors duration-200 hover:text-[#E8CA6E]">
            Contact
          </a>
          <a
            href={ARTIST_CONFIG.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E8CA6E] transition-colors duration-200 hover:text-[#FFF0BD]"
          >
            YouTube Channel
          </a>
        </nav>
      </div>
    </footer>
  );
}
