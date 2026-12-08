# Abdul Kayuem portfolio

This Create React App project publishes a static portfolio to the GitHub Pages
project site at `https://kayuemkhan.github.io/abdulportfolio/`.

## Search indexing on GitHub Pages

`public/robots.txt` is deployed at `/abdulportfolio/robots.txt` and points to
the project sitemap. It cannot control the hostname-root file at
`https://kayuemkhan.github.io/robots.txt`. An authoritative root-level robots
file requires either a separate `kayuemkhan.github.io` Pages repository or a
custom domain. The project-level robots file does not block indexing.

## Static SEO pages

`npm run build` runs `scripts/generate-static-pages.js` before Create React App
builds the site. The generator creates pre-rendered case-study and writing
pages, then updates `public/sitemap.xml`; this keeps their metadata available
without client-side routing.

Run `npm run verify:static` after a production build to check the generated
HTML, sitemap and raster social image.
