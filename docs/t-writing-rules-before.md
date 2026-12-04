# T writing and Echo Pulse: legacy rule inventory

Baseline e614ee3f64b969e089dd30afa709a92b6162540b. Dedicated writing/layout rules are retired; shared panel/title rules exclude reading surfaces so the public feed retains its styling. HSP/reduced-motion and safety rules remain unchanged.

## styles/02-room-foundations.css:58

```css
#room-t{background: radial-gradient(circle at 50% 50%, rgba(232,168,124,0.05) 0%, #140f08 70%);}
```

## styles/02-room-foundations.css:59

```css
#room-t .room-tag{color:var(--t);}
```

## styles/02-room-foundations.css:60

```css
#room-t .send-btn{border-color:var(--t);color:var(--t);}
```

## styles/02-room-foundations.css:61

```css
#room-t .send-btn:hover{background:rgba(232,168,124,.15); box-shadow: 0 0 16px rgba(232,168,124,0.3); transform: translateY(-2px);}
```

## styles/02-room-foundations.css:62

```css
.t-layout{ display:grid;grid-template-columns:1fr 1fr;gap:32px;max-width:880px;margin-top:40px; }
```

## styles/02-room-foundations.css:63

```css
.t-panel{background:rgba(0,0,0,.35);padding:32px;border:1px solid rgba(232,168,124,.3); border-radius: 8px; box-shadow: 0 6px 20px rgba(0,0,0,0.4);}
```

## styles/02-room-foundations.css:64

```css
.t-panel-title{ font-family:'Noto Serif TC',serif;font-size:15px;font-weight:700;color:var(--white);margin-bottom:24px;letter-spacing:2px; }
```

## styles/02-room-foundations.css:79

```css
.t-send-panel{background:rgba(0,0,0,.35);padding:32px;border:1px solid rgba(232,168,124,.3); border-radius: 8px; box-shadow: 0 6px 20px rgba(0,0,0,0.4);}
```

## styles/02-room-foundations.css:79

```css
.t-send-panel .t-panel-title{margin-bottom:20px;}
```

## styles/02-room-foundations.css:80

```css
.echo-pulse-ring{ width:100px;height:100px;border-radius:50%;border:1px solid rgba(232,168,124,.5);display:flex;align-items:center;justify-content:center;margin:32px auto 16px;position:relative; box-shadow: inset 0 0 25px rgba(232,168,124,0.2); }
```

## styles/02-room-foundations.css:81

```css
.echo-pulse-ring::before{ content:'';position:absolute;top:-10px;left:-10px;right:-10px;bottom:-10px;border-radius:50%;border:1px solid rgba(232,168,124,.3); }
```

## styles/02-room-foundations.css:82

```css
.echo-pulse-ring::after{ content:'';position:absolute;top:-20px;left:-20px;right:-20px;bottom:-20px;border-radius:50%;border:1px solid rgba(232,168,124,.15); }
```

## styles/02-room-foundations.css:83

```css
.echo-heart{ font-size:36px;line-height:1;animation:echopulse 2s ease-in-out infinite; }
```

## styles/02-room-foundations.css:85

```css
.echo-label{ text-align:center;font-size:13px;letter-spacing:2px;color:rgba(232,168,124,.8);margin-bottom:20px; font-weight: bold;}
```

## styles/03-effects-and-accessibility.css:88

```css
.t-layout, .kintsugi-board { grid-template-columns: 1fr; }
```

## styles/03-effects-and-accessibility.css:106

```css
.t-panel, .t-send-panel { padding: 20px; }
```

## styles/04-page-and-art-direction.css:163

```css
#room-t{--room-accent:232,168,124;background:radial-gradient(ellipse at 52% 42%,rgba(199,105,73,.12),transparent 40%),linear-gradient(145deg,#150e0b,#0b0806 64%,#060504);}
```

## styles/04-page-and-art-direction.css:239

```css
.sand-msg,
.warmth-item,
.shard,
.t-send-panel {
  border-color:rgba(255,255,255,.085)!important;
  background:linear-gradient(145deg,rgba(255,255,255,.042),rgba(255,255,255,.014))!important;
  box-shadow:0 16px 45px rgba(0,0,0,.16),inset 0 1px rgba(255,255,255,.024);
  backdrop-filter:blur(8px);
  transition:transform .45s cubic-bezier(.2,.8,.2,1),border-color .45s ease,box-shadow .45s ease,background .45s ease;
}
```

## styles/05-editorial-and-microdetails.css:39

```css
.t-layout {
    gap: 32px !important;
    margin-top: 48px !important;
}
```

## styles/05-editorial-and-microdetails.css:97

```css
.p-step-label,
.t-panel-title {
    font-size: 13px !important;
    font-weight: 500 !important;
    line-height: 1.6 !important;
    letter-spacing: 0.22em !important;
}
```

## styles/05-editorial-and-microdetails.css:119

```css
.onboarding-box,
.ob-btn,
.star-tooltip,
.a-warning-mask,
.t-panel,
.t-send-panel,
.action-btn:not(:where(.reading-surface, .reading-surface *)),
.wrapped-card,
.close-modal-btn,
.toast {
    border-radius: 2px !important;
}
```

## styles/05-editorial-and-microdetails.css:144

```css
.t-panel,
.t-send-panel,
.onboarding-box,
.wrapped-card {
    border: 1px solid rgba(232,230,225,0.08) !important;
    background: rgba(255,255,255,0.015) !important;
    box-shadow: none !important;
}
```

## styles/06-concept-and-art-overrides.css:373

```css
#room-t{padding:clamp(120px,11vw,170px) clamp(28px,7vw,112px)!important;background:linear-gradient(90deg,#120d09 0 49.9%,#0d0b0a 50.1% 100%)!important}
```

## styles/06-concept-and-art-overrides.css:374

```css
#room-t>.room-tag,#room-t>.room-title-wrap,#room-t>.desc-wrap{max-width:560px!important}
```

## styles/06-concept-and-art-overrides.css:375

```css
#room-t .t-layout{position:relative!important;width:100%!important;max-width:none!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:clamp(64px,9vw,144px)!important;margin-top:96px!important}
```

## styles/06-concept-and-art-overrides.css:376

```css
#room-t .t-layout::before{content:'EXCHANGE';position:absolute;left:50%;top:0;bottom:0;width:1px;background:linear-gradient(transparent,rgba(232,168,124,.25) 20% 80%,transparent);font:10px 'Cormorant Garamond',serif;letter-spacing:.32em;color:rgba(232,168,124,.32);writing-mode:vertical-rl;padding-top:24px}
```

## styles/06-concept-and-art-overrides.css:377

```css
#room-t .t-layout>div:first-child{grid-column:2!important;grid-row:1!important}
```

## styles/06-concept-and-art-overrides.css:378

```css
#room-t .t-layout>div:nth-child(2){grid-column:1!important;grid-row:1!important}
```

## styles/06-concept-and-art-overrides.css:379

```css
#room-t .t-layout>div:first-child::before,#room-t .t-layout>div:nth-child(2)::before{display:block;margin-bottom:22px;font:10px 'Cormorant Garamond',serif;letter-spacing:.34em;color:rgba(232,168,124,.5)}
```

## styles/06-concept-and-art-overrides.css:380

```css
#room-t .t-layout>div:first-child::before{content:'02 / RECEIVE'}
```

## styles/06-concept-and-art-overrides.css:381

```css
#room-t .t-layout>div:nth-child(2)::before{content:'01 / SEND'}
```

## styles/06-concept-and-art-overrides.css:382

```css
#room-t .t-panel,#room-t .t-send-panel{padding:32px 0!important;background:transparent!important;border:0!important;border-top:1px solid rgba(232,168,124,.2)!important;border-radius:0!important;box-shadow:none!important}
```

## styles/06-concept-and-art-overrides.css:385

```css
#room-t .t-send-panel #t-input{min-height:180px!important;padding:28px 0!important}
```

## styles/06-concept-and-art-overrides.css:386

```css
#room-t #t-submit-btn{margin-top:24px!important}
```

## styles/06-concept-and-art-overrides.css:387

```css
#room-t .echo-pulse-ring{width:132px!important;height:132px!important;margin:44px auto 24px!important}
```

## styles/06-concept-and-art-overrides.css:407

```css
#room-t{background:#110d09!important}
```

## styles/06-concept-and-art-overrides.css:408

```css
#room-t .t-layout{grid-template-columns:1fr!important;gap:72px!important;margin-top:72px!important}
```

## styles/06-concept-and-art-overrides.css:409

```css
#room-t .t-layout::before{display:none!important}
```

## styles/06-concept-and-art-overrides.css:410

```css
#room-t .t-layout>div:first-child{grid-column:1!important;grid-row:2!important}
```

## styles/06-concept-and-art-overrides.css:411

```css
#room-t .t-layout>div:nth-child(2){grid-column:1!important;grid-row:1!important}
```

## styles/06-concept-and-art-overrides.css:418

```css
.room .room-letter:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.scroll-hint,
.behance-float,
.warmth-pulse,
.echo-heart,
.presence-spark.show,
.lux-input-spark::after {animation-play-state:paused!important}
```

## styles/07-responsive-and-layout.css:12

```css
#room-p,
#room-t {height:auto!important;min-height:var(--empath-vh)!important;overflow-y:visible!important}
```

## styles/07-responsive-and-layout.css:16

```css
.room-content:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.room>.room-content:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.step-wrapper,
.desc-wrap:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.t-layout,
.t-panel,
.t-send-panel {width:100%!important;max-width:100%!important;min-width:0!important}
```

## styles/07-responsive-and-layout.css:44

```css
#room-t{padding-left:max(20px,var(--empath-safe-left))!important;padding-right:max(20px,var(--empath-safe-right))!important}
```

## styles/07-responsive-and-layout.css:45

```css
#room-t .t-layout{height:auto!important;overflow:visible!important}
```

## styles/07-responsive-and-layout.css:67

```css
#room-t .t-panel,#room-t .t-send-panel{padding-left:0!important;padding-right:0!important}
```

## styles/07-responsive-and-layout.css:221

```css
#room-p,
#room-t {
    padding: 104px var(--empath-mobile-gutter) 76px !important;
  }
```

## styles/07-responsive-and-layout.css:256

```css
#room-t .t-layout {
    gap: 56px !important;
    margin-top: 56px !important;
  }
```

