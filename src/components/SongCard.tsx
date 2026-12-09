import { useState } from 'react';
import { ExternalLink, Maximize2, Play } from 'lucide-react';
import { ORIGINAL_CREATION_BADGE, type SongEntry } from '../data/songs';
import { getYouTubeEmbedUrl, getYouTubeWatchUrl } from '../utils/youtube';
import { YouTubeThumbnail } from './YouTubeThumbnail';

interface SongCardProps {
  song: SongEntry;
  onOpenTheater: (song: SongEntry) => void;
}

export function SongCard({ song, onOpenTheater }: SongCardProps) {
  const [isPlayerActive, setIsPlayerActive] = useState(false);

  const embedUrl = getYouTubeEmbedUrl(song.videoId);
  const watchUrl = song.youtubeUrl || getYouTubeWatchUrl(song.videoId);

  return (
    <article
      data-testid={`song-card-${song.id}`}
      data-original={song.isOriginalCreation ? 'true' : 'false'}
      className={`group flex flex-col justify-between rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-1 sm:p-5 ${
        song.isOriginalCreation
          ? 'border-[#D4AF37]/45 bg-gradient-to-b from-[#310E1A] via-[#1D0910] to-[#100609] hover:border-[#E8CA6E]/80 hover:shadow-[0_22px_48px_-20px_rgba(145,25,60,0.75)]'
          : 'border-[#D4AF37]/20 bg-gradient-to-b from-[#250B14] via-[#18080E] to-[#0F0609] hover:border-[#D4AF37]/50 hover:shadow-[0_22px_48px_-20px_rgba(120,22,50,0.6)]'
      }`}
    >
      <div>
        <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#090607]">
          {isPlayerActive ? (
            <iframe
              src={embedUrl}
              title={`${song.title} — Kamalakshi Devi (Liza) on YouTube`}
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsPlayerActive(true)}
              aria-label={`Load YouTube player for ${song.title}`}
              className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D4AF37]"
            >
              <YouTubeThumbnail
                videoId={song.videoId}
                alt={`YouTube video thumbnail for ${song.title} by Kamalakshi Devi (Liza)`}
                titleFallback={song.title}
                className="transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090607]/70 via-[#090607]/15 to-transparent transition-opacity duration-200 group-hover:from-[#090607]/55"
              />
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8CA6E]/70 bg-[#5E1428]/90 text-[#F7F1E8] shadow-lg transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#D4AF37] group-hover:text-[#090607]"
              >
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              </span>
            </button>
          )}
        </div>

        <div className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium tabular-nums text-[#D4AF37]">
              Track {song.trackNumber}
            </span>
            {song.isOriginalCreation ? (
              <span className="rounded border border-[#D4AF37]/50 bg-[#461122] px-2 py-0.5 text-[10px] font-semibold tracking-[0.09em] text-[#F1D680] uppercase">
                {ORIGINAL_CREATION_BADGE}
              </span>
            ) : (
              <span className="text-[11px] font-medium tracking-wide text-[#9E8C80] uppercase">
                Vocal Performance
              </span>
            )}
          </div>

          <h3 className="mt-2.5 font-serif text-xl font-semibold leading-snug text-[#F7F1E8] sm:text-2xl">
            {song.title}
          </h3>

          {song.description && (
            <p className="mt-2 text-xs leading-relaxed text-[#C7B9AE]">
              {song.description}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#D4AF37]/15 pt-3.5">
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#E8CA6E] transition-colors duration-200 hover:text-[#FFF0BD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
        >
          <span>Watch on YouTube</span>
          <span className="sr-only"> — {song.title}</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => onOpenTheater(song)}
          aria-label={`Open ${song.title} in theater view`}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D4AF37]/25 bg-[#2A0E17]/70 px-3 py-1.5 text-xs font-medium text-[#E5DBD2] transition-colors duration-200 hover:border-[#D4AF37]/60 hover:bg-[#3B1320] hover:text-[#F7F1E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
        >
          <Maximize2 className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
          <span>Theater View</span>
        </button>
      </div>
    </article>
  );
}
