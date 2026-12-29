import {test,expect} from '@playwright/test'

test.use({channel:"chrome",viewport:{width:1920,height:1080},deviceScaleFactor:1,reducedMotion:'reduce'})

test('home content stays inside the same safe area',async({page})=>{
  await page.goto((process.env.PORTFOLIO_URL||'http://127.0.0.1:3212')+'/')
  await page.evaluate(()=>document.fonts.ready)
  for(const width of [1920,2560,1440,390]){
    await page.setViewportSize({width,height:1080})
    for(const selector of ['header','.hero h1 svg','.bar','.toolbar','.gallery','footer']){
      const rect=await page.locator(selector).boundingBox()
      expect(rect!.width).toBeLessThanOrEqual(1440)
      expect(rect!.x+rect!.width/2).toBeCloseTo(width/2,0)
      if(width>=1920)expect(rect!.width).toBe(1440)
    }
  }
})

for(const slug of ['roamline','stillhere']){
  test(slug+' at 1080p',async({page},info)=>{
    const errors:string[]=[]
    page.on('pageerror',error=>errors.push(error.message))
    page.on('response',res=>{if(res.status()>=400)errors.push(res.url())})
    await page.goto((process.env.PORTFOLIO_URL||'http://127.0.0.1:3212')+'/'+slug+'/')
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
    await expect(page.locator('#overview a')).toHaveCount(2)
    const rail=page.locator('.rail')
    const count=slug==='roamline'?14:13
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


