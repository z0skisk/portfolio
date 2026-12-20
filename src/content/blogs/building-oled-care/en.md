---
title: "Why I Built OLED care: Pushing the Web to True Black (#000000)"
description: "I bought an OLED monitor, got annoyed by grey dark modes and static UI elements, and stripped Dark Reader's engine down into a lightweight true-black extension."
date: 2026-12-20
tags: ["project", "oled", "extension"]
project: "oled-care"
---

I had wanted an OLED monitor for a long time. When I finally bought one as an upgrade and a gift to myself, the first night of browsing immediately surfaced two small annoyances that most IPS or VA screens hide.

First, almost every site's built-in "dark mode" is actually dark grey. GitHub sits around `#0d1117`, Discord `#1e1f22`, ChatGPT `#212121`, Facebook `#242526`. On an OLED panel, those pixels are still dimly lit instead of turned off. Second, static bright elements like stream logos, sidebars, and browser scrollbars stay parked in the same corner for hours, which is the exact pattern that wears OLED subpixels unevenly.

## Why not just use Dark Reader as-is?

Dark Reader's Dynamic Theme Engine is genuinely good at parsing messy stylesheets and fixing light websites. I did not want to rewrite a CSS color engine from scratch.

The problem was that Dark Reader's default output aims for dark grey (`#181a1b`) with a larger UI layer than I needed. On pure black, it also tends to invert black borders into faint grey wireframes around buttons and video players. So I extracted only the Dynamic Theme Engine and site-fix configs into a standalone, zero-runtime-dependency Manifest V3 extension (~360 KB) tuned specifically for `#000000`:

- Pure `#000000` backgrounds where `#000000` borders stay black instead of becoming phantom grey frames.
- Product and e-commerce image protection with `mix-blend-mode: multiply/darken`.
- Anti-flash startup so pages do not blink white on reload, even when the OS is set to Light mode.

## One dark-mode algorithm does not fit every site

Once I started using it daily across YouTube, Reddit, Tinhte, Wikipedia, and Google Docs, I realized websites fall into four different buckets:

1. **Light sites** (Wikipedia, Tinhte, news sites) need full recoloring down to `#000000`.
2. **Already-dark sites** (YouTube, Reddit, GitHub, Discord, X) only need their dark grey and slate surfaces snapped to `#000000`. If you invert them blindly, brand colors and subtle colored glows fall apart.
3. **Half-dark sites** declare dark mode (`data-theme="dark"`) but leave white modals or dropdowns with black text.
4. **Canvas apps** (Google Docs, Excalidraw, PDF viewers) paint pixels onto `<canvas>` instead of using CSS.

That is why OLED care has a per-site **Page Engine** toggle with four modes: `Auto`, `Full`, `Deepen`, and `Invert`. In `Auto` mode, light sites get full conversion while already-dark sites use hue-aware RGB chroma deepening so dark greys drop cleanly to `#000000` without flattening colored accents or glows.

![Tinhte converted from light theme to true black with OLED care](/assets/projects/oled-care/tinhte-after.jpg)

![Wikipedia converted to true black with Greys to black at 20%](/assets/projects/oled-care/wikipedia-after-grey20.jpg)

## Tuning tone and handling burn-in risks

True black backgrounds solve most of the problem, but bright white `#ffffff` text and dark grey overlays still feel harsh in a dim room. I split those into four independent real-time sliders (`Greys → black`, `Bright colors`, `Text brightness`, and `Image brightness` with optional video dimming) plus an independent **Scrollbar** control (`Native`, `Dark`, `Thin`, or `Hide`).

For static elements that can sit on screen for hours, I added a small set of per-site tools saved as lightweight static CSS:

- **Lights off (`Alt+Shift+Q`)**: dims everything around the active `<video>` element while keeping controls clickable.
- **Pick / Move element (`Alt+Shift+W`)**: inspects an element's real rendered color, then lets you darken (up to pure black), invert, hide, or drag it anywhere on screen using GPU-composited CSS `translate` with 8px magnetic edge snapping.
- **Cover box (`Alt+Shift+E`)**: places resizable `#000000` boxes over logos baked directly into video streams, remembering normal and fullscreen positions separately.

The nice side effect of sticking to dynamic stylesheets and static CSS injection (instead of looping over every DOM node on scroll) is low overhead. In local headless Brave tests on a 2,000-row live feed, renderer JS heap only went from 7.69 MB to 8.56 MB and idle frame gaps stayed at 7 ms.

## Try it or see all before/after comparisons

You can browse the full YouTube, Reddit, Tinhte, and Wikipedia before/after gallery in [the OLED care project section](/projects#oled-care), or grab the source and release builds on [GitHub](https://github.com/z0skisk/oled-care).
