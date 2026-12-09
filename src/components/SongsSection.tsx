import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { ARTIST_CONFIG } from '../data/artist';
import {
  SONGS,
  SONG_FILTERS,
  filterSongsByCategory,
  type SongCategoryKey,
  type SongEntry,
} from '../data/songs';
import { SongCard } from './SongCard';

interface SongsSectionProps {
  onOpenTheater: (song: SongEntry) => void;
}

export function SongsSection({ onOpenTheater }: SongsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<SongCategoryKey>('all');

  const visibleSongs = filterSongsByCategory(SONGS, activeCategory);

  return (
    <section
      id="songs"
      aria-labelledby="songs-section-heading"
      className="scroll-mt-16 border-y border-[#D4AF37]/20 bg-gradient-to-b from-[#1A080F] via-[#220A13] to-[#0E0608] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-[#D4AF37]/15 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2
              id="songs-section-heading"
              className="font-serif text-3xl font-semibold tracking-tight text-[#F7F1E8] sm:text-5xl"
            >
              Songs by Kamalakshi Devi (Liza)
            </h2>
            <p className="mt-3 text-base text-[#E8CA6E] sm:text-lg">
              Enjoy my musical journey.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-[#C7B9AE]">
              <span
                data-testid="total-song-count"
                className="tabular-nums text-[#E8CA6E]"
              >
                {String(SONGS.length).padStart(2, '0')}
              </span>
              <span>Official YouTube Videos</span>
            </div>

            <a
              href={ARTIST_CONFIG.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#6B152A] px-4 py-2 text-xs font-semibold text-[#F7F1E8] transition-colors duration-200 hover:border-[#E8CA6E] hover:bg-[#841B35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
            >
              <span>Subscribe to YouTube</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#E8CA6E]" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter songs by category"
            className="flex flex-wrap items-center gap-2"
          >
            {SONG_FILTERS.map((filter) => {
              const count = filterSongsByCategory(SONGS, filter.key).length;
              const isSelected = activeCategory === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(filter.key)}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] sm:text-sm ${
                    isSelected
                      ? 'border-[#E8CA6E] bg-[#D4AF37] font-semibold text-[#090607]'
                      : 'border-[#D4AF37]/25 bg-[#16080D] text-[#E5DBD2] hover:border-[#D4AF37]/60 hover:bg-[#2B0D17] hover:text-[#F7F1E8]'
                  }`}
                >
                  <span>{filter.label}</span>
                  <span
                    className={`tabular-nums text-xs ${
                      isSelected ? 'text-[#2B0D17]' : 'text-[#D4AF37]/85'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <p
            data-testid="filtered-song-count"
            className="text-xs text-[#C7B9AE] sm:text-sm whitespace-nowrap shrink-0"
          >
            Showing <span className="tabular-nums text-[#E8CA6E]">{visibleSongs.length}</span> of{' '}
            <span className="tabular-nums text-[#E8CA6E]">{SONGS.length}</span> songs
          </p>
        </div>

        <div
          data-testid="songs-grid"
          className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleSongs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              onOpenTheater={onOpenTheater}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
