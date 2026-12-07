import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, ExternalLink, Maximize2, Pencil, X } from 'lucide-react';
import type { SongEntry } from '../data/songs';
import { getYouTubeEmbedUrl, getYouTubeWatchUrl, validateSongTitle } from '../utils/youtube';
import { YouTubeThumbnail } from './YouTubeThumbnail';

interface SongCardProps {
  song: SongEntry;
  displayTitle: string;
  onSaveTitle: (songId: string, nextTitle: string) => void;
  onOpenTheater: (song: SongEntry, displayTitle: string) => void;
}

export function SongCard({ song, displayTitle, onSaveTitle, onOpenTheater }: SongCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(displayTitle);
  const [titleError, setTitleError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const embedUrl = getYouTubeEmbedUrl(song.videoId);
  const watchUrl = song.youtubeUrl || getYouTubeWatchUrl(song.videoId);

  useEffect(() => {
    setDraftTitle(displayTitle);
  }, [displayTitle]);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const check = validateSongTitle(draftTitle);
    if (!check.valid) {
      setTitleError(check.error ?? 'Please enter a valid song title.');
      return;
    }

    onSaveTitle(song.id, check.cleaned);
    setTitleError(null);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraftTitle(displayTitle);
    setTitleError(null);
    setIsEditing(false);
  };

  return (
    <article
      data-testid={`song-card-${song.id}`}
      className="group flex flex-col rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#2A0D16] via-[#1B0910] to-[#100609] p-4 sm:p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#D4AF37]/55 hover:shadow-[0_22px_48px_-20px_rgba(138,24,56,0.7)]"
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#090607]">
        {/* Decorative thumbnail backdrop while the embedded YouTube player loads */}
        <div aria-hidden="true" className="absolute inset-0">
          <YouTubeThumbnail
            videoId={song.videoId}
            alt=""
            titleFallback={displayTitle}
          />
        </div>

        <iframe
          src={embedUrl}
          title={`${displayTitle} — Kamalakshi Devi (Liza) on YouTube`}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="relative z-10 h-full w-full border-0"
        />
      </div>

      <div className="mt-5 flex items-start gap-3.5">
        <div className="mt-0.5 h-10 w-16 shrink-0 overflow-hidden rounded-lg border border-[#D4AF37]/25 bg-[#0B0608]">
          <YouTubeThumbnail
            videoId={song.videoId}
            alt={`${displayTitle} YouTube video thumbnail featuring Kamalakshi Devi (Liza)`}
            titleFallback={displayTitle}
            compact
            className="transition-transform duration-200 group-hover:scale-105"
          />
        </div>

        <div className="min-w-0 flex-1">
          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-2" noValidate>
              <label htmlFor={`edit-title-${song.id}`} className="sr-only">
                Edit title for Track {song.trackNumber}
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={inputRef}
                  id={`edit-title-${song.id}`}
                  type="text"
                  maxLength={80}
                  value={draftTitle}
                  onChange={(e) => {
                    setDraftTitle(e.target.value);
                    if (titleError) setTitleError(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      handleCancel();
                    }
                  }}
                  aria-invalid={Boolean(titleError)}
                  aria-describedby={titleError ? `edit-title-error-${song.id}` : undefined}
                  className="min-w-0 flex-1 rounded-lg border border-[#D4AF37]/50 bg-[#0B0608] px-3 py-1.5 text-base text-[#F7F1E8] focus:border-[#E8CA6E] focus:outline-none"
                />
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="submit"
                    aria-label={`Save title for Track ${song.trackNumber}`}
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-[#D4AF37] px-2.5 py-1.5 text-xs font-semibold text-[#090607] transition-colors duration-200 hover:bg-[#E8CA6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Save</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    aria-label={`Cancel editing title for Track ${song.trackNumber}`}
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#D4AF37]/25 bg-[#1C0A11] px-2.5 py-1.5 text-xs font-medium text-[#C7B9AE] transition-colors duration-200 hover:border-[#D4AF37]/50 hover:text-[#F7F1E8]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Cancel</span>
                  </button>
                </div>
              </div>
              {titleError && (
                <p id={`edit-title-error-${song.id}`} role="alert" className="text-xs text-[#F29AA8]">
                  {titleError}
                </p>
              )}
            </form>
          ) : (
            <div className="flex items-start justify-between gap-2">
              <h3 className="truncate font-serif text-2xl font-semibold leading-tight text-[#F7F1E8]">
                {displayTitle}
              </h3>
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                aria-label={`Edit title for ${displayTitle}`}
                className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg border border-[#D4AF37]/20 px-2.5 py-1 text-xs font-medium text-[#C7B9AE] transition-colors duration-200 hover:border-[#D4AF37]/55 hover:bg-[#2E0F19] hover:text-[#E8CA6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap"
              >
                <Pencil className="h-3 w-3 text-[#D4AF37]" aria-hidden="true" />
                <span>Edit</span>
              </button>
            </div>
          )}

          <div className="mt-1 flex items-center gap-2 text-xs text-[#C7B9AE]">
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
          className="inline-flex min-h-[42px] items-center gap-2 text-sm font-medium text-[#E8CA6E] transition-colors duration-200 hover:text-[#FFF0BD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
        >
          <span>Watch on YouTube</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => onOpenTheater(song, displayTitle)}
          aria-label={`Open ${displayTitle} in theater view`}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#D4AF37]/25 bg-[#2A0E17]/70 px-3 py-1.5 text-xs font-medium text-[#E5DBD2] transition-colors duration-200 hover:border-[#D4AF37]/60 hover:bg-[#3B1320] hover:text-[#F7F1E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
        >
          <Maximize2 className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
          <span>Theater View</span>
        </button>
      </div>
    </article>
  );
}
