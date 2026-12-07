# architect-website

Portfolio site for Studio Architetto Ciantia. React 18 + MUI, built with Vite, hosted on Firebase Hosting.

## Setup

Requires Node 20.19+.

```bash
npm install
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

The form posts directly to [Web3Forms](https://web3forms.com) (free plan, 250 messages/month),
which emails each message to the studio inbox. No backend is needed.

- The access key is set in `src/pages/Contact.tsx` (`WEB3FORMS_ACCESS_KEY`). It is public by
  design: it can only deliver to the inbox it was created for.
- Replying to the notification email answers the visitor directly (`replyto`).
- Spam: the hidden `botcheck` field is rejected by Web3Forms; hCaptcha can be enabled later
  from the Web3Forms dashboard if needed.
