# Alex Sanchez Website Portfolio
![GitHub](https://img.shields.io/github/license/dev4l3x/portfolio)
![GitHub last commit](https://img.shields.io/github/last-commit/dev4l3x/portfolio)
![GitHub branch checks state](https://img.shields.io/github/checks-status/dev4l3x/portfolio/main)
![GitHub package.json dependency version (prod)](https://img.shields.io/github/package-json/dependency-version/dev4l3x/portfolio/next)
![GitHub package.json dependency version (prod)](https://img.shields.io/github/package-json/dependency-version/dev4l3x/portfolio/react)

My portfolio website made with Next.js.
## Used technologies and packages
* Next.js
* Tailwind
* js-yaml-loader - To import yaml files with webpack

## Project structure

- `pages/index.jsx` renders the portfolio sections from `resources/data.yml` at build time.
- `components/Network.jsx` draws the interactive globe.
- `pages/index.module.css` styles the homepage.
- `pages/_app.js` loads the global styles from `styles.css`.

Check the full webpage [here](https://www.asiglesias.dev)
