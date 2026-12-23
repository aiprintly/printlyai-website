# PrintlyAI website

The public homepage. React + Vite, plain CSS, no UI library.

To see it without installing anything, open `preview.html` in a browser. The demo form there only pretends to send.

## Run it

Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev      # local site with live reload
npm run build    # production files in dist/
npm run preview  # serve the production build
```

## Where things are

| Path | What it holds |
|---|---|
| `src/config.js` | Prices, business name, support email, footer and menu links |
| `src/styles.css` | All styles. Colours and fonts are at the top |
| `src/components/` | One file per page section |
| `src/components/PrintFlow.jsx` | The 3D cards |
| `src/components/ui.jsx` | Button, icon, tick list and logo |
| `src/lib/demoForm.js` | Demo form checks and sending |

## Connect the demo form

1. Copy `.env.example` to `.env`.
2. Set `VITE_DEMO_ENDPOINT` to the public lead URL.
3. Run `npm run build` again. Vite reads this value at build time.

The form sends a JSON `POST`:

```json
{ "shop": "", "person": "", "phone": "", "email": "", "area": "", "message": "" }
```

This shape is a proposal, so match it to the real API. Any 2xx reply shows "Request received". Anything else shows the retry message. The API must allow the website's origin (CORS), validate again and limit repeated requests.

`npm run dev` uses mock mode and sends nothing. A production build with no endpoint shows the retry message, so it never claims a lost request was received.

## Before launch

- [ ] Set the business name and support email in `src/config.js`
- [ ] Get prices approved, then set `showPrices` to `true`
- [ ] Add the vendor login, terms and refund links in `src/config.js`. Empty ones show as plain text
- [ ] Publish the reviewed privacy policy and update the `privacy` link
- [ ] Decide whether the 3D cards should start with the QR scan. The brief says students upload only after opening a shop's page
- [ ] Add the canonical URL, Open Graph image and sitemap once the domain is confirmed
