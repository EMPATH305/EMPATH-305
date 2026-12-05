# P introduction and writing: legacy rule inventory

Baseline 4fc69ec1f02cb1d07b5512630697a3a5cb3f6c14. Dedicated introduction/writing rules are retired; shared step rules exclude reading surfaces. Vessel, shards, safety, HSP and reduced-motion rules are retained.

## styles/02-room-foundations.css:15

```css
#room-p{background: radial-gradient(circle at 30% 80%, rgba(201,168,76,0.05) 0%, #100e08 60%);}
```

## styles/02-room-foundations.css:16

```css
#room-p .room-letter{color:var(--p);}
```

## styles/02-room-foundations.css:16

```css
#room-p .room-tag{color:var(--p);}
```

## styles/02-room-foundations.css:17

```css
#room-p .send-btn{border-color:var(--p);color:var(--p);}
```

## styles/02-room-foundations.css:18

```css
#room-p .send-btn:hover{background:rgba(201,168,76,.15); box-shadow: 0 0 16px rgba(201,168,76,0.3); transform: translateY(-2px);}
```

## styles/02-room-foundations.css:19

```css
.step-wrapper { margin-bottom: 80px; }
```

## styles/02-room-foundations.css:20

```css
.p-step-label { font-family: 'Noto Serif TC', serif; font-size: 15px; font-weight: 700; color: var(--gold); letter-spacing: 3px; margin-bottom: 24px; border-bottom: 1px solid rgba(201,168,76,0.4); padding-bottom: 8px; display: inline-block; }
```

## styles/03-effects-and-accessibility.css:108

```css
.step-wrapper { margin-bottom: 56px; }
```

## styles/04-page-and-art-direction.css:161

```css
#room-p{--room-accent:201,168,76;background:radial-gradient(ellipse at 24% 75%,rgba(201,168,76,.10),transparent 38%),linear-gradient(145deg,#100e08,#080704 62%,#050504);}
```

## styles/05-editorial-and-microdetails.css:91

```css
.p-step-label {
    font-size: 13px !important;
    font-weight: 500 !important;
    line-height: 1.6 !important;
    letter-spacing: 0.22em !important;
}
```

## styles/06-concept-and-art-overrides.css:333

```css
#room-p{padding:clamp(120px,11vw,176px) clamp(28px,7vw,112px)!important;background:radial-gradient(circle at 72% 50%,rgba(201,168,76,.045),transparent 36%),#0a1117!important}
```

## styles/06-concept-and-art-overrides.css:334

```css
#room-p>.room-tag,#room-p>.room-title-wrap,#room-p>.desc-wrap{max-width:520px!important;margin-left:0!important}
```

## styles/06-concept-and-art-overrides.css:335

```css
#room-p>.step-wrapper:has(#p-input){width:min(100%,560px)!important;margin:72px 0 104px!important;padding-left:64px!important;border-left:1px solid rgba(201,168,76,.2)!important}
```

## styles/06-concept-and-art-overrides.css:382

```css
#room-p>.step-wrapper:has(#p-input){padding-left:24px!important;margin:64px 0 80px!important}
```

## styles/07-responsive-and-layout.css:12

```css
#room-p {height:auto!important;min-height:var(--empath-vh)!important;overflow-y:visible!important}
```

## styles/07-responsive-and-layout.css:15

```css
.room-content:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.room>.room-content:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.step-wrapper,
.desc-wrap:not(:where(.reading-room, .reading-surface, .reading-surface *)) {width:100%!important;max-width:100%!important;min-width:0!important}
```

## styles/07-responsive-and-layout.css:30

```css
#room-p>.step-wrapper:has(#p-input){width:100%!important;max-width:100%!important;margin-left:0!important;margin-right:0!important}
```

## styles/07-responsive-and-layout.css:55

```css
#room-p>.step-wrapper:has(#p-input){padding-left:0!important}
```

## styles/07-responsive-and-layout.css:207

```css
#room-p {
    padding: 104px var(--empath-mobile-gutter) 76px !important;
  }
```

## styles/07-responsive-and-layout.css:211

```css
#room-p > .step-wrapper:has(#p-input) {
    margin: 52px 0 68px !important;
    padding-left: 18px !important;
  }
```

