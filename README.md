# LOTA — made loop by loop

A responsive handmade-crochet brand landing page built with **plain HTML, CSS and JavaScript**. There is no React, Vite, JSX, npm package setup or frontend framework.

## Open the project

1. Extract the ZIP file.
2. Open the `lota-vanilla` folder in VS Code.
3. Open `index.html` with the VS Code Live Server extension (recommended), or use any local static web server.
4. The page begins with the 4.5-second splash screen, then opens the sign-in screen. Choose **Continue as guest** to preview the website.

Because the project uses JavaScript modules, do not open `index.html` directly as a `file://` URL. Use Live Server or another local HTTP server.

## What's included

- 4.5-second animated splash screen.
- Sign-in and account-creation interface.
- Google sign-in interface.
- Guest demo access that works without Firebase.
- Responsive Home, Shop, Our Story and footer sections.
- Mobile hamburger navigation and smooth section scrolling.
- Product cards with photos and sample prices.
- The exact generated LOTA homepage background at `public/images/lota-hero-background.png`.
- Your transparent crochet-hooks and yarn-ball images in `public/images/story/`.
- Recreated LOTA yarn-inspired SVG wordmark.
- CSS animations and responsive layouts.

## Firebase setup (optional, when ready)

Firebase Authentication is optional for previewing. Guest mode works without Firebase. To activate real email/password, Google and anonymous authentication:

1. Create a project at https://console.firebase.google.com/.
2. Register a Web App in Project Overview (the `</>` icon).
3. In **Build → Authentication → Get started**, enable **Email/Password**, **Google** and **Anonymous** sign-in providers. Google requires a support email.
4. Open `js/firebase-config.js` and enter the web app configuration values supplied by Firebase into the matching fields.
5. Run the website through Live Server or a local HTTP server and test the sign-in methods.
6. When deploying, add the deployed domain to Firebase Authentication's **Authorized domains** list.

The Firebase JavaScript SDK is imported directly from Google's CDN only when Firebase is configured and a real sign-in action is selected. No framework or build tool is used. Firebase web configuration is intended for client-side use; protect your data with appropriate Firebase security rules.

## Replacing images

- Homepage background: replace `public/images/lota-hero-background.png` (keep the same filename), or update the CSS path in `css/styles.css`.
- Story images: replace `public/images/story/crochet-hooks.png` and `public/images/story/yarn-balls.png` while keeping their filenames, or update the image paths in `js/templates.js`.
- Shop products: put photos in `public/images/products/`, then edit names, prices and file names in `js/products.js`.

## Project structure

```text
lota-vanilla/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   ├── app.js          (state and user actions)
│   ├── templates.js    (screen HTML)
│   ├── products.js     (shop products)
│   ├── auth.js         (Firebase sign-in)
│   └── firebase-config.js
└── public/
    └── images/
        ├── favicon.svg
        ├── lota-hero-background.png
        ├── products/
        └── story/
            ├── crochet-hooks.png
            └── yarn-balls.png
```

## Notes

This is a front-end practice/demo project, not a production e-commerce system. Sample product names and prices are fictional. WhatsApp ordering is intentionally not implemented yet. Before using it with real customers, add accurate business information, privacy/terms content, test all account flows and review Firebase security.
