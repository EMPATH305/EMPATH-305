import { expect, test } from '@playwright/test';

for (const platform of ['line', 'instagram']) {
  test.describe(`${platform} writing hint`, () => {
    test.use({ userAgent: `Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 ${platform === 'line' ? 'Line/14.0.0' : 'Instagram 355.0.0.20.109'}` });
    test('hint gets out of the way while editing without losing the draft', async ({page}, info) => {
      test.skip(!info.project.metadata.exactWidthAudit, 'One fixed-width run per browser engine.');
      await page.setViewportSize({width:375,height:700});
      await page.route(/cloudfunctions\.net/i, route => route.fulfill({contentType:'application/json',body:JSON.stringify({data:{accepted:true,totalVisitors:0}})}));
      await page.route(/firestore\.googleapis\.com|google-analytics\.com|googletagmanager\.com/i, route => route.abort());
      await page.addInitScript(() => {
        sessionStorage.setItem('empath_concept_entry_seen','true');
        localStorage.setItem('empath_hsp_hint_shown','true');
      });
      await page.goto('/room-e.html');
      const tip = page.locator('.empath-inapp-tip');
      await expect(tip).toBeVisible();
      const input = page.locator('#e-input');
      await input.fill('保留這段未送出的草稿');
      await expect(tip).toBeHidden();
      await expect(page.locator('body')).toHaveCSS('--empath-inapp-tip-reserve', '0px');
      await page.setViewportSize({width:375,height:400});
      await expect(tip).toBeHidden();
      await input.evaluate(el => el.blur());
      await expect(tip).toBeVisible();
      await tip.locator('.empath-inapp-dismiss').click();
      await expect(tip).toHaveCount(0);
      await expect(input).toHaveValue('保留這段未送出的草稿');
      expect(await page.evaluate(p => sessionStorage.getItem(`empath_inapp_tip_${p}_dismissed`), platform)).toBe('true');
    });
  });
}
