import { useState } from 'react';
import { ExternalLink, Maximize2, Play, ShieldCheck } from 'lucide-react';
import {
  ORIGINAL_CREATION_BADGE,
  ORIGINAL_CREATIONS_COPYRIGHT,
  SONGS,
  getOriginalCreations,
  type SongEntry,
} from '../data/songs';
import { getYouTubeEmbedUrl, getYouTubeWatchUrl } from '../utils/youtube';
import { YouTubeThumbnail } from './YouTubeThumbnail';

interface OriginalCreationsSectionProps {
  onOpenTheater: (song: SongEntry) => void;
}

export function OriginalCreationsSection({
  onOpenTheater,
}: OriginalCreationsSectionProps) {
  const originalSongs = getOriginalCreations(SONGS);
  const [activePlayerIds, setActivePlayerIds] = useState<Record<string, boolean>>({});

  const activatePlayer = (songId: string) => {
    setActivePlayerIds((prev) => ({ ...prev, [songId]: true }));
  };

  return (
    <section
      id="originals"
      aria-labelledby="original-creations-heading"
      className="relative scroll-mt-16 border-t border-[#D4AF37]/30 bg-gradient-to-b from-[#16060B] via-[#270B15] to-[#17070D] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-[#D4AF37]/25 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#D4AF37] uppercase">
              Exclusive Original Works · Singer, Creator &amp; Composer
            </p>
            <h2
              id="original-creations-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#F7F1E8] sm:text-5xl"
            >
              Liza&apos;s Original Creations
            </h2>
            <p className="mt-3 text-base text-[#E8CA6E] sm:text-lg">
              Original music, creative expression and compositions by Kamalakshi Devi (Liza).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-[#C7B9AE]">
              <span className="tabular-nums text-[#E8CA6E]">
                {String(originalSongs.length).padStart(2, '0')}
              </span>
              <span>Original Compositions</span>
            </div>
            <a
              href="#songs"
              className="inline-flex min-h-[42px] items-center rounded-lg border border-[#D4AF37]/40 bg-[#1B0810] px-4 py-2 text-xs font-semibold text-[#E8CA6E] transition-colors duration-200 hover:border-[#E8CA6E] hover:bg-[#330E1B] hover:text-[#FFF0BD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
            >
              Browse All {SONGS.length} Songs
            </a>
          </div>
        </div>

        <div
          data-testid="original-creations-grid"
          className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-2 lg:gap-8"
        >
          {originalSongs.map((song, idx) => {
            const watchUrl = song.youtubeUrl || getYouTubeWatchUrl(song.videoId);
            const isPlayerActive = Boolean(activePlayerIds[song.id]);

            return (
              <article
                key={song.id}
                data-testid={`original-card-${song.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-b from-[#330F1B] via-[#1E0911] to-[#11060A] p-4 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.9)] transition-all duration-200 hover:-translate-y-1 hover:border-[#E8CA6E]/80 hover:shadow-[0_24px_54px_-20px_rgba(145,25,60,0.75)] sm:p-5"
              >
                <div>
                  <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded border border-[#D4AF37]/55 bg-[#461122] px-2.5 py-1 text-[10px] font-semibold tracking-[0.11em] text-[#F1D680] uppercase">
                      {ORIGINAL_CREATION_BADGE}
                    </span>
                    <span className="font-serif text-sm font-semibold text-[#D4AF37]/80 [font-variant-numeric:lining-nums_tabular-nums]">
                      Original {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#D4AF37]/30 bg-[#090607]">
                    {isPlayerActive ? (
                      <iframe
                        src={getYouTubeEmbedUrl(song.videoId)}
                        title={`${song.title} — Original Creation by Kamalakshi Devi (Liza) on YouTube`}
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => activatePlayer(song.id)}
                        aria-label={`Load YouTube player for original creation ${song.title}`}
                        className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D4AF37]"
                      >
                        <YouTubeThumbnail
                          videoId={song.videoId}
                          alt={`YouTube video thumbnail for original creation ${song.title} by Kamalakshi Devi (Liza)`}
                          titleFallback={song.title}
                          className="transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#090607]/70 via-[#090607]/15 to-transparent transition-opacity duration-200 group-hover:from-[#090607]/55"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8CA6E]/75 bg-[#5E1428]/90 text-[#F7F1E8] shadow-lg transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#D4AF37] group-hover:text-[#090607]"
                        >
                          <Play className="ml-0.5 h-6 w-6 fill-current" />
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="mt-5">
                    <h3 className="font-serif text-2xl font-semibold leading-snug text-[#F7F1E8]">
                      {song.title}
                    </h3>

                    <div className="mt-1.5 flex flex-col gap-0.5 text-xs text-[#C7B9AE] sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
                      <span className="tabular-nums text-[#E8CA6E]">Track {song.trackNumber}</span>
                      <span aria-hidden="true" className="hidden text-[#D4AF37]/50 sm:inline">
                        ·
                      </span>
                      <span>Original Singer, Creator &amp; Composer: Kamalakshi Devi (Liza)</span>
                    </div>

                    {song.description && (
                      <p className="mt-3 text-sm leading-relaxed text-[#C7B9AE]">
                        {song.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#D4AF37]/20 pt-4">
                  <a
                    href={watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 text-sm font-medium text-[#E8CA6E] transition-colors duration-200 hover:text-[#FFF0BD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
                  >
                    <span>Watch on YouTube</span>
                    <span className="sr-only"> — {song.title}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenTheater(song)}
                    aria-label={`Open ${song.title} in theater view`}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#D4AF37]/35 bg-[#2A0E17]/80 px-3 py-1.5 text-xs font-medium text-[#E5DBD2] transition-colors duration-200 hover:border-[#E8CA6E] hover:bg-[#3F1322] hover:text-[#F7F1E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
                  >
                    <Maximize2 className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                    <span>Theater View</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <aside
          data-testid="original-creations-copyright"
          aria-label="Copyright notice for original creations"
          className="mt-10 rounded-xl border border-[#D4AF37]/25 bg-[#12060A]/90 px-5 py-5 sm:px-7 sm:py-6"
        >
          <div className="flex items-start gap-3.5">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]"
              aria-hidden="true"
            />
            <div className="space-y-2 text-xs leading-relaxed text-[#C7B9AE] sm:text-[13px]">
              <p className="font-semibold text-[#E8CA6E]">
                {ORIGINAL_CREATIONS_COPYRIGHT[0]}
              </p>
              <p className="text-[#E5DBD2]">{ORIGINAL_CREATIONS_COPYRIGHT[1]}</p>
              <p>{ORIGINAL_CREATIONS_COPYRIGHT[2]}</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
