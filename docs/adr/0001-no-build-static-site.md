# No-build static site with pinned CDN dependencies

The workspace had no frontend tooling, so the site is plain HTML, CSS and ES modules with no bundler or package step. GSAP 3 + ScrollTrigger and Google Fonts load from pinned CDNs, with system font fallbacks. This keeps the page reviewable as static files and avoids a framework build for a single page; the trade-off is a runtime dependency on the CDNs and no compile-time type checking.

## Considered Options

- **Vanilla static site** — chosen: no build tooling, direct preview with a static server.
- **React + Vite** — rejected: the workspace had no existing tooling, and the page does not need component state or a bundler.
- **Self-hosted dependencies** — deferred: pinned CDN files are simpler for now and can be swapped for local copies if offline support becomes a requirement.
