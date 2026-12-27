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

test('Handbook has matching bilingual topic and checklist identifiers, links and real searchable content', async () => {
  const { rankHandbookSearch } = await import('../src/utils/handbook-search.mjs');
  const pages=['handbook/index.html','zh/handbook/index.html'].map(read);
  const menuIds=html=>[...html.matchAll(/<article[^>]+id="([^"]+)"[^>]*data-topic/g)].map(m=>m[1]);
  const checklistIds=html=>[...html.matchAll(/data-check-id="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(menuIds(pages[0]),menuIds(pages[1]));
  assert.equal(menuIds(pages[0]).length,16);
  assert.deepEqual(checklistIds(pages[0]),checklistIds(pages[1]));
  assert.equal(checklistIds(pages[0]).length,9);
  for (const html of pages) {
    for(const id of ['checklist','entry','visa','arrival','packing','vpn','sim','apps','payment','transport','health','emergency','schedule']) assert.ok(html.includes('id="'+id+'"'),id);
    const index=[...html.matchAll(/<li[^>]*data-search-result[^>]*data-search-text="([^"]*)"[^>]*data-search-title="([^"]*)"[^>]*data-search-keywords="([^"]*)"/g)].map((m,i)=>({i,text:m[1],title:m[2],keywords:m[3]}));
    assert.equal(index.length,16);
    for(const [query,expected] of [['eSIM','sim'],['Visa card','payment'],['充电宝','packing'],['入境卡','arrival'],['insurance','health'],['110','emergency']]) {
      const hits=rankHandbookSearch(index,query);
      assert.ok(hits.length,query);
      assert.equal(menuIds(html)[hits[0]],expected,query);
    }
    assert.deepEqual(rankHandbookSearch(index,'xyzzy-no-such-topic'),[]);
    assert.deepEqual(rankHandbookSearch(index,'   '),[]);
    assert.ok(html.includes('href="https://travel.gc.ca/destinations/china"'));
    assert.match(html,/110.*120.*119/);
  }
});
