# keenwiix — Cozy Coffee Shop

**English** | [Русский](README.ru.md)

A warm, responsive one-page website for a coffee shop, built with React.

**Live demo:** https://keenwiix.github.io/keenwiix-coffee/

![keenwiix — Cozy Coffee Shop](docs/preview.jpg)

## Features

- Hero section, about block and photo-style gallery with a lightbox
- Menu with category tabs
- Order list with quantities and total price
- Table booking form with browser validation
- FAQ accordion and mobile navigation

## Tech stack

| Library | Purpose |
|---|---|
| React 19 | UI components |
| Headless UI | accessible dialogs, toggles and disclosures |
| React Icons | icons |
| clsx | conditional CSS classes |
| esbuild | bundler and local dev server |

## Getting started

Requires [Node.js](https://nodejs.org) 20 or newer. Check it with `node -v`.

### 1. Clone the repository (or unzip the archive and open its folder)

```bash
git clone https://github.com/keenwiix/keenwiix-coffee.git
cd keenwiix-coffee
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the dev server

```bash
npm run dev
```

Open http://localhost:5173. Stop with `Ctrl + C`. Refresh the page after saving changes.

## Production build

```bash
npm run build
npm run preview
```

The static site is written to `dist/`; preview it at http://localhost:4173. Upload the contents of `dist/` to any static hosting.

## Troubleshooting

| Problem | Fix |
|---|---|
| `npm: command not found` | Install Node.js and reopen the terminal |
| `Could not read package.json` | `cd` into the project folder |
| Port already in use | Stop the previous run or change `port` in `build.mjs` |

## Project structure

```text
build.mjs         build script and server
public/           HTML page and images
src/main.jsx      entry point
src/App.jsx       page layout and shared state
src/data.js       content
src/styles.css    styles
src/components/   page sections
```

Menu items, prices and texts live in `src/data.js`.

## Code comments

Lines in `.js`, `.jsx`, `.mjs`, `.css` and `index.html` are commented **in Russian**. JSON does not allow comments, so `package.json` is described here:

| Field | Meaning |
|---|---|
| `name`, `version` | project name and version |
| `private` | prevents accidental publishing to npm |
| `type: module` | enables `import` syntax |
| `scripts` | the `dev`, `build` and `preview` commands |
| `dependencies` | libraries used by the site |
| `devDependencies` | development tools |
| `engines` | minimum Node.js version |

## Limitations

- This is a demo project: names of items, prices, texts and contacts are placeholders.
- Forms are not connected to a server: nothing is sent, stored or paid.
- Images are illustrations, not photographs.
- Fonts are loaded from Google Fonts, with system fallbacks.

## Deployment

The site is published to GitHub Pages automatically: every push to `main` builds the project and deploys `dist/` with GitHub Actions.

## Contact

keenwiix — qmakii@mail.ru
