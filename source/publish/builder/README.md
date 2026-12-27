# PHANTOM AR STUDIO

A beginner-first, browser-local WebAR learning studio. Open the hosted HTTPS site, or serve dist/ over localhost with node server.mjs. No build is required to run the included interface. Node is only a local server convenience; any static HTTPS hosting works.

Start in Basic mode. Create a marker, explore a static centimeter-based cube, import a GLB or self-contained GLTF, edit materials, test AR, choose a website design, add optional project owners, inspect the actual files, then export a complete independent website.

Files are stored in browser IndexedDB. Download backups before changing devices. Code preview is isolated without camera access. Use the AR Testing stage for the trusted camera path. A working preview does not certify physical tracking or scale.

Run node --test tests/core.test.mjs tests/export.test.mjs tests/identity.test.mjs tests/journey.test.mjs tests/ar-driver.test.mjs tests/cube-placement.test.mjs tests/education.test.mjs for the current automated suite. Rebuild visitor bundles with node build-standalone.mjs when editing their source; the repository contains its original pinned esbuild binary for Windows.

See docs/EDUCATIONAL-RELEASE.md for implemented behavior, tests, limitations, library licenses and rollback instructions.

Developed by Ayman Hani Ahmad — 2027.
