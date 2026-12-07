import { useEffect, useState } from 'react';
import { ExternalLink, RotateCcw, X } from 'lucide-react';
import { ARTIST_CONFIG } from '../data/artist';
import { SONGS, type SongEntry } from '../data/songs';
import { getYouTubeEmbedUrl, getYouTubeWatchUrl } from '../utils/youtube';
import { SongCard } from './SongCard';
import { YouTubeThumbnail } from './YouTubeThumbnail';

const TITLES_STORAGE_KEY = 'malt_melody_song_titles_v1';

function readStoredTitles(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(TITLES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, string>;
    }
  } catch {
    // Ignore storage read errors
  }
  return {};
}

export function SongsSection() {
  const [customTitles, setCustomTitles] = useState<Record<string, string>>(() => readStoredTitles());
  const [theaterState, setTheaterState] = useState<{ song: SongEntry; displayTitle: string } | null>(
    null,
  );

  const hasCustomTitles = Object.keys(customTitles).length > 0;

  useEffect(() => {
    if (!theaterState) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setTheaterState(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [theaterState]);

  const handleSaveTitle = (songId: string, nextTitle: string) => {
    const baseSong = SONGS.find((item) => item.id === songId);
    setCustomTitles((prev) => {
      const updated = { ...prev };
      if (baseSong && baseSong.title === nextTitle) {
        delete updated[songId];
      } else {
        updated[songId] = nextTitle;
      }
      try {
        window.localStorage.setItem(TITLES_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage write errors
      }
      return updated;
    });
  };

  const handleResetTitles = () => {
    setCustomTitles({});
    try {
      window.localStorage.removeItem(TITLES_STORAGE_KEY);
    } catch {
      // Ignore storage remove errors
    }
  };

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
              <span className="tabular-nums text-[#E8CA6E]">
                {String(SONGS.length).padStart(2, '0')}
              </span>
              <span>Official YouTube Videos</span>
            </div>

            {hasCustomTitles && (
              <button
                type="button"
                onClick={handleResetTitles}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D4AF37]/25 px-3 py-1.5 text-xs font-medium text-[#C7B9AE] transition-colors duration-200 hover:border-[#D4AF37]/60 hover:text-[#F7F1E8] whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Titles</span>
              </button>
            )}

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

        <div
          data-testid="songs-grid"
          className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-2 lg:gap-8"
        >
          {SONGS.map((song) => {
            const displayTitle = customTitles[song.id] ?? song.title;
            return (
              <SongCard
                key={song.id}
                song={song}
                displayTitle={displayTitle}
                onSaveTitle={handleSaveTitle}
                onOpenTheater={(selectedSong, title) =>
                  setTheaterState({ song: selectedSong, displayTitle: title })
                }
              />
            );
          })}
        </div>
      </div>

      {theaterState && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="theater-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060304]/90 p-4 backdrop-blur-sm sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setTheaterState(null);
            }
          }}
        >
          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#D4AF37]/35 bg-[#15080D] p-5 shadow-2xl sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="theater-dialog-title"
                  className="font-serif text-2xl font-semibold text-[#F7F1E8] sm:text-3xl"
                >
                  {theaterState.displayTitle}
                </h3>
                <p className="mt-1 text-sm text-[#C7B9AE]">
                  Track {theaterState.song.trackNumber} · Kamalakshi Devi (Liza)
                </p>
              </div>

              <button
                type="button"
                onClick={() => setTheaterState(null)}
                aria-label="Close theater view"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#250C15] text-[#F7F1E8] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#E8CA6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#090607]">
              <div aria-hidden="true" className="absolute inset-0">
                <YouTubeThumbnail
                  videoId={theaterState.song.videoId}
                  alt=""
                  titleFallback={theaterState.displayTitle}
                />
              </div>
              <iframe
                src={getYouTubeEmbedUrl(theaterState.song.videoId)}
                title={`${theaterState.displayTitle} — Theater Player`}
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="relative z-10 h-full w-full border-0"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <a
                href={theaterState.song.youtubeUrl || getYouTubeWatchUrl(theaterState.song.videoId)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 text-sm font-medium text-[#E8CA6E] transition-colors duration-200 hover:text-[#FFF0BD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <span>Watch on YouTube</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setTheaterState(null)}
                className="inline-flex min-h-[42px] items-center rounded-lg border border-[#D4AF37]/30 px-4 py-2 text-sm font-medium text-[#E5DBD2] transition-colors duration-200 hover:border-[#D4AF37]/70 hover:text-[#F7F1E8]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
