import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { RotateCcw, Upload, UserRound } from 'lucide-react';
import { ARTIST_CONFIG } from '../data/artist';

const STORAGE_KEY = 'malt_melody_artist_portrait_v1';
const MAX_LOCAL_STORAGE_BYTES = 2 * 1024 * 1024; // 2 MB cap for localStorage persistence

export function ArtistPortraitCard() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedSrc, setUploadedSrc] = useState<string>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [imageError, setImageError] = useState(false);
  const [uploadFeedback, setUploadFeedback] = useState<string | null>(null);

  const rawDefaultSrc: string = ARTIST_CONFIG.defaultPortraitSrc;
  const resolvedDefaultSrc =
    rawDefaultSrc && !/^(https?:|data:|\/Malt-Melody\/)/i.test(rawDefaultSrc)
      ? `${import.meta.env.BASE_URL}${rawDefaultSrc.replace(/^\/+/, '')}`
      : rawDefaultSrc;

  const activeSrc = !imageError ? uploadedSrc || resolvedDefaultSrc : '';
  const hasCustomUpload = Boolean(uploadedSrc);

  useEffect(() => {
    setImageError(false);
  }, [uploadedSrc]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      setUploadFeedback('Please choose a valid image file (JPG, PNG, or WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        return;
      }

      const dataUrl = reader.result;
      setUploadedSrc(dataUrl);

      if (file.size <= MAX_LOCAL_STORAGE_BYTES) {
        try {
          window.localStorage.setItem(STORAGE_KEY, dataUrl);
          setUploadFeedback('Artist photo preview updated and saved in this browser.');
        } catch {
          setUploadFeedback('Artist photo preview updated for this session.');
        }
      } else {
        setUploadFeedback('Artist photo preview updated for this session (file too large to save across reloads).');
      }
    };
    reader.readAsDataURL(file);

    // Allow re-uploading the same filename later
    event.target.value = '';
  };

  const handleReset = () => {
    setUploadedSrc('');
    setImageError(false);
    setUploadFeedback('Restored artist photo placeholder.');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
  };

  return (
    <div
      data-testid="artist-portrait-card"
      className="mt-6 flex flex-col gap-4 rounded-xl border border-[#D4AF37]/25 bg-[#15080D] p-4 sm:flex-row sm:items-center sm:gap-5"
    >
      <div className="relative h-32 w-28 shrink-0 self-start overflow-hidden rounded-lg border border-[#D4AF37]/30 bg-gradient-to-b from-[#2B0E17] via-[#19090F] to-[#0B0608] sm:h-36 sm:w-28">
        {activeSrc ? (
          <img
            src={activeSrc}
            alt={ARTIST_CONFIG.defaultPortraitAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div
            role="img"
            aria-label="Artist portrait placeholder for Kamalakshi Devi (Liza)"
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
        <p className="font-serif text-xl font-semibold text-[#F7F1E8]">
          {ARTIST_CONFIG.artistName}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#C7B9AE]">
          {hasCustomUpload
            ? 'Custom artist portrait active in this browser. To make it permanent across all visitors, place the file in public/images and set defaultPortraitSrc in src/data/artist.ts.'
            : 'Upload a portrait of Kamalakshi Devi (Liza) to preview it here, or set defaultPortraitSrc in src/data/artist.ts to publish a permanent photo.'}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2.5">
          <input
            ref={fileInputRef}
            id="artist-photo-upload"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="sr-only"
            aria-label="Upload artist photo for Kamalakshi Devi (Liza)"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#2A0E17] px-3.5 py-2 text-xs font-medium text-[#F7F1E8] transition-colors duration-200 hover:border-[#E8CA6E] hover:bg-[#3C1421] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
          >
            <Upload className="h-3.5 w-3.5 text-[#E8CA6E]" aria-hidden="true" />
            <span>{hasCustomUpload ? 'Replace Artist Photo' : 'Upload Artist Photo'}</span>
          </button>

          {hasCustomUpload && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D4AF37]/20 px-3 py-2 text-xs font-medium text-[#C7B9AE] transition-colors duration-200 hover:border-[#D4AF37]/50 hover:text-[#F7F1E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Remove Photo</span>
            </button>
          )}
        </div>

        {uploadFeedback && (
          <p role="status" className="mt-2 text-xs text-[#E8CA6E]">
            {uploadFeedback}
          </p>
        )}
      </div>
    </div>
  );
}
