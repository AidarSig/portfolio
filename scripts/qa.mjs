import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir, copyFile } from 'node:fs/promises'

const base = process.env.QA_URL || 'http://127.0.0.1:4187/portfolio/'
const out = 'temp/screenshots'
const pass = process.env.QA_PASS
await mkdir(pass ? out+'/pass-'+pass : out, { recursive: true })
const browser = await chromium.launch()
const errors = []

async function testMotion(page, mobile) {
  const button = page.locator('.character')
  const image = button.locator('img')
  const pose = button.locator('.tracking')
  const frames = async (target, duration) => target.evaluate((el, duration) => new Promise(resolve => {
    const samples = []
    function frame(ms) {
      const m = new DOMMatrix(getComputedStyle(el).transform)
      samples.push({ ms, x: m.m41, y: m.m42, pitch: m.m23, yaw: m.m13 })
      if (ms - samples[0].ms < duration) requestAnimationFrame(frame)
      else resolve(samples)
    }
    requestAnimationFrame(frame)
  }), duration)
  const idle = await frames(button.locator('.floating'), 600)
  const idleY = idle.map(f => f.y)
  assert.ok(Math.max(...idleY) - Math.min(...idleY) > .12, 'idle movement')
  const box = await button.boundingBox()
  if (!mobile) {
    await page.mouse.move(72,box.y + 12)
    const follow = await frames(pose, 750)
    assert.ok(follow.at(-1).x < -12 && follow.at(-1).y < -5, 'follows cursor')
    assert.ok(Math.abs(follow.at(-1).yaw) > .08 && Math.abs(follow.at(-1).pitch) > .05, '3D tilt')
    assert.ok(new Set(follow.map(f=>Math.round(f.x*10))).size >= 6,'spring interpolation')
    await page.mouse.move(box.x + box.width*.88, box.y + box.height*.76)
    const nod = await frames(image, 600)
    assert.ok(Math.min(...nod.map(f=>f.y)) < -3, 'reaction on entry')
    const reverse = (await frames(pose, 100)).at(-1)
    assert.ok(reverse.x > 4 && reverse.y > 3, 'follows both directions')
    await page.screenshot({path:out+'/tracking-1440.png'})
    const gaps = follow.slice(1).map((f,i)=>f.ms-follow[i].ms).sort((a,b)=>a-b)
    console.log('Spring samples:',follow.length,'median frame interval (ms):',gaps[Math.floor(gaps.length/2)].toFixed(1))
    await button.click()
  } else {
    await button.tap()
    assert.equal(await pose.evaluate(el=>getComputedStyle(el).transform),'none')
  }
  const tap = await frames(image, 680)
  assert.ok(Math.min(...tap.map(f=>f.y)) < -6, 'reaction to click/tap')
  assert.ok(Math.abs(tap.at(-1).y) < .1, 'settled after reaction')
  if (!mobile) {
    await page.mouse.move(10,10)
    const atRest = (await frames(pose,800)).at(-1)
    assert.ok(Math.abs(atRest.x)+Math.abs(atRest.y)<.2,'resting after exit')
  }
}

async function test(width, mobile) {
  const page = await browser.newPage({ viewport: { width, height: mobile ? 844 : 940 }, isMobile: mobile, hasTouch: mobile, permissions: ["clipboard-read","clipboard-write"] })
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', e => errors.push(e.message))
  page.on('response', r => { if (r.status() >= 400) errors.push(r.url()) })
  page.setDefaultTimeout(12000)
  await page.addInitScript(() => { window.open = url => { window.testDraft = url } })
  const loc = s => page.locator(s)
  const click = async s => mobile ? loc(s).tap() : loc(s).click()
  const shot = (label, fullPage = false) => page.screenshot({path:out+'/'+label+'-'+width+'.png', fullPage})
  const wait = ms => page.waitForTimeout(ms)
  const settle = async () => {
    await wait(250)
    if (!mobile) await page.waitForFunction(() => !document.documentElement.classList.contains('lenis-scrolling'))
  }
  const atContact = () => loc('#contact').evaluate(footer=>{
    const rect = footer.getBoundingClientRect()
    return Math.abs(rect.top - Math.max(0,innerHeight-rect.height)) < 3
  })
  const section = async id => {
    await loc(id).evaluate(el=>el.scrollIntoView({block:'start'}))
    await wait(350)
  }
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  assert.ok(await page.evaluate(()=>['Onest Variable','Manrope Variable'].every(font=>Array.from(document.fonts).some(f=>f.family.includes(font)&&f.status==='loaded'))))
  await wait(600)
  assert.equal(await loc('h1').count(), 1)
  const lineCounts = selector => loc(selector).evaluateAll(els => els.map(el =>
    Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight))))
  assert.deepEqual(await lineCounts('h1'), [3], 'headline wraps')
  assert.deepEqual(await lineCounts('#projects-title'), [1], 'project count wraps')


  for (const selector of ['.service-grid p', '.service-grid .example']) {
    assert.deepEqual(await lineCounts(selector), Array(6).fill(1), selector+' wraps')
  }
  const aligned = await loc('.stages li > span').evaluateAll((els, mobile) =>
    els.map(el=>el.getBoundingClientRect()[mobile ? 'left' : 'top']),mobile)
  assert.equal(new Set(aligned).size,1,'process numbers do not line up')
  assert.equal(await page.title(), 'Axoloti — Веб-дизайн и AI-интеграции | Айдар Кычанов')
  assert.equal(JSON.parse(await loc('script[type="application/ld+json"]').textContent()).founder.name, 'Айдар Кычанов')
  assert.ok((await page.request.get(base+'og.jpg')).ok())
  const icons = await loc('link[rel="icon"], link[rel="apple-touch-icon"]').evaluateAll(links =>
    Promise.all(links.map(async link => {
      const icon = new Image()
      icon.src = link.href
      await icon.decode()
      return [link.href, icon.naturalWidth, icon.naturalHeight]
    })))
  assert.deepEqual(icons, [32,64,180].map(size=>[base+'axoloti-'+size+'.png', size, size]))
  assert.ok(await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].every(a=>document.querySelector(a.hash))))
  const telegram = await loc('.hero a.cta').getAttribute('href')
  assert.ok(telegram.startsWith('https://t.me/'))
  assert.equal(telegram,'https://t.me/Aidar_Rioi')
  await shot('hero')
  await testMotion(page, mobile)
  await click('.playback')
  assert.ok(await loc('.character').isDisabled())
  await click('.playback')
  assert.ok(await loc('.character').isEnabled())
  if (mobile) {
    await click('.menu-toggle')
    await wait(300)
    await shot('menu')
    await click('.menu-toggle')
    assert.ok(!await loc('nav').isVisible())
    await click('.menu-toggle')
  } else {
    await loc('.cta').first().hover({position:{x:40,y:20}})
    await wait(300)
    assert.notEqual(await loc('.hero .cta').evaluate(el=>getComputedStyle(el).transform),'none')
  }
  await click('nav a[href="#projects"]')
  await settle()
  assert.ok(Math.abs((await loc('#projects').boundingBox()).y)<80, 'projects anchor')
  assert.equal(await loc('.stage').getAttribute('data-awake'),'false')
  assert.equal(await loc('.case').count(),2)
  assert.equal(await loc('.more-projects').getAttribute('aria-expanded'), 'false')
  assert.ok(await loc('.market .view-project').evaluate(el=>el.getBoundingClientRect().bottom<=innerHeight), 'two featured projects fit')
  await shot('featured')
  const toggleProjects = async expanded => {
    await click('.more-projects')
    await wait(850)
    assert.equal(await loc('.more-projects').getAttribute('aria-expanded'), String(expanded))
    assert.equal(await loc('.case').count(),expanded ? 3 : 2)
  }
  await toggleProjects(true)
  await shot('expanded')
  await toggleProjects(false)
  await toggleProjects(true)
  await section('#projects')
  assert.ok((await lineCounts('.case-copy')).every(n=>n <= 3), 'project text too long')
  for (const [i,title] of ['ПРО КУХНИ','Натурица','Axoloti Terminal'].entries()) {
    const card = ['.case.kitchen','.case.market','.case.terminal'][i]
    assert.equal(await loc(card+' h3').innerText(),title)
    assert.equal(await loc(card+' .case-copy p').count(),2)
    assert.equal(await loc(card+' .case-fact strong').innerText(),['110','259','1'][i])
    const buttons = await loc(card+' .case-actions > *').evaluateAll(els=>els.map(el=>el.getBoundingClientRect().toJSON()))
    assert.equal(buttons.length,2)
    assert.ok(buttons.every(b=>b.height>=44 && b.y===buttons[0].y) && buttons[0].right<=buttons[1].left)
    if(i<2)assert.match(await loc(card+' .micro').textContent(), /Редизайн/)
    if(i<2)assert.equal(await loc(card+' .view-project').getAttribute('href'), 'https://aidarsig.github.io/'+['prokuhni','naturitsa'][i]+'/')
    if(i===0) await shot('cases')
    else await section(card)
    if(i===1) await shot('remaining')
    if(i===2) await shot('terminal')
    await click(card+' .enlarge')
    await wait(450)
    assert.equal(await loc('#case-name').innerText(),title)
    const centerY = async selector => loc(selector).evaluate(el => {
      const {top, height} = el.getBoundingClientRect()
      return top + height / 2
    })
    assert.ok(Math.abs(await centerY('#case-name') - await centerY('.close')) < 1, 'dialog title alignment')
    await loc('dialog img').evaluate(image=>image.decode())
    await shot('case'+i)
    if(i===2) {
      await click('.zoom')
      const detail = loc('#project-image')
      assert.ok(await detail.evaluate(el=>el.scrollWidth>el.clientWidth))
      await detail.evaluate(el=>el.scrollLeft=el.scrollWidth)
      assert.ok(await detail.evaluate(el=>el.scrollLeft>0))
      await shot('zoom')
      await click('.zoom')
      assert.ok(await detail.evaluate(el=>el.scrollWidth===el.clientWidth))
    }
    if(i===0) await page.keyboard.press('Escape')
    else if(i===1) await page.mouse.click(4,4)
    else await click('.close')
    await loc('dialog').waitFor({state:'detached'})
    await loc(card+' .enlarge:focus').waitFor()
  }
  await click('.case.terminal .view-project')
  await wait(400)
  await click('dialog a')
  await settle()
  assert.ok(await atContact(),'contact anchor from case')
  const chosen = () => loc('[name=task]:checked').evaluateAll(nodes=>nodes.map(el=>el.value))
  assert.deepEqual(await chosen(), ['ИИ-бот / Автоматизация'])
  await section('#about')
  assert.equal(await loc('.bio-facts li').count(),3)
  const portrait = loc('#about .portrait img')
  await portrait.evaluate(img => img.decode())
  assert.equal(await portrait.getAttribute('alt'), 'Айдар Кычанов')
  assert.ok(await portrait.evaluate(img => img.currentSrc.includes('portrait-') && img.naturalWidth > 0))
  await shot('about')
  console.log('About lines',await lineCounts('.bio-copy p'))
  await section('#code')
  assert.equal(await loc('.benefits li').count(),4)
  const art = await loc('.site-layers').boundingBox()
  const list = await loc('.benefits ul').boundingBox()
  for (const edge of mobile ? ['x','width'] : ['y','height']) {
    assert.ok(Math.abs(art[edge] - list[edge]) < 1, 'code section alignment: '+edge)
  }
  assert.deepEqual(await lineCounts('#code-title'), [mobile ? 2 : 1])
  assert.ok((await lineCounts('.benefits p')).every(n=>n <= 2), 'benefits copy too long')
  await shot('code')
  await section('#services')
  await shot('services')
  if (mobile) { await section('.service-grid a:nth-child(4)'); await shot('more-services') }
  assert.equal(await loc('.service-grid a').count(),6)
  const indices = [0,1,1,2,3,5]
  for(const [i,target] of indices.entries()) {
    await click('.service-grid a:nth-child('+(i+1)+')')
    await settle()
    assert.ok(await loc('[name=task]').nth(target).isChecked())
    assert.ok(await atContact(),'service anchor '+i)
  }
  await section('#process')
  assert.equal(await loc('.stages li').count(),4)
  assert.equal(await loc('details,#faq').count(),0)
  assert.equal(await loc('#terms li').count(),4)
  await shot('process')
  await section('#contact')
  const clearTasks = async () => {
    for(const input of await loc('[name=task]').all()) if(await input.isChecked()) {
      const label = input.locator('..')
      if(mobile)await label.tap()
      else await label.click()
    }
  }
  await clearTasks()
  for(const card of ['.kitchen','.market','.terminal']) {
    await section(card)
    await click('.case'+card+' .outline-button')
    if(card!=='.terminal'){
      await wait(400)
      await click('dialog a')
    }
    await settle()
    assert.ok(await atContact(), 'project brief anchor')
    assert.deepEqual(await chosen(), [card==='.terminal' ? 'ИИ-бот / Автоматизация' : 'Редизайн'])
    await clearTasks()
  }
  assert.deepEqual(await chosen(), [])
  await click('fieldset:first-child label:first-child span')
  await click('fieldset:first-child label:nth-child(4) span')
  assert.deepEqual(await chosen(), ['Сайт / Магазин','Telegram Mini App'])
  await click('fieldset:nth-child(2) label:first-child span')
  await click('fieldset:nth-child(2) label:last-child span')
  await click('fieldset:nth-child(3) label:nth-child(2) span')
  assert.equal(await loc('input[type=radio]:checked').count(),2)
  await loc('[name=contact]').fill('@demo_test')
  await loc('textarea').fill('Интеграция & CRM + сайт?')
  await click('.copy')
  await loc('.copy:has-text("Бриф скопирован")').waitFor()
  const clipboard = await page.evaluate(()=>navigator.clipboard.readText())
  await wait(250)
  await shot('form')
  await click('.contact-form button[type=submit]')
  const draft = new URL(await page.evaluate(()=>window.testDraft))
  assert.equal(draft.origin+draft.pathname,telegram)
  assert.equal(draft.searchParams.get('text'),clipboard)
  for(const s of ['Сайт / Магазин','Telegram Mini App','Доработка / интеграция','В этом месяце','@demo_test','Интеграция & CRM + сайт?']) assert.ok(clipboard.includes(s))
  assert.ok(!clipboard.includes('Запуск с нуля'))
  await clearTasks()
  await loc('[name=contact]').fill('')
  await loc('textarea').fill('')
  await page.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true})})
  await click('.copy')
  assert.match(await loc('textarea[readonly]').inputValue(),/Айдар, здравствуйте!/)
  await click('.credits .round')
  await settle()
  assert.ok(await page.evaluate(()=>scrollY < 2))
  await page.evaluate(()=>Promise.all(Array.from(document.images,img=>img.decode())))
  const images=await page.evaluate(()=>Array.from(document.images,img=>({src:img.currentSrc,ok:img.complete&&img.naturalWidth>0})))
  assert.ok(images.length>0&&images.every(img=>img.ok&&img.src.startsWith(base)),JSON.stringify(images))
  console.log(width,images.length,'images loaded, Telegram draft matches clipboard')
  await page.reload({waitUntil:'networkidle'})
  await page.evaluate(async()=>{
    await document.fonts.ready
    for(const img of document.images)img.loading='eager'
    await Promise.all([...document.images].map(img=>img.decode()))
  })
  await page.mouse.move(0,0)
  await wait(450)
  const label = mobile?'mobile':'desktop'
  await shot(label,true)
  const file = label+'-'+width+'.png'
  if (pass) await copyFile(out+'/'+file,out+'/pass-'+pass+'/'+file)
  await page.emulateMedia({ reducedMotion:'reduce' })
  await page.reload({waitUntil:'networkidle'})
  await page.mouse.move(120,260)
  await wait(250)
  assert.ok(await loc('.character').isDisabled())
  await click('.more-projects')
  await loc('.case.terminal').waitFor()
  await click('.more-projects')
  await loc('.case.terminal').waitFor({state:'detached'})
  assert.ok(await loc('.character').evaluate(el=>!el.getAnimations({subtree:true}).length))
  assert.equal(await loc('.tracking').evaluate(el=>getComputedStyle(el).transform),'none')
  for (const w of mobile?[320,360,375,390,430,480,600,760]:[761,840,941,1024,1280,1440,1920]) {
    await page.setViewportSize({width:w,height:820})
    await wait(80)
    const actual = await page.evaluate(()=>document.documentElement.scrollWidth)
    assert.ok(actual<=w, 'overflow at '+w+': '+actual)
    assert.equal(await loc('html.lenis').count(),0)
  }
  await page.setViewportSize({width, height: mobile ? 844 : 940})
  const fragment = mobile ? '#code' : '#projects'
  await page.goto('about:blank')
  await page.goto(base+fragment,{waitUntil:'networkidle'})
  assert.ok(Math.abs((await loc(fragment).boundingBox()).y - 40) < 3, 'direct link '+fragment)
  console.log('Passed', width)
}
try {
  const results = await Promise.allSettled([test(1440,false),test(390,true)])
  for (const result of results) if(result.status==='rejected') errors.push(String(result.reason.stack))
  assert.deepEqual(errors, [])
  console.log('Console and page errors: 0')
} finally { await browser.close() }
