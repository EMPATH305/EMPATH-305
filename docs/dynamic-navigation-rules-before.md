# Retired room navigation rules

All seven main headers now use the shared navigation in styles/09-home.css. These superseded rules had already excluded .home-surface. H in-page routing and safety interfaces retain their own styles.

## styles/04-page-and-art-direction.css:31

```css
.room-back-lobby {
  position: static;
  z-index: auto;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-height: 34px;
  padding: 0 11px;
  border: 0;
  border-left: 1px solid rgba(255,255,255,.13);
  border-radius: 999px;
  color: rgba(255,255,255,.58);
  background: transparent;
  font-size: 10px;
  letter-spacing: .16em;
  transition: color .25s ease, border-color .25s ease, transform .25s ease;
}
```

## styles/04-page-and-art-direction.css:48

```css
.room-nav-origin { display:flex;align-items:center;gap:14px;min-width:max-content; }
```

## styles/04-page-and-art-direction.css:49

```css
.room-back-lobby:hover,
.room-back-lobby:focus-visible {
  color: var(--gold);
  border-color: rgba(201,168,76,.55);
  transform: translateX(-2px);
}
```

## styles/04-page-and-art-direction.css:55

```css
.room-back-lobby > span:first-child { font-size: 16px; }
```

## styles/04-page-and-art-direction.css:68

```css
.room-back-lobby {
    width: 36px;
    min-height: 36px;
    padding: 0;
    justify-content:center;
    border:1px solid rgba(255,255,255,.12);
  }
```

## styles/04-page-and-art-direction.css:75

```css
.room-back-lobby > span:last-child { display: none; }
```

## styles/06-concept-and-art-overrides.css:312

```css
#room-h #g-summary {
  display: block !important;
  max-width: 720px !important;
  margin: 0 0 32px !important;
}
```

## styles/06-concept-and-art-overrides.css:317

```css
#room-h #g-summary .visitor-card {
  min-height: 210px !important;
  padding: 38px 32px !important;
  border: 1px solid rgba(242,232,217,.18) !important;
  border-top: 1px solid rgba(242,232,217,.55) !important;
  background: radial-gradient(circle at 50% 0,rgba(242,232,217,.08),transparent 64%) !important;
}
```

## styles/06-concept-and-art-overrides.css:325

```css
.h-details-toggle {
  width: min(720px,100%);
  padding: 16px 24px;
  border: 1px solid rgba(255,255,255,.12);
  background: transparent;
  color: rgba(232,230,225,.62);
  font: 300 12px 'Noto Sans TC',sans-serif;
  letter-spacing: 3px;
  cursor: pointer;
  text-align: center;
  transition: color .4s ease,border-color .4s ease,background .4s ease;
}
```

## styles/06-concept-and-art-overrides.css:337

```css
.h-details-toggle:hover,
.h-details-toggle:focus-visible,
.h-details-toggle[aria-expanded="true"] {
  color: var(--gold);
  border-color: rgba(201,168,76,.45);
  background: rgba(201,168,76,.035);
  outline: none;
}
```

## styles/06-concept-and-art-overrides.css:345

```css
.h-detail-panel {
  display: none;
  width: 100%;
  padding-top: 56px;
}
```

## styles/06-concept-and-art-overrides.css:350

```css
.h-detail-panel.is-open {
  display: block;
  animation: awRoomReveal .7s cubic-bezier(.2,.8,.2,1) both;
}
```

## styles/06-concept-and-art-overrides.css:354

```css
.h-secondary-summary {
  display: grid !important;
  grid-template-columns: repeat(4,minmax(0,1fr)) !important;
  gap: 16px !important;
  margin-bottom: 64px !important;
}
```

## styles/06-concept-and-art-overrides.css:363

```css
.h-secondary-summary {
    grid-template-columns: repeat(2,minmax(0,1fr)) !important;
  }
```

## styles/06-concept-and-art-overrides.css:372

```css
.h-secondary-summary {
    grid-template-columns: 1fr !important;
  }
```

## styles/06-concept-and-art-overrides.css:375

```css
#room-h #g-summary .visitor-card {
    min-height: 180px !important;
    padding: 32px 20px !important;
  }
```

## styles/06-concept-and-art-overrides.css:382

```css
#room-h #g-summary .visitor-card {
  display: grid !important;
  grid-template-rows: 24px minmax(88px,auto) minmax(44px,auto) !important;
  row-gap: 12px !important;
  align-content: center !important;
  justify-items: center !important;
}
```

## styles/06-concept-and-art-overrides.css:391

```css
#room-h #g-summary .visitor-card {
    grid-template-rows: 20px minmax(72px,auto) minmax(42px,auto) !important;
    row-gap: 10px !important;
  }
```

## styles/06-concept-and-art-overrides.css:500

```css
#room-h #g-summary{max-width:760px!important;margin:0 auto 32px!important}
```

## styles/06-concept-and-art-overrides.css:501

```css
#room-h #g-summary .visitor-card{min-height:260px!important;padding:52px 32px!important;background:transparent!important;border-left:0!important;border-right:0!important;border-bottom:1px solid rgba(242,232,217,.12)!important}
```

## styles/06-concept-and-art-overrides.css:503

```css
#room-h .h-details-toggle{display:block!important;margin:0 auto!important;border-left:0!important;border-right:0!important}
```

## styles/07-responsive-and-layout.css:57

```css
#room-h #g-summary,
#room-h .visitor-card {width:100%!important;max-width:100%!important}
```

## styles/07-responsive-and-layout.css:79

```css
#room-h #g-summary .visitor-card{padding-left:12px!important;padding-right:12px!important}
```

## styles/07-responsive-and-layout.css:107

```css
.h-detail-panel[hidden] {
  display: none !important;
}
```

## styles/07-responsive-and-layout.css:110

```css
.h-detail-panel.is-open:not([hidden]) {
  display: block !important;
  animation: hDetailReveal .45s cubic-bezier(.23,1,.32,1) both;
}
```

## styles/07-responsive-and-layout.css:118

```css
.h-details-toggle,
#timeline-toggle-btn:not(:where(.reading-surface, .reading-surface *)) {
  min-height: 48px !important;
  touch-action: manipulation;
}
```

## styles/07-responsive-and-layout.css:123

```css
.h-detail-panel {
  scroll-margin-top: 88px;
}
```

## styles/07-responsive-and-layout.css:180

```css
.h-detail-panel.is-open:not([hidden]) { animation: none !important; }
```

## styles/07-responsive-and-layout.css:245

```css
#room-h .h-detail-panel {
  max-width: 1040px;
  margin-inline: auto;
}
```

## styles/07-responsive-and-layout.css:304

```css
#room-h .h-detail-panel {
    padding-top: 40px !important;
  }
```

## styles/07-responsive-and-layout.css:308

```css
#room-h .h-secondary-summary,
  #room-h #h-summary {
    grid-template-columns: repeat(2,minmax(0,1fr)) !important;
    gap: 12px !important;
    margin-bottom: 56px !important;
  }
```

## styles/07-responsive-and-layout.css:323

```css
#room-h #g-summary .visitor-card {
    min-height: 190px !important;
  }
```
