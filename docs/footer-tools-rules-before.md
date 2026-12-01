# Footer and floating controls: retired rules

Baseline 60cc02a5fa9b247bfadc7c084a4a2959d0659914. All seven pages use the consolidated footer and dock in styles/09-home.css. Dialog contents, crisis support, HSP and breathing animation are not redesigned.

## styles/02-room-foundations.css:234

```css
#btt-btn { position: fixed; bottom: 40px; right: 40px; width: 50px; height: 50px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.25); border-radius: 50%; color: var(--white); font-size: 20px; cursor: pointer; display: none; align-items: center; justify-content: center; z-index: 900; transition: all 0.3s; backdrop-filter: blur(8px); box-shadow: 0 4px 15px rgba(0,0,0,0.5); }
```

## styles/02-room-foundations.css:235

```css
#btt-btn:hover { background: rgba(255,255,255,0.2); border-color: var(--white); transform: translateY(-3px); }
```

## styles/02-room-foundations.css:237

```css
footer:not(:where(.home-surface, .home-surface *)) { padding:48px 40px 32px;border-top:1px solid rgba(255,255,255,.12); background: rgba(5,12,18,0.95); display:flex; flex-direction:column; align-items:center; }
```

## styles/02-room-foundations.css:238

```css
.footer-main:not(:where(.home-surface, .home-surface *)) { width:100%; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:20px; margin-bottom:40px; }
```

## styles/02-room-foundations.css:239

```css
.footer-left:not(:where(.home-surface, .home-surface *)) { font-family:'Cormorant Garamond',serif;font-style:italic;font-size:18px;color:rgba(255,255,255,.7);letter-spacing:2px; }
```

## styles/02-room-foundations.css:240

```css
.footer-right:not(:where(.home-surface, .home-surface *)) {font-size:12px;color:rgba(255,255,255,.6);letter-spacing:3px; font-weight:bold;}
```

## styles/02-room-foundations.css:241

```css
.footer-letters:not(:where(.home-surface, .home-surface *)) { display:flex;gap:10px; }
```

## styles/02-room-foundations.css:242

```css
.footer-l:not(:where(.home-surface, .home-surface *)) { font-family:'Cormorant Garamond',serif;font-size:16px;opacity:.6;letter-spacing:2px; }
```

## styles/02-room-foundations.css:243

```css
.footer-copy:not(:where(.home-surface, .home-surface *)) { width:100%; text-align:center; padding-top:28px; border-top:1px dashed rgba(255,255,255,0.15); font-size:12px; color:rgba(255,255,255,0.6); letter-spacing:2px; font-family:'Noto Sans TC',sans-serif;}
```

## styles/03-effects-and-accessibility.css:2

```css
#fortune-spark {
    position: fixed; bottom: 40px; left: 40px; z-index: 900;
    color: var(--gold); font-size: 28px; cursor: pointer;
    animation: pulse-spark 4s ease-in-out infinite;
    text-shadow: 0 0 15px rgba(201,168,76,0.8);
    transition: all 0.4s ease; display: flex; align-items: center; justify-content: center;
}
```

## styles/03-effects-and-accessibility.css:9

```css
#fortune-spark:hover {
    transform: scale(1.3) rotate(90deg);
    text-shadow: 0 0 25px rgba(201,168,76,1);
}
```

## styles/03-effects-and-accessibility.css:48

```css
#breathe-btn {
    position: fixed; bottom: 100px; right: 46px; z-index: 900;
    font-size: 22px; cursor: pointer; opacity: 0.5; transition: all 0.3s ease;
    filter: grayscale(100%) brightness(1.5);
}
```

## styles/03-effects-and-accessibility.css:53

```css
#breathe-btn:hover { opacity: 1; transform: scale(1.15) rotate(15deg); filter: grayscale(0%); }
```

## styles/03-effects-and-accessibility.css:102

```css
#breathe-btn { bottom: 80px; right: 26px; }
```

## styles/03-effects-and-accessibility.css:124

```css
#btt-btn { bottom: 20px; right: 20px; width: 44px; height: 44px; font-size: 18px; }
```

## styles/03-effects-and-accessibility.css:284

```css
:where(#creator-btn, #fortune-spark, #breathe-btn):not(:where(.home-surface, .home-surface *)) {
  min-width: 44px !important;
  min-height: 44px !important;
}
```

## styles/04-page-and-art-direction.css:98

```css
#creator-btn:not(:where(.home-surface, .home-surface *)),
#fortune-spark,
#breathe-btn {transition:opacity .5s ease,transform .5s ease,filter .5s ease!important;}
```

## styles/04-page-and-art-direction.css:101

```css
body:not(.page-scrolled) #creator-btn:not(:where(.home-surface, .home-surface *)),
body:not(.page-scrolled) #fortune-spark,
body:not(.page-scrolled) #breathe-btn {opacity:0!important;pointer-events:none;transform:translateY(8px) scale(.92)!important;}
```

## styles/04-page-and-art-direction.css:104

```css
body.page-scrolled #creator-btn:not(:where(.home-surface, .home-surface *)),
body.page-scrolled #fortune-spark,
body.page-scrolled #breathe-btn {opacity:.42;}
```

## styles/06-concept-and-art-overrides.css:509

```css
.footer-farewell:not(:where(.home-surface, .home-surface *)) {margin:0 auto 48px!important;color:rgba(232,230,225,.62)!important;font:italic 400 clamp(20px,3vw,32px)/1.8 'Noto Serif TC',serif!important;letter-spacing:.12em!important;text-align:center!important;opacity:.25!important;transform:translateY(10px)!important;transition:opacity 1.2s ease,transform 1.2s cubic-bezier(.23,1,.32,1)!important}
```

## styles/06-concept-and-art-overrides.css:510

```css
footer.is-farewell-visible .footer-farewell:not(:where(.home-surface, .home-surface *)) {opacity:1!important;transform:none!important}
```

## styles/06-concept-and-art-overrides.css:516

```css
.footer-farewell:not(:where(.home-surface, .home-surface *)) {opacity:1!important;transform:none!important;transition:none!important}
```

## styles/07-responsive-and-layout.css:65

```css
#btt-btn{bottom:calc(18px + var(--empath-safe-bottom))!important;right:max(18px,var(--empath-safe-right))!important}
```

## styles/07-responsive-and-layout.css:66

```css
#creator-btn:not(:where(.home-surface, .home-surface *)) {left:max(16px,var(--empath-safe-left))!important;bottom:calc(76px + var(--empath-safe-bottom))!important}
```

## styles/07-responsive-and-layout.css:67

```css
#breathe-btn{right:max(18px,var(--empath-safe-right))!important;bottom:calc(76px + var(--empath-safe-bottom))!important}
```

## styles/07-responsive-and-layout.css:295

```css
#creator-btn:not(:where(.home-surface, .home-surface *)),
#fortune-spark,
#breathe-btn,
.footer-privacy-btn:not(:where(.home-surface, .home-surface *)) {
  appearance: none;
  -webkit-appearance: none;
  font: inherit;
}
```

## styles/07-responsive-and-layout.css:304

```css
#creator-btn:not(:where(.home-surface, .home-surface *)),
#fortune-spark,
#breathe-btn,
.footer-privacy-btn:not(:where(.home-surface, .home-surface *)) {
  border: 0;
  background: transparent;
  color: inherit;
}
```

## styles/07-responsive-and-layout.css:313

```css
#creator-btn:not(:where(.home-surface, .home-surface *)),
#fortune-spark,
#breathe-btn {
  width: 44px;
  height: 44px;
  padding: 0;
  border-radius: 50%;
}
```

## styles/07-responsive-and-layout.css:322

```css
.footer-privacy-btn:not(:where(.home-surface, .home-surface *)) {
  padding: 3px 5px;
  color: rgba(255,255,255,.5);
  text-decoration: underline;
  cursor: pointer;
  transition: color .3s ease;
}
```

## styles/07-responsive-and-layout.css:330

```css
.footer-privacy-btn:hover:not(:where(.home-surface, .home-surface *)) { color: var(--gold); }
```

## styles/07-responsive-and-layout.css:471

```css
html.empath-inapp #creator-btn:not(:where(.home-surface, .home-surface *)) {
    bottom: calc(76px + var(--empath-safe-bottom) + var(--empath-vv-bottom) + var(--empath-inapp-bottom) + var(--empath-inapp-tip-reserve)) !important;
  }
```

## styles/07-responsive-and-layout.css:475

```css
html.empath-inapp #breathe-btn {
    bottom: calc(76px + var(--empath-safe-bottom) + var(--empath-vv-bottom) + var(--empath-inapp-bottom) + var(--empath-inapp-tip-reserve)) !important;
  }
```

## styles/07-responsive-and-layout.css:479

```css
html.empath-inapp #btt-btn {
    bottom: calc(18px + var(--empath-safe-bottom) + var(--empath-vv-bottom) + var(--empath-inapp-bottom) + var(--empath-inapp-tip-reserve)) !important;
  }
```
