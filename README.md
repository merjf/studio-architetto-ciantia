# architect-website

Portfolio site for Studio Architetto Ciantia. React 18 + MUI, built with Vite, hosted on Firebase Hosting.

## Setup

Requires Node 20.19+.

```bash
npm install
(cd functions && npm install)
npm run dev            # http://localhost:3000
```

## Build and deploy

```bash
npm run build          # outputs to build/
npm run preview        # optional: serve the production build locally
firebase deploy
```

## Adding project images

Images are served from `src/assets/images/work/<folder>/<n>.webp`. Resize before adding
(max ~2048px on the long edge, quality ~80), for example:

```bash
cwebp -q 80 -m 6 -metadata none -resize 2048 0 input.jpg -o 1.webp
```

## Contact form

The form posts to `/api/contact`, a Cloud Function (`functions/index.js`, region europe-west1)
that validates the input, rate-limits by IP and sends the message through the EmailJS REST API.
The EmailJS credentials live in Firebase secrets (Secret Manager), never in the browser bundle.
Requires the Blaze plan.

One-time setup:

```bash
firebase functions:secrets:set EMAILJS_SERVICE_ID
firebase functions:secrets:set EMAILJS_TEMPLATE_ID
firebase functions:secrets:set EMAILJS_PUBLIC_KEY
firebase functions:secrets:set EMAILJS_PRIVATE_KEY
```

In the EmailJS dashboard (Account > Security): enable "Allow EmailJS API for non-browser
applications" and "Use Private Key".

Local testing: put dummy or real values in `functions/.secret.local` (git-ignored), run
`firebase emulators:start --only functions` and `npm run dev`; Vite proxies `/api/contact`
to the emulator.
