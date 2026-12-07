# architect-website

Portfolio site for Studio Architetto Ciantia. React 18 + MUI, built with Vite, hosted on Firebase Hosting.

## Setup

Requires Node 20.19+.

```bash
npm install
cp .env.example .env   # fill in the EmailJS IDs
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

## Contact form security

EmailJS IDs are public by design (they ship to the browser). Protect the account in the
EmailJS dashboard: restrict allowed origins to the site domain, enable reCAPTCHA, and set a rate limit.
