import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { related, aliases, repositories, preprintLinks } from '../src/data/links.ts';
import { profile } from '../src/data/profile.ts';
import papers from '../src/data/publications.json' with { type: 'json' };

const identifiers = new Set(papers.map(p=>p.doi.toLowerCase()));
assert.equal(identifiers.size,papers.length);
for(const key of [related,aliases,repositories,preprintLinks].flatMap(group=>Object.keys(group))) {
  assert.ok(identifiers.has(key.toLowerCase()),'Unmatched DOI '+key);
}
for (const p of papers) {
  assert.deepEqual(Object.keys(p).sort(),['access','authors','byline','citations','doi','journal','pmid','roles','selected','threshold','title','year']);
  assert.ok(p.roles.every(role=>['first','co_first','last','co_last','corresponding','co_corresponding'].includes(role)),p.doi);
  assert.ok(p.access===null || /^(publisher|repository|PMC\d+)$/.test(p.access),p.doi);
  assert.equal(p.access==='repository',!!repositories[p.doi],p.doi);
  assert.ok([null,20,50].includes(p.threshold),p.doi);
  assert.ok(p.threshold ? Number.isInteger(p.citations)&&p.citations>p.threshold : p.citations===null,p.doi);
  assert.ok(p.authors.some(name=>/\bFoll\b/.test(name)),p.doi);
  assert.match(p.doi,/^10\.\d{4,9}\/\S+$/);
  assert.ok(p.byline && p.title && p.journal && p.year>1900 && typeof p.selected==='boolean', p.doi);
  assert.match(p.pmid,/^\d*$/);
  assert.doesNotMatch(JSON.stringify(p),/@|\/Users\/|\/home\/|<script/i);
}

// Standalone GitHub Pages build. Include paths and anchors reached without JS.
const root='dist';
const files=readdirSync(root,{recursive:true});
const pages=files.filter(path=>path.endsWith('.html'));
const read=path=>readFileSync(join(root,path),'utf8');
assert.deepEqual(pages.sort(),['404.html','career/index.html','index.html','publications/index.html','resources/index.html','talks/index.html']);
const index = new Map(pages.map(path=>[path,read(path)]));
const urls = new Set();
for (const [file,html] of index) {
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,file);
  assert.match(html,/<title>[^<]+<\/title>/);
  assert.match(html,/<meta name="description" content="[^"]+"/);
  assert.doesNotMatch(html,/\/Users\/|\/home\/|localhost|127\.0\.0\.1|\.env\b|<script[^>]+src="https?:/);
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length,file+' contains duplicate ids');
  for(const [,target] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if(target.startsWith('mailto:'))continue;
    if(target.startsWith('https://')){ urls.add(target);continue; }
    assert.ok(target.startsWith('/') || target.startsWith('#'),target);
    const url=new URL(target,'https://mfoll.github.io/'+file);
    const name=decodeURI(url.pathname).substring(1)+(url.pathname.endsWith('/')?'index.html':'');
    assert.ok(existsSync(join(root,name)),file+' → missing '+name);
    if(url.hash)assert.ok(index.get(name)?.includes('id="'+url.hash.slice(1)+'"'),file+' → '+target);
  }
  for(const match of html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)) {
    assert.equal(JSON.parse(match[1]).name,'Matthieu Foll');
  }
}
for(const link of [profile.cv,profile.shortCV]) assert.ok(urls.has(link),link);
for(const [file,html] of index) {
  for(const link of [profile.scholar,profile.orcid,profile.github,profile.linkedin,profile.bluesky,profile.x,profile.team,profile.iarcTeam,profile.iarc]) {
    assert.ok(html.includes('href="'+link+'"'),file+' → missing '+link);
  }
}
for(const f of ['images/social.png','sitemap-index.xml','sitemap-0.xml']) assert.ok(existsSync(join(root,f)),f);
for(const page of pages.filter(f=>f!=='404.html')) {
  assert.ok(read('sitemap-0.xml').includes('<loc>https://mfoll.github.io/'+page.replace(/index\.html$/,'')+'</loc>'),page);
}
assert.ok(!read('sitemap-0.xml').includes('/404'));
console.log('Verified '+pages.length+' pages, internal destinations, metadata, '+papers.length+' publication records and CV destinations.');
