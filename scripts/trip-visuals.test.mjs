import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const load = path => readFileSync('dist/' + path + '/index.html', 'utf8');
const sectionCards = html => [...html.matchAll(/<figure class="experience-preview"[^>]*>\s*<img src="([^"]+)" alt="([^"]+)"/g)];
const cityCards = html => [...html.matchAll(/<figure class="city-gallery__photo"[^>]*>\s*<img src="([^"]+)" alt="([^"]+)"/g)];
for (const [route, counts, cityCount] of [['east', [5,5,7,4], 4], ['south', [5,5,6,4], 4], ['yunnan', [4,4,5,4], 3]]) {
  test(route + ' has the same photographed experience and city card structure in both languages', () => {
    const path = 'trips/' + route + (route === 'yunnan' ? '-2027-summer' : '-china-2027-summer');
    const en = load(path), zh = load('zh/' + path);
    for (const html of [en, zh]) {
      const items = sectionCards(html), cities = cityCards(html);
      assert.equal(items.length, counts.reduce((a,b)=>a+b,0));
      assert.equal(new Set(items.map(m=>m[1])).size, items.length, 'Each experience has its own image');
      assert.equal(cities.length, cityCount);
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
      assert.equal([...html.matchAll(/<button[^>]*id="city-tab-[0-9]+"[^>]*role="tab"/g)].length, cityCount);
      assert.equal([...html.matchAll(/<div[^>]*id="city-panel-[0-9]+"[^>]*role="tabpanel"/g)].length, cityCount);
      assert.equal([...html.matchAll(/<button[^>]*id="city-tab-[0-9]+"[^>]*role="tab"[^>]*aria-selected="true"/g)].length, 1);
      assert.match(html, /<section[^>]+data-trip-marquee/);
      assert.equal([...html.matchAll(/<button[^>]+data-marquee-pause/g)].length, 1);
      assert.ok(html.indexOf('data-city-gallery') < html.indexOf('class="trip-rundown"'));
      assert.ok(html.indexOf('class="trip-rundown"') < html.indexOf('id="itinerary"'));
      assert.ok(!html.includes('/images/highlights/ec-suzhou-garden.jpg'));
    }
    for (const html of [en, zh]) {
      assert.equal(sectionCards(html).filter(m=>m[1].endsWith('east-spa-fruit-buffet-concept.jpg')).length, 1, 'One shared bathhouse experience per route');
      assert.doesNotMatch(html, /class="experience-preview__example"/);
      assert.equal([...html.matchAll(/class="experience-photo-note"/g)].length, 1);
      assert.match(html, /Illustrative imagery, including fictional scenes|图片为体验示意（含虚构场景）/);
    }
    assert.deepEqual(sectionCards(en).map(m=>m[1]), sectionCards(zh).map(m=>m[1]));
    assert.deepEqual(cityCards(en).map(m=>m[1]), cityCards(zh).map(m=>m[1]));
    if (route === 'east') {
      for (const html of [en, zh]) {
        assert.equal(sectionCards(html).filter(m=>m[1].endsWith('east-student-social-night-blurred.jpg')).length, 1);
        assert.doesNotMatch(html, /east-life-student-vlog.jpg/);
        assert.doesNotMatch(html, /AI visual concept \/ AI 场景示意/);
      }
    }
    if (route === 'south') {
      for (const html of [en, zh]) assert.doesNotMatch(html, /Gaoqi International Airport|厦门高崎国际机场/);
      assert.match(en, /Airport or railway station meeting details will be confirmed/);
      assert.match(zh, /出发前确认机场或高铁站集合细节/);
    }
    if (route === 'yunnan') {
      for (const html of [en,zh]) {
        assert.equal([...html.matchAll(/data-day-idx="[0-9]+"/g)].length, 10);
        assert.match(html, /noindex, nofollow/);
        assert.doesNotMatch(html, /"@type":"Offer"/);
        assert.ok(html.indexOf('id="itinerary"') < Math.max(html.indexOf('aria-label="Price and registration"'), html.indexOf('aria-label="费用与报名信息"')));
      }
      assert.match(en, /registration not yet open/);
      assert.match(zh, /暂未开放报名/);
      assert.match(en, /href="\/#apply"/);
      assert.match(zh, /href="\/zh\/#apply"/);
    } else {
      assert.match(zh, /href="\/zh\/apply"/);
      assert.doesNotMatch(zh, /href="\/apply"/);
    }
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

test('Yunnan is browsable but remains outside registration and sitemap', () => {
  const en = readFileSync('dist/index.html','utf8');
  const zh = load('zh');
  assert.match(en, /href="\/trips\/yunnan-2027-summer"/);
  assert.match(zh, /href="\/zh\/trips\/yunnan-2027-summer"/);
  assert.match(load('trips'), /href="\/trips\/yunnan-2027-summer"/);
  assert.match(load('zh/trips'), /href="\/zh\/trips\/yunnan-2027-summer"/);
  assert.doesNotMatch(readFileSync('dist/sitemap.xml','utf8'), /yunnan-2027-summer/);
  for (const path of ['apply','zh/apply']) assert.doesNotMatch(load(path), /yunnan-2027-summer|South of the Clouds|彩云之南/);
});

test('Homepage title, social metadata and visible positioning remain consistent in both languages', () => {
  for (const [html, concept] of [[readFileSync('dist/index.html','utf8'), /Cultural Exchange/i], [load('zh'), /文化交流/]]) {
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title);
    const ogTitle = html.match(/<meta property="og:title" content="([^"]+)"/)?.[1];
    const twitterTitle = html.match(/<meta name="twitter:title" content="([^"]+)"/)?.[1];
    const decodeAmp = value => value?.replace(/&(?:amp|#38|#x26);/gi, "&");
    assert.equal(decodeAmp(title), decodeAmp(ogTitle));
    assert.equal(decodeAmp(title), decodeAmp(twitterTitle));
    assert.match(title, concept);
    assert.match(html, concept);
    assert.doesNotMatch(html, /Student Travel Program from Canada|Culture Series/);
  }
});
