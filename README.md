# Between Layers Therapy

A Romanian-language website demo for a fictional psychotherapy practice. Visitors can explore interactive illustrations and preview a personalized site for their own practice.

[Open the live demo](https://iulian880.github.io/between-layers-therapy-demo/)

## Try the demo

- [Explore therapy topics](https://iulian880.github.io/between-layers-therapy-demo/#abordare) with the tabs, arrow keys or a horizontal swipe. The WebGL 2 particle field responds to the selected topic. Each animation has its own pause control, and reduced-motion mode uses static artwork.
- [Personalize the cover](https://iulian880.github.io/between-layers-therapy-demo/#proiect) with a practice name, three collages and three color palettes. Include the design in a plain-text brief to download or open in your email app.

The booking form simulates an appointment locally. It does not reserve a real slot or send a request to a therapist.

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
