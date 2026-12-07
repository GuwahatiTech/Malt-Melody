import test from 'node:test';
import assert from 'node:assert/strict';
import { SONGS } from '../data/songs';
import {
  extractYouTubeVideoId,
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrls,
  getYouTubeWatchUrl,
  validateContactForm,
  validateSongCatalog,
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
