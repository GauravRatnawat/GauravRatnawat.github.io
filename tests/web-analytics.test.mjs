import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('home page loads Cloudflare Web Analytics beacon with site token', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /<script[^>]+src=["']https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js["']/);
  assert.match(html, /data-cf-beacon='\{"token": "c35efbfbb560465b8b29189e326136e5"\}'/);
});
