import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

for (const prefix of ['', 'zh/']) {
  test(prefix + 'East route renders one bilingual photo per city and experience, preserving itinerary hierarchy', () => {
    const html = readFileSync('dist/' + prefix + 'trips/east-china-2027-summer/index.html', 'utf8');
    for (const group of ['city', 'exp']) {
      const images = [...html.matchAll(new RegExp('src="(/images/editorial/east-' + group + '-[^"]+)"', 'g'))];
      assert.equal(images.length, 4);
      assert.equal(new Set(images.map(m => m[1])).size, 4);
      for (const [, src] of images) assert.ok(existsSync('dist' + src), src);
    }
    assert.equal([...html.matchAll(/<button[^>]*id="city-tab-[0-9]+"[^>]*role="tab"/g)].length, 4);
    assert.equal([...html.matchAll(/<div[^>]*id="city-panel-[0-9]+"[^>]*role="tabpanel"/g)].length, 4);
    assert.equal([...html.matchAll(/<button[^>]*id="city-tab-[0-9]+"[^>]*role="tab"[^>]*aria-selected="true"/g)].length, 1);
    assert.ok(html.indexOf('data-city-gallery') < html.indexOf('class="trip-rundown"'));
    assert.ok(html.indexOf('class="trip-rundown"') < html.indexOf('id="itinerary"'));
    assert.ok(!html.includes('/images/highlights/ec-suzhou-garden.jpg'));
    const south = readFileSync('dist/' + prefix + 'trips/south-china-2027-summer/index.html', 'utf8');
    assert.ok(!south.includes('/images/editorial/east-'));
  });
}
