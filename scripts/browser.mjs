import assert from 'node:assert/strict';
import {chromium, firefox, webkit} from 'playwright';
import {AxeBuilder} from '@axe-core/playwright';

const url=process.env.LOCAL_SITE || 'http://127.0.0.1:4397/';
const pages=['','career/','publications/','resources/','talks/','404.html'];
const engines={chromium,firefox,webkit};
const failures=[];
function check(condition,label) { if(!condition) failures.push(label); }

async function run(name) {
  const browser=await engines[name].launch();
  try {
    const context=await browser.newContext({baseURL:url,reducedMotion:'reduce'});
    const page=await context.newPage();
    page.setDefaultTimeout(7500);
    page.on('pageerror',err=>failures.push(name+' '+err.message));
    page.on('request',req=>check(req.url().startsWith(url),name+' unexpected remote request '+req.url()));
    page.on('response',res=>check(res.ok()||res.status()===304||res.url().endsWith('404.html'),name+' failed '+res.url()));
    for (const path of pages) {
      await page.goto(path||'/');
      await page.evaluate(()=>document.fonts.ready);
      for(const width of [320,390,768,820,860,1024,1440]) {
        await page.setViewportSize({width,height:900});
        const issues=await page.evaluate(()=>{
          const errors=[];
          if(document.documentElement.scrollWidth>window.innerWidth+1) errors.push('horizontal overflow');
          for(const img of document.images) {
            if(img.complete&&!img.naturalWidth) errors.push('broken image '+img.src);
          }
          const menu=[...document.querySelectorAll('nav a')];
          if (menu.some(a=>a.getBoundingClientRect().right>innerWidth)) errors.push('navigation cutoff');
          return errors;
        });
        for (const issue of issues) failures.push([name,path,width,issue].join(' '));
      }
      if (name==='chromium') {
        const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
        for(const v of results.violations) failures.push(path+' '+v.id+' '+v.nodes.length+' '+v.nodes[0].target.join(' ')+' '+v.nodes[0].failureSummary);
      }
    }
    await page.setViewportSize({width:390,height:844});
    await page.goto('/');
    const photo=page.locator('.photos figure:visible');
    assert.match(await photo.innerText(),/October 2025/);
    await page.getByRole('button',{name:'Previous photograph'}).click();
    assert.match(await photo.innerText(),/Vienna/);
    await page.getByRole('button',{name:'Next photograph'}).press('Enter');
    assert.match(await photo.innerText(),/October 2025/);
    const career=page.getByRole('link',{name:'Full career'});
    await career.focus();
    await page.keyboard.press('Enter');
    await page.waitForURL('**/career/');
    assert.equal(await page.getByRole('link',{name:'One-page CV (PDF)'}).getAttribute('href'),'https://mfoll.github.io/cv/cv-one-page.pdf');
    assert.equal(await page.locator('.masthead .cv').getAttribute('href'),'https://mfoll.github.io/cv/cv-long.pdf');
    await page.getByRole('link',{name:'Grants',exact:true}).click();
    assert.ok(await page.locator('#funding:target').isVisible());
    await page.getByRole('link',{name:'Scientific service',exact:true}).click();
    assert.ok(await page.locator('#service:target').isVisible());
    await page.getByRole('link',{name:'Speaker bio & portrait'}).click();
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByText('Download portrait (JPG)').click()
    ]);
    assert.equal(download.suggestedFilename(),'Matthieu-Foll.jpg');
    assert.equal(await download.failure(),null);
    await page.goto('publications/');
    const count=()=>page.locator('.years li:visible').count();
    const search=page.locator('#find');
    for(const [input,n] of [['https://doi.org/10.1186/s12943-026-02721-7',1],['MESOMICS',2],['lungNENomics',5],['EGAS00001003699',3],['EGAS00001005979',2],['https://pubmed.ncbi.nlm.nih.gov/42649496/',1],['zznoresult',0]]) {
      await search.fill(input);
      assert.equal(await count(),n,name+' '+input);
    }
    await page.getByText('Clear filters').click();
    const nAll=await count();
    const first=page.locator('input[name=first]');
    const senior=page.locator('input[name=senior]');
    const open=page.locator('input[name=open]');
    const threshold=(rate)=>page.locator('.rates button[value="'+rate+'"]');
    await first.check();
    assert.equal(await count(),9);
    await senior.check();
    assert.equal(await count(),4);
    await first.uncheck();
    assert.equal(await count(),24);
    await threshold(20).click();
    assert.equal(await count(),5);
    await page.reload();
    assert.equal(await count(),5);
    await senior.uncheck();
    assert.equal(await count(),17);
    await threshold(50).click();
    assert.equal(await count(),6);
    await threshold(50).click();
    assert.equal(await count(),nAll);
    await open.check();
    assert.equal(await count(),await page.locator('.years a.open').count());
    assert.match(await page.locator('.years li:visible').first().innerText(),/co-last author/);
    await page.getByText('Clear filters').click();
    await page.locator('button[data-mode=selected]').click();
    assert.equal(await count(),Number(await page.locator('[data-mode=selected] span').textContent()));
    await page.selectOption('#year','2026');
    assert.equal(await count(),2);
    await page.reload();
    assert.equal(await count(),2);
    await page.getByText('Clear filters').click();
    assert.equal(await count(),nAll);

    if (name==='chromium') {
      // Stub the clipboard, preserving the user's clipboard contents.
      await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.copied=text;}}}));
      await page.goto('talks/#speaking');
      await page.getByText('Copy short bio').click();
      assert.equal(await page.evaluate(()=>window.copied),await page.locator('#speaking p').textContent());
      await page.goto('publications/');
      await page.getByText('Copy citation').first().click();
      assert.match(await page.evaluate(()=>window.copied),/https:\/\/doi\.org\//);
    }
    await context.close();
    const offline=await browser.newContext({baseURL:url,javaScriptEnabled:false});
    const plain=await offline.newPage();
    await plain.goto('/');
    assert.ok(await plain.locator('.photos figure:first-child').isVisible());
    assert.ok(await plain.locator('.album button').first().isHidden());
    await plain.getByRole('link',{name:'Full career'}).click();
    assert.ok(await plain.locator('#positions').isVisible());
    await plain.goto('publications/');
    assert.equal(await plain.locator('.years li:visible').count(),nAll);
    await offline.close();
    console.log(name+' '+browser.version()+' inspected '+pages.length+' pages, seven widths, controls and no-script views.');
  } finally { await browser.close(); }
}

for(const engine of (process.argv.length>2 ? process.argv.slice(2) : Object.keys(engines))) {
  try { await run(engine); } catch(error) { failures.push(engine+' '+error.stack); }
}
if(failures.length) {
  console.error(failures.join('\n'));
  process.exitCode=1;
}
