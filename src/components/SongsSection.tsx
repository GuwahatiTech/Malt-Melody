import { useEffect, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { SONGS, type SongEntry } from '../data/songs';
import { getYouTubeEmbedUrl, getYouTubeWatchUrl } from '../utils/youtube';
import { SongCard } from './SongCard';
import { YouTubeThumbnail } from './YouTubeThumbnail';

export function SongsSection() {
  const [theaterSong, setTheaterSong] = useState<SongEntry | null>(null);

  useEffect(() => {
    if (!theaterSong) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setTheaterSong(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [theaterSong]);

  return (
    <section
      id="songs"
      aria-labelledby="songs-section-heading"
      className="scroll-mt-16 border-y border-[#D4AF37]/20 bg-gradient-to-b from-[#1A080F] via-[#220A13] to-[#0E0608] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D4AF37]/15 pb-8 sm:flex-row sm:items-end">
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

          <div className="flex items-center gap-2 text-sm text-[#C7B9AE]">
            <span className="tabular-nums text-[#E8CA6E]">
              {String(SONGS.length).padStart(2, '0')}
            </span>
            <span>Official YouTube Videos</span>
          </div>
        </div>

        <div
          data-testid="songs-grid"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
        >
          {SONGS.map((song) => (
            <SongCard key={song.id} song={song} onOpenTheater={setTheaterSong} />
          ))}
        </div>
      </div>

      {theaterSong && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="theater-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060304]/90 p-4 backdrop-blur-sm sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setTheaterSong(null);
            }
          }}
        >
          <div className="w-full max-w-4xl rounded-2xl border border-[#D4AF37]/35 bg-[#15080D] p-5 shadow-2xl sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="theater-dialog-title"
                  className="font-serif text-2xl font-semibold text-[#F7F1E8] sm:text-3xl"
                >
                  {theaterSong.title}
                </h3>
                <p className="mt-1 text-sm text-[#C7B9AE]">
                  Track {theaterSong.trackNumber} · Kamalakshi Devi (Liza)
                </p>
              </div>

              <button
                type="button"
                onClick={() => setTheaterSong(null)}
                aria-label="Close theater view"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#250C15] text-[#F7F1E8] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#E8CA6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#090607]">
              <div className="absolute inset-0">
                <YouTubeThumbnail
                  videoId={theaterSong.videoId}
                  alt={`${theaterSong.title} theater poster`}
                  titleFallback={theaterSong.title}
                />
              </div>
              <iframe
                src={getYouTubeEmbedUrl(theaterSong.videoId)}
                title={`${theaterSong.title} — Theater Player`}
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="relative z-10 h-full w-full border-0"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <a
                href={theaterSong.youtubeUrl || getYouTubeWatchUrl(theaterSong.videoId)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#E8CA6E] transition-colors duration-200 hover:text-[#FFF0BD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <span>Watch on YouTube</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setTheaterSong(null)}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-[#D4AF37]/30 px-4 py-2 text-sm font-medium text-[#E5DBD2] transition-colors duration-200 hover:border-[#D4AF37]/70 hover:text-[#F7F1E8]"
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
