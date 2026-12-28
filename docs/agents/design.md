# Design direction

**Product:** A single-page site for Press that shows the formats, stocks and specimens it prints, and invites visitors to commission work.
**Character:** tactile, exact, dryly confident.
**World:** the press floor and paper bench: ink drums, cotton rag, cutting mats, registration marks and warm work light.
**Moments:** the living offset press in the hero, the scroll-choreographed plate registration, and the six procedural posters in the showcase.
**Signature:** one small registration crosshair opens each section label and stamps each poster's spec sheet.

## Tokens

**Colors**
- Paper ground: `#F4F1EA`
- Sheet white: `#FBFAF6`
- Ink: `#141413`
- Vermilion: `#D94B2B` (graphics, large display and rules only; small text uses ink or cobalt)
- Blueprint Cobalt: `#1F4E79`
- Muted ink: `rgba(20, 20, 19, 0.62)`
- Hairline: `rgba(20, 20, 19, 0.14)`
- Hover wash: `rgba(20, 20, 19, 0.045)`
- Footer muted: `rgba(244, 241, 234, 0.65)`
- Anatomy plates only: Cyan `#00AEEF`, Magenta `#EC008C`, Yellow `#FFF200`, Key `#141413`

**Typefaces**
- Display: Instrument Serif, 400
- Body and UI: Inter, 400/500 (600 rarely)
- Specs and meta: JetBrains Mono, 400/500

**Type sizes**
- Wordmark: `clamp(64px, 17vw, 148px)`, line-height 0.82, tracking -0.045em
- Section heading: `clamp(40px, 6vw, 68px)`, line-height 0.95, tracking -0.03em
- Subheading: `26px`
- Lede: `18px`, line-height 1.45
- Body: `16px`, line-height 1.45
- Small: `14px`
- Mono: `12px`
- Micro labels: `11px`

**Spacing**
- `4, 8, 12, 16, 24, 32, 48, 64, 96, 128px` on a 4px grid; 24px page gutters; 1120px max content width; 96px desktop section rhythm, 56px mobile.

**Radii**
- Controls: `8px`
- Cards: `12px`
- Panels and dialogs: `16px`
- Printed sheets: square (0)

**Motion**
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)`
- Durations: `150ms` feedback, `600ms` entrances
