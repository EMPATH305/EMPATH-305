# H calendar and long-term tools: original CSS inventory

Baseline 10ff7d2211f97ca4c7d4a80465763c5f5a02aabb. Shared selectors are scoped away from the selected surfaces; unrelated rooms keep their declarations.

## styles/02-room-foundations.css:190

```css
.weather-badge-wrap {
  display: flex; justify-content: center; margin-bottom: 24px;
}
```

## styles/02-room-foundations.css:193

```css
.weather-badge {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 8px 20px; background: rgba(0,0,0,0.4);
  border: 1px solid rgba(255,255,255,0.18); border-radius: 20px;
  font-size: 13px; color: var(--dawn); letter-spacing: 2px;
  backdrop-filter: blur(10px); box-shadow: 0 4px 20px rgba(0,0,0,0.4);
  transition: all 0.6s ease;
}
```

## styles/02-room-foundations.css:201

```css
.weather-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: var(--gold); box-shadow: 0 0 12px var(--gold);
  animation: pulse-spark 3s ease-in-out infinite;
}
```

## styles/02-room-foundations.css:210

```css
.h-journey{max-width:740px;}
```

## styles/02-room-foundations.css:211

```css
.journey-summary, .global-summary{ display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:16px;margin-bottom:40px; }
```

## styles/02-room-foundations.css:212

```css
.j-card, .g-card{ background:rgba(0,0,0,.35);padding:28px 16px;text-align:center;border-top:2px solid; border-radius: 0 0 6px 6px; transition:all .3s;cursor:default; box-shadow: 0 6px 15px rgba(0,0,0,0.4);}
```

## styles/02-room-foundations.css:213

```css
.j-card:hover, .g-card:hover{background:rgba(255,255,255,.06); transform: translateY(-3px); box-shadow: 0 8px 25px rgba(0,0,0,0.5);}
```

## styles/02-room-foundations.css:214

```css
.j-card:nth-child(1){border-top-color:var(--e);}
```

## styles/02-room-foundations.css:214

```css
.j-card:nth-child(2){border-top-color:var(--m);}
```

## styles/02-room-foundations.css:215

```css
.j-card:nth-child(3){border-top-color:var(--p);}
```

## styles/02-room-foundations.css:215

```css
.j-card:nth-child(4){border-top-color:var(--a);}
```

## styles/02-room-foundations.css:216

```css
.j-card:nth-child(5){border-top-color:var(--t);}
```

## styles/02-room-foundations.css:217

```css
.g-card{ background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.2);border-top:2px solid var(--gold); }
```

## styles/02-room-foundations.css:218

```css
.g-card:hover{background:rgba(201,168,76,0.12);border-color:rgba(201,168,76,0.4);}
```

## styles/02-room-foundations.css:219

```css
.g-card.visitor-card { border-top-color: var(--white); background: rgba(255,255,255,0.05); }
```

## styles/02-room-foundations.css:221

```css
.j-num, .g-num{ font-family:'Noto Serif TC',serif;font-size:40px;font-weight:700;color:var(--white);line-height:1;margin-bottom:10px; }
```

## styles/02-room-foundations.css:222

```css
.g-num{color:var(--gold);}
```

## styles/02-room-foundations.css:222

```css
.g-card.visitor-card .g-num { color: var(--white); }
```

## styles/02-room-foundations.css:223

```css
.j-label, .g-label{font-size:12px;color:var(--muted);letter-spacing:2px; font-weight:bold;}
```

## styles/02-room-foundations.css:224

```css
.j-letter, .g-letter{ display:block;font-family:'Cormorant Garamond',serif;font-size:14px;font-weight:600;margin-bottom:8px;letter-spacing:1px; }
```

## styles/02-room-foundations.css:225

```css
.j-card:nth-child(1) .j-letter{color:var(--e);}
```

## styles/02-room-foundations.css:225

```css
.j-card:nth-child(2) .j-letter{color:var(--m);}
```

## styles/02-room-foundations.css:226

```css
.j-card:nth-child(3) .j-letter{color:var(--p);}
```

## styles/02-room-foundations.css:226

```css
.j-card:nth-child(4) .j-letter{color:var(--a);}
```

## styles/02-room-foundations.css:227

```css
.j-card:nth-child(5) .j-letter{color:var(--t);}
```

## styles/02-room-foundations.css:228

```css
.g-letter{color:var(--gold);}
```

## styles/02-room-foundations.css:228

```css
.g-card.visitor-card .g-letter { color: var(--white); }
```

## styles/02-room-foundations.css:230

```css
.sync-box { background: rgba(0,0,0,.4); border: 1px solid rgba(255,255,255,.2); padding: 32px; max-width: 640px; margin: 48px 0; border-radius: 8px; box-shadow: 0 8px 25px rgba(0,0,0,0.4); }
```

## styles/02-room-foundations.css:231

```css
.sync-title { font-family:'Noto Serif TC',serif; font-size: 14px; letter-spacing: 3px; color: var(--gold); margin-bottom: 16px; font-weight: 700; }
```

## styles/02-room-foundations.css:232

```css
.sync-actions { display: flex; gap: 16px; flex-wrap: wrap; align-items: center; margin-top: 20px; }
```

## styles/02-room-foundations.css:233

```css
.sync-input { background: rgba(0,0,0,.6); border: 1px solid rgba(255,255,255,.35); color: var(--white); padding: 12px 16px; font-size: 14px; outline: none; letter-spacing: 2px; border-radius: 4px; transition: border-color 0.3s; }
```

## styles/02-room-foundations.css:234

```css
.sync-input:focus { border-color: var(--gold); box-shadow: 0 0 12px rgba(201,168,76,0.3);}
```

## styles/02-room-foundations.css:235

```css
.sync-btn-small { background: rgba(255,255,255,0.05); border: 1px solid var(--muted); color: var(--muted); padding: 12px 24px; font-size: 13px; letter-spacing: 2px; cursor: pointer; transition: all .3s; font-family:'Noto Serif TC',serif; border-radius: 4px; font-weight:bold; }
```

## styles/02-room-foundations.css:236

```css
.sync-btn-small:hover { border-color: var(--white); color: var(--white); background: rgba(255,255,255,0.1); box-shadow: 0 4px 12px rgba(0,0,0,0.4);}
```

## styles/02-room-foundations.css:237

```css
.key-display { font-family: monospace; font-size: 16px; color: var(--white); letter-spacing: 3px; background: rgba(201,168,76,0.2); border: 1px dashed rgba(201,168,76,0.6); padding: 10px 20px; margin-right: 10px; font-weight: bold; border-radius: 4px;}
```

## styles/02-room-foundations.css:239

```css
.home-quote{ background:rgba(0,0,0,.4);padding:40px 48px;border-left:2px solid rgba(242,232,217,.4);margin:48px 0 36px; border-radius: 0 8px 8px 0; box-shadow: 0 6px 20px rgba(0,0,0,0.3);}
```

## styles/02-room-foundations.css:240

```css
.home-quote p{ font-family:'Cormorant Garamond',serif;font-style:italic;font-size:20px;color:var(--dawn);line-height:2.2; }
```

## styles/02-room-foundations.css:241

```css
.h-timeline{max-width:640px;margin-bottom:48px;}
```

## styles/02-room-foundations.css:242

```css
.h-timeline-title{ font-size:13px;letter-spacing:3px;color:var(--muted);margin-bottom:24px; font-weight: bold; }
```

## styles/02-room-foundations.css:243

```css
.h-events{display:flex;flex-direction:column;gap:0;}
```

## styles/02-room-foundations.css:244

```css
.h-event{ display:flex;gap:24px;padding:20px 0;border-left:1px solid rgba(255,255,255,.2); padding-left:28px;position:relative;font-size:14px;line-height:1.9;color:var(--fog);animation:fadeSlideIn .5s ease; }
```

## styles/02-room-foundations.css:245

```css
.h-event::before{ content:'';position:absolute;left:-6px;top:26px;width:11px;height:11px;border-radius:50%; border:1px solid rgba(255,255,255,.5);background:var(--bg); box-shadow: 0 0 10px rgba(0,0,0,0.7); }
```

## styles/02-room-foundations.css:246

```css
.h-event.e-event::before{border-color:var(--e);background:rgba(123,143,161,.6);}
```

## styles/02-room-foundations.css:246

```css
.h-event.m-event::before{border-color:var(--m);background:rgba(168,184,200,.6);}
```

## styles/02-room-foundations.css:247

```css
.h-event.p-event::before{border-color:var(--p);background:rgba(201,168,76,.6);}
```

## styles/02-room-foundations.css:247

```css
.h-event.a-event::before{border-color:var(--a);background:rgba(122,158,159,.6);}
```

## styles/02-room-foundations.css:248

```css
.h-event.t-event::before{border-color:var(--t);background:rgba(232,168,124,.6);}
```

## styles/02-room-foundations.css:249

```css
.h-event-label{ font-size:11px;letter-spacing:2px;margin-bottom:6px; font-weight: bold;}
```

## styles/02-room-foundations.css:250

```css
.h-event.e-event .h-event-label{color:var(--e);}
```

## styles/02-room-foundations.css:250

```css
.h-event.m-event .h-event-label{color:var(--m);}
```

## styles/02-room-foundations.css:250

```css
.h-event.p-event .h-event-label{color:var(--p);}
```

## styles/02-room-foundations.css:250

```css
.h-event.a-event .h-event-label{color:var(--a);}
```

## styles/02-room-foundations.css:250

```css
.h-event.t-event .h-event-label{color:var(--t);}
```

## styles/02-room-foundations.css:251

```css
.h-event-text{font-size:15px;color:var(--fog);line-height:1.9;}
```

## styles/02-room-foundations.css:251

```css
.h-event-time{font-size:11px;color:rgba(255,255,255,.4);margin-top:8px; font-weight:bold;}
```

## styles/02-room-foundations.css:253

```css
.lighthouse{ text-align:center;padding:48px 24px;border:1px solid rgba(242,232,217,.3);max-width:540px; background: rgba(0,0,0,0.4); border-radius: 8px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); margin-top: 32px;}
```

## styles/02-room-foundations.css:254

```css
.lighthouse-flame{ font-size:52px;margin-bottom:16px;animation:flicker 3s ease-in-out infinite;display:block; text-shadow: 0 0 30px rgba(255,200,100,0.6); }
```

## styles/02-room-foundations.css:256

```css
.lighthouse p{ font-family:'Cormorant Garamond',serif;font-style:italic;font-size:18px;color:var(--dawn);line-height:2.2; }
```

## styles/02-room-foundations.css:258

```css
.lighthouse-flame { cursor: pointer; transition: transform 0.4s ease-in-out; }
```

## styles/02-room-foundations.css:259

```css
.lighthouse-flame:hover { transform: scale(1.3) !important; text-shadow: 0 0 50px rgba(255,200,100,0.9); }
```

## styles/02-room-foundations.css:280

```css
.share-action-box { display:flex; flex-wrap:wrap; gap:20px; margin-top: 56px; }
```

## styles/02-room-foundations.css:281

```css
.action-btn { display: inline-flex; align-items: center; justify-content: center; gap: 12px; padding: 20px 32px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.3); color: var(--white); font-family: 'Noto Serif TC', serif; font-size: 16px; font-weight: bold; letter-spacing: 2px; cursor: pointer; transition: all 0.3s; border-radius: 6px; flex: 1; min-width: 260px; box-shadow: 0 6px 20px rgba(0,0,0,0.3); }
```

## styles/02-room-foundations.css:282

```css
.action-btn:hover { background: rgba(255,255,255,0.12); border-color: var(--gold); color: var(--gold); transform: translateY(-2px); box-shadow: 0 10px 25px rgba(201,168,76,0.3); }
```

## styles/03-effects-and-accessibility.css:122

```css
.send-btn:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.action-btn { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.4); box-shadow: 0 4px 12px rgba(0,0,0,0.4); }
```

## styles/03-effects-and-accessibility.css:126

```css
.send-btn:active:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.action-btn:active,
.shard:active,
.nav-letter:active:not(:where(.home-surface, .home-surface *)) { transform: scale(0.95) !important; background: rgba(255,255,255,0.15) !important; box-shadow: none !important; transition: all 0.1s !important; }
```

## styles/03-effects-and-accessibility.css:193

```css
body.anniversary-mode #room-h .g-num {
    color: #fff !important;
    text-shadow: 0 0 20px rgba(255, 255, 255, 0.8) !important;
}
```

## styles/03-effects-and-accessibility.css:239

```css
.input-area:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.sync-input {
        background: transparent !important;
        border: none !important;
        border-bottom: 1px solid rgba(255,255,255,0.35) !important;
        box-shadow: none !important;
        border-radius: 0 !important;
    }
```

## styles/03-effects-and-accessibility.css:247

```css
.input-area:focus:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.sync-input:focus {
        border-bottom-color: var(--gold) !important;
        background: rgba(255,255,255,0.02) !important;
    }
```

## styles/03-effects-and-accessibility.css:257

```css
.send-btn:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.action-btn { padding: 16px 32px; }
```

## styles/03-effects-and-accessibility.css:262

```css
.j-card, .g-card { padding: 24px 16px; }
```

## styles/03-effects-and-accessibility.css:263

```css
.home-quote { padding: 48px; }
```

## styles/03-effects-and-accessibility.css:266

```css
.sync-input {
    background: transparent; border: none; border-bottom: 1px solid rgba(255,255,255,0.35);
    color: var(--white); padding: 8px 16px; font-size: 14px; outline: none; letter-spacing: 2px;
    border-radius: 0; transition: border-color 0.3s;
}
```

## styles/03-effects-and-accessibility.css:271

```css
.sync-input:focus {
    border-color: var(--gold); box-shadow: 0 8px 15px -8px rgba(201,168,76,0.15);
}
```

## styles/04-page-and-art-direction.css:95

```css
textarea:focus-visible:not(:where(.reading-room, .reading-surface, .reading-surface *)),
input:focus-visible { outline: none !important; }
```

## styles/04-page-and-art-direction.css:321

```css
.e-msg,.sand-msg,.warmth-item,.shard,.j-card,.g-card,.t-send-panel,.sync-panel{
  border-color:rgba(255,255,255,.085)!important;
  background:linear-gradient(145deg,rgba(255,255,255,.042),rgba(255,255,255,.014))!important;
  box-shadow:0 16px 45px rgba(0,0,0,.16),inset 0 1px rgba(255,255,255,.024);
  backdrop-filter:blur(8px);
  transition:transform .45s cubic-bezier(.2,.8,.2,1),border-color .45s ease,box-shadow .45s ease,background .45s ease;
}
```

## styles/04-page-and-art-direction.css:328

```css
.e-msg:hover,.sand-msg:hover,.warmth-item:hover,.shard:hover,.j-card:hover,.g-card:hover{
  transform:translateY(-3px);
  border-color:rgba(var(--room-accent),.32)!important;
  box-shadow:0 24px 58px rgba(0,0,0,.25),0 0 28px rgba(var(--room-accent),.045);
}
```

## styles/05-editorial-and-microdetails.css:44

```css
.e-msg,
.shard,
.sand-msg,
.warmth-item,
.j-card,
.g-card {
    padding: 24px !important;
}
```

## styles/05-editorial-and-microdetails.css:90

```css
.e-msg-time,
.shard-healed-tag,
.sand-timer-label,
.sand-time-left,
.j-label,
.g-label,
.char-count,
[id$="-char"]:not(:where(.reading-room, .reading-surface, .reading-surface *)) {
    font-family: 'Cormorant Garamond', 'Noto Sans TC', sans-serif !important;
    font-size: 11px !important;
    font-weight: 400 !important;
    line-height: 1.5 !important;
    letter-spacing: 0.16em !important;
    color: rgba(232,230,225,0.38) !important;
}
```

## styles/05-editorial-and-microdetails.css:105

```css
.p-step-label,
.h-timeline-title,
.t-panel-title,
.sync-title {
    font-size: 13px !important;
    font-weight: 500 !important;
    line-height: 1.6 !important;
    letter-spacing: 0.22em !important;
}
```

## styles/05-editorial-and-microdetails.css:114

```css
.send-btn:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.action-btn,
.sync-btn-small {
    font-family: 'Noto Sans TC', sans-serif !important;
    font-size: 12px !important;
    font-weight: 400 !important;
    line-height: 1 !important;
    letter-spacing: 0.2em !important;
}
```

## styles/05-editorial-and-microdetails.css:132

```css
.lang-dropdown-list:not(:where(.home-surface, .home-surface *)),
.hsp-first-visit-tooltip:not(:where(.home-surface, .home-surface *)),
.onboarding-box,
.ob-btn,
#e-draw-canvas,
.star-tooltip,
.a-warning-mask,
.t-panel,
.t-send-panel,
.j-card,
.g-card,
.sync-box,
.lighthouse,
.action-btn,
.wrapped-card,
.close-modal-btn,
.toast {
    border-radius: 2px !important;
}
```

## styles/05-editorial-and-microdetails.css:151

```css
.e-msg,
.shard,
.sand-msg,
.warmth-item,
.home-quote {
    border-radius: 0 !important;
}
```

## styles/05-editorial-and-microdetails.css:167

```css
.t-panel,
.t-send-panel,
.sync-box,
.onboarding-box,
.wrapped-card {
    border: 1px solid rgba(232,230,225,0.08) !important;
    background: rgba(255,255,255,0.015) !important;
    box-shadow: none !important;
}
```

## styles/05-editorial-and-microdetails.css:176

```css
.input-area:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.sync-input,
textarea:not(:where(.reading-room, .reading-surface, .reading-surface *)) {
    border: none !important;
    border-bottom: 1px solid rgba(232,230,225,0.14) !important;
    border-radius: 0 !important;
    box-shadow: none !important;
}
```

## styles/05-editorial-and-microdetails.css:186

```css
.send-btn:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.action-btn,
.ob-btn,
.sync-btn-small,
.e-mode-btn,
.e-tool-btn,
.echo-btn,
.func-btn:not(:where(.home-surface, .home-surface *)) {
    transition:
        color 320ms ease,
        background-color 320ms ease,
        border-color 320ms ease,
        opacity 320ms ease,
        transform 320ms cubic-bezier(.22,.61,.36,1) !important;
}
```

## styles/05-editorial-and-microdetails.css:201

```css
.e-msg,
.shard,
.sand-msg,
.warmth-item,
.j-card,
.g-card {
    transition:
        border-color 400ms ease,
        background-color 400ms ease,
        opacity 400ms ease,
        transform 400ms cubic-bezier(.22,.61,.36,1) !important;
}
```

## styles/05-editorial-and-microdetails.css:213

```css
.e-msg:hover,
.shard:hover,
.sand-msg:hover,
.warmth-item:hover,
.j-card:hover,
.g-card:hover {
    transform: translateY(-1px) !important;
    border-color: rgba(var(--room-accent),0.48) !important;
    background: rgba(var(--room-accent),0.025) !important;
    box-shadow: none !important;
}
```

## styles/05-editorial-and-microdetails.css:224

```css
.send-btn:hover:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.action-btn:hover {
    transform: translateY(-1px) !important;
    box-shadow: 0 8px 32px rgba(0,0,0,0.18) !important;
}
```

## styles/05-editorial-and-microdetails.css:265

```css
#room-h .h-journey {
    margin-top: 80px !important;
}
```

## styles/05-editorial-and-microdetails.css:268

```css
#room-h .h-timeline-title {
    margin-top: 96px !important;
    margin-bottom: 32px !important;
}
```

## styles/05-editorial-and-microdetails.css:272

```css
#room-h .h-timeline-title:first-child {
    margin-top: 0 !important;
}
```

## styles/05-editorial-and-microdetails.css:275

```css
#room-h .global-summary,
#room-h .journey-summary {
    gap: 24px !important;
    margin-bottom: 96px !important;
}
```

## styles/05-editorial-and-microdetails.css:280

```css
#room-h .sync-box {
    margin: 96px 0 !important;
    padding: 40px !important;
}
```

## styles/05-editorial-and-microdetails.css:284

```css
#room-h .sync-actions {
    gap: 16px !important;
    margin-top: 32px !important;
}
```

## styles/05-editorial-and-microdetails.css:288

```css
#room-h .h-timeline {
    margin-top: 96px !important;
}
```

## styles/05-editorial-and-microdetails.css:303

```css
#room-h .global-summary,
    #room-h .journey-summary {
        gap: 16px !important;
        margin-bottom: 64px !important;
    }
```

## styles/05-editorial-and-microdetails.css:308

```css
#room-h .sync-box {
        margin: 64px 0 !important;
        padding: 24px !important;
    }
```

## styles/05-editorial-and-microdetails.css:312

```css
#room-h .sync-actions {
        align-items: stretch !important;
        flex-direction: column !important;
    }
```

## styles/05-editorial-and-microdetails.css:316

```css
#room-h .sync-input,
    #room-h .sync-btn-small {
        width: 100% !important;
    }
```

## styles/05-editorial-and-microdetails.css:336

```css
#room-h .global-summary,
    #room-h .journey-summary {
        grid-template-columns: repeat(5, minmax(0, 1fr)) !important;
        max-width: 1040px !important;
    }
```

## styles/05-editorial-and-microdetails.css:343

```css
#room-h .global-summary,
    #room-h .journey-summary {
        grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    }
```

## styles/05-editorial-and-microdetails.css:349

```css
#room-h .global-summary,
    #room-h .journey-summary {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    }
```

## styles/06-concept-and-art-overrides.css:177

```css
.global-summary {
    align-items:stretch !important;
    grid-auto-rows:1fr !important;
}
```

## styles/06-concept-and-art-overrides.css:181

```css
.global-summary .g-card {
    display:grid !important;
    grid-template-rows:20px 56px minmax(40px,auto) !important;
    align-items:center !important;
    justify-items:center !important;
    align-content:center !important;
    min-width:0 !important;
    padding:24px 14px !important;
}
```

## styles/06-concept-and-art-overrides.css:190

```css
.global-summary .g-letter {
    display:flex !important;
    align-items:center !important;
    justify-content:center !important;
    width:100% !important;
    height:20px !important;
    margin:0 !important;
    line-height:1 !important;
}
```

## styles/06-concept-and-art-overrides.css:199

```css
.global-summary .g-num,
.global-summary .g-num.lux-counter {
    display:flex !important;
    align-items:center !important;
    justify-content:center !important;
    width:100% !important;
    min-width:0 !important;
    height:56px !important;
    min-height:56px !important;
    margin:0 !important;
    padding:0 !important;
    line-height:1 !important;
    text-align:center !important;
    font-variant-numeric:tabular-nums lining-nums !important;
    transform-origin:50% 50% !important;
}
```

## styles/06-concept-and-art-overrides.css:215

```css
.global-summary .g-label {
    display:flex !important;
    align-items:center !important;
    justify-content:center !important;
    width:100% !important;
    min-height:40px !important;
    margin:0 !important;
    line-height:1.65 !important;
    text-align:center !important;
    text-wrap:balance !important;
}
```

## styles/06-concept-and-art-overrides.css:227

```css
.global-summary .g-card {
        grid-template-rows:18px 50px minmax(36px,auto) !important;
        padding:22px 12px !important;
    }
```

## styles/06-concept-and-art-overrides.css:231

```css
.global-summary .g-num,
    .global-summary .g-num.lux-counter {
        height:50px !important;
        min-height:50px !important;
        font-size:clamp(32px,10vw,40px) !important;
    }
```

## styles/06-concept-and-art-overrides.css:372

```css
#room-h .h-journey {
  max-width: 960px !important;
}
```

## styles/06-concept-and-art-overrides.css:387

```css
#room-h #g-summary .visitor-card .g-num {
  height: auto !important;
  min-height: 70px !important;
  font: 300 clamp(56px,8vw,88px)/1 'Cormorant Garamond',serif !important;
}
```

## styles/06-concept-and-art-overrides.css:456

```css
#room-h #g-summary .visitor-card .g-letter {
  width: 100% !important;
  height: 24px !important;
  margin: 0 !important;
  line-height: 24px !important;
}
```

## styles/06-concept-and-art-overrides.css:462

```css
#room-h #g-summary .visitor-card .g-num,
#room-h #g-summary .visitor-card .g-num.lux-counter {
  width: 100% !important;
  height: auto !important;
  min-height: 88px !important;
  margin: 0 !important;
  padding: 0 12px !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  line-height: 1 !important;
  position: relative !important;
  z-index: 1 !important;
}
```

## styles/06-concept-and-art-overrides.css:476

```css
#room-h #g-summary .visitor-card .g-label {
  width: 100% !important;
  min-height: 44px !important;
  margin: 0 !important;
  padding-top: 8px !important;
  display: flex !important;
  align-items: flex-start !important;
  justify-content: center !important;
  line-height: 1.8 !important;
  position: relative !important;
  z-index: 2 !important;
}
```

## styles/06-concept-and-art-overrides.css:493

```css
#room-h #g-summary .visitor-card .g-num,
  #room-h #g-summary .visitor-card .g-num.lux-counter {
    min-height: 72px !important;
    font-size: clamp(48px,16vw,68px) !important;
  }
```

## styles/06-concept-and-art-overrides.css:621

```css
#room-h .h-journey{width:min(100%,1040px)!important;max-width:1040px!important;margin:0 auto!important;text-align:left!important}
```

## styles/06-concept-and-art-overrides.css:622

```css
#room-h .h-journey>.h-timeline-title:first-child{text-align:center!important;margin-bottom:32px!important}
```

## styles/06-concept-and-art-overrides.css:623

```css
#room-h .weather-badge-wrap{opacity:.58!important}
```

## styles/06-concept-and-art-overrides.css:626

```css
#room-h #g-summary .visitor-card .g-num{font-size:clamp(72px,10vw,116px)!important;min-height:116px!important}
```

## styles/06-concept-and-art-overrides.css:628

```css
#room-h .home-quote{margin:104px auto 72px!important;padding:56px 24px!important;max-width:760px!important;text-align:center!important;border:0!important;border-top:1px solid rgba(242,232,217,.16)!important;border-bottom:1px solid rgba(242,232,217,.08)!important;background:transparent!important;box-shadow:none!important}
```

## styles/06-concept-and-art-overrides.css:629

```css
#room-h .lighthouse{margin:80px auto!important;border:0!important;background:transparent!important;box-shadow:none!important}
```

## styles/06-concept-and-art-overrides.css:630

```css
#room-h .share-action-box{justify-content:center!important}
```

## styles/06-concept-and-art-overrides.css:660

```css
.room .room-letter:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.scroll-hint,
.behance-float,
.warmth-pulse,
.echo-heart,
.lighthouse-flame,
.presence-spark.show,
.lux-input-spark::after {animation-play-state:paused!important}
```

## styles/06-concept-and-art-overrides.css:668

```css
body.empath-motion-idle #room-e .room-letter,
body.empath-motion-idle #room-p .room-letter,
body.empath-motion-idle #room-t .warmth-item:first-child .warmth-pulse,
body.empath-motion-idle #room-h .lighthouse-flame{animation-play-state:running!important}
```

## styles/06-concept-and-art-overrides.css:681

```css
.h-return-memory{
  min-height:18px!important;margin:0 0 16px!important;color:rgba(232,230,225,.3)!important;
  font:400 11px/1.8 'Noto Sans TC',sans-serif!important;letter-spacing:3px!important;
  opacity:0!important;transform:translateY(5px)!important;pointer-events:none!important;
  transition:opacity 900ms ease,transform 900ms cubic-bezier(.23,1,.32,1)!important;
}
```

## styles/06-concept-and-art-overrides.css:687

```css
.h-return-memory.is-visible{opacity:1!important;transform:none!important}
```

## styles/06-concept-and-art-overrides.css:688

```css
.h-return-memory.is-fading{opacity:0!important;transform:translateY(-4px)!important}
```

## styles/06-concept-and-art-overrides.css:696

```css
#room-h>.room-tag:not(:where(.reading-room, .reading-surface, .reading-surface *)),
#room-h>.room-title-wrap:not(:where(.reading-room, .reading-surface, .reading-surface *)),
#room-h>.desc-wrap:not(:where(.reading-room, .reading-surface, .reading-surface *)),
#room-h>.h-journey {position:relative!important;z-index:1!important}
```

## styles/07-responsive-and-layout.css:21

```css
.room-content:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.room>.room-content:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.step-wrapper,
.desc-wrap:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.t-layout,
.t-panel,
.t-send-panel,
.h-journey,
.sync-box,
.lighthouse,
.share-action-box {width:100%!important;max-width:100%!important;min-width:0!important}
```

## styles/07-responsive-and-layout.css:65

```css
#room-h #g-summary,#room-h .visitor-card,#room-h .h-timeline,#room-h .home-quote{width:100%!important;max-width:100%!important}
```

## styles/07-responsive-and-layout.css:66

```css
#room-h .sync-box{padding:24px 18px!important}
```

## styles/07-responsive-and-layout.css:67

```css
#room-h .sync-actions,#room-h .share-action-box{flex-wrap:wrap!important}
```

## styles/07-responsive-and-layout.css:152

```css
#room-h .h-journey.aw-stage,
#room-h .h-journey.aw-stage.aw-in {
  opacity: 1 !important;
  transform: none !important;
  filter: none !important;
  transition: none !important;
  will-change: auto !important;
}
```

## styles/07-responsive-and-layout.css:171

```css
.h-details-toggle,
#timeline-toggle-btn {
  min-height: 48px !important;
  touch-action: manipulation;
}
```

## styles/07-responsive-and-layout.css:280

```css
textarea:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.e-msg,
.sand-msg,
.warmth-item,
.shard-text,
.sync-box p {
  line-height: 1.9 !important;
}
```

## styles/07-responsive-and-layout.css:304

```css
#room-h .h-secondary-summary .g-card,
#room-h #h-summary .j-card {
  min-width: 0;
}
```

## styles/07-responsive-and-layout.css:367

```css
#room-h .h-timeline-title {
    margin-top: 64px !important;
    margin-bottom: 24px !important;
    line-height: 1.7 !important;
    letter-spacing: .22em !important;
  }
```

## styles/07-responsive-and-layout.css:381

```css
#room-h #h-summary .j-card:last-child {
    grid-column: 1 / -1;
  }
```

## styles/07-responsive-and-layout.css:385

```css
#room-h .h-secondary-summary .g-card,
  #room-h #h-summary .j-card {
    min-height: 142px !important;
    padding: 22px 12px !important;
  }
```

## styles/07-responsive-and-layout.css:391

```css
#room-h .sync-box {
    margin: 52px 0 !important;
  }
```

## styles/07-responsive-and-layout.css:395

```css
#room-h .home-quote {
    margin: 64px auto 48px !important;
    padding: 40px 16px !important;
  }
```

## styles/07-responsive-and-layout.css:400

```css
#room-h .h-timeline {
    margin-top: 64px !important;
  }
```

## styles/07-responsive-and-layout.css:404

```css
#room-h .lighthouse {
    margin: 56px auto !important;
  }
```

## styles/07-responsive-and-layout.css:408

```css
#room-h .share-action-box {
    gap: 12px !important;
    margin-top: 40px !important;
  }
```

## styles/07-responsive-and-layout.css:424

```css
#room-h #g-summary .visitor-card .g-num,
  #room-h #g-summary .visitor-card .g-num.lux-counter {
    min-height: 84px !important;
    font-size: clamp(58px,20vw,82px) !important;
  }
```

## styles/07-responsive-and-layout.css:432

```css
#creator-btn:not(:where(.home-surface, .home-surface *)),
#fortune-spark,
#breathe-btn,
.lighthouse-flame,
.footer-privacy-btn:not(:where(.home-surface, .home-surface *)),
.hsp-tooltip-close:not(:where(.home-surface, .home-surface *)),
.lang-option:not(:where(.home-surface, .home-surface *)) {
  appearance: none;
  -webkit-appearance: none;
  font: inherit;
}
```

## styles/07-responsive-and-layout.css:444

```css
#creator-btn:not(:where(.home-surface, .home-surface *)),
#fortune-spark,
#breathe-btn,
.lighthouse-flame,
.footer-privacy-btn:not(:where(.home-surface, .home-surface *)),
.hsp-tooltip-close:not(:where(.home-surface, .home-surface *)) {
  border: 0;
  background: transparent;
  color: inherit;
}
```

## styles/07-responsive-and-layout.css:464

```css
.lighthouse-flame {
  width: auto;
  margin-inline: auto;
  padding: 4px 10px;
}
```

## styles/07-responsive-and-layout.css:504

```css
.h-long-term-head {
  margin: 16px 0 54px;
  padding-bottom: 28px;
  border-bottom: 1px solid rgba(255,255,255,.1);
}
```

## styles/07-responsive-and-layout.css:509

```css
.h-long-term-head p { margin: 0 0 14px; color: rgba(201,168,76,.55); font: 11px 'Cormorant Garamond',serif; letter-spacing: .32em; }
```

## styles/07-responsive-and-layout.css:510

```css
.h-long-term-head h3 { margin: 0 0 15px; color: rgba(242,232,217,.92); font: 400 clamp(28px,4vw,44px)/1.2 'Noto Serif TC',serif; letter-spacing: .08em; }
```

## styles/07-responsive-and-layout.css:511

```css
.h-long-term-head span { color: rgba(232,230,225,.44); font: 13px/1.9 'Noto Serif TC',serif; letter-spacing: .06em; }
```

## styles/07-responsive-and-layout.css:513

```css
#emotion-week:not(:where(.reading-room, .reading-surface, .reading-surface *)),
#emotion-year,
#h-long-term { scroll-margin-top: 110px; }
```

## styles/07-responsive-and-layout.css:519

```css
.h-long-term-head { margin-bottom: 38px; }
```

## styles/08-room-and-community-refinements.css:215

```css
.silent-invitation-kicker:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.silent-company-kicker,
.emotion-year-kicker { margin: 0 0 12px; color: rgba(201,168,76,.58); font: 10px/1.4 'Noto Sans TC',sans-serif; letter-spacing: .27em; }
```

## styles/08-room-and-community-refinements.css:272

```css
.emotion-year {
  width: min(1120px,calc(100% - 32px));
  margin: 34px auto 48px;
  padding: clamp(24px,4vw,42px);
  border: 1px solid rgba(255,255,255,.075);
  border-radius: 3px 24px 3px 24px;
  background: linear-gradient(145deg,rgba(255,255,255,.025),rgba(255,255,255,.008));
}
```

## styles/08-room-and-community-refinements.css:280

```css
.emotion-year-head { display: flex; align-items: end; justify-content: space-between; gap: 34px; }
```

## styles/08-room-and-community-refinements.css:281

```css
.emotion-year-head h3 { margin: 0; color: rgba(242,232,217,.9); font: 400 clamp(24px,3.2vw,36px)/1.3 'Noto Serif TC',serif; letter-spacing: .08em; }
```

## styles/08-room-and-community-refinements.css:282

```css
.emotion-year-head > p { max-width: 450px; margin: 0; color: rgba(232,230,225,.4); font: 12px/1.9 'Noto Serif TC',serif; }
```

## styles/08-room-and-community-refinements.css:283

```css
.emotion-year-legend { display: flex; gap: 10px; margin: 28px 0 20px; flex-wrap: wrap; }
```

## styles/08-room-and-community-refinements.css:284

```css
.emotion-year-legend span { min-width: 32px; padding: 6px 9px; border: 1px solid rgba(255,255,255,.1); border-radius: 999px; color: rgba(255,255,255,.6); font: 10px 'Noto Sans TC',sans-serif; text-align: center; }
```

## styles/08-room-and-community-refinements.css:285

```css
.emotion-year-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 18px; }
```

## styles/08-room-and-community-refinements.css:286

```css
.emotion-month { padding: 17px; border: 1px solid rgba(255,255,255,.06); border-radius: 14px 3px 14px 3px; background: rgba(0,0,0,.12); }
```

## styles/08-room-and-community-refinements.css:287

```css
.emotion-month h4 { margin: 0 0 13px; color: rgba(242,232,217,.58); font: 12px 'Noto Serif TC',serif; letter-spacing: .12em; }
```

## styles/08-room-and-community-refinements.css:288

```css
.emotion-month-weekdays,.emotion-month-days { display: grid; grid-template-columns: repeat(7,minmax(0,1fr)); gap: 4px; }
```

## styles/08-room-and-community-refinements.css:289

```css
.emotion-month-weekdays { margin-bottom: 5px; color: rgba(255,255,255,.22); font: 8px 'Noto Sans TC',sans-serif; text-align: center; }
```

## styles/08-room-and-community-refinements.css:290

```css
.emotion-date { aspect-ratio: 1; display: grid; place-items: center; border: 1px solid transparent; border-radius: 50%; color: rgba(255,255,255,.2); font: 8px 'Noto Sans TC',sans-serif; }
```

## styles/08-room-and-community-refinements.css:291

```css
.emotion-date.is-today { border-color: rgba(201,168,76,.55); color: rgba(255,255,255,.65); }
```

## styles/08-room-and-community-refinements.css:292

```css
.emotion-date.has-entry { color: #071018; box-shadow: 0 0 10px rgba(255,255,255,.08); cursor: help; }
```

## styles/08-room-and-community-refinements.css:293

```css
.emotion-date[data-room="e"],.emotion-year-legend [data-room="e"] { background: #7b8fa1; }
```

## styles/08-room-and-community-refinements.css:294

```css
.emotion-date[data-room="m"],.emotion-year-legend [data-room="m"] { background: #dce5ef; }
```

## styles/08-room-and-community-refinements.css:295

```css
.emotion-date[data-room="p"],.emotion-year-legend [data-room="p"] { background: #c9a84c; }
```

## styles/08-room-and-community-refinements.css:296

```css
.emotion-date[data-room="a"],.emotion-year-legend [data-room="a"] { background: #6f9992; }
```

## styles/08-room-and-community-refinements.css:297

```css
.emotion-date[data-room="t"],.emotion-year-legend [data-room="t"] { background: #d79067; }
```

## styles/08-room-and-community-refinements.css:298

```css
.emotion-date[data-room="h"],.emotion-year-legend [data-room="h"] { background: #b7a9c5; }
```

## styles/08-room-and-community-refinements.css:299

```css
.emotion-year-legend [data-room] { color: #071018; border-color: transparent; }
```

## styles/08-room-and-community-refinements.css:300

```css
.emotion-year-insight { margin: 24px 0 0; padding-top: 18px; border-top: 1px solid rgba(255,255,255,.07); color: rgba(232,230,225,.5); font: 13px/1.9 'Noto Serif TC',serif; }
```

## styles/08-room-and-community-refinements.css:373

```css
.emotion-year-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
```

## styles/08-room-and-community-refinements.css:377

```css
.silent-invitation:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.emotion-year-head { align-items: stretch; flex-direction: column; }
```

## styles/08-room-and-community-refinements.css:380

```css
.emotion-year-grid { grid-template-columns: 1fr; }
```

## styles/08-room-and-community-refinements.css:484

```css
#room-h .h-long-term-head h3 { line-height: 1.5 !important; }
```

## styles/08-room-and-community-refinements.css:486

```css
#room-h .emotion-year {
    width: 100%;
    max-width: 100%;
    margin: 40px auto 56px;
    padding: 28px 16px;
    box-sizing: border-box;
  }
```

## styles/08-room-and-community-refinements.css:493

```css
#room-h .emotion-year-head { flex-direction: column; align-items: stretch; gap: 18px; }
```

## styles/08-room-and-community-refinements.css:495

```css
#room-h .h-timeline-title { letter-spacing: .08em !important; overflow-wrap: anywhere; }
```

## styles/08-room-and-community-refinements.css:496

```css
#room-h .sync-actions { gap: 16px !important; }
```

## styles/08-room-and-community-refinements.css:497

```css
#room-h .sync-btn-small { min-height: 48px; white-space: normal; line-height: 1.7; }
```

