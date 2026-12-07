import type { SongEntry } from '../data/songs';

const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

/**
 * Extracts a clean 11-character YouTube video ID from either a bare ID
 * or a standard YouTube URL (watch, embed, or youtu.be).
 */
export function extractYouTubeVideoId(input: string): string {
  const trimmed = input.trim();
  if (YOUTUBE_ID_PATTERN.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const vParam = parsed.searchParams.get('v');
    if (vParam && YOUTUBE_ID_PATTERN.test(vParam)) {
      return vParam;
    }

    const segments = parsed.pathname.split('/').filter(Boolean);
    if (parsed.hostname.includes('youtu.be') && segments[0] && YOUTUBE_ID_PATTERN.test(segments[0])) {
      return segments[0];
    }

    const embedIndex = segments.indexOf('embed');
    if (embedIndex !== -1 && segments[embedIndex + 1] && YOUTUBE_ID_PATTERN.test(segments[embedIndex + 1])) {
      return segments[embedIndex + 1];
    }
  } catch {
    // Fall through to invalid ID handling below
  }

  throw new Error(`Invalid YouTube video identifier: "${input}"`);
}

/**
 * Builds a standard YouTube embed URL with autoplay explicitly disabled.
 */
export function getYouTubeEmbedUrl(videoIdOrUrl: string): string {
  const videoId = extractYouTubeVideoId(videoIdOrUrl);
  const params = new URLSearchParams({
    autoplay: '0',
    rel: '0',
    modestbranding: '1',
  });
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

/**
 * Builds the canonical Watch on YouTube URL.
 */
export function getYouTubeWatchUrl(videoIdOrUrl: string): string {
  const videoId = extractYouTubeVideoId(videoIdOrUrl);
  return `https://www.youtube.com/watch?v=${videoId}`;
}

/**
 * Returns an ordered fallback list of YouTube thumbnail image URLs.
 * Starts with hqdefault (reliably available for all videos) and falls back to mqdefault.
 */
export function getYouTubeThumbnailUrls(videoIdOrUrl: string): string[] {
  const videoId = extractYouTubeVideoId(videoIdOrUrl);
  return [
    `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
  ];
}

/**
 * Validates every entry in the central song catalog.
 */
export function validateSongCatalog(songs: readonly SongEntry[]): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  const seenIds = new Set<string>();

  for (const song of songs) {
    if (!song.title.trim()) {
      errors.push(`Song "${song.id}" is missing a title.`);
    }

    try {
      const normalizedId = extractYouTubeVideoId(song.videoId);
      if (seenIds.has(normalizedId)) {
        errors.push(`Duplicate video ID "${normalizedId}" detected.`);
      }
      seenIds.add(normalizedId);

      const urlId = extractYouTubeVideoId(song.youtubeUrl);
      if (urlId !== normalizedId) {
        errors.push(`Song "${song.id}" youtubeUrl ID (${urlId}) does not match videoId (${normalizedId}).`);
      }
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
    }
  }

  return { valid: errors.length === 0, errors };
}

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateSongTitle(title: string): { valid: boolean; cleaned: string; error?: string } {
  const cleaned = title.trim().replace(/\s+/g, ' ');
  if (cleaned.length === 0) {
    return { valid: false, cleaned, error: 'Song title cannot be empty.' };
  }
  if (cleaned.length > 80) {
    return { valid: false, cleaned, error: 'Song title must be 80 characters or fewer.' };
  }
  return { valid: true, cleaned };
}

export interface MailtoDraftInput {
  to: string;
  name: string;
  email: string;
  message: string;
}

/**
 * Builds a properly URL-encoded mailto: link for opening the visitor's email client.
 */
export function buildMailtoHref(input: MailtoDraftInput): string {
  const recipient = input.to.trim();
  const subject = `Malt Melody Inquiry from ${input.name.trim()}`;
  const body = [
    `Name: ${input.name.trim()}`,
    `Reply Email: ${input.email.trim()}`,
    '',
    input.message.trim(),
  ].join('\n');

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

