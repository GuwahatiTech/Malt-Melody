import { useState } from 'react';
import { UserRound } from 'lucide-react';
import { ARTIST_CONFIG } from '../data/artist';

export function ArtistPortraitCard() {
  const [imageError, setImageError] = useState(false);

  const rawDefaultSrc: string = ARTIST_CONFIG.defaultPortraitSrc;
  const resolvedPortraitSrc =
    rawDefaultSrc && !/^(https?:|data:|\/Malt-Melody\/)/i.test(rawDefaultSrc)
      ? `${import.meta.env.BASE_URL}${rawDefaultSrc.replace(/^\/+/, '')}`
      : rawDefaultSrc;

  const activeSrc = !imageError ? resolvedPortraitSrc : '';

  return (
    <div
      data-testid="artist-portrait-card"
      className="mt-6 flex flex-col gap-4 rounded-xl border border-[#D4AF37]/25 bg-[#15080D] p-4 sm:flex-row sm:items-center sm:gap-5"
    >
      <div className="relative h-36 w-36 shrink-0 self-start overflow-hidden rounded-xl border border-[#D4AF37]/35 bg-gradient-to-b from-[#2B0E17] via-[#19090F] to-[#0B0608] sm:h-40 sm:w-40">
        {activeSrc ? (
          <img
            src={activeSrc}
            alt={ARTIST_CONFIG.defaultPortraitAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div
            role="img"
            aria-label={`Artist portrait of ${ARTIST_CONFIG.artistName}`}
            className="flex h-full w-full flex-col items-center justify-center px-2 text-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#3A111D]/70 text-[#E8CA6E]">
              <UserRound className="h-6 w-6" aria-hidden="true" />
            </div>
            <span className="mt-2 font-serif text-xs font-medium text-[#E5DBD2]">
              Artist Photo
            </span>
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs text-[#D4AF37]">Artist Photo</p>
        <p className="mt-0.5 font-serif text-2xl font-semibold text-[#F7F1E8]">
          {ARTIST_CONFIG.artistName}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#E8CA6E]/90">
          <span>Vocalist</span>
          <span aria-hidden="true" className="text-[#D4AF37]/50">
            ·
          </span>
          <span className="text-[#C7B9AE]">{ARTIST_CONFIG.brandName}</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#C7B9AE]">
          Voice and creative heart behind Malt Melody, bringing devotional serenity, classic
          melody, and heartfelt expression to every performance.
        </p>
      </div>
    </div>
  );
}
