# Napoli Itinerary – PWA
PWA instalabilă (Android/Chrome, iOS/Safari, desktop).

## Cum o publici rapid (fără cod)
1. Urcă tot folderul **NapoliPWA** pe Netlify / Vercel / GitHub Pages / Cloudflare Pages.
2. Asigură-te că `index.html`, `manifest.webmanifest`, `sw.js` sunt servite din rădăcina site-ului.
3. Accesează site-ul din Chrome (Android) → **Add to Home screen** / **Instalează aplicația**.

## Local (pentru test)
- Rulează un server static în directorul NapoliPWA (ex: `npx serve .`) și deschide `http://localhost:3000`.
- Apoi, în Chrome: **Install** (pictograma + în bara de adrese).

## Notă
- Funcții online (meteo, geocodare) vor afișa date doar cu internet. Restul funcționează offline după prima încărcare.
