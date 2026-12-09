import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { ORIGINAL_CREATION_BADGE, type SongEntry } from '../data/songs';
import { getYouTubeEmbedUrl, getYouTubeWatchUrl } from '../utils/youtube';
import { YouTubeThumbnail } from './YouTubeThumbnail';

interface TheaterModalProps {
  song: SongEntry | null;
  onClose: () => void;
}

export function TheaterModal({ song, onClose }: TheaterModalProps) {
  useEffect(() => {
    if (!song) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [song, onClose]);

  if (!song) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="theater-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060304]/90 p-4 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#D4AF37]/35 bg-[#15080D] p-5 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            {song.isOriginalCreation && (
              <p className="mb-2 inline-block rounded border border-[#D4AF37]/50 bg-[#3B0F1E] px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-[#E8CA6E] uppercase">
                {ORIGINAL_CREATION_BADGE}
              </p>
            )}
            <h3
              id="theater-dialog-title"
              className="font-serif text-2xl font-semibold leading-snug text-[#F7F1E8] sm:text-3xl"
            >
              {song.title}
            </h3>
            <p className="mt-1 text-sm text-[#C7B9AE]">
              Track {song.trackNumber} · Kamalakshi Devi (Liza)
            </p>
            {song.description && (
              <p className="mt-2 text-sm text-[#C7B9AE]/90">{song.description}</p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close theater view"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#250C15] text-[#F7F1E8] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#E8CA6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#090607]">
          <div aria-hidden="true" className="absolute inset-0">
            <YouTubeThumbnail
              videoId={song.videoId}
              alt=""
              titleFallback={song.title}
            />
          </div>
          <iframe
            src={getYouTubeEmbedUrl(song.videoId)}
            title={`${song.title} — Theater Player`}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="relative z-10 h-full w-full border-0"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <a
            href={song.youtubeUrl || getYouTubeWatchUrl(song.videoId)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 text-sm font-medium text-[#E8CA6E] transition-colors duration-200 hover:text-[#FFF0BD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            <span>Watch on YouTube</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center rounded-lg border border-[#D4AF37]/30 px-4 py-2 text-sm font-medium text-[#E5DBD2] transition-colors duration-200 hover:border-[#D4AF37]/70 hover:text-[#F7F1E8]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
