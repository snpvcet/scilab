# SRADDHAN CS – Scilab Computing Lab (Stage 1)

## What this package contains
- Independent responsive Scilab workspace UI.
- Scilab script editor with line numbers.
- Starter examples: basic commands, matrix operations, bisection, plotting.
- Open `.sce` / `.sci` / `.txt` files.
- Save drafts in browser local storage.
- Download `.sce` files.
- No modification to the existing portal `app.js` or Supabase database.

## Deploy to your existing Cloudflare Pages site
1. Download and extract this ZIP.
2. In the existing GitHub repository `snpvcet/mathlab-website`, create a folder named `scilab`.
3. Upload `index.html`, `scilab.css`, and `scilab.js` into that folder.
4. Commit and allow Cloudflare Pages to deploy.
5. Open `https://mathlab-website.pages.dev/scilab/`.

## Important Stage 1 limitation
This is the application shell, not a functioning Scilab interpreter. The Run button deliberately reports that the engine is not connected; it does not pretend to execute code. A genuine in-browser runtime must be integrated and tested in Stage 2. An experimental Scilab WebAssembly port has been discussed by the Scilab community, but it must be assessed for stability, licensing, browser compatibility, file access, plotting and mobile performance before production use.

## Portal link
The live portal currently has a Scientific Computing Suite entry. Add a Scilab tile/link in that existing area in a later integration step, pointing to `/scilab/`. The new app is independently deployable and does not require changing the portal's existing `app.js`.

## Authentication
Stage 1 does not enforce Supabase authentication inside this standalone page. Before exposing the app to students, Stage 2/3 must add a verified session check using the same Supabase project and publishable/anon key, and protect the execution service. Do not put a Supabase service-role/secret key in browser code.

## Files
- `index.html` – application layout
- `scilab.css` – responsive styling
- `scilab.js` – editor, examples and local file actions
