# A room rules before v24.11

Baseline: 54eb182 (v24.10). All dedicated matching branches, including preserved consent/safety/routing rules. Shared reading typography is in styles/10-room-reading.css; guarded legacy shared rules remain unchanged.

## 01-foundation.css 

```css
.a-feed {-webkit-user-select: text; user-select: text;}
```

## 02-room-foundations.css 

```css
#room-a {background:linear-gradient(180deg,#0D1B2A 0%,#071014 100%);}
```

## 02-room-foundations.css 

```css
#room-a .room-content {position:relative;z-index:1;}
```

## 02-room-foundations.css 

```css
#room-a .room-letter {color:var(--a);}
```

## 02-room-foundations.css 

```css
#room-a .room-tag {color:var(--a);}
```

## 02-room-foundations.css 

```css
#room-a .send-btn {border-color:var(--a);color:var(--a);}
```

## 02-room-foundations.css 

```css
#room-a .send-btn:hover {background:rgba(122,158,159,.15); box-shadow: 0 0 16px rgba(122,158,159,0.3); transform: translateY(-2px);}
```

## 02-room-foundations.css 

```css
.a-fade-hint {font-size: 13px; color: var(--a); margin-bottom: 12px; letter-spacing: 1.5px; font-style: italic; opacity: 0.8;}
```

## 02-room-foundations.css 

```css
.a-feed {display:flex;flex-direction:column;gap:20px;max-width:600px;}
```

## 02-room-foundations.css 

```css
.sand-msg {background:rgba(0,0,0,.4);padding:26px 32px;border-left:2px solid rgba(122,158,159,.6);border-radius:0 6px 6px 0;position:relative;overflow:hidden;animation:fadeSlideIn .5s ease;transition:all 4s ease-in-out; box-shadow: 0 4px 15px rgba(0,0,0,0.4);}
```

## 02-room-foundations.css 

```css
.sand-msg-text {font-size:15px;line-height:2;color:var(--fog); transition: filter 3s ease;}
```

## 02-room-foundations.css 

```css
.sand-timer-wrap {display:flex;align-items:center;gap:12px;margin-top:18px;}
```

## 02-room-foundations.css 

```css
.sand-timer-label {font-size:11px;color:var(--a);letter-spacing:2px; font-weight:bold;}
```

## 02-room-foundations.css 

```css
.sand-timer-bar {flex:1;height:3px;background:rgba(122,158,159,.25); border-radius: 3px; overflow:hidden;}
```

## 02-room-foundations.css 

```css
.sand-timer-fill {height:100%;background:repeating-linear-gradient(90deg, var(--a), var(--a) 2px, transparent 2px, transparent 4px); transition:width 1s linear;}
```

## 02-room-foundations.css 

```css
.sand-time-left {font-size:11px;color:rgba(122,158,159,.8);letter-spacing:1px;white-space:nowrap; font-weight:bold;}
```

## 02-room-foundations.css 

```css
.sand-dissolve-overlay {position:absolute;top:0;left:0;right:0;bottom:0;background:linear-gradient(0deg,rgba(7,16,20,.95) 0%,transparent 60%);opacity:0;pointer-events:none;transition:opacity 2s;}
```

## 02-room-foundations.css 

```css
.sand-msg.dissolving {filter: blur(5px); opacity: 0; transform: translateY(20px) scale(0.96);}
```

## 02-room-foundations.css 

```css
.a-note {font-family:"Cormorant Garamond",serif;font-style:italic;font-size:14px;color:rgba(122,158,159,.7);margin-top:28px;letter-spacing:1px; line-height:1.8;}
```

## 03-effects-and-accessibility.css 

```css
body.anniversary-mode .sand-timer-fill {/* 沙畫的消散條在生日這天變成閃耀的金色 */
    background: repeating-linear-gradient(90deg, var(--gold), var(--gold) 2px, transparent 2px, transparent 4px) !important;}
```

## 03-effects-and-accessibility.css 

```css
.sand-msg {padding: 24px 32px;}
```

## 04-page-and-art-direction.css 

```css
html.empath-home-page #room-a {display: none !important;}
```

## 04-page-and-art-direction.css 

```css
html.empath-room-page #room-a {display: none !important;}
```

## 04-page-and-art-direction.css 

```css
html.empath-room-a #room-a {display: block !important;}
```

## 04-page-and-art-direction.css 

```css
#room-a {--room-accent:122,158,159;background:radial-gradient(ellipse at 76% 20%,rgba(76,130,132,.16),transparent 40%),linear-gradient(160deg,#0b1a24,#061014 58%,#04090c);}
```

## 04-page-and-art-direction.css 

```css
.sand-msg {border-color:rgba(255,255,255,.085)!important;
  background:linear-gradient(145deg,rgba(255,255,255,.042),rgba(255,255,255,.014))!important;
  box-shadow:0 16px 45px rgba(0,0,0,.16),inset 0 1px rgba(255,255,255,.024);
  backdrop-filter:blur(8px);
  transition:transform .45s cubic-bezier(.2,.8,.2,1),border-color .45s ease,box-shadow .45s ease,background .45s ease;}
```

## 04-page-and-art-direction.css 

```css
.sand-msg:hover {transform:translateY(-3px);
  border-color:rgba(var(--room-accent),.32)!important;
  box-shadow:0 24px 58px rgba(0,0,0,.25),0 0 28px rgba(var(--room-accent),.045);}
```

## 04-page-and-art-direction.css 

```css
.sand-msg {border-left: 1px solid rgba(122,158,159,0.3) !important;
    border-radius: 0 !important;
    background: transparent !important;
    padding: 24px 28px !important;
    box-shadow: none !important;}
```

## 04-page-and-art-direction.css 

```css
.sand-msg-text {font-size: 15px !important;
    line-height: 2.3 !important;
    letter-spacing: 0.5px;}
```

## 05-editorial-and-microdetails.css 

```css
.a-feed {gap: 24px !important;}
```

## 05-editorial-and-microdetails.css 

```css
.sand-msg {padding: 24px !important;}
```

## 05-editorial-and-microdetails.css 

```css
.sand-msg-text {font-size: 15px !important;
    font-weight: 300 !important;
    line-height: 2 !important;
    letter-spacing: 0.035em !important;}
```

## 05-editorial-and-microdetails.css 

```css
.sand-timer-label {font-family: "Cormorant Garamond", "Noto Sans TC", sans-serif !important;
    font-size: 11px !important;
    font-weight: 400 !important;
    line-height: 1.5 !important;
    letter-spacing: 0.16em !important;
    color: rgba(232,230,225,0.38) !important;}
```

## 05-editorial-and-microdetails.css 

```css
.sand-time-left {font-family: "Cormorant Garamond", "Noto Sans TC", sans-serif !important;
    font-size: 11px !important;
    font-weight: 400 !important;
    line-height: 1.5 !important;
    letter-spacing: 0.16em !important;
    color: rgba(232,230,225,0.38) !important;}
```

## 05-editorial-and-microdetails.css 

```css
.sand-msg {border-radius: 0 !important;}
```

## 05-editorial-and-microdetails.css 

```css
.sand-msg {border: none !important;
    border-left: 1px solid rgba(var(--room-accent), 0.3) !important;
    background: transparent !important;
    box-shadow: none !important;}
```

## 05-editorial-and-microdetails.css 

```css
.sand-msg {transition:
        border-color 400ms ease,
        background-color 400ms ease,
        opacity 400ms ease,
        transform 400ms cubic-bezier(.22,.61,.36,1) !important;}
```

## 05-editorial-and-microdetails.css 

```css
.sand-msg:hover {transform: translateY(-1px) !important;
    border-color: rgba(var(--room-accent),0.48) !important;
    background: rgba(var(--room-accent),0.025) !important;
    box-shadow: none !important;}
```

## 05-editorial-and-microdetails.css 

```css
#a-feed > .lux-feed-item {opacity:0;
    transform:translate3d(0,14px,0);
    animation:luxFeedReceive 700ms cubic-bezier(.23,1,.32,1) forwards !important;
    animation-delay:var(--feed-delay,0ms) !important;}
```

## 05-editorial-and-microdetails.css 

```css
#a-feed > .lux-feed-steady {opacity:1 !important;
    transform:none !important;
    animation:none !important;}
```

## 06-concept-and-art-overrides.css 

```css
#room-a {min-height:100svh!important;padding:0!important;background:#071114!important;overflow:hidden!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a #sand-canvas {opacity:.72!important;mix-blend-mode:screen!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a .room-content {width:100%!important;max-width:none!important;min-height:100svh!important;
  padding:clamp(116px,12vh,152px) clamp(28px,7vw,112px) 96px!important;
  display:grid!important;grid-template-columns:repeat(12,minmax(0,1fr))!important;column-gap:clamp(18px,2.4vw,38px)!important;align-content:start!important;}
```

## 06-concept-and-art-overrides.css 

```css
#room-a .room-tag {grid-column:1/5!important;grid-row:1!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a .room-title-wrap {grid-column:1/6!important;grid-row:2!important;border:0!important;margin-bottom:24px!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a .desc-wrap {grid-column:1/5!important;grid-row:3/7!important;align-self:start!important;max-width:420px!important;margin:0!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a .a-fade-hint {grid-column:7/13!important;grid-row:1!important;margin:0 0 18px!important;font:italic 12px "Noto Serif TC",serif!important;letter-spacing:.15em!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a #a-input {grid-column:7/13!important;grid-row:2/5!important;align-self:stretch!important;min-height:260px!important;padding:40px!important;border:1px solid rgba(122,158,159,.22)!important;background:linear-gradient(135deg,rgba(7,17,20,.38),rgba(7,17,20,.08))!important;box-shadow:inset 0 -1px rgba(122,158,159,.32),0 40px 100px rgba(0,0,0,.18)!important;backdrop-filter:blur(2px)}
```

## 06-concept-and-art-overrides.css 

```css
#room-a #a-char {grid-column:12!important;grid-row:4!important;align-self:end!important;justify-self:end!important;margin:0 16px 14px 0!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a .a-ritual-actions {grid-column:7/13!important;grid-row:5!important;width:100%!important;max-width:none!important;margin:16px 0 0!important;padding-bottom:32px!important;border-bottom:1px solid rgba(122,158,159,.16)!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a .a-ritual-actions #a-timer-select {background:transparent!important;border:0!important;border-bottom:1px solid rgba(122,158,159,.32)!important;border-radius:0!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a .a-ritual-actions #gravity-btn {width:auto!important;flex:1 1 210px!important;margin-top:8px!important;opacity:.55!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a .a-ritual-actions #blow-btn {width:auto!important;flex:1 1 210px!important;margin-top:8px!important;opacity:.55!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a .a-collective-count {grid-column:7/13!important;grid-row:6!important;width:100%!important;max-width:none!important;margin:22px 0 0!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a .a-release-witness {grid-column:7/13!important;grid-row:7!important;width:100%!important;margin:26px 0 0!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a .a-note {grid-column:7/13!important;grid-row:8!important;margin:18px 0 0!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a #a-feed-wrapper {grid-column:1/13!important;grid-row:9!important;width:min(100%,1040px)!important;margin:112px auto 0!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a .a-warning-mask {max-width:none!important;width:100%!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a .a-feed {max-width:none!important;width:100%!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a .a-warning-mask {padding:64px!important;background:rgba(4,11,13,.62)!important;border:1px solid rgba(122,158,159,.16)!important;border-radius:0!important;box-shadow:none!important}
```

## 06-concept-and-art-overrides.css 

```css
#room-a .crisis-support {grid-column:1/13!important;grid-row:10!important;margin-top:72px!important}
```

## 06-concept-and-art-overrides.css  @media (max-width:900px)

```css
#room-a {overflow:visible!important}
```

## 06-concept-and-art-overrides.css  @media (max-width:900px)

```css
#room-a .room-content {display:block!important;padding:112px 24px 80px!important}
```

## 06-concept-and-art-overrides.css  @media (max-width:900px)

```css
#room-a #a-input {min-height:220px!important;margin-top:44px!important;padding:28px 20px!important}
```

## 06-concept-and-art-overrides.css  @media (max-width:900px)

```css
#room-a #a-char {margin-top:-26px!important;margin-right:12px!important}
```

## 06-concept-and-art-overrides.css  @media (max-width:900px)

```css
#room-a .a-ritual-actions {margin-top:28px!important}
```

## 06-concept-and-art-overrides.css  @media (max-width:900px)

```css
#room-a #a-feed-wrapper {margin-top:88px!important}
```

## 07-responsive-and-layout.css  @media (max-width:900px)

```css
#room-a {height:auto!important;min-height:var(--empath-vh)!important}
```

## 07-responsive-and-layout.css  @media (max-width:900px)

```css
#room-a .room-content {height:auto!important;min-height:var(--empath-vh)!important;padding-top:calc(104px + var(--empath-safe-top))!important;padding-left:max(20px,var(--empath-safe-left))!important;padding-right:max(20px,var(--empath-safe-right))!important;padding-bottom:calc(80px + var(--empath-safe-bottom))!important}
```

## 07-responsive-and-layout.css  @media (max-width:900px)

```css
#room-a #a-feed-wrapper {width:100%!important;max-width:100%!important}
```

## 07-responsive-and-layout.css  @media (max-width:900px)

```css
#room-a .a-warning-mask {width:100%!important;max-width:100%!important}
```

## 07-responsive-and-layout.css  @media (max-width:900px)

```css
#room-a .a-feed {width:100%!important;max-width:100%!important}
```

## 07-responsive-and-layout.css  @media (max-width:900px)

```css
#room-a .a-warning-mask {height:auto!important;min-height:0!important}
```

## 07-responsive-and-layout.css  @media (max-width:900px)

```css
#room-a .a-ritual-actions>* {width:100%!important}
```

## 07-responsive-and-layout.css  @media (max-width:480px)

```css
#room-a .a-warning-mask {padding:32px 18px!important}
```

## 07-responsive-and-layout.css 

```css
.sand-msg {line-height: 1.9 !important;}
```

## 07-responsive-and-layout.css 

```css
#room-a .sand-msg {text-wrap: pretty;}
```

## 07-responsive-and-layout.css  @media (max-width: 900px)

```css
#room-a .room-content {padding: 104px var(--empath-mobile-gutter) 76px !important;}
```

## 07-responsive-and-layout.css  @media (max-width: 900px)

```css
#room-a #a-input {margin-top: 34px !important;}
```

## 07-responsive-and-layout.css  @media (max-width: 900px)

```css
#room-a #a-feed-wrapper {margin-top: 64px !important;}
```

## 07-responsive-and-layout.css  @media (max-width: 900px)

```css
#room-a .a-warning-mask {padding: 30px 20px !important;}
```

## 08-room-and-community-refinements.css 

```css
.a-collective-count {max-width: 620px;
  margin: 22px 0 0;
  padding: 16px 18px;
  border-left: 1px solid rgba(122,158,159,.5);
  background: linear-gradient(90deg, rgba(122,158,159,.07), transparent);
  color: rgba(220,235,233,.58);
  font: 12px/1.9 "Noto Serif TC", serif;
  transition: color .45s ease, background .45s ease;}
```

## 08-room-and-community-refinements.css 

```css
.a-collective-count.is-new-release {color: rgba(225,244,241,.9);
  background: linear-gradient(90deg, rgba(122,158,159,.14), transparent);}
```

## 08-room-and-community-refinements.css 

```css
.a-weight-kind {flex: 1 0 100%;
  min-width: 0;
  margin: 0 0 12px;
  padding: 0 0 22px;
  border: 0;
  border-bottom: 1px solid rgba(122,158,159,.12);}
```

## 08-room-and-community-refinements.css 

```css
.a-weight-kind legend {margin: 0 0 13px;
  color: rgba(220,235,233,.62);
  font: 12px/1.7 "Noto Serif TC",serif;
  letter-spacing: .1em;}
```

## 08-room-and-community-refinements.css 

```css
.a-weight-options {display: grid;
  grid-template-columns: repeat(5,minmax(0,1fr));
  gap: 8px;}
```

## 08-room-and-community-refinements.css 

```css
.a-weight-options label {min-width: 0; cursor: pointer;}
```

## 08-room-and-community-refinements.css 

```css
.a-weight-options input {position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;}
```

## 08-room-and-community-refinements.css 

```css
.a-weight-options span {min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 10px;
  border: 1px solid rgba(122,158,159,.2);
  border-radius: 999px;
  background: rgba(122,158,159,.025);
  color: rgba(220,235,233,.48);
  font: 11px/1.35 "Noto Serif TC",serif;
  letter-spacing: .06em;
  text-align: center;
  transition: border-color .25s ease,background .25s ease,color .25s ease;}
```

## 08-room-and-community-refinements.css 

```css
.a-weight-options label:hover span {border-color: rgba(122,158,159,.68);
  color: rgba(235,246,244,.88);
  outline: 2px solid rgba(201,168,76,.4);
  outline-offset: 2px;}
```

## 08-room-and-community-refinements.css 

```css
.a-weight-options input:focus-visible + span {border-color: rgba(122,158,159,.68);
  color: rgba(235,246,244,.88);
  outline: 2px solid rgba(201,168,76,.4);
  outline-offset: 2px;}
```

## 08-room-and-community-refinements.css 

```css
.a-weight-options input:checked + span {border-color: rgba(154,194,191,.72);
  background: rgba(122,158,159,.14);
  color: #e6f2f0;
  box-shadow: inset 0 0 18px rgba(122,158,159,.08);}
```

## 08-room-and-community-refinements.css 

```css
#a-weight-privacy {margin: 11px 0 0;
  color: rgba(220,235,233,.3);
  font-size: 10px;
  line-height: 1.7;
  letter-spacing: .045em;}
```

## 08-room-and-community-refinements.css 

```css
.a-release-witness {padding: clamp(24px,4vw,38px);
  border: 1px solid rgba(122,158,159,.25);
  border-radius: 2px 22px 2px 22px;
  background: radial-gradient(circle at 90% 10%,rgba(122,158,159,.12),transparent 42%),rgba(4,12,15,.58);
  box-shadow: 0 22px 60px rgba(0,0,0,.18);
  opacity: 0;
  transform: translateY(12px);
  transition: opacity .7s ease,transform .7s cubic-bezier(.23,1,.32,1);}
```

## 08-room-and-community-refinements.css 

```css
.a-release-witness[hidden] {display: none!important;}
```

## 08-room-and-community-refinements.css 

```css
.a-release-witness.is-visible {opacity: 1; transform: none;}
```

## 08-room-and-community-refinements.css 

```css
.a-release-witness-kicker {margin: 0 0 12px;
  color: rgba(154,194,191,.54);
  font: 9px/1.4 "Noto Sans TC",sans-serif;
  letter-spacing: .28em;}
```

## 08-room-and-community-refinements.css 

```css
.a-release-witness h2 {margin: 0 0 15px;
  color: rgba(235,246,244,.94);
  font: 400 clamp(23px,3.2vw,34px)/1.35 "Noto Serif TC",serif;
  letter-spacing: .1em;}
```

## 08-room-and-community-refinements.css 

```css
.a-release-witness-boundary {margin: 18px 0 0;
  padding-top: 15px;
  border-top: 1px solid rgba(122,158,159,.14);
  color: rgba(220,235,233,.32);
  font-size: 10px;
  line-height: 1.75;
  letter-spacing: .045em;}
```

## 08-room-and-community-refinements.css  @media (max-width: 620px)

```css
.a-weight-options {grid-template-columns: repeat(2,minmax(0,1fr));}
```

## 08-room-and-community-refinements.css  @media (max-width: 620px)

```css
.a-weight-options label:last-child {grid-column: 1 / -1;}
```

## 08-room-and-community-refinements.css  @media (max-width: 620px)

```css
.a-release-witness {padding: 25px 20px;}
```

## 08-room-and-community-refinements.css  @media (prefers-reduced-motion: reduce)

```css
.a-weight-options span {transition: none;}
```

## 08-room-and-community-refinements.css  @media (prefers-reduced-motion: reduce)

```css
.a-release-witness {transition: none;}
```


## 08-room-and-community-refinements.css — witness copy

```css
#a-release-witness-copy {
  margin: 0;
  color: rgba(220,235,233,.68);
  font: 13px/1.95 'Noto Serif TC',serif;
  letter-spacing: .055em;
}
```
