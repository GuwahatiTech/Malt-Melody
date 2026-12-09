import test from 'node:test';
import assert from 'node:assert/strict';
import { ARTIST_CONFIG } from '../data/artist';
import { YOUTUBE_CHANNELS, validateYouTubeChannels } from '../data/channels';
import {
  ORIGINAL_CREATIONS_COPYRIGHT,
  ORIGINAL_CREATION_BADGE,
  SONGS,
  filterSongsByCategory,
  getOriginalCreations,
} from '../data/songs';
import {
  buildMailtoHref,
  extractYouTubeVideoId,
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrls,
  getYouTubeWatchUrl,
  validateContactForm,
  validateSongCatalog,
  validateSongTitle,
} from './youtube';

const EXPECTED_CATALOG = [
  { trackNumber: '01', title: 'Morom Anajori', videoId: 'qS03J0clj-0', isOriginalCreation: false },
  { trackNumber: '02', title: 'Ragini', videoId: 'jwoiCdlXIcg', isOriginalCreation: false },
  { trackNumber: '03', title: 'Niribili Jonakat', videoId: 'NAkkLQecauw', isOriginalCreation: false },
  { trackNumber: '04', title: 'Tu Hai Aasma Mein', videoId: '-dHCeQcU7yU', isOriginalCreation: false },
  { trackNumber: '05', title: 'Morome Dhuwai Niya', videoId: 'QJKzBuFh_kk', isOriginalCreation: false },
  { trackNumber: '06', title: 'Kar Morome', videoId: 'tywtcCxAIF8', isOriginalCreation: false },
  {
    trackNumber: '07',
    title: 'সপোনৰ ৰং তুলিকা (Xopunor Rong Tulika)',
    videoId: 'lBNd0sCnQgw',
    isOriginalCreation: true,
  },
  {
    trackNumber: '08',
    title: 'দুৰ্গা নাম (Maa Durga Bhajan)',
    videoId: 'p2YvggtUVT0',
    isOriginalCreation: true,
  },
  {
    trackNumber: '09',
    title: 'Namaste Sharanye Shive',
    videoId: 'Oq0ry5EmctQ',
    isOriginalCreation: true,
  },
  {
    trackNumber: '10',
    title: 'Bhabanistakam',
    videoId: 'grq8mUtL5XM',
    isOriginalCreation: true,
  },
  {
    trackNumber: '11',
    title: 'Magha Chaye Aadhi Raat',
    videoId: 'yV3sjoWEvlQ',
    isOriginalCreation: false,
  },
  {
    trackNumber: '12',
    title: 'Bauli Radhar Prane Phurise Binay',
    videoId: 'EjqLg_cZr0w',
    isOriginalCreation: false,
  },
  {
    trackNumber: '13',
    title: 'Ye Hai Pyaar Ke Pal',
    videoId: 'EbD8rn_ltEE',
    isOriginalCreation: false,
  },
  {
    trackNumber: '14',
    title: 'Abhi Mujhme Kahi',
    videoId: '8uc06pNFAQw',
    isOriginalCreation: false,
  },
  {
    trackNumber: '15',
    title: 'Nagara Sang Dhol Baje',
    videoId: 'vem0GLK3yhA',
    isOriginalCreation: false,
  },
  {
    trackNumber: '16',
    title: 'Saiyaan... The Mess Up',
    videoId: 'o9nAESZh4kU',
    isOriginalCreation: false,
  },
  {
    trackNumber: '17',
    title: 'Durga Puja: Jaga He Matri',
    videoId: 'A8PBnKZ6fg8',
    isOriginalCreation: false,
  },
] as const;

test('central SONGS catalog contains all 17 verified songs with exact titles, unique IDs, and no placeholders', () => {
  assert.equal(SONGS.length, 17);

  assert.deepEqual(
    SONGS.map((s) => ({
      trackNumber: s.trackNumber,
      title: s.title,
      videoId: s.videoId,
      isOriginalCreation: s.isOriginalCreation,
    })),
    EXPECTED_CATALOG,
  );

  for (const song of SONGS) {
    assert.equal(/^Song 0[1-4]$/.test(song.title), false, `Placeholder title found: ${song.title}`);
    assert.equal(extractYouTubeVideoId(song.youtubeUrl), song.videoId);
  }

  const report = validateSongCatalog(SONGS);
  assert.equal(report.valid, true, report.errors.join('; '));
});

test('getOriginalCreations returns strictly the 4 verified original creations and excludes the other 13 songs', () => {
  const originals = getOriginalCreations(SONGS);
  assert.equal(originals.length, 4);
  assert.deepEqual(
    originals.map((s) => ({ title: s.title, videoId: s.videoId })),
    [
      { title: 'সপোনৰ ৰং তুলিকা (Xopunor Rong Tulika)', videoId: 'lBNd0sCnQgw' },
      { title: 'দুৰ্গা নাম (Maa Durga Bhajan)', videoId: 'p2YvggtUVT0' },
      { title: 'Namaste Sharanye Shive', videoId: 'Oq0ry5EmctQ' },
      { title: 'Bhabanistakam', videoId: 'grq8mUtL5XM' },
    ],
  );

  const nonOriginals = SONGS.filter((s) => !s.isOriginalCreation);
  assert.equal(nonOriginals.length, 13);
  assert.equal(
    ORIGINAL_CREATION_BADGE,
    'ORIGINAL CREATION BY KAMALAKSHI DEVI (LIZA)',
  );
  assert.equal(
    ORIGINAL_CREATIONS_COPYRIGHT[0],
    '© 2026 Kamalakshi Devi (Liza). All Rights Reserved.',
  );
  assert.equal(
    ORIGINAL_CREATIONS_COPYRIGHT[1],
    'Original musical compositions and creative works by Kamalakshi Devi (Liza).',
  );
  assert.match(
    ORIGINAL_CREATIONS_COPYRIGHT[2],
    /Unauthorized copying, reproduction, distribution, adaptation or commercial use is prohibited/,
  );
});

test('filterSongsByCategory returns accurate supported subsets without guessing classifications', () => {
  assert.equal(filterSongsByCategory(SONGS, 'all').length, 17);

  const originals = filterSongsByCategory(SONGS, 'originals');
  assert.deepEqual(
    originals.map((s) => s.trackNumber),
    ['07', '08', '09', '10'],
  );

  const devotional = filterSongsByCategory(SONGS, 'devotional');
  assert.deepEqual(
    devotional.map((s) => s.trackNumber),
    ['08', '09', '10', '12', '17'],
  );

  const assamese = filterSongsByCategory(SONGS, 'assamese');
  assert.deepEqual(
    assamese.map((s) => s.trackNumber),
    ['07', '08', '12'],
  );

  const other = filterSongsByCategory(SONGS, 'other');
  assert.equal(other.length, 13);
  assert.equal(
    other.every((s) => !s.isOriginalCreation),
    true,
  );
});

test('Track 17 (Durga Puja: Jaga He Matri) uses overlapping category membership without duplication', () => {
  const matchesInCatalog = SONGS.filter((s) => s.videoId === 'A8PBnKZ6fg8');
  assert.equal(matchesInCatalog.length, 1);
  assert.deepEqual(matchesInCatalog[0].categories, ['devotional', 'other']);
  assert.equal(matchesInCatalog[0].isOriginalCreation, false);

  assert.equal(
    filterSongsByCategory(SONGS, 'all').some((s) => s.trackNumber === '17'),
    true,
  );
  assert.equal(
    filterSongsByCategory(SONGS, 'devotional').some((s) => s.trackNumber === '17'),
    true,
  );
  assert.equal(
    filterSongsByCategory(SONGS, 'other').some((s) => s.trackNumber === '17'),
    true,
  );
  assert.equal(
    filterSongsByCategory(SONGS, 'originals').some((s) => s.trackNumber === '17'),
    false,
  );
  assert.equal(
    filterSongsByCategory(SONGS, 'assamese').some((s) => s.trackNumber === '17'),
    false,
  );
});

test('only supplied song descriptions are attached and no unverified credits are invented', () => {
  const songsWithDescriptions = SONGS.filter((s) => Boolean(s.description));
  assert.deepEqual(
    songsWithDescriptions.map((s) => s.trackNumber),
    ['07', '08', '09', '10', '12', '16'],
  );
});

test('artist config preserves verified Malt Melody YouTube channel, email, and permanent portrait', () => {
  assert.equal(ARTIST_CONFIG.youtubeChannelUrl, 'https://www.youtube.com/@maltmelody2740');
  assert.equal(ARTIST_CONFIG.contactEmail, 'maltmelody@gmail.com');
  assert.equal(
    ARTIST_CONFIG.defaultPortraitSrc,
    '/assets/aistudio/Glamorous_Singer_with_Vintage_Microphone_63e96d3f.png',
  );
});

test('YOUTUBE_CHANNELS contains all three verified channels for Kamalakshi Devi (Liza)', () => {
  assert.equal(YOUTUBE_CHANNELS.length, 3);
  assert.deepEqual(
    YOUTUBE_CHANNELS.map((c) => ({ name: c.name, url: c.url })),
    [
      { name: 'Malt Melody', url: 'https://www.youtube.com/@maltmelody2740' },
      { name: 'Kamalakshi Devi', url: 'https://www.youtube.com/@kamalakshidevi7057' },
      { name: '16dkash', url: 'https://www.youtube.com/@16dkash' },
    ],
  );
  const report = validateYouTubeChannels(YOUTUBE_CHANNELS);
  assert.equal(report.valid, true, report.errors.join('; '));
});

test('getYouTubeEmbedUrl disables autoplay and getYouTubeThumbnailUrls resolves for all 17 songs', () => {
  for (const song of SONGS) {
    const embedUrl = new URL(getYouTubeEmbedUrl(song.videoId));
    assert.equal(embedUrl.origin, 'https://www.youtube.com');
    assert.equal(embedUrl.pathname, `/embed/${song.videoId}`);
    assert.equal(embedUrl.searchParams.get('autoplay'), '0');
    assert.equal(embedUrl.searchParams.get('rel'), '0');

    const thumbs = getYouTubeThumbnailUrls(song.videoId);
    assert.deepEqual(thumbs, [
      `https://i.ytimg.com/vi/${song.videoId}/hqdefault.jpg`,
      `https://i.ytimg.com/vi/${song.videoId}/mqdefault.jpg`,
    ]);
  }
});

test('getYouTubeWatchUrl and extractYouTubeVideoId handle URLs and IDs consistently', () => {
  assert.equal(
    extractYouTubeVideoId('https://www.youtube.com/watch?v=p2YvggtUVT0'),
    'p2YvggtUVT0',
  );
  assert.equal(
    extractYouTubeVideoId('https://youtu.be/lBNd0sCnQgw'),
    'lBNd0sCnQgw',
  );
  assert.equal(
    extractYouTubeVideoId('https://youtu.be/-dHCeQcU7yU'),
    '-dHCeQcU7yU',
  );
  assert.equal(
    getYouTubeWatchUrl('Oq0ry5EmctQ'),
    'https://www.youtube.com/watch?v=Oq0ry5EmctQ',
  );
  assert.throws(() => extractYouTubeVideoId('not-a-valid-id'));
});

test('validateSongTitle rejects empty or overly long titles and normalizes whitespace', () => {
  assert.equal(validateSongTitle('   ').valid, false);
  assert.equal(validateSongTitle('a'.repeat(81)).valid, false);
  const ok = validateSongTitle('  Maa   Durga Bhajan  ');
  assert.equal(ok.valid, true);
  assert.equal(ok.cleaned, 'Maa Durga Bhajan');
});

test('buildMailtoHref produces an encoded mailto URL with recipient, subject, and body', () => {
  const href = buildMailtoHref({
    to: 'maltmelody@gmail.com',
    name: 'Aarav Sen',
    email: 'aarav@example.com',
    message: 'Loved Morom Anajori and Bhabanistakam!',
  });
  assert.ok(href.startsWith('mailto:maltmelody@gmail.com?subject='));
  assert.ok(href.includes(encodeURIComponent('Malt Melody Inquiry from Aarav Sen')));
  assert.ok(href.includes(encodeURIComponent('Loved Morom Anajori and Bhabanistakam!')));
});

test('validateContactForm rejects empty or malformed inputs and accepts valid submissions', () => {
  const invalid = validateContactForm({ name: '', email: 'bad', message: 'hi' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Aarav Sen',
    email: 'aarav@example.com',
    message: 'Loved the soulful warmth in Morom Anajori and Bhabanistakam.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
