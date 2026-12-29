import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,readdirSync,statSync,cpSync} from 'node:fs'

execFileSync(process.execPath,['node_modules/next/dist/bin/next','build'],{
  env:{...process.env,NEXT_PUBLIC_PAGES:'1'},stdio:'inherit'
})
// Next prefixes generated assets but leaves absolute URLs in authored CSS unchanged.
for(const name of readdirSync('out/_next/static/chunks')){
  if(!name.endsWith('.css'))continue
  const file='out/_next/static/chunks/'+name
  writeFileSync(file,readFileSync(file,'utf8').replaceAll(/url\(\/(?=grain\.svg|stories\/)/g,'url(/portfolio/'))
}
writeFileSync('out/.nojekyll','\n')
const files=readdirSync('out',{recursive:true}).map(s=>s.replaceAll('\\','/')).filter(s=>
  /^(?:_next\/|__next\.|index\.|404\.html|\.nojekyll|roamline\/|stillhere\/|lightly\/|[012]\.webp|grain\.svg|roamline-demo\/|stories\/|cases\/(?:1489-[12]|4749-[15])\.webp)/.test(s)
  &&statSync('out/'+s).isFile())
writeFileSync('out/pages-files.json',JSON.stringify(files))
for(const file of files)cpSync('out/'+file,'out/site/'+file)
