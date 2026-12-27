// Reuse the profile's typesetting and portrait for the social preview.
import {writeFileSync} from 'node:fs';
import {chromium} from 'playwright';
const browser=await chromium.launch();
try {
  const page=await browser.newPage({viewport:{width:1200,height:630},reducedMotion:'reduce'});
  await page.goto(process.env.LOCAL_SITE || 'http://127.0.0.1:4327/');
  await page.evaluate(async ()=>{
    const banner=document.querySelector('.banner');
    banner.querySelector('.connect').remove();
    document.body.replaceChildren(banner);
    await Promise.all([...banner.querySelectorAll('img')].map(img=>img.decode()));
  });
  await page.addStyleTag({content:`
    .banner .identity {
      width:100%; height:630px; padding:60px 66px; grid-template-columns:270px 1fr;
      grid-template-rows:1fr; column-gap:48px
    }
    .banner .backdrop { mask-image:linear-gradient(to right,transparent 43%,#0002 78%,#000a) }
    .banner .identity .name { align-self:center }
    .banner .identity .portrait { grid-row:1 }
    .banner .identity h1 { font-size:78px }
    .banner .identity .role { font-size:31px; margin-top:1.5rem }
    .banner .identity .affiliation { font-size:26px; margin-top:.8rem }
  `});
  await page.evaluate(()=>document.fonts.ready);
  const preview=await page.screenshot();
  writeFileSync('public/images/social.png',preview);
} finally { await browser.close(); }
