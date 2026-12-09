import { useState } from 'react';
import { ArrowDown, ExternalLink, Music2 } from 'lucide-react';
import { ARTIST_CONFIG } from '../data/artist';
import { SONGS, getOriginalCreations } from '../data/songs';

const HERO_IMAGE_SRC = `${import.meta.env.BASE_URL}src/assets/images/hero_malt_melody_1796657246245.jpg`;

const HIGHLIGHTS = [
  { value: String(SONGS.length).padStart(2, '0'), label: 'Featured Songs' },
  {
    value: String(getOriginalCreations(SONGS).length).padStart(2, '0'),
    label: 'Original Creations',
  },
  { value: 'Acoustic & Soul', label: 'Signature Sound' },
  { value: 'Kamalakshi Devi', label: 'Voice of Malt Melody' },
] as const;

export function HeroSection() {
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  return (
    <section id="home" className="relative scroll-mt-16 bg-[#090607] pt-10 pb-14 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 text-sm text-[#D4AF37]">
              <span>Kamalakshi Devi (Liza)</span>
              <span aria-hidden="true" className="text-[#D4AF37]/50">
                ·
              </span>
              <span className="text-[#C7B9AE]">Vocalist &amp; Musical Storyteller</span>
            </div>

            <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.04] tracking-tight text-[#F7F1E8] sm:mt-5 sm:text-6xl lg:text-[4.25rem]">
              Malt Melody
            </h1>

            <p className="mt-3 font-serif text-lg tracking-[0.12em] text-[#E8CA6E] sm:text-xl">
              Music • Voice • Emotion
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C7B9AE] sm:mt-5 sm:text-lg">
              Where velvet acoustics meet heartfelt vocal expression. Step into an intimate musical
              collection crafted with warmth, resonance, and timeless emotion.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#songs"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#090607] transition-all duration-200 hover:bg-[#E8CA6E] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
              >
                <span>Explore Songs</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={ARTIST_CONFIG.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#6B152A] px-5 py-3 text-sm font-semibold text-[#F7F1E8] transition-all duration-200 hover:border-[#E8CA6E] hover:bg-[#841B35] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
              >
                <span>Subscribe to YouTube</span>
                <ExternalLink className="h-4 w-4 text-[#E8CA6E]" aria-hidden="true" />
              </a>

              <a
                href="#journey"
                className="inline-flex min-h-[44px] items-center justify-center border-b border-[#D4AF37]/40 px-1 py-2 text-sm font-medium text-[#E8CA6E] transition-colors duration-200 hover:border-[#E8CA6E] hover:text-[#F7F1E8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] sm:justify-start whitespace-nowrap shrink-0"
              >
                Read the Musical Journey
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-br from-[#2B0E17] via-[#14080C] to-[#090607] sm:min-h-[400px]">
              {!heroImageFailed ? (
                <img
                  src={HERO_IMAGE_SRC}
                  alt="Warmly lit vintage brass condenser microphone standing in front of burgundy velvet drapes inside the Malt Melody acoustic studio lounge"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImageFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 p-8 text-center">
                  <Music2 className="h-10 w-10 text-[#D4AF37]/80" aria-hidden="true" />
                  <p className="font-serif text-2xl text-[#F7F1E8]">Malt Melody</p>
                  <p className="text-sm text-[#C7B9AE]">Songs by Kamalakshi Devi (Liza)</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090607]/75 via-[#090607]/15 to-transparent"
              />
              <div className="absolute right-5 bottom-4 left-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#E5DBD2] sm:right-6 sm:bottom-5 sm:left-6">
                <span>Studio Acoustic Collection</span>
                <span className="text-[#E8CA6E]">Kamalakshi Devi (Liza)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-6 border-y border-[#D4AF37]/15 py-6 lg:mt-16 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-serif text-2xl font-semibold text-[#E8CA6E] [font-variant-numeric:lining-nums_tabular-nums] sm:text-3xl">
                {item.value}
              </p>
              <p className="text-sm text-[#C7B9AE]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
