# Between Layers Therapy

A Romanian-language website demo for a fictional psychotherapy practice. Visitors can explore interactive illustrations and preview a personalized site for their own practice.

[Open the live demo](https://iulian880.github.io/between-layers-therapy-demo/)

## Try the demo

- [Explore therapy topics](https://iulian880.github.io/between-layers-therapy-demo/#abordare) with the tabs, arrow keys or a horizontal swipe. The WebGL 2 particle field responds to the selected topic. Each animation has its own pause control, and reduced-motion mode uses static artwork.
- [Personalize the cover](https://iulian880.github.io/between-layers-therapy-demo/#proiect) with a practice name, three collages and three color palettes. Include the design in a plain-text brief to download or open in your email app.

The booking form simulates an appointment locally. It does not reserve a real slot or send a request to a therapist.

## Keyboard navigation on mobile and desktop

The source project has Playwright checks for navigation, layout and reduced motion. I also tested this static export in Chromium at 390 × 844 and 1440 × 960 pixels. With reduced motion on, the right arrow moved focus and selection from **Anxietate** to **Relații**. The left arrow moved back. Both layouts stayed within the viewport.

[Desktop capture](docs/keyboard-1440.png) · [Mobile capture](docs/keyboard-390.png) · [Try the topic tabs](https://iulian880.github.io/between-layers-therapy-demo/#abordare)

<img src="docs/keyboard-1440.png" width="650" alt="The Relații tab has keyboard focus next to the static illustration.">

## Local preview

This repository contains the static Astro output deployed to GitHub Pages. The HTML, CSS, JavaScript, fonts and images are ready to serve. No build step is required.

Asset URLs use the `/between-layers-therapy-demo/` prefix. With Python 3 installed, run the following from the **parent directory** of a checkout named `between-layers-therapy-demo`:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local demo](http://127.0.0.1:8000/between-layers-therapy-demo/) in a modern browser. Keep `_astro/` and `.nojekyll` in the deployment so GitHub Pages serves the bundled assets.

## Licensing and contact

The bundled fonts include the [DM Sans](fonts/OFL-DM-Sans.txt) and [Instrument Serif](fonts/OFL-Instrument-Serif.txt) licenses. No project-wide license is included.

[Contact Iulian Petcu about a practice website](mailto:petcuiulian@icloud.com)
