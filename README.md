# Matthieu Foll

[Scientific website](https://mfoll.github.io/) · [Career](https://mfoll.github.io/career/) · [Publications](https://mfoll.github.io/publications/) · [Software and data](https://mfoll.github.io/resources/) · [Talks](https://mfoll.github.io/talks/)

I am a computational biologist and Team Leader at the International Agency for Research on Cancer in Lyon. My work focuses on cancer genomics and computational pathology.

The [full CV and one-page summary](https://github.com/mfoll/cv) are maintained separately.

## Local development

Use Node.js 24 and npm. Run `npm ci` and `npm run dev` to start the Astro development server. To check a production build, run

```sh
npm run check
npm run build
npm test
npm run preview -- --host 127.0.0.1 --port 4397
```

With the preview running, use `npm run browser` to check navigation, accessibility and publication filters in Chromium, Firefox and WebKit. Install the browsers locally first with `npx playwright install chromium-headless-shell firefox webkit`.

## Data and assets

The publication list uses a dated snapshot. The [publications page](https://mfoll.github.io/publications/) explains the authorship and citation filters and links each entry to its source.

The photographs show the [Computational Cancer Genomics team](https://computationalcancergenomics.com/), the Medical Genomics course and scientific meetings. The banner is decorative artwork. The [DM Sans licence](public/fonts/dm-sans.txt) accompanies the site.

## Deployment

The manual GitHub Pages workflow builds the main branch and publishes only the generated site in `dist/`.
