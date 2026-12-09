import { useEffect, useState } from 'react';
import { Music2 } from 'lucide-react';
import { getYouTubeThumbnailUrls } from '../utils/youtube';

interface YouTubeThumbnailProps {
  videoId: string;
  alt: string;
  titleFallback: string;
  className?: string;
  compact?: boolean;
}

export function YouTubeThumbnail({
  videoId,
  alt,
  titleFallback,
  className = '',
  compact = false,
}: YouTubeThumbnailProps) {
  const candidates = getYouTubeThumbnailUrls(videoId);
  const [attemptIndex, setAttemptIndex] = useState(0);

  useEffect(() => {
    setAttemptIndex(0);
  }, [videoId]);

  const currentSrc = candidates[attemptIndex];

  if (!currentSrc) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#35101C] via-[#1A090F] to-[#0B0608] text-center ${className}`}
      >
        <Music2
          className={compact ? 'h-4 w-4 text-[#D4AF37]/80' : 'h-8 w-8 text-[#D4AF37]/80'}
          aria-hidden="true"
        />
        {!compact && (
          <span className="mt-2 font-serif text-lg text-[#F7F1E8]">{titleFallback}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setAttemptIndex((prev) => prev + 1)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
