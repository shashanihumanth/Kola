# Press

Press is a single-page site for a bespoke commercial paper press and fine-art print house. It shows how a sheet moves through the press, six poster specimens with their specifications, the four stocks Press prints on, and how to commission a run.

![Press home page](docs/screenshot.png)

## Features

- A living offset-press canvas in the hero: rotating rollers with registration marks, a travelling sheet and rhythmic ink-pass shifts between Key, Vermilion and Cobalt. The canvas pauses when offscreen and draws a static frame under reduced motion.
- A scroll-choreographed anatomy sequence that feeds raw stock in, splits the Form / Function poster into Cyan, Magenta, Yellow and Key plates, then snaps it back into registration. Below 768px the stages stack without pinning.
- A poster showcase with category filters, a Format selector for A3, A2, B1 and Custom, live millimetre dimensions, and six procedural inline-SVG posters.
- A keyboard-accessible poster dialog with the poster and its specification sheet side by side, closing on Esc, the close button or the backdrop and returning focus.
- A stock matrix with procedural swatches, hover highlighting and one inquiry CTA. Inquiry links use the placeholder `hello@press.example` and `mailto:` subjects and bodies prefilled from the selected Format.

## Requirements

- A modern browser with JavaScript and ES modules
- Python 3 for the local preview server
- Network access for Google Fonts and GSAP 3 + ScrollTrigger + CustomEase from pinned CDNs

## Install

There is no install or build step. Clone the repository.

## Usage

Start a static server from the repository root:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>.

## Configuration

None. Fonts and GSAP load from pinned CDNs; the design tokens live in `styles.css` and the approved direction is in [`docs/agents/design.md`](docs/agents/design.md).

## Structure

- `index.html` — page shell, sections and dialog
- `styles.css` — design tokens, layout and responsive rules
- `js/main.js` — mobile menu and page setup
- `js/hero.js` — canvas offset press, parallax, reduced-motion frame
- `js/anatomy.js` — pinned ScrollTrigger anatomy sequence
- `js/posters.js` — poster data, plate layers and procedural inline-SVG artwork
- `js/showcase.js` — filters and Format selector
- `js/dialog.js` — poster dialog content, focus handling and inquiry link
- `js/inquiry.js` — shared mailto builder
- `js/stock.js` — stock swatches and prefilled inquiry links

## Development

No build step or test runner. CI checks JavaScript syntax and smoke-serves the static site. Edit the static files and reload the browser. Decisions behind the stack and the procedural visuals are recorded in [`docs/adr/`](docs/adr/).
