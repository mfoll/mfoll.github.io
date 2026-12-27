// File-based review copy for colleagues without a local HTTP server.
import { cpSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, relative, join } from 'node:path';

const dir='offline';
cpSync('dist',dir,{recursive:true});
for (const name of readdirSync('dist',{recursive:true})) {
  if(!/\.(css|html)$/.test(name)) continue;
  const path=join(dir,name);
  const local=(target)=>{
    const [page,fragment]=target.split('#');
    const file=page.endsWith('/') ? page+'index.html' : page;
    const url=relative(dirname(name),file.replace(/^\//,'')).replaceAll('\\','/');
    return url + (fragment ? '#'+fragment : '');
  };
  const page=readFileSync(path,'utf8')
    .replace(/((?:href|src)=")(\/[^"]*)"/g,(_,prefix,value)=>prefix+local(value)+'"')
    .replace(/url\((\/_astro\/[^)]+)\)/g,(_,value)=>'url('+local(value)+')');
  writeFileSync(path,page);
}
console.log('Open offline/index.html locally. Only dist/ is for GitHub Pages.');
