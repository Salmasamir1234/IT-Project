# PHANTOM AR STUDIO

A beginner-first, browser-local WebAR learning studio. Open the hosted HTTPS site, or serve dist/ over localhost with node server.mjs. No build is required to run the included interface. Node is only a local server convenience; any static HTTPS hosting works.

Start in Basic mode. Create a marker, explore a static centimeter-based cube, import a GLB or self-contained GLTF, edit materials, test AR, choose a website design, add optional project owners, inspect the actual files, then export a complete independent website.

Files are stored in browser IndexedDB. Download backups before changing devices. Code preview is isolated without camera access. Use the AR Testing stage for the trusted camera path. A working preview does not certify physical tracking or scale.

Run node --test tests/core.test.mjs tests/export.test.mjs tests/identity.test.mjs tests/journey.test.mjs tests/ar-driver.test.mjs tests/cube-placement.test.mjs tests/education.test.mjs for the current automated suite. Rebuild visitor bundles with node build-standalone.mjs when editing their source; the repository contains its original pinned esbuild binary for Windows.

See docs/EDUCATIONAL-RELEASE.md for implemented behavior, tests, limitations, library licenses and rollback instructions.

Developed by Ayman Hani Ahmad — 2027.


## Workspace interface update
Journey navigation now opens as an accessible dismissible drawer. Code Studio has a collapsible grouped explorer, dark syntax highlighting, font sizing, line wrapping, separate Code/Preview layouts and a resizable split view. Generated HTML and CSS are formatted with locally bundled Prettier 3.4.2 (MIT); manual overrides are preserved. Multiline stylesheet and script tags are supported in the isolated preview. All 55 automated tests pass; desktop and 390px mobile layout checked.


## Neon Signal visual release
Builder-only futuristic dark and light appearance with locally hosted Space Grotesk (SIL OFL), violet/magenta/cyan gradients, interactive glitch accents and motion respecting reduced-motion preferences. Exact header credit: BY AYMAN HANI AHMAD. Navigation is initially open, docks on desktop, closes after mobile step selection, and remembers explicit open/close preference. Appearance preference is restored before first paint. Student exports remain independent of the builder visual theme.
