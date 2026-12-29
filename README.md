# Virasat — Indian Heritage Jewellery

A responsive, heritage-inspired jewellery storefront built with HTML, CSS and vanilla JavaScript.

## Storefront features
- Traditional Indian visual identity with deep wine, antique gold and parchment tones.
- Regional discovery collections for South India, Rajasthan, Maharashtra, West Bengal, Gujarat/Kutch and Kashmir.
- Heritage-inspired catalogue with region and category labels.
- Product search, category filtering and price/name sorting.
- Shopping bag, quantity controls and wishlist persisted in browser local storage.
- WhatsApp enquiry checkout, activated after configuring business contact details.
- Responsive desktop and mobile navigation.
- Individual product detail pages at `product.html?id=PRODUCT_ID`.
- Regional collection pages at `collections.html?region=REGION`, with editorial descriptions and linked products.

## Run locally
Open `index.html` in a browser, or serve the repository folder using any static web server.

## Configure before launch
Edit the `BUSINESS` object at the top of `script.js`:
- `whatsapp`: Indian number in international format, digits only (91 + 10 digits).
- `instagram`: full public Instagram profile URL.

The current catalogue contains sample listings and indicative sample prices. Replace them with verified product photos, material and finish details, stock status, final prices, shipping, returns and privacy terms before accepting customer orders. Product images are illustrative and should be checked against the actual item. The website currently supports WhatsApp enquiries; it does not process online payments or store orders on a server.

## Deploy with GitHub Pages
1. Open the repository **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then save.
4. Open the published Pages URL shown on the same settings page.
