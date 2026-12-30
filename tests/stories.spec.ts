import {test,expect} from '@playwright/test'

test.use({channel:"chrome",viewport:{width:1920,height:1080},deviceScaleFactor:1,reducedMotion:'reduce'})

test('mobile Pages export keeps project styles when external CSS is unavailable',async({page})=>{
  test.skip(!process.env.PORTFOLIO_URL?.endsWith('/portfolio'),'Static Pages build only')
  await page.setViewportSize({width:393,height:852})
  await page.route('**/*.css',route=>route.abort())
  for(const slug of ['stillhere','lightly']){
    await page.goto(process.env.PORTFOLIO_URL+'/'+slug+'/')
    const background=await page.locator('.folio').evaluate(el=>{
      const style=getComputedStyle(el,'::before')
      return [style.position,style.backgroundImage]
    })
    expect(background[0]).toBe('fixed')
    expect(background[1]).toContain(slug==='lightly'?'backdrop.':'sh-paper.')
    if(slug==='lightly'){
      const photos=await page.locator('.vision img').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect()))
      expect(photos).toHaveLength(3)
      expect(new Set(photos.map(r=>Math.round(r.y))).size).toBe(1)
      expect(photos.every(r=>r.width<130&&r.left>0&&r.right<393)).toBe(true)
    }
  }
})

test('home content stays inside the same safe area',async({page})=>{
  await page.goto((process.env.PORTFOLIO_URL||'http://127.0.0.1:3212')+'/')
  await expect(page.locator('.gallery a[href$="/lightly/"]')).toHaveCount(1)
  const count=String(await page.locator('.gallery a').count()).padStart(2,'0')
  await expect(page.locator('.toolbar sup')).toHaveText(count)
  for(const name of ['Back to Home','Home']){
    await expect(page.getByRole('link',{name,exact:true})).toHaveAttribute('href','https://www.orsonkrennlc.cc.cd/')
  }
  await expect(page.getByRole('link',{name:'Github Repo'})).toHaveAttribute('href','https://github.com/OrsonKrennlc/portfolio')
  for(const view of ['Index','Gallery']){
    await page.getByRole('button',{name:view}).click()
    const list=page.locator('.'+view.toLowerCase())
    await expect(list.locator('a')).toHaveCount(6)
    await expect(list.locator('.mountain img').last()).toHaveAttribute('src',/stories\/rm0-7.webp$/)
    await expect(list.locator('.path img').last()).toHaveAttribute('src',/lightly\/0-6.webp$/)
  }
  await page.evaluate(()=>document.fonts.ready)
  for(const width of [1920,2560,1440,390]){
    await page.setViewportSize({width,height:1080})
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
    for(const selector of ['header','.hero h1 svg','.bar','.toolbar','.gallery','footer']){
      const rect=await page.locator(selector).boundingBox()
      expect(rect!.width).toBeCloseTo(width*(width > 760 ? .75 : .92),0)
      expect(rect!.x+rect!.width/2).toBeCloseTo(width/2,0)
    }
  }
})

for(const scale of [1,1.25,1.5,1.75,2]){
  test('desktop safe area at '+scale*100+'% display scaling',async({browser})=>{
    const width=Math.round(1920/scale)
    const page=await browser.newPage({viewport:{width,height:Math.round(898/scale)},deviceScaleFactor:scale,reducedMotion:'reduce'})
    try{
      await page.route('https://www.youtube-nocookie.com/**',r=>r.fulfill({body:'',contentType:'text/html'}))
      for(const slug of ['','roamline/','stillhere/','lightly/','non-places/','post-injury/','ready-set-shoot/']){
        await page.goto((process.env.PORTFOLIO_URL||'http://127.0.0.1:3212')+'/'+slug)
        await page.evaluate(()=>document.fonts.ready)
        const selectors=slug?['#overview .ends','.folio>.ends','.folio>section:nth-of-type(2) h2']:['header','.hero h1 svg','.gallery','footer']
        for(const selector of selectors){
          const box=await page.locator(selector).first().boundingBox()
          expect(box!.x).toBeCloseTo(width/8,0)
          expect(box!.width).toBeCloseTo(width*.75,0)
        }
        expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
      }
    }finally{await page.close()}
  })
}

for(const slug of ['roamline','stillhere','lightly','non-places','post-injury','ready-set-shoot']){
  test(slug+' at 1080p',async({page},info)=>{
    const errors:string[]=[]
    page.on('pageerror',error=>errors.push(error.message))
    page.on('response',res=>{if(res.status()>=400)errors.push(res.url())})
    if(slug==='non-places'||slug==='post-injury')await page.route('https://www.youtube-nocookie.com/**',r=>r.fulfill({body:'',contentType:'text/html'}))
    await page.goto((process.env.PORTFOLIO_URL||'http://127.0.0.1:3212')+'/'+slug+'/')
    if(slug==='non-places'){
      await expect(page.getByRole('button',{name:/Play film/})).toHaveCount(0)
      await expect(page.locator('#final-outcome iframe')).toHaveAttribute('src','https://www.youtube-nocookie.com/embed/5BXbyE5UqCc')
    }
    await page.evaluate(async()=>{
      await document.fonts.ready
      await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()}))
    })
    const shot=async(name:string)=>page.screenshot({path:info.outputPath(slug+'-'+name+'.png')})
    await shot('1080')
    for(const selector of ['#overview .ends','.folio > section:nth-of-type(2) h2','.folio > .ends']){
      const elements=await page.locator(selector).all()
      expect(elements.length).toBeGreaterThan(0)
      for(const element of elements){
        const box=await element.boundingBox()
        expect(box?.x).toBe(240)
        expect(box?.width).toBe(1440)
      }
    }
    await expect(page.locator('#overview .ends a')).toHaveCount(2)
    if(slug==='post-injury'){
      await expect(page.locator('.pi-hero a')).toHaveAttribute('href','#film')
      await expect(page.locator('.pi-chart text').first()).toHaveCSS('font-size','15px')
    }else await expect(page.locator('#overview a')).toHaveCount(2)
    const rail=page.locator('.rail')
    const count=slug==='roamline'||slug==='post-injury'||slug==='ready-set-shoot'?14:slug==='stillhere'?13:11
    await expect(rail.locator('a')).toHaveCount(count)
    for(const link of await rail.locator('a').all()){
      await link.hover()
      await expect(link.locator('span')).toBeVisible()
      await link.click()
      await expect(link).toHaveAttribute('aria-current','location')
      const rect=await rail.boundingBox()
      expect(rect?.height).toBe(count*20)
      expect(rect?.y).toBe(540-count*10)
      const id=await link.getAttribute('href')
      if(id==='#low-fi'||id==='#five-trials')await shot(id.slice(1))
    }
    await page.mouse.move(50,100)
    if(slug==='roamline'){
      await page.locator('#step-3 button').last().click()
      await expect(page.locator('#step-3 .chosen')).toContainText('Past Trip')
      await page.locator('#live-demo').evaluate(e=>e.scrollIntoView({block:'center'}))
      const frame=page.frameLocator('iframe')
      const create=frame.getByRole('button',{name:'Create trip'}).first()
      await expect(create).toBeVisible()
      await shot('demo')
      await create.click()
      await expect(frame.getByText('Choose a start date.')).toBeVisible()
    }else if(slug==='ready-set-shoot'){
      await expect(page.locator('.rs-device iframe')).toHaveCount(3)
      for(const [i,[action,result]] of [['Identify camera','Sample scan'],['Add gear','ND filter'],['Check conditions','Confirm spot on map']].entries()){
        const frame=page.frameLocator('.rs-device iframe').nth(i)
        await page.locator('.rs-device iframe').nth(i).evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}))
        await frame.getByRole('button',{name:new RegExp(action,'i')}).first().click()
        await expect(frame.locator('body')).toContainText(result)
      }
      await page.mouse.move(50,100)
      await page.getByRole('slider',{name:'Aperture'}).press('ArrowLeft')
      await expect(page.locator('.rs-aperture [aria-pressed=true]')).toHaveText('f/4')
      await page.locator('.rs-map button').nth(2).focus()
      await expect(page.locator('.rs-map [aria-pressed=true]')).toContainText('805 g')
      await page.locator('.rs-shots.count-5 button').first().click()
      await page.keyboard.press('ArrowRight')
      await expect(page.getByRole('dialog')).toHaveAccessibleName('Align')
      await page.keyboard.press('Escape')
      await page.getByRole('button',{name:'Motion',exact:true}).hover()
      await expect(page.locator('.rs-choice [aria-pressed=true]')).toHaveText('Motion')
      await page.locator('.rs-choice').last().locator('h3').hover()
      await expect(page.locator('.rs-choice [aria-pressed=true]')).toHaveText('Depth')
    }else if(slug==='post-injury'){
      await expect(page.locator('#film')).toHaveAttribute('src','https://www.youtube-nocookie.com/embed/fR_PI3IgRDM')
      await page.locator('.pi-chart button').first().focus()
      await expect(page.locator('.pi-chart svg g').nth(1)).toHaveAttribute('opacity','0.38')
      await page.locator('a[href="#mode-3"]').click()
      const signal=page.locator('#mode-3 .pi-signals a').nth(2)
      await signal.focus()
      await expect(page.locator('#mode-3 .lit')).toHaveCount(2)
      await expect(page.locator('#mode-3 .lit').last()).toContainText('Motor')
      await signal.press('Enter')
      await expect(page).toHaveURL(/#part-7534$/)
      await page.getByRole('button',{name:'Circuit diagram'}).click()
      await page.getByRole('button',{name:'Zoom'}).click()
      await page.keyboard.press('Escape')
      await page.locator('#hi-fi .pi-open').first().click()
      await page.keyboard.press('ArrowRight')
      await expect(page.getByRole('dialog')).toHaveAccessibleName('Data Page')
      await page.keyboard.press('Escape')
      await expect(page.locator('#hi-fi .pi-open').first()).toBeFocused()
    }else if(slug==='non-places'){
      await page.locator('.np-shots button').first().press('ArrowRight')
      await expect(page.locator('.np-shots button').nth(1)).toBeFocused()
      await page.getByRole('button',{name:'Stay',exact:true}).click()
      await expect(page.locator('.np-results .selected')).toContainText('Continuous irregular')
    }else if(slug==='lightly'){
      await page.locator('.vision button').first().press('Enter')
      await expect(page.locator('.vision [aria-pressed=true]')).toHaveCount(3)
      await page.locator('.methods>div').first().focus()
      await expect(page.locator('table .lit')).toHaveCount(6)
      await page.getByRole('button',{name:'22:30'}).focus()
      await expect(page.locator('.answers .lit')).toContainText('half past ten')
      await page.locator('.trigger button').first().press('ArrowLeft')
      await expect(page.locator('.trigger button').first()).toHaveAttribute('aria-pressed','true')
      await page.locator('.bp-col').last().focus()
      await expect(page.locator('.bp-col.lit')).toContainText('Back to Sleep')
      await page.locator('.band').focus()
      await expect(page.locator('.hardware .lit')).toContainText('UWB Bracelet')
    }else{
      await page.locator('#prototype').evaluate(e=>e.scrollIntoView({block:'center'}))
      for(const [mode,signal,response] of [['Worn','Ping','Vibration preview'],['Docked','Heart','Light and tone']]){
        await page.getByRole('button',{name:mode,exact:true}).click()
        await page.getByRole('button',{name:signal,exact:true}).click()
        await expect(page.locator('.receipt')).toContainText(response)
        await page.waitForTimeout(200)
        await shot(mode)
      }
    }
    for(const width of [1920,1366,390,320]){
      await page.setViewportSize({width,height:width===1920?1080:844})
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
    }
    expect(errors).toEqual([])
  })
}
