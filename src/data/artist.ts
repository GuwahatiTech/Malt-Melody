/**
 * Central artist & channel configuration for Malt Melody.
 * Update the portrait image path, YouTube channel URL, or contact email here.
 */
export const ARTIST_CONFIG = {
  artistName: 'Kamalakshi Devi (Liza)',
  brandName: 'Malt Melody',
  youtubeChannelUrl: 'https://www.youtube.com/@maltmelody2740',
  /**
   * Direct email address used by the mailto contact fallback.
   * Replace with your preferred official email address anytime.
   */
  contactEmail: 'maltmelody@gmail.com',
  /**
   * Easy artist photo replacement:
   * 1. Place your portrait file in `public/images/kamalakshi-devi.jpg`
   * 2. Set `defaultPortraitSrc` below to `'/images/kamalakshi-devi.jpg'`
   * Leave empty (`''`) to display the built-in uploadable artist photo placeholder.
   */
  defaultPortraitSrc:
    '/assets/aistudio/Glamorous_Singer_with_Vintage_Microphone_63e96d3f.png',
  defaultPortraitAlt:
    'Portrait of singer Kamalakshi Devi (Liza) smiling beside a vintage silver microphone in burgundy and gold embroidered attire with glowing musical notes',
} as const;
