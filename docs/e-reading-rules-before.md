# E public feed and drift reading: legacy rule inventory

Baseline: 1346e38e56ee560ca46f109117752e46511cb6f3. Dedicated rules below are retired and consolidated into 13-e-reading.css. Safety control rules remain byte-for-byte intact. Shared data states already exclude reading surfaces; embedded browser help receives the same guard.

## styles/02-room-foundations.css:7

```css
.e-msg-img { max-width: 100%; border-radius: 4px; margin-top: 12px; opacity: 0.85; filter: contrast(1.2); }
```

## styles/02-room-foundations.css:9

```css
.e-feed-container { position:relative; max-width:600px; margin-top:40px; }
```

## styles/02-room-foundations.css:10

```css
.e-feed{ display:flex;flex-direction:column;gap:16px; }
```

## styles/02-room-foundations.css:11

```css
.e-msg{ background:rgba(0,0,0,.3);padding:24px 28px;border-left:2px solid rgba(123,143,161,.5);border-radius:0 6px 6px 0;font-size:15px;line-height:2;color:var(--fog);animation:fadeSlideIn .5s ease; box-shadow: 0 4px 15px rgba(0,0,0,0.3);}
```

## styles/02-room-foundations.css:12

```css
.e-msg-anon{font-size:11px;color:rgba(123,143,161,.8);letter-spacing:3px;margin-bottom:8px;}
```

## styles/02-room-foundations.css:12

```css
.e-msg-time{font-size:11px;color:rgba(255,255,255,.3);margin-top:10px;letter-spacing:1px;}
```

## styles/02-room-foundations.css:13

```css
.e-feed-fade { position:absolute; bottom:0; left:0; right:0; height:80px; background:linear-gradient(to bottom, transparent, #0c1824); pointer-events:none; display:none; }
```

## styles/02-room-foundations.css:14

```css
.e-expand-btn { display:none; align-items:center; justify-content:center; gap:8px; margin: 20px auto 0; padding:12px 28px; background:rgba(123,143,161,0.05); border:1px solid rgba(123,143,161,0.4); border-radius:24px; font-family:'Noto Serif TC',serif; font-size:13px; letter-spacing:2px; color:var(--e); cursor:pointer; transition:all 0.3s; }
```

## styles/02-room-foundations.css:15

```css
.e-expand-btn:hover { background:rgba(123,143,161,0.15); border-color:var(--e); box-shadow: 0 4px 15px rgba(123,143,161,0.2); }
```

## styles/02-room-foundations.css:17

```css
.e-drift-dock{position:relative;isolation:isolate;width:min(720px,100%);margin:76px 0 52px;padding:clamp(28px,5vw,52px);border:1px solid rgba(123,143,161,.2);background:radial-gradient(circle at 80% 10%,rgba(110,145,174,.12),transparent 42%),rgba(2,9,15,.28);overflow:hidden;}
```

## styles/02-room-foundations.css:18

```css
.e-drift-dock::before{content:'✉';position:absolute;right:28px;top:14px;z-index:-1;font:300 clamp(76px,12vw,126px) 'Cormorant Garamond',serif;color:rgba(123,143,161,.055);transform:rotate(-7deg);}
```

## styles/02-room-foundations.css:19

```css
.e-drift-kicker{margin:0 0 14px;font:400 10px 'Noto Sans TC',sans-serif;letter-spacing:.32em;color:rgba(145,176,199,.62);}
```

## styles/02-room-foundations.css:20

```css
.e-drift-dock h2{margin:0 0 18px;font:300 clamp(25px,4vw,38px) 'Noto Serif TC',serif;letter-spacing:.1em;color:rgba(242,244,246,.9);}
```

## styles/02-room-foundations.css:21

```css
.e-drift-copy{max-width:570px;margin:0 0 28px;font-size:13px;line-height:2;letter-spacing:.08em;color:rgba(232,230,225,.54);}
```

## styles/02-room-foundations.css:22

```css
.e-drift-receive-btn{min-height:48px;padding:12px 24px;border:1px solid rgba(145,176,199,.5);background:transparent;color:rgba(205,222,234,.88);font:400 12px 'Noto Serif TC',serif;letter-spacing:.12em;cursor:pointer;transition:.35s ease;}
```

## styles/02-room-foundations.css:23

```css
.e-drift-receive-btn:hover{background:rgba(123,143,161,.1);border-color:rgba(175,205,226,.8);box-shadow:0 10px 30px rgba(0,0,0,.18);transform:translateY(-1px);}
```

## styles/02-room-foundations.css:24

```css
.e-drift-receive-btn:disabled{opacity:.45;cursor:wait;transform:none;}
```

## styles/02-room-foundations.css:25

```css
.e-drift-status{min-height:24px;margin:16px 0 0;font-size:12px;line-height:1.8;letter-spacing:.07em;color:rgba(180,203,219,.62);}
```

## styles/02-room-foundations.css:26

```css
.e-drift-letter{position:relative;margin-top:28px;padding:32px clamp(22px,5vw,42px);border:1px solid rgba(203,218,229,.22);background:linear-gradient(145deg,rgba(232,238,242,.08),rgba(123,143,161,.035));box-shadow:0 24px 60px rgba(0,0,0,.2);}
```

## styles/02-room-foundations.css:27

```css
.e-drift-letter[hidden]{display:none;}
```

## styles/02-room-foundations.css:28

```css
.e-drift-letter::after{content:'';position:absolute;top:-1px;right:-1px;width:28px;height:28px;background:linear-gradient(225deg,#0c1824 49%,rgba(198,216,228,.22) 50%,rgba(198,216,228,.06) 53%);}
```

## styles/02-room-foundations.css:29

```css
.e-drift-letter-label{margin:0 0 22px;font:400 10px 'Noto Sans TC',sans-serif;letter-spacing:.26em;color:rgba(160,189,209,.68);}
```

## styles/02-room-foundations.css:30

```css
.e-drift-letter blockquote{margin:0;white-space:pre-wrap;overflow-wrap:anywhere;font:300 clamp(15px,2.4vw,18px) 'Noto Serif TC',serif;line-height:2.15;letter-spacing:.06em;color:rgba(241,239,234,.88);}
```

## styles/02-room-foundations.css:35

```css
.e-drift-dock{margin-top:58px;padding:30px 22px;}
```

## styles/02-room-foundations.css:36

```css
.e-drift-dock::before{right:10px;font-size:82px;}
```

## styles/02-room-foundations.css:37

```css
.e-drift-receive-btn{width:100%;}
```

## styles/03-effects-and-accessibility.css:228

```css
.e-msg, .sand-msg { padding: 24px 32px; }
```

## styles/04-page-and-art-direction.css:239

```css
.e-msg,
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

## styles/04-page-and-art-direction.css:250

```css
.e-msg:hover,
.sand-msg:hover,
.warmth-item:hover,
.shard:hover {
  transform:translateY(-3px);
  border-color:rgba(var(--room-accent),.32)!important;
  box-shadow:0 24px 58px rgba(0,0,0,.25),0 0 28px rgba(var(--room-accent),.045);
}
```

## styles/04-page-and-art-direction.css:332

```css
.e-feed-item,
.e-msg {
    border-left: 1px solid rgba(123,143,161,0.25) !important;
    border-radius: 0 !important;
    padding: 20px 24px !important;
    background: transparent !important;
    position: relative;
}
```

## styles/04-page-and-art-direction.css:340

```css
.e-feed-item::before,
.e-msg::before {
    content: '✦';
    position: absolute;
    left: -8px;
    top: 20px;
    font-size: 10px;
    color: rgba(123,143,161,0.6);
    background: var(--bg, #07111b);
    padding: 2px 0;
}
```

## styles/05-editorial-and-microdetails.css:34

```css
.kintsugi-board,
.a-feed,
.e-feed,
.t-feed {
    gap: 24px !important;
}
```

## styles/05-editorial-and-microdetails.css:44

```css
.e-msg,
.shard,
.sand-msg,
.warmth-item {
    padding: 24px !important;
}
```

## styles/05-editorial-and-microdetails.css:79

```css
.shard-text,
.sand-msg-text,
.warmth-item,
.e-msg {
    font-size: 15px !important;
    font-weight: 300 !important;
    line-height: 2 !important;
    letter-spacing: 0.035em !important;
}
```

## styles/05-editorial-and-microdetails.css:88

```css
.e-msg-time,
.shard-healed-tag,
.sand-timer-label,
.sand-time-left,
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

## styles/05-editorial-and-microdetails.css:135

```css
.e-msg,
.shard,
.sand-msg,
.warmth-item {
    border-radius: 0 !important;
}
```

## styles/05-editorial-and-microdetails.css:141

```css
.e-msg,
.shard,
.sand-msg,
.warmth-item {
    border: none !important;
    border-left: 1px solid rgba(var(--room-accent), 0.3) !important;
    background: transparent !important;
    box-shadow: none !important;
}
```

## styles/05-editorial-and-microdetails.css:178

```css
.e-msg,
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

## styles/05-editorial-and-microdetails.css:188

```css
.e-msg:hover,
.shard:hover,
.sand-msg:hover,
.warmth-item:hover {
    transform: translateY(-1px) !important;
    border-color: rgba(var(--room-accent),0.48) !important;
    background: rgba(var(--room-accent),0.025) !important;
    box-shadow: none !important;
}
```

## styles/05-editorial-and-microdetails.css:206

```css
#room-e .e-feed-container {
    margin-top: 0 !important;
    padding-top: 48px !important;
    border-top: 1px solid rgba(232,230,225,0.06) !important;
}
```

## styles/05-editorial-and-microdetails.css:425

```css
#e-feed > .lux-feed-item,
#t-feed > .lux-feed-item,
#a-feed > .lux-feed-item {
    opacity:0;
    transform:translate3d(0,14px,0);
    animation:luxFeedReceive 700ms cubic-bezier(.23,1,.32,1) forwards !important;
    animation-delay:var(--feed-delay,0ms) !important;
}
```

## styles/05-editorial-and-microdetails.css:433

```css
#e-feed > .lux-feed-steady,
#t-feed > .lux-feed-steady,
#a-feed > .lux-feed-steady {
    opacity:1 !important;
    transform:none !important;
    animation:none !important;
}
```

## styles/06-concept-and-art-overrides.css:328

```css
#room-e>.e-feed-container{grid-area:archive!important;align-self:center!important;width:100%!important;max-width:none!important;height:min(66vh,660px);overflow:hidden;padding:64px 0 92px 54px!important;border-top:0!important;border-left:1px solid rgba(123,143,161,.18)!important}
```

## styles/06-concept-and-art-overrides.css:329

```css
#room-e>.e-feed-container.is-expanded{height:auto!important;max-height:none!important;overflow:visible!important;align-self:start!important}
```

## styles/06-concept-and-art-overrides.css:330

```css
#room-e>.e-feed-container::before{content:'RECEIVED / ANONYMOUS';position:absolute;left:54px;top:16px;font:10px 'Cormorant Garamond',serif;letter-spacing:.34em;color:rgba(123,143,161,.56)}
```

## styles/06-concept-and-art-overrides.css:331

```css
#room-e .e-feed{gap:0!important}
```

## styles/06-concept-and-art-overrides.css:332

```css
#room-e .e-msg{position:relative!important;padding:24px 24px 26px 40px!important;border:0!important;border-bottom:1px solid rgba(123,143,161,.11)!important;background:transparent!important;box-shadow:none!important}
```

## styles/06-concept-and-art-overrides.css:333

```css
#room-e .e-msg::before{content:'—';position:absolute;left:0;top:26px;color:rgba(123,143,161,.5)}
```

## styles/06-concept-and-art-overrides.css:334

```css
#room-e>.e-expand-btn{grid-area:archive!important;align-self:end!important;justify-self:center!important;z-index:4}
```

## styles/06-concept-and-art-overrides.css:404

```css
#room-e>.e-feed-container{height:auto!important;margin-top:88px!important;padding:64px 0 48px 24px!important}
```

## styles/07-responsive-and-layout.css:34

```css
#room-e>.e-feed-container {max-width:100%!important;min-width:0!important}
```

## styles/07-responsive-and-layout.css:35

```css
#room-e>.e-feed-container{overflow:visible!important}
```

## styles/07-responsive-and-layout.css:36

```css
#room-e .e-msg,#room-e .e-msg>div{max-width:100%!important;overflow-wrap:anywhere!important}
```

## styles/07-responsive-and-layout.css:69

```css
#room-e>.e-feed-container{padding-left:16px!important;border-left:0!important}
```

## styles/07-responsive-and-layout.css:207

```css
textarea:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.e-msg,
.sand-msg,
.warmth-item,
.shard-text {
  line-height: 1.9 !important;
}
```

## styles/07-responsive-and-layout.css:215

```css
#room-e .e-msg {
  max-width: 64ch !important;
}
```

## styles/07-responsive-and-layout.css:231

```css
#room-e > .e-feed-container {
    margin-top: 64px !important;
  }
```

