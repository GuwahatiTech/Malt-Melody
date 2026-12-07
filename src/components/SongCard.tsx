import { ExternalLink, Maximize2 } from 'lucide-react';
import type { SongEntry } from '../data/songs';
import { getYouTubeEmbedUrl, getYouTubeWatchUrl } from '../utils/youtube';
import { YouTubeThumbnail } from './YouTubeThumbnail';

interface SongCardProps {
  song: SongEntry;
  onOpenTheater: (song: SongEntry) => void;
}

export function SongCard({ song, onOpenTheater }: SongCardProps) {
  const embedUrl = getYouTubeEmbedUrl(song.videoId);
  const watchUrl = song.youtubeUrl || getYouTubeWatchUrl(song.videoId);

  return (
    <article
      data-testid={`song-card-${song.id}`}
      className="group flex flex-col rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#2A0D16] via-[#1B0910] to-[#100609] p-4 sm:p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#D4AF37]/55 hover:shadow-[0_22px_48px_-20px_rgba(138,24,56,0.7)]"
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#090607]">
        {/* YouTube thumbnail acts as immediate visual poster beneath the embedded player */}
        <div className="absolute inset-0">
          <YouTubeThumbnail
            videoId={song.videoId}
            alt={`${song.title} thumbnail poster`}
            titleFallback={song.title}
          />
        </div>

        <iframe
          src={embedUrl}
          title={`${song.title} — Kamalakshi Devi (Liza)`}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="relative z-10 h-full w-full border-0"
        />
      </div>

      <div className="mt-5 flex items-center gap-3.5">
        <div className="h-10 w-16 shrink-0 overflow-hidden rounded-lg border border-[#D4AF37]/25 bg-[#0B0608]">
          <YouTubeThumbnail
            videoId={song.videoId}
            alt={`${song.title} YouTube thumbnail`}
            titleFallback={song.title}
            compact
            className="transition-transform duration-200 group-hover:scale-105"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate font-serif text-2xl font-semibold leading-tight text-[#F7F1E8]">
            {song.title}
          </h3>
          <div className="mt-0.5 flex items-center gap-2 text-xs text-[#C7B9AE]">
            <span className="tabular-nums">Track {song.trackNumber}</span>
            <span aria-hidden="true" className="text-[#D4AF37]/50">
              ·
            </span>
            <span className="truncate">Kamalakshi Devi (Liza)</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#D4AF37]/15 pt-4">
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#E8CA6E] transition-colors duration-200 hover:text-[#FFF0BD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
        >
          <span>Watch on YouTube</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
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
