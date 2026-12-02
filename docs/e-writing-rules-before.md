# E writing surface: source rule inventory

Baseline: d63fd9e28c025e0658cb704e612e97ab1c91f694. Dedicated selectors below are retired and consolidated in 12-e-writing.css. Shared reading controls already exclude .reading-surface. Crisis support, feed and drift reading styles remain.

## styles/02-room-foundations.css:2

```css
#room-e{background: radial-gradient(circle at 70% 30%, #1a2a3a 0%, #0c1824 60%);}
```

## styles/02-room-foundations.css:3

```css
#room-e .room-letter{color:var(--e);}
```

## styles/02-room-foundations.css:3

```css
#room-e .room-tag{color:var(--e);}
```

## styles/02-room-foundations.css:4

```css
#room-e .send-btn{border-color:var(--e);color:var(--e);}
```

## styles/02-room-foundations.css:5

```css
#room-e .send-btn:hover{background:rgba(123,143,161,.15); box-shadow: 0 0 16px rgba(123,143,161,0.3); transform: translateY(-2px);}
```

## styles/02-room-foundations.css:6

```css
.e-warning{ font-size:13px; color:var(--amber); margin-bottom:16px; letter-spacing:1px; line-height:1.6; opacity: 0.95; }
```

## styles/02-room-foundations.css:7

```css
.e-anon-label{ font-size:12px;letter-spacing:3px;color:rgba(123,143,161,.8);margin-bottom:8px; font-weight:bold;}
```

## styles/02-room-foundations.css:11

```css
.e-mode-toggle { display: flex; gap: 12px; margin-bottom: 16px; }
```

## styles/02-room-foundations.css:12

```css
.e-mode-btn { background: rgba(0,0,0,0.3); border: 1px solid rgba(123,143,161,0.3); color: rgba(123,143,161,0.6); padding: 10px 20px; border-radius: 20px; font-size: 13px; cursor: pointer; transition: all 0.3s; font-family: 'Noto Sans TC', sans-serif; letter-spacing: 1px; font-weight: bold;}
```

## styles/02-room-foundations.css:13

```css
.e-mode-btn.active { border-color: var(--e); color: var(--e); background: rgba(123,143,161,0.15); box-shadow: 0 0 10px rgba(123,143,161,0.2); }
```

## styles/02-room-foundations.css:14

```css
.e-mode-btn:hover { background: rgba(123,143,161,0.2); color: var(--fog); }
```

## styles/02-room-foundations.css:16

```css
#e-draw-wrap { display: none; width: 100%; max-width: 600px; position: relative; }
```

## styles/02-room-foundations.css:17

```css
#e-draw-canvas { display:block; width:100%; height:220px; position:relative; z-index:1; background:rgba(0,0,0,0.45); border:1px dashed rgba(123,143,161,0.5); border-radius:6px; cursor:crosshair; touch-action:none; -ms-touch-action:none; pointer-events:auto; user-select:none; -webkit-user-select:none; box-shadow:inset 0 2px 15px rgba(0,0,0,0.5); }
```

## styles/02-room-foundations.css:18

```css
.e-draw-tools { position:absolute; z-index:2; bottom:12px; right:12px; display:flex; gap:8px; }
```

## styles/02-room-foundations.css:19

```css
.e-tool-btn { background: rgba(8, 13, 18, 0.8); border: 1px solid rgba(123,143,161,0.4); color: rgba(123,143,161,0.9); padding: 6px 14px; font-size: 11px; border-radius: 4px; cursor: pointer; letter-spacing: 2px; transition: all 0.2s;}
```

## styles/02-room-foundations.css:20

```css
.e-tool-btn:hover { background: rgba(123,143,161,0.3); color: var(--white); }
```

## styles/02-room-foundations.css:31

```css
.e-delivery-choice{max-width:600px;margin-top:24px;padding-top:22px;border-top:1px solid rgba(123,143,161,.18);}
```

## styles/02-room-foundations.css:32

```css
.e-delivery-choice[hidden]{display:none;}
```

## styles/02-room-foundations.css:33

```css
.e-delivery-label{margin:0 0 12px;font:400 12px 'Noto Sans TC',sans-serif;letter-spacing:.18em;color:rgba(232,230,225,.62);}
```

## styles/02-room-foundations.css:34

```css
.e-delivery-options{display:grid;grid-template-columns:1fr 1.35fr;gap:10px;}
```

## styles/02-room-foundations.css:35

```css
.e-delivery-btn{min-height:48px;padding:10px 16px;border:1px solid rgba(123,143,161,.28);background:rgba(3,10,17,.24);color:rgba(232,230,225,.56);font:400 12px 'Noto Serif TC',serif;line-height:1.55;letter-spacing:.08em;cursor:pointer;transition:border-color .3s ease,background .3s ease,color .3s ease,transform .3s ease;}
```

## styles/02-room-foundations.css:36

```css
.e-delivery-btn:hover{border-color:rgba(123,143,161,.62);color:var(--fog);transform:translateY(-1px);}
```

## styles/02-room-foundations.css:37

```css
.e-delivery-btn.active{border-color:rgba(154,184,207,.72);background:rgba(123,143,161,.12);color:#e3edf4;box-shadow:inset 0 0 24px rgba(123,143,161,.07);}
```

## styles/02-room-foundations.css:38

```css
.e-delivery-hint{min-height:22px;margin:12px 0 0;font-size:11px;line-height:1.8;letter-spacing:.07em;color:rgba(232,230,225,.42);}
```

## styles/02-room-foundations.css:57

```css
.e-delivery-options{grid-template-columns:1fr;}
```

## styles/02-room-foundations.css:58

```css
.e-delivery-btn{width:100%;}
```

## styles/04-page-and-art-direction.css:161

```css
#room-e{--room-accent:123,143,161;background:radial-gradient(ellipse at 78% 18%,rgba(78,112,148,.22),transparent 38%),linear-gradient(145deg,#0c1824,#07111b 58%,#050b12);}
```

## styles/05-editorial-and-microdetails.css:116

```css
.e-tool-btn,
.echo-btn {
    font-size: 11px !important;
    font-weight: 400 !important;
    letter-spacing: 0.14em !important;
}
```

## styles/05-editorial-and-microdetails.css:124

```css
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

## styles/05-editorial-and-microdetails.css:169

```css
.send-btn:not(:where(.reading-room, .reading-surface, .reading-surface *)),
.action-btn:not(:where(.reading-surface, .reading-surface *)),
.ob-btn,
.e-mode-btn,
.e-tool-btn,
.echo-btn {
    transition:
        color 320ms ease,
        background-color 320ms ease,
        border-color 320ms ease,
        opacity 320ms ease,
        transform 320ms cubic-bezier(.22,.61,.36,1) !important;
}
```

## styles/05-editorial-and-microdetails.css:209

```css
#room-e .e-mode-toggle {
    margin-bottom: 24px !important;
}
```

## styles/05-editorial-and-microdetails.css:212

```css
#room-e .input-area,
#room-e #e-draw-wrap {
    margin-bottom: 32px !important;
}
```

## styles/05-editorial-and-microdetails.css:216

```css
#room-e .send-btn {
    margin-top: 8px !important;
    margin-bottom: 80px !important;
}
```

## styles/06-concept-and-art-overrides.css:327

```css
#room-e{
  display:grid!important;grid-template-columns:minmax(320px,.82fr) minmax(390px,1.18fr)!important;
  grid-template-areas:
    "compose archive"!important;
  column-gap:clamp(64px,9vw,150px)!important;align-items:start!important;align-content:center!important;
  padding:clamp(120px,12vw,184px) clamp(32px,8vw,132px)!important;
  background:
    radial-gradient(circle at 78% 44%,rgba(123,143,161,.07),transparent 33%),
    linear-gradient(115deg,#09131d 0 48%,#071019 48% 100%)!important;
}
```

## styles/06-concept-and-art-overrides.css:337

```css
#room-e::after{content:'ARCHIVE OF UNFINISHED LETTERS';position:absolute;right:clamp(28px,4vw,64px);top:50%;writing-mode:vertical-rl;transform:translateY(-50%);font:10px 'Cormorant Garamond',serif;letter-spacing:.32em;color:rgba(232,230,225,.15)}
```

## styles/06-concept-and-art-overrides.css:338

```css
#room-e>.e-compose-panel{grid-area:compose!important;position:relative!important;width:100%!important;min-width:0!important;align-self:start!important}
```

## styles/06-concept-and-art-overrides.css:339

```css
#room-e .e-compose-panel>.room-title-wrap{margin-bottom:32px!important}
```

## styles/06-concept-and-art-overrides.css:340

```css
#room-e .e-compose-panel>.desc-wrap{margin-bottom:24px!important}
```

## styles/06-concept-and-art-overrides.css:341

```css
#room-e .e-compose-panel>.e-warning{margin:0 0 24px!important}
```

## styles/06-concept-and-art-overrides.css:342

```css
#room-e .e-compose-panel>.e-anon-label{margin:0 0 16px!important}
```

## styles/06-concept-and-art-overrides.css:343

```css
#room-e .e-compose-panel>.e-mode-toggle{margin:0 0 8px!important;display:flex!important;gap:8px!important}
```

## styles/06-concept-and-art-overrides.css:344

```css
#room-e .e-compose-panel>.e-mode-hint{margin:0 0 20px!important;color:rgba(232,230,225,.4)!important;font-size:11px!important;line-height:1.8!important;letter-spacing:.08em!important}
```

## styles/06-concept-and-art-overrides.css:345

```css
#room-e .e-compose-panel>#e-input{width:100%!important;margin:0!important;min-height:168px!important}
```

## styles/06-concept-and-art-overrides.css:346

```css
#room-e .e-compose-panel>#e-char{display:block!important;margin:8px 0 0!important;text-align:right!important}
```

## styles/06-concept-and-art-overrides.css:347

```css
#room-e .e-compose-panel>#e-draw-wrap{width:100%!important;margin:0!important}
```

## styles/06-concept-and-art-overrides.css:348

```css
#room-e .e-compose-panel>br{display:none!important}
```

## styles/06-concept-and-art-overrides.css:349

```css
#room-e .e-compose-panel>#e-submit-btn{margin:24px 0 0!important}
```

## styles/06-concept-and-art-overrides.css:426

```css
#room-e{display:block!important;padding:112px 24px 80px!important;background:#09131d!important}
```

## styles/06-concept-and-art-overrides.css:427

```css
#room-e>.e-compose-panel{display:block!important}
```

## styles/06-concept-and-art-overrides.css:429

```css
#room-e::after{display:none}
```

## styles/07-responsive-and-layout.css:12

```css
#room-e,
#room-p,
#room-t {height:auto!important;min-height:var(--empath-vh)!important;overflow-y:visible!important}
```

## styles/07-responsive-and-layout.css:35

```css
#room-e{padding-left:max(20px,var(--empath-safe-left))!important;padding-right:max(20px,var(--empath-safe-right))!important}
```

## styles/07-responsive-and-layout.css:36

```css
#room-e>.e-compose-panel,#room-e>.e-feed-container{max-width:100%!important;min-width:0!important}
```

## styles/07-responsive-and-layout.css:39

```css
#e-draw-wrap,#e-draw-canvas{max-width:100%!important}
```

