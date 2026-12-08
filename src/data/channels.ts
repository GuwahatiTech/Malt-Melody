export interface YouTubeChannelEntry {
  id: string;
  index: string;
  name: string;
  handle: string;
  url: string;
  description: string;
}

/**
 * Official YouTube channels belonging to singer Kamalakshi Devi (Liza).
 */
export const YOUTUBE_CHANNELS: readonly YouTubeChannelEntry[] = [
  {
    id: 'malt-melody',
    index: '01',
    name: 'Malt Melody',
    handle: '@maltmelody2740',
    url: 'https://www.youtube.com/@maltmelody2740',
    description: 'Official Malt Melody music releases, devotional renditions, and soulful vocal sessions.',
  },
  {
    id: 'kamalakshi-devi',
    index: '02',
    name: 'Kamalakshi Devi',
    handle: '@kamalakshidevi7057',
    url: 'https://www.youtube.com/@kamalakshidevi7057',
    description: 'Personal vocal performances, melodic highlights, and musical moments by Kamalakshi Devi.',
  },
  {
    id: '16dkash',
    index: '03',
    name: '16dkash',
    handle: '@16dkash',
    url: 'https://www.youtube.com/@16dkash',
    description: 'Creative music videos, collaborations, and special recordings from Liza\u2019s musical journey.',
  },
] as const;

export function validateYouTubeChannels(channels: readonly YouTubeChannelEntry[]): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  const seenUrls = new Set<string>();

  for (const channel of channels) {
    if (!channel.name.trim()) {
      errors.push(`Channel "${channel.id}" is missing a name.`);
    }

    try {
      const parsed = new URL(channel.url);
      if (parsed.hostname !== 'www.youtube.com' || !parsed.pathname.startsWith('/@')) {
        errors.push(`Channel "${channel.id}" has an unexpected YouTube URL: ${channel.url}`);
      }
      if (seenUrls.has(channel.url)) {
        errors.push(`Duplicate channel URL detected: ${channel.url}`);
      }
      seenUrls.add(channel.url);
    } catch {
      errors.push(`Channel "${channel.id}" has an invalid URL: ${channel.url}`);
    }
  }

  return { valid: errors.length === 0, errors };
}
