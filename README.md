<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/a2a14b4b-4e86-4ce2-9ae0-3dfed1f1778c

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Admin

Available pages are `/`, `/products`, `/why-unique-aroma`, and `/admin`. Open `/admin` to access the studio portal. The demo passkey is `aroma2025`; set `VITE_ADMIN_PASSWORD` in `.env.local` to change it for local previews.

This static build stores admin state and catalogue data in the browser. Before a public launch, replace `StorageService` with a server-backed database and session-based authentication. Configure the production host to serve `index.html` for `/`, `/products`, and `/admin` so direct links work.
