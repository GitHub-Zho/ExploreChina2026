import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const load = path => readFileSync('dist/' + path + '/index.html', 'utf8');
const sectionCards = html => [...html.matchAll(/<figure class="experience-preview"[^>]*>\s*<img src="([^"]+)" alt="([^"]+)"/g)];
const cityCards = html => [...html.matchAll(/<figure class="city-gallery__photo"[^>]*>\s*<img src="([^"]+)" alt="([^"]+)"/g)];
for (const [route, counts] of [['east', [5,5,7,4]], ['south', [5,5,5,4]]]) {
  test(route + ' has the same photographed experience and city card structure in both languages', () => {
    const path = 'trips/' + route + '-china-2027-summer';
    const en = load(path), zh = load('zh/' + path);
    for (const html of [en, zh]) {
      const items = sectionCards(html), cities = cityCards(html);
      assert.equal(items.length, counts.reduce((a,b)=>a+b,0));
      assert.equal(new Set(items.map(m=>m[1])).size, items.length, 'Each experience has its own image');
      assert.equal(cities.length, 4);
      const rows = [...html.matchAll(/<section class="experience-column"[^>]*data-category="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)];
      assert.deepEqual(rows.map(m=>m[1]), ['eat','see','try','goOut']);
      assert.deepEqual(rows.map(m=>sectionCards(m[2]).length), counts);
      for (const [,key,markup] of rows) {
        const buttons = [...markup.matchAll(/<button[^>]*data-experience-item="([0-9]+)"[^>]*aria-pressed="(true|false)"/g)];
        const photos = [...markup.matchAll(/<figure[^>]*data-experience-photo="([0-9]+)"[^>]*>/g)];
        assert.equal(buttons.length, sectionCards(markup).length, key);
        assert.deepEqual(buttons.map(m=>m[1]), photos.map(m=>m[1]));
        assert.equal(buttons.filter(m=>m[2]==='true').length, 1);
        assert.equal(photos.filter(m=>!m[0].includes(' hidden')).length, 1);
      }
      for (const [,src,alt] of [...items,...cities]) {
        assert.ok(alt.trim()); assert.ok(existsSync('dist' + src), src);
      }
      assert.equal([...html.matchAll(/<button[^>]*id="city-tab-[0-9]+"[^>]*role="tab"/g)].length, 4);
      assert.equal([...html.matchAll(/<div[^>]*id="city-panel-[0-9]+"[^>]*role="tabpanel"/g)].length, 4);
      assert.equal([...html.matchAll(/<button[^>]*id="city-tab-[0-9]+"[^>]*role="tab"[^>]*aria-selected="true"/g)].length, 1);
      assert.match(html, /<section[^>]+data-trip-marquee/);
      assert.equal([...html.matchAll(/<button[^>]+data-marquee-pause/g)].length, 1);
      assert.ok(html.indexOf('data-city-gallery') < html.indexOf('class="trip-rundown"'));
      assert.ok(html.indexOf('class="trip-rundown"') < html.indexOf('id="itinerary"'));
      assert.ok(!html.includes('/images/highlights/ec-suzhou-garden.jpg'));
    }
    assert.deepEqual(sectionCards(en).map(m=>m[1]), sectionCards(zh).map(m=>m[1]));
    assert.deepEqual(cityCards(en).map(m=>m[1]), cityCards(zh).map(m=>m[1]));
    assert.match(zh, /href="\/zh\/apply"/);
    assert.doesNotMatch(zh, /href="\/apply"/);
  });
}
test('Both home pages use the same interactive difference and destination sections; Chinese navigation stays Chinese', () => {
  const en = readFileSync('dist/index.html','utf8');
  const zh = load('zh');
  for (const html of [en,zh]) {
    assert.equal([...html.matchAll(/class="hdiff__fruit(?:[ "])/g)].length, 4);
    assert.equal([...html.matchAll(/class="hdiff__pip(?:[ "])/g)].length, 13);
  }
  assert.match(zh, /发送留言/);
  assert.doesNotMatch(zh, /提交你的申请/);
  assert.match(en, /id="story-section"/);
});
