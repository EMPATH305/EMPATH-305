# P vessel and shard rules before v24.10

Baseline: 6d0b856 (v24.9). Dedicated selectors removed from earlier sources; shared selector branches retained for other rooms. HSP/reduced-motion rules remain.

## 02-room-foundations.css 

```css
.p-vessel {max-width:540px;margin-bottom:36px;position:relative;}
```

## 02-room-foundations.css 

```css
#p-canvas {width:100%;height:380px;display:block;background:transparent;border:none;}
```

## 02-room-foundations.css 

```css
.p-canvas-hint {font-size:12px;letter-spacing:2px;color:rgba(201,168,76,.7);text-align:center;margin-top:16px; line-height: 1.8;}
```

## 02-room-foundations.css 

```css
.kintsugi-board {max-width:600px;display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:20px;margin-top:20px;}
```

## 02-room-foundations.css 

```css
.shard {background:rgba(0,0,0,.35);padding:24px;border:1px solid rgba(201,168,76,.4); border-radius: 6px; cursor:pointer;transition:all .4s;position:relative;overflow:hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.4);}
```

## 02-room-foundations.css 

```css
.shard:hover {border-color:rgba(201,168,76,.7);background:rgba(201,168,76,.1); transform: translateY(-3px); box-shadow: 0 8px 20px rgba(201,168,76,0.3);}
```

## 02-room-foundations.css 

```css
.shard-text {font-size:14px;line-height:2;color:var(--fog);}
```

## 02-room-foundations.css 

```css
.shard-glow {position:absolute;bottom:0;left:0;right:0;height:4px;background:linear-gradient(90deg,transparent,var(--gold),transparent); opacity:0;transition:opacity .4s;}
```

## 02-room-foundations.css 

```css
.shard:hover .shard-glow {opacity:1;}
```

## 02-room-foundations.css 

```css
.shard-healed-tag {font-size:10px;color:var(--gold);letter-spacing:2px;margin-top:14px;display:none; font-weight: bold;}
```

## 02-room-foundations.css 

```css
.shard.healed .shard-healed-tag {display:block;}
```

## 02-room-foundations.css 

```css
.p-healed-count {font-family:"Cormorant Garamond",serif;font-size:16px;color:rgba(201,168,76,.8);letter-spacing:2px;margin-top:28px;}
```

## 02-room-foundations.css 

```css
.shard.healed {border: 1px solid #BF953F !important; background: rgba(201,168,76,0.15) !important; box-shadow: 0 0 15px rgba(191, 149, 63, 0.5) !important; cursor: default; transform: none;}
```

## 02-room-foundations.css 

```css
.shard.healed .shard-glow {background: linear-gradient(90deg, transparent, #BF953F, #FCF6BA, #BF953F, transparent) !important; height: 4px !important; opacity: 1 !important; box-shadow: 0 -2px 10px rgba(252, 246, 186, 0.6) !important;}
```

## 03-effects-and-accessibility.css  @media (max-width:768px)

```css
.kintsugi-board {grid-template-columns: 1fr;}
```

## 03-effects-and-accessibility.css  @media (max-width:768px)

```css
.shard {background: rgba(0,0,0,0.45); border: 1px solid rgba(201,168,76,0.45); box-shadow: 0 6px 15px rgba(0,0,0,0.4);}
```

## 03-effects-and-accessibility.css  @media (max-width:768px)

```css
.shard:active {transform: scale(0.95) !important; background: rgba(255,255,255,0.15) !important; box-shadow: none !important; transition: all 0.1s !important;}
```

## 04-page-and-art-direction.css 

```css
.shard {border-color:rgba(255,255,255,.085)!important;
  background:linear-gradient(145deg,rgba(255,255,255,.042),rgba(255,255,255,.014))!important;
  box-shadow:0 16px 45px rgba(0,0,0,.16),inset 0 1px rgba(255,255,255,.024);
  backdrop-filter:blur(8px);
  transition:transform .45s cubic-bezier(.2,.8,.2,1),border-color .45s ease,box-shadow .45s ease,background .45s ease;}
```

## 04-page-and-art-direction.css 

```css
.shard:hover {transform:translateY(-3px);
  border-color:rgba(var(--room-accent),.32)!important;
  box-shadow:0 24px 58px rgba(0,0,0,.25),0 0 28px rgba(var(--room-accent),.045);}
```

## 04-page-and-art-direction.css 

```css
.p-global-progress {color:rgba(255,255,255,.58);
  letter-spacing:.08em;}
```

## 04-page-and-art-direction.css 

```css
.p-vessel {max-width:620px;margin:0 0 48px;position:relative;}
```

## 04-page-and-art-direction.css 

```css
#p-canvas {display:block;width:100%;max-width:620px;filter:drop-shadow(0 24px 34px rgba(0,0,0,.30));}
```

## 04-page-and-art-direction.css 

```css
.shard {border-radius: 2px !important;
    border: 1px solid rgba(201,168,76,0.2) !important;
    background: rgba(0,0,0,0.2) !important;
    padding: 28px 32px !important;
    box-shadow: none !important;}
```

## 04-page-and-art-direction.css 

```css
.shard:hover {border-color: rgba(201,168,76,0.5) !important;
    background: rgba(201,168,76,0.06) !important;
    box-shadow: 0 0 30px rgba(201,168,76,0.08) !important;
    transform: translateY(-2px) !important;}
```

## 04-page-and-art-direction.css 

```css
.shard-text {font-size: 15px !important;
    line-height: 2.2 !important;
    letter-spacing: 0.5px;}
```

## 05-editorial-and-microdetails.css 

```css
.kintsugi-board {gap: 24px !important;}
```

## 05-editorial-and-microdetails.css 

```css
.shard {padding: 24px !important;}
```

## 05-editorial-and-microdetails.css 

```css
.shard-text {font-size: 15px !important;
    font-weight: 300 !important;
    line-height: 2 !important;
    letter-spacing: 0.035em !important;}
```

## 05-editorial-and-microdetails.css 

```css
.shard-healed-tag {font-family: "Cormorant Garamond", "Noto Sans TC", sans-serif !important;
    font-size: 11px !important;
    font-weight: 400 !important;
    line-height: 1.5 !important;
    letter-spacing: 0.16em !important;
    color: rgba(232,230,225,0.38) !important;}
```

## 05-editorial-and-microdetails.css 

```css
.shard {border-radius: 0 !important;}
```

## 05-editorial-and-microdetails.css 

```css
.shard {border: none !important;
    border-left: 1px solid rgba(var(--room-accent), 0.3) !important;
    background: transparent !important;
    box-shadow: none !important;}
```

## 05-editorial-and-microdetails.css 

```css
.shard {transition:
        border-color 400ms ease,
        background-color 400ms ease,
        opacity 400ms ease,
        transform 400ms cubic-bezier(.22,.61,.36,1) !important;}
```

## 05-editorial-and-microdetails.css 

```css
.shard:hover {transform: translateY(-1px) !important;
    border-color: rgba(var(--room-accent),0.48) !important;
    background: rgba(var(--room-accent),0.025) !important;
    box-shadow: none !important;}
```

## 05-editorial-and-microdetails.css 

```css
#room-p .p-vessel {margin-bottom: 64px !important;}
```

## 05-editorial-and-microdetails.css 

```css
#room-p .p-global-progress {margin-bottom: 80px !important;}
```

## 05-editorial-and-microdetails.css 

```css
#room-p .kintsugi-board {gap: 32px 24px !important;
    margin-top: 32px !important;}
```

## 05-editorial-and-microdetails.css 

```css
#room-p .shard {padding: 32px !important;}
```

## 05-editorial-and-microdetails.css  @media (pointer:fine) and (min-width:769px)

```css
html.aw-custom-cursor .shard {cursor:none !important;}
```

## 06-concept-and-art-overrides.css 

```css
#room-p .kintsugi-board {width: 100% !important;
  max-width: 960px !important;
  grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
  grid-auto-rows: auto !important;
  align-items: stretch !important;
  gap: 24px !important;
  margin: 40px auto 0 !important;}
```

## 06-concept-and-art-overrides.css 

```css
#room-p .shard {width: 100% !important;
  min-width: 0 !important;
  min-height: 168px !important;
  padding: 24px !important;
  display: flex !important;
  flex-direction: column !important;
  justify-content: space-between !important;}
```

## 06-concept-and-art-overrides.css 

```css
#room-p .shard-text {overflow-wrap: anywhere !important;
  word-break: break-word !important;}
```

## 06-concept-and-art-overrides.css  @media (max-width: 1040px)

```css
#room-p .kintsugi-board {max-width: 760px !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;}
```

## 06-concept-and-art-overrides.css  @media (max-width: 760px)

```css
#room-p .kintsugi-board {max-width: 560px !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 20px !important;}
```

## 06-concept-and-art-overrides.css  @media (max-width: 520px)

```css
#room-p .kintsugi-board {max-width: 100% !important;
    grid-template-columns: 1fr !important;
    grid-auto-rows: auto !important;
    gap: 16px !important;
    margin-top: 32px !important;}
```

## 06-concept-and-art-overrides.css  @media (max-width: 520px)

```css
#room-p .shard {min-height: 0 !important;
    padding: 22px 20px !important;}
```

## 06-concept-and-art-overrides.css 

```css
#room-p .shard.is-pagination-hidden {display: none !important;}
```

## 06-concept-and-art-overrides.css 

```css
#room-p .shard-text {display: -webkit-box !important;
  -webkit-box-orient: vertical !important;
  -webkit-line-clamp: 6;
  overflow: hidden !important;}
```

## 06-concept-and-art-overrides.css 

```css
#room-p .shard.is-text-expanded .shard-text {display: block !important;
  overflow: visible !important;}
```

## 06-concept-and-art-overrides.css 

```css
.shard-expand {align-self: flex-start;
  margin-top: 16px;
  padding: 0 0 4px;
  border: 0;
  border-bottom: 1px solid rgba(201,168,76,.28);
  background: transparent;
  color: rgba(232,230,225,.56);
  font: 300 11px "Noto Sans TC",sans-serif;
  letter-spacing: 2px;
  cursor: pointer;}
```

## 06-concept-and-art-overrides.css 

```css
.shard-expand:hover {color: var(--gold);
  border-color: var(--gold);
  outline: none;}
```

## 06-concept-and-art-overrides.css 

```css
.shard-expand:focus-visible {color: var(--gold);
  border-color: var(--gold);
  outline: none;}
```

## 06-concept-and-art-overrides.css 

```css
.kintsugi-pagination {width: min(960px,100%);
  margin: 32px auto 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;}
```

## 06-concept-and-art-overrides.css 

```css
.kintsugi-load-more {min-width: 230px;
  padding: 14px 28px;
  border: 1px solid rgba(201,168,76,.3);
  background: rgba(201,168,76,.035);
  color: var(--gold);
  font: 300 12px "Noto Sans TC",sans-serif;
  letter-spacing: 3px;
  cursor: pointer;
  transition: border-color .4s ease,background .4s ease,transform .4s ease;}
```

## 06-concept-and-art-overrides.css 

```css
.kintsugi-load-more:hover {border-color: rgba(201,168,76,.7);
  background: rgba(201,168,76,.08);
  transform: translateY(-2px);
  outline: none;}
```

## 06-concept-and-art-overrides.css 

```css
.kintsugi-load-more:focus-visible {border-color: rgba(201,168,76,.7);
  background: rgba(201,168,76,.08);
  transform: translateY(-2px);
  outline: none;}
```

## 06-concept-and-art-overrides.css 

```css
.kintsugi-page-status {color: rgba(232,230,225,.36);
  font-size: 11px;
  letter-spacing: 2px;}
```

## 06-concept-and-art-overrides.css 

```css
.kintsugi-loading {width: min(960px,100%);
  margin: 28px auto 0;
  color: rgba(232,230,225,.4);
  font: 300 12px "Noto Sans TC",sans-serif;
  letter-spacing: 3px;
  text-align: center;
  animation: pulse 2.4s ease-in-out infinite;}
```

## 06-concept-and-art-overrides.css  @media (max-width: 680px)

```css
#room-p .shard-text {-webkit-line-clamp: 5;}
```

## 06-concept-and-art-overrides.css 

```css
#room-p>.step-wrapper:has(.p-vessel) {width:100%!important;max-width:none!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-p .p-vessel {display:grid!important;width:100%!important;max-width:none!important;grid-template-columns:minmax(300px,.85fr) minmax(320px,1.15fr)!important;gap:clamp(40px,7vw,112px)!important;align-items:center!important;padding:clamp(36px,5vw,72px)!important;border:1px solid rgba(201,168,76,.1)!important;background:rgba(0,0,0,.14)!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-p #p-canvas {width:100%!important;max-width:540px!important;height:auto!important;justify-self:center}
```

## 06-concept-and-art-overrides.css 

```css
#room-p .p-canvas-hint {max-width:430px!important;margin:0!important;text-align:left!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-p .kintsugi-board {display:grid!important;grid-template-columns:repeat(12,minmax(0,1fr))!important;grid-auto-flow:dense!important;gap:18px!important;margin-top:72px!important;align-items:start!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-p .shard {grid-column:span 4!important;min-height:190px!important;margin:0!important;display:flex!important;flex-direction:column!important;justify-content:space-between!important;clip-path:polygon(3% 7%,96% 0,100% 83%,92% 100%,5% 94%,0 21%)!important;border:0!important;outline:1px solid rgba(201,168,76,.2)!important;outline-offset:-1px!important;background:linear-gradient(145deg,rgba(201,168,76,.055),rgba(0,0,0,.2))!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-p .shard:nth-child(5n/**/+2) {grid-column:span 5!important;min-height:226px!important;transform:translateY(34px)!important;clip-path:polygon(0 13%,91% 0,100% 25%,95% 100%,7% 93%)!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-p .shard:nth-child(5n/**/+3) {grid-column:span 3!important;min-height:166px!important;clip-path:polygon(8% 0,100% 9%,92% 94%,20% 100%,0 62%)!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-p .shard:nth-child(5n/**/+4) {grid-column:span 7!important;min-height:180px!important;margin-top:20px!important;clip-path:polygon(2% 0,96% 6%,100% 74%,85% 100%,0 89%)!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-p .shard:nth-child(5n) {grid-column:span 5!important;min-height:210px!important;clip-path:polygon(10% 4%,100% 0,94% 91%,5% 100%,0 30%)!important}
```

## 06-concept-and-art-overrides.css  @media (max-width:900px)

```css
#room-p .p-vessel {grid-template-columns:1fr!important;padding:32px 20px!important}
```

## 06-concept-and-art-overrides.css  @media (max-width:900px)

```css
#room-p .kintsugi-board {grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:14px!important}
```

## 06-concept-and-art-overrides.css  @media (max-width:900px)

```css
#room-p .shard {grid-column:span 1!important;min-height:180px!important;margin-top:0!important;transform:none!important}
```

## 06-concept-and-art-overrides.css  @media (max-width:900px)

```css
#room-p .shard:nth-child(n) {grid-column:span 1!important;min-height:180px!important;margin-top:0!important;transform:none!important}
```

## 06-concept-and-art-overrides.css  @media (max-width:560px)

```css
#room-p .kintsugi-board {grid-template-columns:1fr!important}
```

## 07-responsive-and-layout.css  @media (max-width:900px)

```css
#room-p .p-vessel {width:100%!important;max-width:100%!important}
```

## 07-responsive-and-layout.css  @media (max-width:900px)

```css
#room-p #p-canvas {width:100%!important;max-width:100%!important}
```

## 07-responsive-and-layout.css  @media (max-width:900px)

```css
#room-p .kintsugi-board {width:100%!important;max-width:100%!important}
```

## 07-responsive-and-layout.css  @media (max-width:900px)

```css
#room-p .shard {max-width:100%!important;overflow:hidden!important}
```

## 07-responsive-and-layout.css  @media (max-width:900px)

```css
#room-p .shard-text {overflow-wrap:anywhere!important}
```

## 07-responsive-and-layout.css  @media (hover:hover) and (pointer:fine)

```css
html.aw-custom-cursor .shard {cursor: pointer !important;}
```

## 07-responsive-and-layout.css 

```css
.shard-text {line-height: 1.9 !important;}
```

## 07-responsive-and-layout.css 

```css
#room-p .shard-text {text-wrap: pretty;}
```

## 07-responsive-and-layout.css  @media (max-width: 900px)

```css
#room-p .p-vessel {padding: 28px 18px !important;
    gap: 30px !important;}
```

## 07-responsive-and-layout.css  @media (max-width: 900px)

```css
#room-p .kintsugi-board {margin-top: 48px !important;}
```

