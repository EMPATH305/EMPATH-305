# Retired room navigation rules

All seven main headers now use the shared navigation in styles/09-home.css. These superseded rules had already excluded .home-surface. H in-page routing and safety interfaces retain their own styles.

## styles/01-foundation.css:89

```css
.nav-logo:not(:where(.home-surface, .home-surface *)) { font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:600;color:var(--white);letter-spacing:6px; z-index: 501;}
```

## styles/01-foundation.css:91

```css
.hamburger:not(:where(.home-surface, .home-surface *)) { display: none; flex-direction: column; gap: 5px; cursor: pointer; z-index: 501; padding: 5px;}
```

## styles/01-foundation.css:92

```css
.hamburger span:not(:where(.home-surface, .home-surface *)) { width: 24px; height: 2px; background: var(--white); transition: all 0.3s; border-radius: 2px; }
```

## styles/01-foundation.css:93

```css
.hamburger.open span:nth-child(1):not(:where(.home-surface, .home-surface *)) { transform: translateY(7px) rotate(45deg); }
```

## styles/01-foundation.css:94

```css
.hamburger.open span:nth-child(2):not(:where(.home-surface, .home-surface *)) { opacity: 0; }
```

## styles/01-foundation.css:95

```css
.hamburger.open span:nth-child(3):not(:where(.home-surface, .home-surface *)) { transform: translateY(-7px) rotate(-45deg); }
```

## styles/01-foundation.css:97

```css
.nav-menu:not(:where(.home-surface, .home-surface *)) { display: flex; align-items: center; gap: 32px; transition: all 0.4s ease-in-out; }
```

## styles/01-foundation.css:98

```css
.nav-letters:not(:where(.home-surface, .home-surface *)) {display:flex;gap:8px;}
```

## styles/01-foundation.css:99

```css
.nav-controls:not(:where(.home-surface, .home-surface *)) {display:flex;align-items:center;gap:12px;}
```

## styles/01-foundation.css:101

```css
.nav-letter:not(:where(.home-surface, .home-surface *)) {
  width:38px;height:38px;border:1px solid rgba(255,255,255,.15);display:flex;align-items:center;justify-content:center;
  font-family:'Cormorant Garamond',serif;font-size:16px;font-weight:600;cursor:pointer;transition:all .3s;color:var(--fog);
  border-radius: 4px;
}
```

## styles/01-foundation.css:106

```css
.nav-letter:hover:not(:where(.home-surface, .home-surface *)) {transform:translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.4);}
```

## styles/01-foundation.css:107

```css
.nav-letter[data-l="E"]:not(:where(.home-surface, .home-surface *)) {color:var(--e);}
```

## styles/01-foundation.css:107

```css
.nav-letter[data-l="E"]:hover:not(:where(.home-surface, .home-surface *)) {border-color:var(--e);background:rgba(123,143,161,.15);}
```

## styles/01-foundation.css:108

```css
.nav-letter[data-l="M"]:not(:where(.home-surface, .home-surface *)) {color:var(--m);}
```

## styles/01-foundation.css:108

```css
.nav-letter[data-l="M"]:hover:not(:where(.home-surface, .home-surface *)) {border-color:var(--m);background:rgba(168,184,200,.15);}
```

## styles/01-foundation.css:109

```css
.nav-letter[data-l="P"]:not(:where(.home-surface, .home-surface *)) {color:var(--p);}
```

## styles/01-foundation.css:109

```css
.nav-letter[data-l="P"]:hover:not(:where(.home-surface, .home-surface *)) {border-color:var(--p);background:rgba(201,168,76,.15);}
```

## styles/01-foundation.css:110

```css
.nav-letter[data-l="A"]:not(:where(.home-surface, .home-surface *)) {color:var(--a);}
```

## styles/01-foundation.css:110

```css
.nav-letter[data-l="A"]:hover:not(:where(.home-surface, .home-surface *)) {border-color:var(--a);background:rgba(122,158,159,.15);}
```

## styles/01-foundation.css:111

```css
.nav-letter[data-l="T"]:not(:where(.home-surface, .home-surface *)) {color:var(--t);}
```

## styles/01-foundation.css:111

```css
.nav-letter[data-l="T"]:hover:not(:where(.home-surface, .home-surface *)) {border-color:var(--t);background:rgba(232,168,124,.15);}
```

## styles/01-foundation.css:112

```css
.nav-letter[data-l="H"]:not(:where(.home-surface, .home-surface *)) {color:var(--h);}
```

## styles/01-foundation.css:112

```css
.nav-letter[data-l="H"]:hover:not(:where(.home-surface, .home-surface *)) {border-color:var(--h);background:rgba(242,232,217,.15);}
```

## styles/01-foundation.css:114

```css
.func-btn:not(:where(.home-surface, .home-surface *)) {
  font-family: 'Noto Sans TC', sans-serif; font-size: 13px; letter-spacing: 2px;
  background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.25); color: var(--fog);
  padding: 0 16px; border-radius: 20px; font-weight: normal; opacity: 0.9;
  height: 38px; cursor: pointer; transition: all 0.3s; margin: 0; display:flex; align-items:center; gap:6px; justify-content: center;
}
```

## styles/01-foundation.css:120

```css
.func-btn:hover:not(:where(.home-surface, .home-surface *)) { background: rgba(255,255,255,0.15); opacity: 1; border-color: rgba(255,255,255,0.5); }
```

## styles/01-foundation.css:121

```css
.hsp-toggle-btn.active:not(:where(.home-surface, .home-surface *)) { background: var(--gold); color: #000; border-color: var(--gold); font-weight: bold; opacity: 1; }
```

## styles/01-foundation.css:122

```css
.audio-btn:not(:where(.home-surface, .home-surface *)) { transition: all 0.3s ease; }
```

## styles/01-foundation.css:123

```css
.audio-btn.active:not(:where(.home-surface, .home-surface *)) { background: rgba(255,255,255,0.15); border-color: var(--white); color: var(--white); box-shadow: 0 0 10px rgba(255,255,255,0.2); }
```

## styles/01-foundation.css:125

```css
.lang-dropdown-wrapper:not(:where(.home-surface, .home-surface *)) { position: relative; display: inline-block; }
```

## styles/01-foundation.css:126

```css
.lang-dropdown-list:not(:where(.home-surface, .home-surface *)) {
  position: absolute; right: 0; top: 48px; background: rgba(5,12,18,0.98);
  border: 1px solid rgba(255,255,255,0.15); border-radius: 6px; overflow: hidden;
  display: none; flex-direction: column; width: 150px; box-shadow: 0 8px 30px rgba(0,0,0,0.8);
  z-index: 999; backdrop-filter: blur(10px);
}
```

## styles/01-foundation.css:132

```css
.lang-dropdown-list.show:not(:where(.home-surface, .home-surface *)) { display: flex; animation: fadeSlideIn 0.3s ease; }
```

## styles/01-foundation.css:133

```css
.lang-option:not(:where(.home-surface, .home-surface *)) {
  padding: 14px 16px; font-size: 13px; color: var(--fog); cursor: pointer; transition: all 0.2s;
  font-family: 'Noto Sans TC', sans-serif; text-align: left; letter-spacing: 1px; border-bottom: 1px solid rgba(255,255,255,0.05);
}
```

## styles/01-foundation.css:137

```css
.lang-option:last-child:not(:where(.home-surface, .home-surface *)) { border-bottom: none; }
```

## styles/01-foundation.css:138

```css
.lang-option:hover:not(:where(.home-surface, .home-surface *)) { background: rgba(255,255,255,0.08); color: var(--gold); }
```

## styles/01-foundation.css:139

```css
.lang-option.active-lang:not(:where(.home-surface, .home-surface *)) { color: var(--gold); font-weight: bold; background: rgba(201,168,76,0.1); }
```

## styles/01-foundation.css:141

```css
.hsp-tooltip-wrap:not(:where(.home-surface, .home-surface *)) { position: relative; display: flex; align-items: center; }
```

## styles/01-foundation.css:142

```css
.hsp-first-visit-tooltip:not(:where(.home-surface, .home-surface *)) {
  position: absolute; top: 50px; right: 0; background: rgba(8,13,18,0.98);
  border: 1px solid rgba(201,168,76,0.5); color: var(--gold); padding: 12px 30px 12px 16px;
  font-size: 13px; border-radius: 6px; opacity: 0; pointer-events: none; transition: opacity 0.4s ease;
  white-space: nowrap; letter-spacing: 1.5px; font-family: 'Noto Sans TC', sans-serif;
  box-shadow: 0 8px 20px rgba(0,0,0,0.6); z-index: 1000; display: none;
}
```

## styles/01-foundation.css:149

```css
.hsp-first-visit-tooltip.show:not(:where(.home-surface, .home-surface *)) { opacity: 1; pointer-events: auto; display: block;}
```

## styles/01-foundation.css:150

```css
.hsp-first-visit-tooltip:not(:where(.home-surface, .home-surface *))::before {
  content: ''; position: absolute; top: -5px; right: 24px; width: 8px; height: 8px;
  background: rgba(8,13,18,0.98); border-top: 1px solid rgba(201,168,76,0.5);
  border-left: 1px solid rgba(201,168,76,0.5); transform: rotate(45deg);
}
```

## styles/01-foundation.css:155

```css
.hsp-tooltip-close:not(:where(.home-surface, .home-surface *)) {
  position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
  color: var(--gold); cursor: pointer; font-size: 18px; opacity: 0.7; padding: 4px;
}
```

## styles/01-foundation.css:159

```css
.hsp-tooltip-close:hover:not(:where(.home-surface, .home-surface *)) { opacity: 1; }
```

## styles/03-effects-and-accessibility.css:106

```css
.nav-logo:not(:where(.home-surface, .home-surface *)) { font-size: 22px; }
```

## styles/03-effects-and-accessibility.css:106

```css
.hamburger:not(:where(.home-surface, .home-surface *)) { display: flex; }
```

## styles/03-effects-and-accessibility.css:107

```css
.nav-menu:not(:where(.home-surface, .home-surface *)) { position: absolute; top: 100%; left: 0; right: 0; background: #03070a; flex-direction: column; padding: 24px; gap: 20px; border-bottom: 1px solid rgba(255,255,255,0.1); box-shadow: 0 10px 30px rgba(0,0,0,0.8); transform: translateY(-150%); opacity: 0; pointer-events: none; }
```

## styles/03-effects-and-accessibility.css:108

```css
.nav-menu.show:not(:where(.home-surface, .home-surface *)) { transform: translateY(0); opacity: 1; pointer-events: auto; }
```

## styles/03-effects-and-accessibility.css:109

```css
.nav-letters:not(:where(.home-surface, .home-surface *)) { flex-wrap: wrap; justify-content: center; width: 100%; gap: 12px; }
```

## styles/03-effects-and-accessibility.css:109

```css
.nav-controls:not(:where(.home-surface, .home-surface *)) { justify-content: center; width: 100%; }
```

## styles/03-effects-and-accessibility.css:110

```css
.hsp-first-visit-tooltip:not(:where(.home-surface, .home-surface *)) { right: 50%; transform: translateX(50%); top: 56px; font-size:12px; padding: 12px 30px 12px 16px;}
```

## styles/03-effects-and-accessibility.css:111

```css
.hsp-first-visit-tooltip:not(:where(.home-surface, .home-surface *))::before { right: 50%; transform: translateX(50%) rotate(45deg); }
```

## styles/03-effects-and-accessibility.css:126

```css
.send-btn:active:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.action-btn:active:not(:where(.reading-surface, .reading-surface *)),
.shard:active,
.nav-letter:active:not(:where(.home-surface, .home-surface *)) { transform: scale(0.95) !important; background: rgba(255,255,255,0.15) !important; box-shadow: none !important; transition: all 0.1s !important; }
```

## styles/03-effects-and-accessibility.css:295

```css
:where(.room-back-lobby, .nav-utility-toggle, .footer-privacy-btn, footer a):not(:where(.home-surface, .home-surface *)) {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}
```

## styles/04-page-and-art-direction.css:30

```css
html.empath-room-page .nav-logo::after {
  content: ' / ROOM';
  margin-left: 10px;
  color: rgba(255,255,255,.3);
  font-size: 9px;
  letter-spacing: .18em;
}
```

## styles/04-page-and-art-direction.css:37

```css
html.empath-room-page .nav-letter[aria-current="page"] {
  border-color: currentColor;
  background: rgba(255,255,255,.09);
  box-shadow: 0 0 18px rgba(201,168,76,.13);
}
```

## styles/04-page-and-art-direction.css:79

```css
html.empath-room-page .nav-logo::after { display: none; }
```

## styles/04-page-and-art-direction.css:143

```css
.nav-logo:not(:where(.home-surface, .home-surface *)) {font-size:19px;font-weight:400;letter-spacing:7px;color:rgba(255,255,255,.88);}
```

## styles/04-page-and-art-direction.css:144

```css
.nav-menu:not(:where(.home-surface, .home-surface *)) {gap:26px;}
```

## styles/04-page-and-art-direction.css:145

```css
.nav-letters:not(:where(.home-surface, .home-surface *)) {gap:3px;}
```

## styles/04-page-and-art-direction.css:146

```css
.nav-letter:not(:where(.home-surface, .home-surface *)) {
  width:38px;height:38px;border-color:transparent;border-radius:0;
  font-size:14px;font-weight:400;color:rgba(255,255,255,.48)!important;
  position:relative;box-shadow:none!important;
}
```

## styles/04-page-and-art-direction.css:151

```css
.nav-letter:not(:where(.home-surface, .home-surface *))::after {content:'';position:absolute;left:12px;right:12px;bottom:2px;height:1px;background:var(--gold);transform:scaleX(0);transition:transform .35s ease;}
```

## styles/04-page-and-art-direction.css:152

```css
.nav-letter:hover:not(:where(.home-surface, .home-surface *)) {transform:none!important;background:transparent!important;color:rgba(255,255,255,.92)!important;}
```

## styles/04-page-and-art-direction.css:153

```css
.nav-letter:hover:not(:where(.home-surface, .home-surface *))::after {transform:scaleX(1);}
```

## styles/04-page-and-art-direction.css:154

```css
.func-btn:not(:where(.home-surface, .home-surface *)) {height:36px;padding:0 14px;border-color:rgba(255,255,255,.12);background:rgba(255,255,255,.025);font-size:11px;letter-spacing:.16em;color:rgba(255,255,255,.62);}
```

## styles/04-page-and-art-direction.css:155

```css
.func-btn:hover:not(:where(.home-surface, .home-surface *)) {background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.28);}
```

## styles/04-page-and-art-direction.css:202

```css
.nav-logo:not(:where(.home-surface, .home-surface *)) {font-size:17px;letter-spacing:5px;}
```

## styles/04-page-and-art-direction.css:209

```css
.nav-logo:not(:where(.home-surface, .home-surface *)) {font-size:22px;letter-spacing:7.5px;}
```

## styles/04-page-and-art-direction.css:210

```css
.nav-menu:not(:where(.home-surface, .home-surface *)) {gap:32px;}
```

## styles/04-page-and-art-direction.css:211

```css
.nav-letters:not(:where(.home-surface, .home-surface *)) {gap:5px;}
```

## styles/04-page-and-art-direction.css:212

```css
.nav-letter:not(:where(.home-surface, .home-surface *)) {width:44px;height:44px;font-size:16px;}
```

## styles/04-page-and-art-direction.css:213

```css
.nav-letter:not(:where(.home-surface, .home-surface *))::after {left:13px;right:13px;bottom:1px;}
```

## styles/04-page-and-art-direction.css:214

```css
.nav-controls:not(:where(.home-surface, .home-surface *)) {gap:10px;}
```

## styles/04-page-and-art-direction.css:215

```css
.func-btn:not(:where(.home-surface, .home-surface *)) {height:42px;padding:0 17px;font-size:12px;letter-spacing:.14em;}
```

## styles/04-page-and-art-direction.css:216

```css
.lang-dropdown-list:not(:where(.home-surface, .home-surface *)) {top:52px;}
```

## styles/04-page-and-art-direction.css:223

```css
.nav-logo:not(:where(.home-surface, .home-surface *)) {font-size:20px;letter-spacing:6px;}
```

## styles/04-page-and-art-direction.css:227

```css
.nav-logo:not(:where(.home-surface, .home-surface *)) {font-size:20px;}
```

## styles/04-page-and-art-direction.css:228

```css
.hamburger:not(:where(.home-surface, .home-surface *)) {padding:10px;}
```

## styles/04-page-and-art-direction.css:229

```css
.hamburger span:not(:where(.home-surface, .home-surface *)) {width:27px;}
```

## styles/05-editorial-and-microdetails.css:116

```css
.e-tool-btn,
.echo-btn,
.func-btn:not(:where(.home-surface, .home-surface *)) {
    font-size: 11px !important;
    font-weight: 400 !important;
    letter-spacing: 0.14em !important;
}
```

## styles/05-editorial-and-microdetails.css:125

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
.action-btn:not(:where(.reading-surface, .reading-surface *)),
.wrapped-card,
.close-modal-btn,
.toast {
    border-radius: 2px !important;
}
```

## styles/05-editorial-and-microdetails.css:172

```css
.send-btn:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.action-btn:not(:where(.reading-surface, .reading-surface *)),
.ob-btn,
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

## styles/06-concept-and-art-overrides.css:401

```css
.nav-utility-toggle:not(:where(.home-surface, .home-surface *)) {
  width:92px;height:38px;padding:0;border:0;border-left:1px solid rgba(232,230,225,.12);
  background:transparent;color:rgba(232,230,225,.54);display:flex;align-items:center;justify-content:flex-end;gap:11px;
  font-family:'Cormorant Garamond',serif;font-size:10px;letter-spacing:.24em;cursor:pointer;position:relative;z-index:3;
  transition:color .35s ease!important;
}
```

## styles/06-concept-and-art-overrides.css:407

```css
.nav-utility-toggle i:not(:where(.home-surface, .home-surface *)) {width:5px;height:5px;border:1px solid currentColor;border-radius:50%;transition:transform .45s cubic-bezier(.23,1,.32,1),background .35s ease!important}
```

## styles/06-concept-and-art-overrides.css:408

```css
.nav-utility-toggle:hover:not(:where(.home-surface, .home-surface *)),
.nav-utility-toggle[aria-expanded="true"]:not(:where(.home-surface, .home-surface *)) {color:var(--gold)}
```

## styles/06-concept-and-art-overrides.css:410

```css
.nav-utility-toggle[aria-expanded="true"] i:not(:where(.home-surface, .home-surface *)) {background:var(--gold);transform:scale(1.5)}
```

## styles/06-concept-and-art-overrides.css:411

```css
nav .nav-menu:not(:where(.home-surface, .home-surface *)) {position:relative}
```

## styles/06-concept-and-art-overrides.css:412

```css
nav .nav-controls:not(:where(.home-surface, .home-surface *)) {
  position:absolute!important;top:54px;right:0;min-width:310px;padding:14px!important;
  display:flex!important;justify-content:flex-end;gap:8px!important;
  background:rgba(3,7,10,.94);border:1px solid rgba(232,230,225,.09);box-shadow:0 24px 70px rgba(0,0,0,.42);
  backdrop-filter:blur(22px);opacity:0;visibility:hidden;transform:translateY(-8px);pointer-events:none;
  transition:opacity .28s ease,transform .42s cubic-bezier(.23,1,.32,1),visibility .28s!important;
}
```

## styles/06-concept-and-art-overrides.css:419

```css
nav .nav-controls.is-open:not(:where(.home-surface, .home-surface *)) {opacity:1;visibility:visible;transform:translateY(0);pointer-events:auto}
```

## styles/06-concept-and-art-overrides.css:420

```css
nav .nav-controls .func-btn:not(:where(.home-surface, .home-surface *)) {background:transparent!important;border-color:rgba(232,230,225,.1)!important}
```

## styles/06-concept-and-art-overrides.css:526

```css
.nav-utility-toggle:not(:where(.home-surface, .home-surface *)) {display:none!important}
```

## styles/06-concept-and-art-overrides.css:526

```css
nav .nav-controls:not(:where(.home-surface, .home-surface *)) {position:static!important;min-width:0!important;opacity:1!important;visibility:visible!important;transform:none!important;pointer-events:auto!important;background:transparent!important;border:0!important;box-shadow:none!important}
```

## styles/07-responsive-and-layout.css:9

```css
.nav-menu:not(:where(.home-surface, .home-surface *)) {max-height:calc(var(--empath-vh) - 64px)!important;overflow-y:auto!important;overscroll-behavior:contain!important;padding-bottom:calc(24px + var(--empath-safe-bottom))!important}
```

## styles/07-responsive-and-layout.css:10

```css
.nav-menu:not(:where(.home-surface, .home-surface *)),
.nav-letters:not(:where(.home-surface, .home-surface *)),
.nav-controls:not(:where(.home-surface, .home-surface *)) {max-width:100%!important;min-width:0!important}
```

## styles/07-responsive-and-layout.css:98

```css
.nav-logo:not(:where(.home-surface, .home-surface *)) {font-size:18px!important;line-height:1!important;letter-spacing:5px!important;white-space:nowrap!important}
```

## styles/07-responsive-and-layout.css:99

```css
.hamburger:not(:where(.home-surface, .home-surface *)) {width:44px!important;height:44px!important;padding:10px 8px!important;display:flex!important;align-items:flex-end!important;justify-content:center!important;flex-shrink:0!important}
```

## styles/07-responsive-and-layout.css:100

```css
.hamburger span:not(:where(.home-surface, .home-surface *)) {width:28px!important;height:1px!important;flex:none!important}
```

## styles/07-responsive-and-layout.css:102

```css
.nav-menu:not(:where(.home-surface, .home-surface *)) {
    position:fixed!important;top:calc(64px + var(--empath-safe-top))!important;right:0!important;bottom:auto!important;left:0!important;
    width:100vw!important;height:calc(var(--empath-vh) - 64px - var(--empath-safe-top))!important;
    max-width:none!important;max-height:none!important;margin:0!important;
    padding:34px max(22px,var(--empath-safe-right)) calc(34px + var(--empath-safe-bottom)) max(22px,var(--empath-safe-left))!important;
    display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:30px!important;
    overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain!important;
    background:rgba(2,7,11,.985)!important;border:0!important;border-top:1px solid rgba(255,255,255,.06)!important;
    opacity:0!important;visibility:hidden!important;pointer-events:none!important;
    transform:translate3d(0,-18px,0)!important;
    transition:opacity .3s ease,transform .45s cubic-bezier(.23,1,.32,1),visibility 0s linear .45s!important;
  }
```

## styles/07-responsive-and-layout.css:114

```css
.nav-menu.show:not(:where(.home-surface, .home-surface *)) {
    opacity:1!important;visibility:visible!important;pointer-events:auto!important;transform:none!important;
    transition:opacity .3s ease,transform .45s cubic-bezier(.23,1,.32,1),visibility 0s!important;
  }
```

## styles/07-responsive-and-layout.css:118

```css
.nav-letters:not(:where(.home-surface, .home-surface *)) {display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important;width:100%!important}
```

## styles/07-responsive-and-layout.css:119

```css
.nav-letter:not(:where(.home-surface, .home-surface *)) {width:100%!important;height:58px!important;border:1px solid rgba(255,255,255,.09)!important;font-size:17px!important;background:rgba(255,255,255,.018)!important}
```

## styles/07-responsive-and-layout.css:120

```css
.nav-letter:not(:where(.home-surface, .home-surface *))::after {left:30%!important;right:30%!important;bottom:8px!important}
```

## styles/07-responsive-and-layout.css:121

```css
.nav-controls:not(:where(.home-surface, .home-surface *)) {display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;width:100%!important}
```

## styles/07-responsive-and-layout.css:122

```css
.nav-controls>*:not(:where(.home-surface, .home-surface *)) {width:100%!important;min-width:0!important}
```

## styles/07-responsive-and-layout.css:123

```css
.nav-controls .func-btn:not(:where(.home-surface, .home-surface *)) {width:100%!important;height:48px!important;padding:0 10px!important;border-radius:2px!important;font-size:11px!important;white-space:normal!important}
```

## styles/07-responsive-and-layout.css:124

```css
.lang-dropdown-wrapper:not(:where(.home-surface, .home-surface *)) {grid-column:1/-1!important;width:100%!important}
```

## styles/07-responsive-and-layout.css:125

```css
.lang-dropdown-wrapper>.func-btn:not(:where(.home-surface, .home-surface *)) {width:100%!important}
```

## styles/07-responsive-and-layout.css:126

```css
.lang-dropdown-list:not(:where(.home-surface, .home-surface *)) {position:static!important;width:100%!important;max-height:240px!important;margin-top:8px!important;overflow-y:auto!important;box-shadow:none!important}
```

## styles/07-responsive-and-layout.css:127

```css
.hsp-first-visit-tooltip:not(:where(.home-surface, .home-surface *)) {display:none!important}
```

## styles/07-responsive-and-layout.css:137

```css
.nav-menu:not(:where(.home-surface, .home-surface *)) {padding-left:18px!important;padding-right:18px!important}
```

## styles/07-responsive-and-layout.css:138

```css
.nav-controls:not(:where(.home-surface, .home-surface *)) {grid-template-columns:1fr!important}
```

## styles/07-responsive-and-layout.css:139

```css
.lang-dropdown-wrapper:not(:where(.home-surface, .home-surface *)) {grid-column:auto!important}
```

## styles/07-responsive-and-layout.css:371

```css
#creator-btn:not(:where(.home-surface, .home-surface *)),
#fortune-spark,
#breathe-btn,
.footer-privacy-btn:not(:where(.home-surface, .home-surface *)),
.hsp-tooltip-close:not(:where(.home-surface, .home-surface *)),
.lang-option:not(:where(.home-surface, .home-surface *)) {
  appearance: none;
  -webkit-appearance: none;
  font: inherit;
}
```

## styles/07-responsive-and-layout.css:382

```css
#creator-btn:not(:where(.home-surface, .home-surface *)),
#fortune-spark,
#breathe-btn,
.footer-privacy-btn:not(:where(.home-surface, .home-surface *)),
.hsp-tooltip-close:not(:where(.home-surface, .home-surface *)) {
  border: 0;
  background: transparent;
  color: inherit;
}
```

## styles/07-responsive-and-layout.css:411

```css
.hsp-tooltip-close:not(:where(.home-surface, .home-surface *)) {
  min-width: 32px;
  min-height: 32px;
  padding: 0;
  cursor: pointer;
}
```

## styles/07-responsive-and-layout.css:418

```css
.lang-option:not(:where(.home-surface, .home-surface *)) {
  display: block;
  width: 100%;
  padding: 12px 16px;
  border: 0;
  border-bottom: 1px solid rgba(255,255,255,.08);
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
}
```

## styles/07-responsive-and-layout.css:676

```css
html.empath-inapp-instagram nav:not(:where(.home-surface, .home-surface *)),
html.empath-inapp-instagram .nav-menu:not(:where(.home-surface, .home-surface *)),
html.empath-inapp-instagram .empath-inapp-tip {
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }
```
