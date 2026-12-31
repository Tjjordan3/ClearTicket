# ClearTicket demo

Static demo site for ClearTicket. It shows five canned cases: messy intake on one side, a structured ticket on the other. Nothing is uploaded, and no model is called.

## Open locally on Windows 11

1. Open this folder in File Explorer.
2. Double-click `index.html`, or open it in Edge or Chrome.

The case data is loaded from a script file, so the page works from disk. Copy works most reliably from localhost or HTTPS. If the browser blocks the clipboard, ClearTicket selects the ticket text so you can press Ctrl+C.

To serve the folder locally:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Publish to GitHub Pages

The live demo is published from this repository with GitHub Pages.

1. Push to `main`.
2. In the repository settings, open Pages.
3. Set the source to **Deploy from a branch**, branch **main**, folder **/ (root)**.
4. Open `https://tjjordan3.github.io/ClearTicket/`.

No build step is required. The site is plain HTML, CSS, and JavaScript. `SPEC.md` stays local and is not published.

## What this demo is not

This is Weekend 1 of the product spec: a landing page and five handmade demo pairs. Upload, disclosure, model calls, technician sign-in, PDF export, and share links are out of scope here.
