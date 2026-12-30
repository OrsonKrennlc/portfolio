import {execFileSync} from 'node:child_process'
import {writeFileSync,readdirSync,statSync,cpSync} from 'node:fs'

execFileSync(process.execPath,['node_modules/next/dist/bin/next','build'],{
  env:{...process.env,NEXT_PUBLIC_PAGES:'1'},stdio:'inherit'
})
writeFileSync('out/.nojekyll','\n')
const files=readdirSync('out',{recursive:true}).map(s=>s.replaceAll('\\','/')).filter(s=>
  /^(?:_next\/|__next\.|index\.|404\.html|\.nojekyll|roamline\/|stillhere\/|lightly\/|non-places\/|post-injury\/|ready-set-shoot\/|lenspal-ar\/|pocket-pack\/|snap-helper\/|[012345]\.webp|overview\/|grain\.svg|roamline-demo\/|stories\/|cases\/(?:1489-[12]|4749-[15])\.webp)/.test(s)
  &&statSync('out/'+s).isFile())
writeFileSync('out/pages-files.json',JSON.stringify(files))
for(const file of files)cpSync('out/'+file,'out/site/'+file)
