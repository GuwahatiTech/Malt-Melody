import test from 'node:test';
import assert from 'node:assert/strict';
import { ARTIST_CONFIG } from '../data/artist';
import { YOUTUBE_CHANNELS, validateYouTubeChannels } from '../data/channels';
import { SONGS } from '../data/songs';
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

test('central SONGS array contains the four verified video IDs and placeholder labels', () => {
  assert.equal(SONGS.length, 4);
  assert.deepEqual(
    SONGS.map((s) => s.videoId),
    ['p2YvggtUVT0', 'lBNd0sCnQgw', 'Oq0ry5EmctQ', 'grq8mUtL5XM'],
  );
  assert.deepEqual(
    SONGS.map((s) => s.title),
    ['Song 01', 'Song 02', 'Song 03', 'Song 04'],
  );

  const report = validateSongCatalog(SONGS);
  assert.equal(report.valid, true, report.errors.join('; '));
});

test('artist config points to the verified Malt Melody YouTube channel, email, and portrait', () => {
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

test('getYouTubeEmbedUrl disables autoplay and points to official youtube.com/embed', () => {
  for (const song of SONGS) {
    const embedUrl = new URL(getYouTubeEmbedUrl(song.videoId));
    assert.equal(embedUrl.origin, 'https://www.youtube.com');
    assert.equal(embedUrl.pathname, `/embed/${song.videoId}`);
    assert.equal(embedUrl.searchParams.get('autoplay'), '0');
    assert.equal(embedUrl.searchParams.get('rel'), '0');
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
    getYouTubeWatchUrl('Oq0ry5EmctQ'),
    'https://www.youtube.com/watch?v=Oq0ry5EmctQ',
  );
  assert.throws(() => extractYouTubeVideoId('not-a-valid-id'));
});

test('getYouTubeThumbnailUrls returns ordered fallback chain using i.ytimg.com', () => {
  const urls = getYouTubeThumbnailUrls('grq8mUtL5XM');
  assert.deepEqual(urls, [
    'https://i.ytimg.com/vi/grq8mUtL5XM/hqdefault.jpg',
    'https://i.ytimg.com/vi/grq8mUtL5XM/mqdefault.jpg',
  ]);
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
    to: 'contact@maltmelody.com',
    name: 'Aarav Sen',
    email: 'aarav@example.com',
    message: 'Loved Song 01 & Song 02!',
  });
  assert.ok(href.startsWith('mailto:contact@maltmelody.com?subject='));
  assert.ok(href.includes(encodeURIComponent('Malt Melody Inquiry from Aarav Sen')));
  assert.ok(href.includes(encodeURIComponent('Loved Song 01 & Song 02!')));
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
    message: 'Loved the soulful warmth in Song 01 and Song 04.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
