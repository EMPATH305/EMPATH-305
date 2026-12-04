# T public reading: retired rule inventory

Baseline 084a27dc0232d59d0b91cd847741fecd0b695a05. Dedicated reading/feed/panel rules are consolidated into 15-t-reading.css. HSP, reduced-motion, in-app touch and safety rules remain unchanged.

## styles/01-foundation.css:44

```css
textarea:not(:where(.reading-room, .reading-surface, .reading-surface *)),
input,
.a-feed,
.t-feed { -webkit-user-select: text; user-select: text; }
```

## styles/02-room-foundations.css:61

```css
.t-panel:not(:where(.reading-surface, .reading-surface *)) {background:rgba(0,0,0,.35);padding:32px;border:1px solid rgba(232,168,124,.3); border-radius: 8px; box-shadow: 0 6px 20px rgba(0,0,0,0.4);}
```

## styles/02-room-foundations.css:62

```css
.t-panel-title:not(:where(.reading-surface, .reading-surface *)) { font-family:'Noto Serif TC',serif;font-size:15px;font-weight:700;color:var(--white);margin-bottom:24px;letter-spacing:2px; }
```

## styles/02-room-foundations.css:63

```css
.t-feed{display:flex;flex-direction:column;gap:16px;max-height:450px;overflow-y:auto; padding-right: 12px;}
```

## styles/02-room-foundations.css:64

```css
.t-feed::-webkit-scrollbar{width:6px;}
```

## styles/02-room-foundations.css:64

```css
.t-feed::-webkit-scrollbar-thumb{background:rgba(232,168,124,.5); border-radius: 6px;}
```

## styles/02-room-foundations.css:65

```css
.warmth-item{ padding:20px 24px;background:rgba(232,168,124,.08);border-left:2px solid rgba(232,168,124,.5);border-radius:0 6px 6px 0;font-size:14px;line-height:2;color:var(--fog);position:relative;animation:fadeSlideIn .5s ease; box-shadow: 0 2px 10px rgba(0,0,0,0.2);}
```

## styles/02-room-foundations.css:66

```css
.warmth-pulse{ position:absolute;top:16px;right:16px;width:8px;height:8px;border-radius:50%;background:var(--amber);animation:heartbeat 2.5s ease-in-out infinite; box-shadow: 0 0 12px var(--amber);}
```

## styles/02-room-foundations.css:68

```css
.echo-btn{ display:flex;align-items:center;gap:8px;margin-top:14px;padding:8px 16px;background:rgba(0,0,0,0.4);border:1px solid rgba(232,168,124,0.4); border-radius:4px; cursor:pointer;font-size:12px;color:var(--muted);letter-spacing:1px;transition:all .3s;font-family:'Noto Sans TC',sans-serif; font-weight:bold;}
```

## styles/02-room-foundations.css:69

```css
.echo-btn:hover{color:var(--amber); border-color:var(--amber); background:rgba(232,168,124,0.1);}
```

## styles/02-room-foundations.css:69

```css
.echo-btn.pulsed{color:var(--amber); border-color:var(--amber); cursor:default;}
```

## styles/02-room-foundations.css:70

```css
.echo-btn .heart{transition:transform .2s;}
```

## styles/02-room-foundations.css:70

```css
.echo-btn:hover .heart,.echo-btn.pulsed .heart{transform:scale(1.3);}
```

## styles/02-room-foundations.css:71

```css
.t-pagination{display:flex;flex-direction:column;align-items:center;gap:10px;margin-top:22px;}
```

## styles/02-room-foundations.css:72

```css
.t-pagination[hidden]{display:none;}
```

## styles/02-room-foundations.css:73

```css
.t-load-more{min-width:210px;padding:12px 22px;border:1px solid rgba(232,168,124,.36);background:rgba(232,168,124,.04);color:var(--amber);font:300 12px 'Noto Sans TC',sans-serif;letter-spacing:2px;cursor:pointer;transition:border-color .3s ease,background .3s ease,transform .3s ease;}
```

## styles/02-room-foundations.css:74

```css
.t-load-more:hover,.t-load-more:focus-visible{border-color:rgba(232,168,124,.8);background:rgba(232,168,124,.1);transform:translateY(-2px);outline:2px solid rgba(232,168,124,.35);outline-offset:3px;}
```

## styles/02-room-foundations.css:75

```css
.t-page-status{margin:0;color:rgba(232,230,225,.48);font-size:11px;letter-spacing:1.5px;}
```

## styles/02-room-foundations.css:76

```css
.echo-count{ font-family:'Cormorant Garamond',serif;font-size:17px;color:rgba(232,168,124,.6);margin-top:24px; }
```

## styles/03-effects-and-accessibility.css:106

```css
.t-panel:not(:where(.reading-surface, .reading-surface *)) { padding: 20px; }
```

## styles/03-effects-and-accessibility.css:229

```css
.warmth-item { padding: 24px; }
```

## styles/04-page-and-art-direction.css:238

```css
.sand-msg,
.warmth-item,
.shard {
  border-color:rgba(255,255,255,.085)!important;
  background:linear-gradient(145deg,rgba(255,255,255,.042),rgba(255,255,255,.014))!important;
  box-shadow:0 16px 45px rgba(0,0,0,.16),inset 0 1px rgba(255,255,255,.024);
  backdrop-filter:blur(8px);
  transition:transform .45s cubic-bezier(.2,.8,.2,1),border-color .45s ease,box-shadow .45s ease,background .45s ease;
}
```

## styles/04-page-and-art-direction.css:247

```css
.sand-msg:hover,
.warmth-item:hover,
.shard:hover {
  transform:translateY(-3px);
  border-color:rgba(var(--room-accent),.32)!important;
  box-shadow:0 24px 58px rgba(0,0,0,.25),0 0 28px rgba(var(--room-accent),.045);
}
```

## styles/04-page-and-art-direction.css:364

```css
.warmth-item {
    border-left: 1px solid rgba(232,168,124,0.25) !important;
    border-radius: 0 !important;
    background: transparent !important;
    padding: 20px 24px !important;
    box-shadow: none !important;
    font-size: 15px !important;
    line-height: 2.2 !important;
}
```

## styles/05-editorial-and-microdetails.css:34

```css
.kintsugi-board,
.a-feed,
.t-feed {
    gap: 24px !important;
}
```

## styles/05-editorial-and-microdetails.css:40

```css
.shard,
.sand-msg,
.warmth-item {
    padding: 24px !important;
}
```

## styles/05-editorial-and-microdetails.css:74

```css
.shard-text,
.sand-msg-text,
.warmth-item {
    font-size: 15px !important;
    font-weight: 300 !important;
    line-height: 2 !important;
    letter-spacing: 0.035em !important;
}
```

## styles/05-editorial-and-microdetails.css:94

```css
.p-step-label,
.t-panel-title:not(:where(.reading-surface, .reading-surface *)) {
    font-size: 13px !important;
    font-weight: 500 !important;
    line-height: 1.6 !important;
    letter-spacing: 0.22em !important;
}
```

## styles/05-editorial-and-microdetails.css:109

```css
.echo-btn {
    font-size: 11px !important;
    font-weight: 400 !important;
    letter-spacing: 0.14em !important;
}
```

## styles/05-editorial-and-microdetails.css:116

```css
.onboarding-box,
.ob-btn,
.star-tooltip,
.a-warning-mask,
.t-panel:not(:where(.reading-surface, .reading-surface *)),
.action-btn:not(:where(.reading-surface, .reading-surface *)),
.wrapped-card,
.close-modal-btn,
.toast {
    border-radius: 2px !important;
}
```

## styles/05-editorial-and-microdetails.css:127

```css
.shard,
.sand-msg,
.warmth-item {
    border-radius: 0 !important;
}
```

## styles/05-editorial-and-microdetails.css:132

```css
.shard,
.sand-msg,
.warmth-item {
    border: none !important;
    border-left: 1px solid rgba(var(--room-accent), 0.3) !important;
    background: transparent !important;
    box-shadow: none !important;
}
```

## styles/05-editorial-and-microdetails.css:140

```css
.t-panel:not(:where(.reading-surface, .reading-surface *)),
.onboarding-box,
.wrapped-card {
    border: 1px solid rgba(232,230,225,0.08) !important;
    background: rgba(255,255,255,0.015) !important;
    box-shadow: none !important;
}
```

## styles/05-editorial-and-microdetails.css:156

```css
.send-btn:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.action-btn:not(:where(.reading-surface, .reading-surface *)),
.ob-btn,
.echo-btn {
    transition:
        color 320ms ease,
        background-color 320ms ease,
        border-color 320ms ease,
        opacity 320ms ease,
        transform 320ms cubic-bezier(.22,.61,.36,1) !important;
}
```

## styles/05-editorial-and-microdetails.css:167

```css
.shard,
.sand-msg,
.warmth-item {
    transition:
        border-color 400ms ease,
        background-color 400ms ease,
        opacity 400ms ease,
        transform 400ms cubic-bezier(.22,.61,.36,1) !important;
}
```

## styles/05-editorial-and-microdetails.css:176

```css
.shard:hover,
.sand-msg:hover,
.warmth-item:hover {
    transform: translateY(-1px) !important;
    border-color: rgba(var(--room-accent),0.48) !important;
    background: rgba(var(--room-accent),0.025) !important;
    box-shadow: none !important;
}
```

## styles/05-editorial-and-microdetails.css:296

```css
html.aw-custom-cursor,html.aw-custom-cursor body,
    html.aw-custom-cursor a,html.aw-custom-cursor button,
    html.aw-custom-cursor [role="button"],html.aw-custom-cursor .shard,
    html.aw-custom-cursor .echo-btn { cursor:none !important; }
```

## styles/05-editorial-and-microdetails.css:406

```css
#t-feed > .lux-feed-item,
#a-feed > .lux-feed-item {
    opacity:0;
    transform:translate3d(0,14px,0);
    animation:luxFeedReceive 700ms cubic-bezier(.23,1,.32,1) forwards !important;
    animation-delay:var(--feed-delay,0ms) !important;
}
```

## styles/05-editorial-and-microdetails.css:413

```css
#t-feed > .lux-feed-steady,
#a-feed > .lux-feed-steady {
    opacity:1 !important;
    transform:none !important;
    animation:none !important;
}
```

## styles/06-concept-and-art-overrides.css:374

```css
#room-t .t-panel:not(:where(.reading-surface, .reading-surface *)) {padding:32px 0!important;background:transparent!important;border:0!important;border-top:1px solid rgba(232,168,124,.2)!important;border-radius:0!important;box-shadow:none!important}
```

## styles/06-concept-and-art-overrides.css:375

```css
#room-t .t-feed{max-height:620px!important;padding-right:20px!important;gap:0!important}
```

## styles/06-concept-and-art-overrides.css:376

```css
#room-t .warmth-item{padding:28px 24px!important;border:0!important;border-bottom:1px solid rgba(232,168,124,.12)!important;background:transparent!important}
```

## styles/06-concept-and-art-overrides.css:402

```css
.room .room-letter:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.scroll-hint,
.behance-float,
.warmth-pulse,
.presence-spark.show,
.lux-input-spark::after {animation-play-state:paused!important}
```

## styles/06-concept-and-art-overrides.css:408

```css
body.empath-motion-idle #room-e .room-letter,
body.empath-motion-idle #room-p .room-letter,
body.empath-motion-idle #room-t .warmth-item:first-child .warmth-pulse {animation-play-state:running!important}
```

## styles/06-concept-and-art-overrides.css:411

```css
#room-t .warmth-item:not(:first-child) .warmth-pulse{animation:none!important;opacity:.24!important;transform:none!important;box-shadow:0 0 5px rgba(232,168,124,.28)!important}
```

## styles/07-responsive-and-layout.css:15

```css
.room-content:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.room>.room-content:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.step-wrapper,
.desc-wrap:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.t-panel:not(:where(.reading-surface, .reading-surface *)) {width:100%!important;max-width:100%!important;min-width:0!important}
```

## styles/07-responsive-and-layout.css:41

```css
#room-t .t-feed{width:100%!important;max-width:100%!important;max-height:none!important;overflow:visible!important;padding-right:0!important}
```

## styles/07-responsive-and-layout.css:42

```css
#room-t .warmth-item{max-width:100%!important;overflow-wrap:anywhere!important}
```

## styles/07-responsive-and-layout.css:43

```css
#room-t .t-load-more{width:100%;min-width:0;min-height:48px}
```

## styles/07-responsive-and-layout.css:62

```css
#room-t .t-panel:not(:where(.reading-surface, .reading-surface *)) {padding-left:0!important;padding-right:0!important}
```

## styles/07-responsive-and-layout.css:142

```css
html.aw-custom-cursor a,
  html.aw-custom-cursor button,
  html.aw-custom-cursor [role="button"],
  html.aw-custom-cursor .shard,
  html.aw-custom-cursor .echo-btn { cursor: pointer !important; }
```

## styles/07-responsive-and-layout.css:197

```css
textarea:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.sand-msg,
.warmth-item,
.shard-text {
  line-height: 1.9 !important;
}
```

## styles/07-responsive-and-layout.css:204

```css
#room-p .shard-text,
#room-t .warmth-item,
#room-a .sand-msg {
  text-wrap: pretty;
}
```

