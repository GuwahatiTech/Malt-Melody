import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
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
  const [isDragging, setIsDragging] = useState(false);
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
  }, [uploadedSrc, resolvedDefaultSrc]);

  const processFile = (file: File | undefined) => {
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
          setUploadFeedback('Artist photo updated and saved in this browser.');
        } catch {
          setUploadFeedback('Artist photo updated for this session.');
        }
      } else {
        setUploadFeedback(
          'Artist photo updated for this session (file is over 2 MB so it will reset on reload).',
        );
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    processFile(event.target.files?.[0]);
    event.target.value = '';
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (!isDragging) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    processFile(event.dataTransfer.files?.[0]);
  };

  const handleReset = () => {
    setUploadedSrc('');
    setImageError(false);
    setUploadFeedback(
      resolvedDefaultSrc ? 'Restored official artist portrait.' : 'Restored artist photo placeholder.',
    );
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
  };

  return (
    <div
      data-testid="artist-portrait-card"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`mt-6 flex flex-col gap-4 rounded-xl border p-4 transition-colors duration-200 sm:flex-row sm:items-center sm:gap-5 ${
        isDragging
          ? 'border-[#E8CA6E] bg-[#240C14]'
          : 'border-[#D4AF37]/25 bg-[#15080D]'
      }`}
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
        <p className="text-xs text-[#D4AF37]">Artist Photo</p>
        <p className="mt-0.5 font-serif text-xl font-semibold text-[#F7F1E8]">
          {ARTIST_CONFIG.artistName}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-[#C7B9AE]">
          {hasCustomUpload
            ? 'Showing your uploaded portrait preview in this browser. You can upload another image or restore the official portrait anytime.'
            : 'Featured portrait of Kamalakshi Devi (Liza). Choose an image or drag and drop a photo here to preview a new artist portrait.'}
        </p>

        <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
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
            <span>{activeSrc ? 'Upload New Photo' : 'Upload Artist Photo'}</span>
          </button>

          {hasCustomUpload && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D4AF37]/20 px-3 py-2 text-xs font-medium text-[#C7B9AE] transition-colors duration-200 hover:border-[#D4AF37]/50 hover:text-[#F7F1E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{resolvedDefaultSrc ? 'Restore Official Portrait' : 'Remove Photo'}</span>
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
