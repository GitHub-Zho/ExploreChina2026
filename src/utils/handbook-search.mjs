// Pure client-side bilingual search: exact phrase ranks higher than field/token matches.
const normal = value => String(value??'').normalize('NFKC').toLowerCase().replace(/[-_/–—]+/g,' ').replace(/\s+/g,' ').trim();
/** @param {{i:number,title:string,keywords:string,text:string}[]} index @param {string} query @returns {number[]} */
export function rankHandbookSearch(index, query) {
  const q=normal(query);
  if(!q)return [];
  const words=q.split(' ').filter(Boolean);
  return index.map(row=>{
    const title=normal(row.title), aliases=normal(row.keywords), body=normal(row.text);
    const hay=title+' '+aliases+' '+body;
    if(!words.every(word=>hay.includes(word)))return {i:row.i,score:-1};
    const score=(title.includes(q)?100:0)+(aliases.includes(q)?60:0)+(body.includes(q)?18:0)+words.reduce((total,word)=>total+(title.includes(word)?12:0)+(aliases.includes(word)?6:0),0);
    return {i:row.i,score};
  }).filter(x=>x.score>=0).sort((a,b)=>b.score-a.score||a.i-b.i).map(x=>x.i);
}
