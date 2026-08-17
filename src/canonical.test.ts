import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { canonicalLocation, canonicalRedirectResponse } from './canonical.ts';

describe('canonicalLocation', () => {
  it('leaves the apex HTTPS homepage alone', () => {
    assert.equal(canonicalLocation(new URL('https://tesorocrypto.com/')), null);
  });

  it('redirects www to apex in one hop', () => {
    assert.equal(canonicalLocation(new URL('https://www.tesorocrypto.com/')), 'https://tesorocrypto.com/');
  });

  it('redirects HTTP to HTTPS', () => {
    assert.equal(canonicalLocation(new URL('http://tesorocrypto.com/')), 'https://tesorocrypto.com/');
  });

  it('redirects /index.html to / without a second hop', () => {
    assert.equal(canonicalLocation(new URL('https://tesorocrypto.com/index.html')), 'https://tesorocrypto.com/');
  });

  it('collapses www + index.html to the homepage', () => {
    assert.equal(
      canonicalLocation(new URL('https://www.tesorocrypto.com/index.html')),
      'https://tesorocrypto.com/',
    );
  });

  it('preserves query strings', () => {
    assert.equal(
      canonicalLocation(new URL('https://www.tesorocrypto.com/?utm_source=gsc')),
      'https://tesorocrypto.com/?utm_source=gsc',
    );
  });

  it('redirects workers.dev to the canonical host', () => {
    assert.equal(
      canonicalLocation(new URL('https://tesorocrypto-com-v1.workers.dev/')),
      'https://tesorocrypto.com/',
    );
  });
});

describe('canonicalRedirectResponse', () => {
  it('returns a 301 with no noindex header', () => {
    const response = canonicalRedirectResponse('https://tesorocrypto.com/');
    assert.equal(response.status, 301);
    assert.equal(response.headers.get('Location'), 'https://tesorocrypto.com/');
    assert.equal(response.headers.get('X-Robots-Tag'), null);
  });
});
