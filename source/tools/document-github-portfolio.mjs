import fs from 'node:fs';const root='../github/phantom-ar-studio';fs.copyFileSync('dist/identity.js',root+'/dist/identity.js');fs.mkdirSync(root+'/docs',{recursive:true});fs.mkdirSync(root+'/assets',{recursive:true});
const files={
'README.md':`<p align="center"><img src="assets/phantom-banner.svg" alt="PHANTOM AR STUDIO — Design beyond the screen" width="100%"></p>

# PHANTOM AR STUDIO

**A visual WebAR workspace that takes a student from a tracking marker to an independent website.**

Designed and developed by **Ayman Hani Ahmad**. [Live builder](https://phantom-ar-studio-2027.zidjdhd6d.chatgpt.site/) · [Architecture](docs/ARCHITECTURE.md) · [Technology](docs/TECHNOLOGY.md) · [User guide](docs/USER-GUIDE.md)

## Why this project

Students should be able to explore augmented reality without first building a web application. PHANTOM combines marker creation, 3D model inspection, material editing, live code explanations and website export in one browser workspace.

## What you can do

- Generate or import a tracking marker and download a matching pattern, PNG or print-ready PDF.
- Change cube geometry, rotation, color and transparency while seeing a live, explained code excerpt.
- Import GLB or GLTF with dependencies, inspect geometry and preserve model proportions.
- Apply a measured chair height or restore original file dimensions.
- Edit supported material properties and texture maps.
- Explore marker-based AR and supported markerless furniture workflows.
- Design a student website, enter student names and codes, inspect generated files and export a ZIP.
- Work in a locally saved, responsive workspace with dark/light appearance and collapsible navigation.

## Start locally

Node.js 20+ is recommended. The checked-in browser files are ready to serve:

~~~sh
node server.mjs
~~~

Open **http://localhost:4173**. Imported models and projects are stored in the browser; back them up before changing devices.

## Develop and verify

~~~sh
npm install
npm run check
npm test
npm run build
~~~

Building regenerates the student and AR runtime bundles; it does not deploy the builder. See [Development](docs/DEVELOPMENT.md) and [Testing](docs/TESTING.md).

## Project map

| Directory | Purpose |
|---|---|
| dist/ | Runnable application source, styles, visitor runtimes and vendored dependencies |
| tests/ | Geometry, identity, export, AR policy and generated-code checks |
| docs/ | Product, architecture, technology and maintenance documentation |
| assets/ | Repository presentation assets |

## Honest boundaries

A rendered preview does not prove real-device tracking accuracy. Camera AR depends on device/browser support, HTTPS, permission and lighting. The 90 cm chair fallback is an estimate, not a measurement. Uploaded GLB units are interpreted as meters; enter measured dimensions to calibrate. OBJ/MTL import and articulated furniture editing are not implemented.

## Source ownership

This repository is intended to remain **private**. The public builder does not provide its source archive. The JavaScript sent to a browser remains inspectable. Third-party dependencies retain their own licenses; see [Third-party notices](docs/THIRD-PARTY.md).
`,
'docs/TECHNOLOGY.md':`# Technology and languages

## Languages actually used

| Language / format | Use |
|---|---|
| JavaScript (ES modules) | Builder, Three.js scenes, state, imports, exports and browser interaction |
| JavaScript (Node.js) | Development server, runtime build and automated tests |
| HTML5 | Application shell, accessible forms and generated student websites |
| CSS3 | Responsive grids, viewport panels, themes, gradients and reduced-motion styling |
| JSON | Project configuration, backups and glTF data |
| SVG | Repository artwork and validated geometric marker input |
| Markdown | Documentation and portfolio case study |
| GLSL (dependency internals) | Three.js rendering shaders; not a custom application shader system |

GLB is a binary glTF asset container. PATT is an ARToolKit tracking pattern, not a programming language. There is no Python, PHP, Java, C# or TypeScript application layer in this release. No React, Vue, database server or authentication backend is required.

## Libraries and platform APIs

- **Three.js r170**, OrbitControls, GLTFLoader and GLTFExporter: 3D rendering and asset conversion.
- **A-Frame and AR.js**: marker-based camera scenes.
- **model-viewer**: supported furniture viewing and platform-dependent AR integration.
- **CodeMirror 5.65.18**: generated-file editing.
- **Prettier 3.4.2**: readable generated HTML/CSS and manual file formatting.
- **jsPDF 2.5.2**: printable marker documents.
- **fflate**: ZIP packaging.
- **Space Grotesk**: locally hosted interface font under SIL OFL.
- **esbuild 0.24.0**: development-time browser runtime bundling.
- **@napi-rs/canvas 0.1.100**: canvas/image adapters in Node integration tests.
- Browser APIs: WebGL, IndexedDB, Canvas, File/Blob, fullscreen, clipboard and camera-related APIs through the AR runtimes.

Vendored licenses and source headers are authoritative for redistributed dependencies.
`,
'docs/ARCHITECTURE.md':`# Architecture

The application is a static browser client. A small Node HTTP server is supplied for local development, not as a production backend.

~~~mermaid
flowchart LR
  UI[Builder controls] --> State[Project state]
  State --> Scene[Three.js preview]
  State --> Export[Website generator]
  State --> Store[Browser IndexedDB]
  Export --> Sandbox[Isolated code preview]
  Export --> ZIP[Student website ZIP]
  ZIP --> Host[User HTTPS hosting]
~~~

## Main modules

- studio-app.js coordinates state, stages, events and viewer lifecycle.
- studio-ui.js produces stage interfaces; workspace-layout.js stores layout preferences.
- engine.js owns the WebGL renderer, camera, orbit controls and model preview.
- models.js imports assets, applies transforms/materials and exports geometry.
- core.js handles project defaults, marker geometry and tracking pattern generation.
- cube-live-code.js explains the current cube scene; chair-size.js handles size policy.
- exporter.js and project-validation.js generate and validate independent website assets.
- isolated-preview.js runs edited website code in a restricted iframe.
- student.js and ar-driver.js are sources for standalone visitor runtime bundles.

## State and privacy

The current project and model are stored locally in IndexedDB. Workspace and appearance preferences use localStorage. A private GitHub repository does not make a hosted JavaScript bundle secret. No account sync or cloud database is implemented.

## Two products

The builder is the authoring tool. Its exported student website is a separate static deliverable with no builder navigation or authoring controls. Changing the builder appearance does not automatically change an exported site's design.
`,
'docs/USER-GUIDE.md':`# User guide

1. **Marker Studio:** create an asymmetric marker or select Hiro/Kanji. Set the physical black-square width. Print at 100% / Actual Size.
2. **Cube Lab:** change dimensions, color, rotation, opacity or clearance. The preview and live code excerpt update from the same project values. Select a code line for an explanation.
3. **Furniture Studio:** upload one GLB, or a GLTF together with its BIN and image dependencies. Review the original dimensions. Heights in the 65–130 cm range are kept; other uploads start at an estimated 90 cm height. Enter the measured height and apply it for calibration. Original file size resets the project transform to scale 1.
4. **Material Lab:** select a supported mesh and adjust its material or maps.
5. **AR Testing:** use a compatible device and HTTPS context. Test the exact selected marker where required. Markerless furniture is a separate path.
6. **Website Designer:** choose project appearance and inspect its generated website.
7. **Team Identity:** add only the student names and codes needed for the project.
8. **Code Studio:** inspect generated project files. Learning mode is read-only; Edit code preserves changes in the exported files. Its isolated preview cannot access the camera.
9. **Project Review:** inspect validation results before export.
10. **Export & Publish:** download the complete website ZIP, extract it and upload all files to static HTTPS hosting.

The desktop cube workspace has preview / settings / code columns. Furniture uses preview / settings columns. On supported desktop viewports, panels have equal screen-fitting heights; long control panels scroll internally. Small screens use a stacked layout.
`,
'docs/DEVELOPMENT.md':`# Development

## Requirements

Use Node.js 20+ and npm. Install the pinned development dependencies with npm install. Vendored browser libraries are checked in so the app can be served without installing dependencies.

## Commands

- node server.mjs: serve dist at http://localhost:4173.
- node server.mjs --port=5000: use another local port.
- npm run check: syntax checks for core application modules.
- npm test: the maintained automated suite.
- npm run build: regenerate student-runtime.js and ar-runtime.js from their ES module sources.

Edit source modules first, rebuild runtime bundles when their sources change, then test. The local server binds to loopback; use a deliberate HTTPS deployment for mobile camera tests.

## Repository boundaries

Do not commit node_modules, exported student projects, browser backups, credentials, environment files or hosting-provider metadata. Historical one-off migration scripts and generated archives are not required to run this maintained application. The production-ready source tree and relevant tests are included.

Do not enable public source distribution or change repository visibility without the owner's instruction.
`,
'docs/TESTING.md':`# Testing and practical validation

The suite uses node:test. It covers marker dimensions and reproducibility, cube placement, chair sizing, material/GLB round trips, user identity escaping, generated website packaging, AR message policy and code preview handling.

A passing automated suite does not verify a physical camera/device session.

## Manual release checks

- Desktop: open Cube Lab and Furniture Studio at 1366×768 and inspect equal panel heights and visible navigation.
- Mobile: check 390px width for horizontal overflow and reachable controls.
- Change cube width, rotation, opacity and color; verify the geometry and code values agree.
- Upload a known-size chair, apply a measured height and restore original file size.
- Export, extract and serve a student website; verify assets, names and marker selection.
- Test camera permission, recognition, marker loss and recovery on real target devices over HTTPS.
- Verify no studio-source ZIP is available from the public builder.

Real Android/iOS tracking quality, native AR handoff and camera screenshots need device testing. Do not present desktop preview tests as proof of those capabilities.
`,
'docs/THIRD-PARTY.md':`# Third-party notices

Third-party libraries are redistributed under their respective licenses. Preserve the license files under dist/vendor, including THREE-LICENSE.txt, AFRAME-LICENSE.txt, ARJS-LICENSE.txt, MODEL-VIEWER-LICENSE.txt, FFLATE-LICENSE.txt and JSPDF-LICENSE.txt. CodeMirror and Prettier notices remain in their vendor directories. Space Grotesk includes its OFL.txt.

No new open-source license is granted for the application by this document. The application repository is private and its ownership terms remain with the owner. Review each dependency's license before redistributing modified products.
`,
'docs/PORTFOLIO.md':`# Case study: PHANTOM AR STUDIO

**Creator:** Ayman Hani Ahmad  
**Role:** Product design and web development  
**Product:** Browser-based educational WebAR builder

## The challenge

Make marker tracking, 3D asset preparation and website publishing understandable through an interface that students can use without writing an application first.

## The approach

A marker-first journey connects visual controls to live geometry and explained scene code. Import and size controls make model assumptions visible. Generated-file previews and independent exports help users understand what they are taking away.

## Engineering highlights

- Responsive, equal-height workspaces with persistent navigation and appearance preferences.
- Marker raster/PATT generation and metric print output.
- Local GLTF-to-GLB conversion, model inspection and material workflows.
- Scene/code synchronization and explicit chair size restoration.
- Restricted previews for user-edited code and independent static exports.

## Design direction

A dark/light interface uses cyan, violet and magenta accents, restrained glitch interactions, Space Grotesk typography and reduced-motion fallbacks.

## Evidence and limits

The repository includes automated tests and documented manual checks. There are no invented user counts, commercial results, performance scores or certifications. Physical AR compatibility must be checked on the intended devices.

[Explore the live project](https://phantom-ar-studio-2027.zidjdhd6d.chatgpt.site/)
`};for(const[name,text]of Object.entries(files))fs.writeFileSync(root+'/'+name,text);
fs.writeFileSync(root+'/assets/phantom-banner.svg','<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="440" viewBox="0 0 1440 440"><defs><linearGradient id="g"><stop stop-color="#3cf3db"/><stop offset=".5" stop-color="#9972ff"/><stop offset="1" stop-color="#fa50ba"/></linearGradient></defs><rect width="1440" height="440" rx="24" fill="#090d1d"/><path d="M1110 80l150 140-150 140-150-140z" fill="none" stroke="url(#g)" stroke-width="8" opacity=".7"/><rect x="70" y="80" width="76" height="5" fill="url(#g)"/><text x="70" y="138" fill="#6ee9d7" font-family="Arial,sans-serif" font-size="17" letter-spacing="5">DESIGN BEYOND THE SCREEN</text><text x="70" y="235" fill="white" font-family="Arial,sans-serif" font-weight="700" font-size="65">PHANTOM AR STUDIO</text><text x="70" y="292" fill="#aab5d5" font-family="Arial,sans-serif" font-size="24">Visual creation. Real-world experiences. Independent websites.</text><text x="70" y="365" fill="url(#g)" font-family="Arial,sans-serif" font-size="18" letter-spacing="3">BY AYMAN HANI AHMAD</text></svg>');
const profile='../github/aymanhanyahmad-lang';fs.mkdirSync(profile,{recursive:true});fs.writeFileSync(profile+'/README.md',`# Ayman Hani Ahmad

### Building thoughtful web experiences and educational AR tools.

I design and develop browser-based products that connect visual interaction, 3D experiences and practical learning.

## Featured project — PHANTOM AR STUDIO

A no-code WebAR workspace for marker creation, interactive geometry, furniture import, material exploration and independent student website export.

**Built with:** JavaScript · HTML · CSS · Three.js · A-Frame · AR.js · Node.js

[Explore the live builder](https://phantom-ar-studio-2027.zidjdhd6d.chatgpt.site/)

### What I focus on

- Clear interfaces for complex technical workflows.
- Interactive 3D tools and WebAR experiments.
- Responsive layouts, accessible controls and meaningful motion.
- Documented, testable browser applications.

### Project philosophy

Make the interaction understandable, keep assumptions visible, and let the user take away something useful.

The PHANTOM AR STUDIO source is maintained privately. This profile showcases the product without distributing its source archive.
`);console.log('Prepared',Object.keys(files).length,'documentation files, banner and public profile README.');
