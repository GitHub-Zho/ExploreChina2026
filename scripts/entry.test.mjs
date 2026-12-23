import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const read = path => readFileSync('dist/' + path, 'utf8');

for (const prefix of ['', 'zh/']) {
  const slug = prefix + 'china-visa-guide';
  test(slug + ' is reachable in the correct language and exposes the same answers to search engines', () => {
    assert.ok(existsSync('dist/' + slug + '/index.html'), 'Missing guide: ' + slug);
    const page = read(slug + '/index.html');
    const url = 'https://www.explorechina.ca/' + slug;
    for (const file of ['index.html', 'handbook/index.html', 'apply/index.html']) {
      assert.ok(read(prefix + file).includes('href="/' + slug + '"'), file);
    }
    const handbook = read(prefix + 'handbook/index.html');
    for (const [, id] of handbook.matchAll(/href="[^"]*china-visa-guide#([^"]+)"/g)) {
      assert.ok(page.includes('id="' + id + '"'), 'Missing guide section: ' + id);
    }
    assert.ok(read('sitemap.xml').includes('<loc>' + url + '</loc>'));
    assert.ok(read('llms.txt').includes(url));
    assert.ok(page.includes('rel="canonical" href="' + url + '"'));
    assert.ok(page.includes('href="https://s.nia.gov.cn/ArrivalCardFillingPC/"'));
    const nodes = [...page.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)]
      .flatMap(match => JSON.parse(match[1]));
    const faq = nodes.find(node => node['@type'] === 'FAQPage');
    assert.ok(faq?.mainEntity.length > 0);
    const visible = page.split('<main')[1].split('</main>')[0]
      .replaceAll('&#39;', "'").replaceAll('&#x27;', "'").replaceAll('&amp;', '&');
    for (const item of faq.mainEntity) {
      assert.ok(visible.includes(item.acceptedAnswer.text), item.name);
    }
  });
}

test('review warns at 60 days, flags overdue review and rejects expired notices only after the final day', async () => {
  const { checkPolicy } = await import('../src/data/entry-review.mjs');
  const policy = { nextReview: '2027-12-10', expires: { sample: '2027-12-31' } };
  assert.deepEqual(checkPolicy(policy, '2027-10-31').warnings, []);
  assert.equal(checkPolicy(policy, '2027-11-01').warnings.length, 1);
  assert.equal(checkPolicy(policy, '2027-12-10').warnings.length, 2);
  assert.equal(checkPolicy(policy, '2027-12-31').errors.length, 0);
  assert.equal(checkPolicy(policy, '2028-01-01').errors.length, 1);
});
