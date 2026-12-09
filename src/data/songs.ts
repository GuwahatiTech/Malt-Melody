export type SongCategoryKey =
  | 'all'
  | 'originals'
  | 'devotional'
  | 'assamese'
  | 'other';

export type SongMembershipCategory = Exclude<SongCategoryKey, 'all'>;

export interface SongFilterOption {
  key: SongCategoryKey;
  label: string;
}

export interface SongEntry {
  /** Stable identifier for React keys and DOM anchors */
  id: string;
  /** Zero-padded track index for editorial display (e.g., "01") */
  trackNumber: string;
  /** Official display title shown on the card */
  title: string;
  /** Verified 11-character YouTube video ID */
  videoId: string;
  /** Direct YouTube watch URL */
  youtubeUrl: string;
  /** True only for the four verified original creations by Kamalakshi Devi (Liza) */
  isOriginalCreation: boolean;
  /** Supplied factual note or credits (only populated where provided) */
  description?: string;
  /** Explicit overlapping category memberships used by the collection filters */
  categories: readonly SongMembershipCategory[];
}

export const ORIGINAL_CREATION_BADGE =
  'ORIGINAL CREATION BY KAMALAKSHI DEVI (LIZA)';

export const ORIGINAL_CREATIONS_COPYRIGHT = [
  '© 2026 Kamalakshi Devi (Liza). All Rights Reserved.',
  'Original musical compositions and creative works by Kamalakshi Devi (Liza).',
  'These original works are protected by applicable copyright law. Unauthorized copying, reproduction, distribution, adaptation or commercial use is prohibited without prior written permission from the rights holder.',
] as const;

export const SONG_FILTERS: readonly SongFilterOption[] = [
  { key: 'all', label: 'All Songs' },
  { key: 'originals', label: 'Original Creations' },
  { key: 'devotional', label: 'Devotional' },
  { key: 'assamese', label: 'Assamese Songs' },
  { key: 'other', label: 'Other Performances' },
] as const;

/**
 * Single central song catalog for Malt Melody — Kamalakshi Devi (Liza).
 * Both "Liza's Original Creations" and "Songs by Kamalakshi Devi (Liza)"
 * reference this single source of truth to prevent duplicate records.
 */
export const SONGS: readonly SongEntry[] = [
  {
    id: 'song-01',
    trackNumber: '01',
    title: 'Morom Anajori',
    videoId: 'qS03J0clj-0',
    youtubeUrl: 'https://youtu.be/qS03J0clj-0',
    isOriginalCreation: false,
    categories: ['other'],
  },
  {
    id: 'song-02',
    trackNumber: '02',
    title: 'Ragini',
    videoId: 'jwoiCdlXIcg',
    youtubeUrl: 'https://youtu.be/jwoiCdlXIcg',
    isOriginalCreation: false,
    categories: ['other'],
  },
  {
    id: 'song-03',
    trackNumber: '03',
    title: 'Niribili Jonakat',
    videoId: 'NAkkLQecauw',
    youtubeUrl: 'https://youtu.be/NAkkLQecauw',
    isOriginalCreation: false,
    categories: ['other'],
  },
  {
    id: 'song-04',
    trackNumber: '04',
    title: 'Tu Hai Aasma Mein',
    videoId: '-dHCeQcU7yU',
    youtubeUrl: 'https://youtu.be/-dHCeQcU7yU',
    isOriginalCreation: false,
    categories: ['other'],
  },
  {
    id: 'song-05',
    trackNumber: '05',
    title: 'Morome Dhuwai Niya',
    videoId: 'QJKzBuFh_kk',
    youtubeUrl: 'https://youtu.be/QJKzBuFh_kk',
    isOriginalCreation: false,
    categories: ['other'],
  },
  {
    id: 'song-06',
    trackNumber: '06',
    title: 'Kar Morome',
    videoId: 'tywtcCxAIF8',
    youtubeUrl: 'https://youtu.be/tywtcCxAIF8',
    isOriginalCreation: false,
    categories: ['other'],
  },
  {
    id: 'song-07',
    trackNumber: '07',
    title: 'সপোনৰ ৰং তুলিকা (Xopunor Rong Tulika)',
    videoId: 'lBNd0sCnQgw',
    youtubeUrl: 'https://youtu.be/lBNd0sCnQgw',
    isOriginalCreation: true,
    description: 'Assamese Romantic Song, Liza, Hopun Saikia.',
    categories: ['originals', 'assamese'],
  },
  {
    id: 'song-08',
    trackNumber: '08',
    title: 'দুৰ্গা নাম (Maa Durga Bhajan)',
    videoId: 'p2YvggtUVT0',
    youtubeUrl: 'https://youtu.be/p2YvggtUVT0',
    isOriginalCreation: true,
    description: 'Traditional Durga Vandana, Goxani Naam, Liza, Arundhati Devi.',
    categories: ['originals', 'devotional', 'assamese'],
  },
  {
    id: 'song-09',
    trackNumber: '09',
    title: 'Namaste Sharanye Shive',
    videoId: 'Oq0ry5EmctQ',
    youtubeUrl: 'https://youtu.be/Oq0ry5EmctQ',
    isOriginalCreation: true,
    description: 'Durga Stotram, Durga Apaduddharaka Stotram, Navaratri Special, Liza.',
    categories: ['originals', 'devotional'],
  },
  {
    id: 'song-10',
    trackNumber: '10',
    title: 'Bhabanistakam',
    videoId: 'grq8mUtL5XM',
    youtubeUrl: 'https://youtu.be/grq8mUtL5XM',
    isOriginalCreation: true,
    description: 'Devi Mantra, Shakti Mantra, Navaratra Special Devi Arti, Indian Western Fusion.',
    categories: ['originals', 'devotional'],
  },
  {
    id: 'song-11',
    trackNumber: '11',
    title: 'Magha Chaye Aadhi Raat',
    videoId: 'yV3sjoWEvlQ',
    youtubeUrl: 'https://youtu.be/yV3sjoWEvlQ',
    isOriginalCreation: false,
    categories: ['other'],
  },
  {
    id: 'song-12',
    trackNumber: '12',
    title: 'Bauli Radhar Prane Phurise Binay',
    videoId: 'EjqLg_cZr0w',
    youtubeUrl: 'https://youtu.be/EjqLg_cZr0w',
    isOriginalCreation: false,
    description: 'Assamese Semi-Classical Song.',
    categories: ['devotional', 'assamese', 'other'],
  },
  {
    id: 'song-13',
    trackNumber: '13',
    title: 'Ye Hai Pyaar Ke Pal',
    videoId: 'EbD8rn_ltEE',
    youtubeUrl: 'https://youtu.be/EbD8rn_ltEE',
    isOriginalCreation: false,
    categories: ['other'],
  },
  {
    id: 'song-14',
    trackNumber: '14',
    title: 'Abhi Mujhme Kahi',
    videoId: '8uc06pNFAQw',
    youtubeUrl: 'https://youtu.be/8uc06pNFAQw',
    isOriginalCreation: false,
    categories: ['other'],
  },
  {
    id: 'song-15',
    trackNumber: '15',
    title: 'Nagara Sang Dhol Baje',
    videoId: 'vem0GLK3yhA',
    youtubeUrl: 'https://youtu.be/vem0GLK3yhA',
    isOriginalCreation: false,
    categories: ['other'],
  },
  {
    id: 'song-16',
    trackNumber: '16',
    title: 'Saiyaan... The Mess Up',
    videoId: 'o9nAESZh4kU',
    youtubeUrl: 'https://youtu.be/o9nAESZh4kU',
    isOriginalCreation: false,
    description: 'Singing inside car.',
    categories: ['other'],
  },
  {
    id: 'song-17',
    trackNumber: '17',
    title: 'Durga Puja: Jaga He Matri',
    videoId: 'A8PBnKZ6fg8',
    youtubeUrl: 'https://youtu.be/A8PBnKZ6fg8',
    isOriginalCreation: false,
    categories: ['devotional', 'other'],
  },
] as const;

export function getOriginalCreations(
  songs: readonly SongEntry[] = SONGS,
): SongEntry[] {
  return songs.filter((song) => song.isOriginalCreation);
}

export function filterSongsByCategory(
  songs: readonly SongEntry[],
  category: SongCategoryKey,
): SongEntry[] {
  if (category === 'all') {
    return [...songs];
  }
  return songs.filter((song) => song.categories.includes(category));
}
