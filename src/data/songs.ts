export interface SongEntry {
  /** Stable identifier for React keys and DOM anchors */
  id: string;
  /** Zero-padded track index for editorial display (e.g., "01") */
  trackNumber: string;
  /** Display title shown on the card — edit here when final titles are ready */
  title: string;
  /** Verified YouTube video ID */
  videoId: string;
  /** Direct YouTube watch URL */
  youtubeUrl: string;
}

/**
 * Central song catalog for "Songs by Kamalakshi Devi (Liza)".
 * Update titles or video IDs in this single array to refresh all embedded players,
 * YouTube thumbnails, and Watch on YouTube links across the site.
 */
export const SONGS: readonly SongEntry[] = [
  {
    id: 'song-01',
    trackNumber: '01',
    title: 'Song 01',
    videoId: 'p2YvggtUVT0',
    youtubeUrl: 'https://www.youtube.com/watch?v=p2YvggtUVT0',
  },
  {
    id: 'song-02',
    trackNumber: '02',
    title: 'Song 02',
    videoId: 'lBNd0sCnQgw',
    youtubeUrl: 'https://www.youtube.com/watch?v=lBNd0sCnQgw',
  },
  {
    id: 'song-03',
    trackNumber: '03',
    title: 'Song 03',
    videoId: 'Oq0ry5EmctQ',
    youtubeUrl: 'https://www.youtube.com/watch?v=Oq0ry5EmctQ',
  },
  {
    id: 'song-04',
    trackNumber: '04',
    title: 'Song 04',
    videoId: 'grq8mUtL5XM',
    youtubeUrl: 'https://www.youtube.com/watch?v=grq8mUtL5XM',
  },
] as const;
