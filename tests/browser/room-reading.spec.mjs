import { expect, test } from '@playwright/test';
import { readingAudit } from './reading-audit.mjs';

async function prepare(page) {
  await page.route(/cloudfunctions\.net/i,r=>r.fulfill({contentType:'application/json',body:JSON.stringify({data:{accepted:true,count:1,totalVisitors:0}})}));
  await page.route(/firestore\.googleapis\.com|google-analytics\.com|googletagmanager\.com/i,r=>r.abort());
  await page.addInitScript(()=>{
    sessionStorage.setItem('empath_concept_entry_seen','true');
    sessionStorage.setItem('empath_session_route','["E","M","P","A","T","H"]');
    localStorage.setItem('empath_hsp_hint_shown','true');
    localStorage.setItem('empath_daily_checkins_v1',JSON.stringify(['heavy','confused','missing','stuck','company','okay'].map((mood,i)=>({date:`2026-12-${26+i}`,mood,room:['e','p','m','a','h','t'][i]}))));
  });
}
for(const room of ['m','h'])for(const width of [320,375,768,1440]){
  test(`Room ${room.toUpperCase()} reading surface at ${width}px`,async({page},info)=>{
    test.skip(!info.project.metadata.exactWidthAudit,'Exact-width audit runs once per browser engine.');
    await page.setViewportSize({width,height:900});
    await page.emulateMedia({reducedMotion:'no-preference'});
    await prepare(page);
    await page.clock.setFixedTime(new Date('2026-12-31T12:00:00Z'));
    await page.goto(`/room-${room}.html`);
    await page.waitForFunction(()=>typeof window.switchLang==='function');
    await page.evaluate(()=>document.fonts.ready);
    if(await page.locator('.collective-grief-close').isVisible()){
      await page.locator('.collective-grief-close').click();
      await expect(page.locator('.collective-grief-close')).toHaveCount(0);
    }
    if(room==='m'){
      await page.waitForFunction(()=>typeof window.drawStars==='function');
      await expect(page.locator('#room-m .presence-spark')).toHaveCount(1);
      expect((await page.evaluate(readingAudit)).issues).toEqual([]);
      await page.evaluate(()=>{
        window.starMessages.splice(0,window.starMessages.length,...Array.from({length:80},(_,i)=>({id:`fixture-${i}`,text:`Test memory ${i}`,brightness:3,colorIdx:i%6,relX:.08+(i%10)*.093,relY:.08+Math.floor(i/10)*.12})));
        document.querySelectorAll('#room-m .data-state,#star-loading').forEach(el=>el.hidden=true);
        window.resizeCanvas('m');window.drawStars();window.updateMStats();
      });
      await expect.poll(()=>page.evaluate(()=>{
        if (!window.starMessages.some(s=>s.id==='fixture-0')) window.starMessages.splice(0,window.starMessages.length,...Array.from({length:80},(_,i)=>({id:`fixture-${i}`,text:`Test memory ${i}`,brightness:3,colorIdx:i%6,relX:.08+(i%10)*.093,relY:.08+Math.floor(i/10)*.12})));
        window.drawStars();return window.starMessages.filter(s=>Number.isFinite(s.x)).length;
      })).toBe(width<=768?12:80);
      await page.evaluate(()=>window.updateMStats());
      await expect(page.locator('#m-count')).toHaveText('80');
      await expect(page.locator('.desc-wrap #collective-date-whisper')).toBeVisible();
      const tagTop=await page.locator('#room-m .room-tag').evaluate(el=>el.getBoundingClientRect().top);
      const navBottom=await page.locator('body > nav').evaluate(el=>el.getBoundingClientRect().bottom);
      expect(tagTop).toBeGreaterThan(navBottom);
      await page.locator('#m-input').fill('A remembered moment.');
      await expect(page.locator('#m-char')).toHaveText('20 / 500');
      await page.locator('#m-input').fill('');
      await page.locator('.presence-spark').evaluate(el=>el.classList.add('show'));
      expect((await page.evaluate(readingAudit)).issues).toEqual([]);
      await page.locator('.presence-spark').evaluate(el=>el.classList.remove('show'));
      if(width<=768){
        const gap=await page.evaluate(()=>document.querySelector('.m-input-wrap').getBoundingClientRect().top-document.querySelector('.desc-wrap').getBoundingClientRect().bottom);
        expect(gap).toBeGreaterThanOrEqual(420);
      }
    }else{
      await expect(page.locator('.h-arc-node')).toHaveCount(6);
      await page.locator('.h-details-toggle').click();
      await expect(page.locator('#h-detail-panel')).toBeVisible();
      await expect(page.locator('.emotion-day')).toHaveCount(7);
      await expect(page.locator('.emotion-day-icon')).toHaveText(['·','雨','霧','月','傷','燭','晴']);
      await expect(page.locator('.h-path-nav')).toHaveCSS('position','relative');
      await page.locator('#weather-toggle').click();
      await expect(page.locator('#weather-toggle')).toHaveAttribute('aria-pressed','true');
      await expect(page.locator('#weather-rooms')).toBeVisible();
      await page.locator('#weather-clear').click();
      expect((await page.evaluate(readingAudit)).issues).toEqual([]);
      await page.locator('#weather-clear-cancel').click();
    }
    const audit=await page.evaluate(readingAudit);expect(audit.issues).toEqual([]);expect(audit.width).toBeLessThanOrEqual(width);
    await page.evaluate(()=>{document.activeElement?.blur();window.scrollTo({top:0,behavior:'instant'});});
    if([375,1440].includes(width))await info.attach(`room-${room}-${width}.png`,{body:await page.screenshot({fullPage:true}),contentType:'image/png'});
    await page.evaluate(()=>window.switchLang('en'));
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await expect(page.locator('#toast')).not.toHaveClass(/show/);
    await expect(page.locator('#toast')).toHaveCSS('opacity','0');
    if([375,1440].includes(width))await info.attach(`room-${room}-${width}-english.png`,{body:await page.screenshot({fullPage:true}),contentType:'image/png'});
    await page.evaluate(()=>window.toggleHSP());
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await page.emulateMedia({reducedMotion:'reduce'});
    expect((await page.evaluate(readingAudit)).issues).toEqual([]);
    await expect(page.locator('#empath-safe-mode')).toBeHidden();
  });
}
