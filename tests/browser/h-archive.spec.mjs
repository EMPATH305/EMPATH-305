import { expect, test } from '@playwright/test';
import { readingAudit } from './reading-audit.mjs';

async function prepare(page) {
  await page.route(/cloudfunctions\.net/i, r=>r.fulfill({contentType:'application/json',body:JSON.stringify({data:{accepted:true,count:1,totalVisitors:0}})}));
  await page.route(/firestore\.googleapis\.com|google-analytics\.com|googletagmanager\.com/i,r=>r.abort());
  await page.addInitScript(()=>{
    sessionStorage.setItem('empath_concept_entry_seen','true');
    localStorage.setItem('empath_hsp_hint_shown','true');
    localStorage.setItem('empath_daily_checkins_v1',JSON.stringify(['heavy','missing','confused','stuck','okay','company'].map((mood,i)=>({date:`2026-06-${10+i}`,mood}))));
    localStorage.setItem('empath_user_journey',JSON.stringify({counters:{e:1,m:1,p:1,a:1,t:1},events:['e','m','p','a','t'].map(type=>({type,text:'測試足跡 Test memory',time:'2026/06/10'}))}));
  });
}
for(const width of [375,1440]){
 test(`H archive calendar, local timeline and future letters at ${width}px`,async({page},info)=>{
  test.skip(!info.project.metadata.exactWidthAudit,'Exact-width audit runs once per browser engine.');
  await page.setViewportSize({width,height:900});await prepare(page);
  await page.clock.setFixedTime(new Date('2026-06-15T12:00:00Z'));
  await page.goto('/room-h.html');await page.waitForFunction(()=>typeof window.switchLang==='function');
  await page.evaluate(()=>document.fonts.ready);
  await expect(page.locator('.emotion-month')).toHaveCount(12);
  await expect(page.locator('.emotion-date:not(.is-blank)')).toHaveCount(365);
  await expect(page.locator('.emotion-date.has-entry')).toHaveCount(6);
  await expect(page.locator('.emotion-date.is-today')).toHaveText('15');
  await page.locator('.emotion-date.has-entry').first().focus();
  await expect(page.locator('.emotion-date.has-entry').first()).toBeFocused();
  await expect(page.locator('.emotion-date.has-entry').first()).toHaveAttribute('aria-label',/沉重/);
  await expect(page.locator('.h-event-text')).toHaveCount(5);
  await expect(page.locator('.h-event-origin')).toHaveCSS('color', 'rgb(233, 223, 204)');
  for (const [room, color] of Object.entries({ e: 'rgb(143, 163, 184)', m: 'rgb(169, 155, 201)', p: 'rgb(201, 162, 74)', a: 'rgb(127, 163, 154)', t: 'rgb(217, 138, 102)' })) {
    await expect(page.locator(`.${room}-event .h-event-label`)).toHaveCSS('color', color);
  }
  await expect(page.locator('.h-event').first()).toHaveCSS('border-top-width', '1px');
  await expect(page.locator('.h-event').first()).toHaveCSS('border-left-width', '0px');
  await expect(page.locator('#h-detail-panel')).toBeHidden();
  await page.locator('.h-details-toggle').click();
  await expect(page.locator('#h-detail-panel')).toBeVisible();
  await expect(page.locator('.h-details-toggle')).toHaveAttribute('aria-expanded','true');
  await page.locator('#timeline-toggle-btn').click();
  await expect(page.locator('#timeline-toggle-btn')).toHaveAttribute('aria-expanded','true');
  await expect.poll(() => page.locator('#h-events').evaluate(el=>el.clientHeight>=el.scrollHeight-1)).toBe(true);
  await page.locator('#timeline-toggle-btn').click();
  await expect(page.locator('#timeline-toggle-btn')).toHaveAttribute('aria-expanded','false');
  await page.locator('#future-letter-input').fill('給未來的自己\nA quiet memory.');
  await expect(page.locator('#future-letter-input')).toHaveValue('給未來的自己\nA quiet memory.');
  // Render deterministic local view fixtures; never create a key or write a backup.
  await page.evaluate(async()=>{
   const {createSoulSyncUI}=await import('/soul-sync-controller.mjs');
   createSoulSyncUI({getElement:id=>document.getElementById(id),getKey:()=> 'TEST-ONLY-KEY-123456789012345678901234',checkFutureLetters:()=>{}})();
   const {createSoulView}=await import('/soul-view.mjs');
   createSoulView({document,t:zh=>zh,getLanguage:()=> 'zh',getJourney:()=>({events:[]})}).renderFutureLetters([{content:'一段被保留的話。\n<em>Plain text stays plain.</em>',createdAt:1,unlockDate:2}],3);
  });
  await expect(page.locator('#sync-active-actions')).toBeVisible();await expect(page.locator('#sync-initial-actions')).toBeHidden();
  await expect(page.locator('.future-letter-content')).toContainText('<em>Plain text stays plain.</em>');
  await expect(page.locator('.future-letter-content em')).toHaveCount(0);
  expect((await page.evaluate(readingAudit)).issues).toEqual([]);
  await page.evaluate(()=>{document.activeElement?.blur();window.scrollTo({top:0,behavior:'instant'});});
  await info.attach(`h-archive-${width}.png`,{body:await page.screenshot({fullPage:true}),contentType:'image/png'});
  for(const lang of ['en','de','ja','zh']){await page.evaluate(lang=>window.switchLang(lang),lang);expect((await page.evaluate(readingAudit)).issues).toEqual([]);}
  await page.evaluate(()=>window.toggleHSP());expect((await page.evaluate(readingAudit)).issues).toEqual([]);
  await page.emulateMedia({reducedMotion:'reduce'});expect((await page.evaluate(readingAudit)).issues).toEqual([]);
 });
 for(const room of ['e','m','p','a','t','h'])test(`Room ${room} shared navigation at ${width}px`,async({page},info)=>{
  test.skip(!info.project.metadata.exactWidthAudit,'Exact-width audit runs once per browser engine.');
  await page.setViewportSize({width,height:900});await prepare(page);await page.goto(`/room-${room}.html`);
  await page.waitForFunction(()=>typeof window.switchLang==='function');
  const nav=page.locator('nav.room-navigation');await expect(nav.locator('.nav-letter')).toHaveCount(6);
  await expect(nav.locator(`[data-l="${room.toUpperCase()}"]`)).toHaveAttribute('aria-current','page');
  if(width<900){await nav.locator('#hamburger-btn').click();await expect(nav.locator('#hamburger-btn')).toHaveAttribute('aria-expanded','true');}
  else await nav.locator('#nav-utility-toggle').click();
  await nav.locator('#audio-btn .home-control-glyph').click();
  await expect(nav.locator('#nav-controls')).toBeVisible();
  await nav.locator('#audio-btn .home-control-glyph').click();
  await nav.locator('#lang-select-btn').click();await nav.locator('[data-lang="en"]').click();
  await expect(nav.locator('#current-lang-display')).toHaveText('English (US)');
  await nav.locator('#hsp-btn').click();await expect(page.locator('body')).toHaveClass(/hsp-mode/);
  // Reduced-motion still permits a 0.01ms CSS transition. Audit its settled state.
  await expect(nav.locator('#hsp-btn')).toHaveCSS('background-color','rgb(217, 217, 214)');
  await expect(nav.locator('#hsp-btn')).toHaveCSS('color','rgb(13, 27, 42)');
  await expect.poll(async () => (await page.evaluate(readingAudit)).issues).toEqual([]);
  await expect(page.locator('#toast')).toHaveCSS('opacity','0');
  if(room==='h')await info.attach(`room-navigation-${width}.png`,{body:await page.screenshot(),contentType:'image/png'});
  if(width<900){await nav.locator('#hamburger-btn').focus();await page.keyboard.press('Enter');await expect(nav.locator('#hamburger-btn')).toHaveAttribute('aria-expanded','false');await expect(nav.locator('#hamburger-btn')).toBeFocused();}
 });
}

// The archive and its long controls must remain usable on a narrow phone.
test('H archive controls and six calendar colors fit a 320px viewport', async ({page}, info) => {
  test.skip(!info.project.metadata.exactWidthAudit, 'Exact-width audit runs once per browser engine.');
  await page.setViewportSize({width:320,height:740});
  await prepare(page);
  await page.clock.setFixedTime(new Date('2026-06-15T12:00:00Z'));
  await page.goto('/room-h.html');
  await page.waitForFunction(() => typeof window.switchLang === 'function');
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.h-details-toggle').click();
  await page.locator('#timeline-toggle-btn').click();
  const colors = await page.locator('.emotion-date.has-entry').evaluateAll(elements => new Set(elements.map(el => getComputedStyle(el).backgroundColor)).size);
  expect(colors).toBe(6);
  for (const language of ['zh', 'en', 'de']) {
    await page.evaluate(lang => window.switchLang(lang), language);
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
  await info.attach('h-archive-320.png', {body:await page.screenshot({fullPage:true}),contentType:'image/png'});
});
