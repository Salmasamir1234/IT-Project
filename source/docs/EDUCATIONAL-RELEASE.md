# PHANTOM AR STUDIO — Educational release

Updated 6 December 2026. The latest user instruction makes the complete interface English. The earlier Egyptian-Arabic language brief is therefore superseded for visible interface copy and lessons.

## Implemented

- Eleven-stage beginner journey: welcome, markers, static cube, furniture, materials, AR test, website designer, team, code, review and export.
- Basic mode by default; advanced controls remain behind an explicit toggle. Previous, continue, optional-step skip, step reset and replayable help.
- Local IndexedDB autosave for the complete project, model and images; JSON/base64 backup and restore; explicit deletion; optional recovery of the previous studio's browser-local project.
- Neutral default projects, no lecturer portrait/name, institutional branding or preset team. Platform credit: Developed by Ayman Hani Ahmad. Existing separately published IT Group site is not republished or modified by this release.
- PNG/JPEG/WebP logos and restricted geometric SVG import; local rasterization, crop/zoom, rotation, brightness, contrast and threshold. Matching 64px raster card and 16px BGR pattern encoding in four orientations. Existing PATT format validation with an explicit image-match limitation. Four generated patterns plus Hiro/Kanji. PNG, SVG, PATT and A4 PDF downloads; a 50mm reference ruler; default 100mm black square, configurable to 200mm for A4.
- Static 10cm cube, centimeter inputs, physical marker size passed to AR.js for every cube/furniture scene. No automatic cube motion, including when legacy animation flags are present. Orbit controls move only the viewing camera.
- GLB import, header/length validation and embedded-resource checks. GLTF plus selected BIN/image dependencies are converted locally to a self-contained GLB. Drag/drop and file selection. Actual mesh, vertex, triangle, material, texture, animation and hierarchy inspection. Camera viewpoints, grid/wireframe, axes/bounds, transforms and advanced dimensions with optional proportion preservation.
- Per-component material editing via list or raycast selection. Color, roughness, metalness, opacity, emissive color/intensity, base-color/normal/roughness/metalness/AO images and texture repeat. Fourteen original approximate presets; these are explicitly not advertised as photoreal texture libraries. Undo/redo, before/after, selected/all application, reset and preset export. GLB export/re-import tests verify texture persistence.
- Trusted AR camera iframe separated from untrusted code preview. Start/stop, real found/lost/error status, screenshot and fullscreen. Physical calibration uses current scale × target / observed. Existing markerless furniture experience retained in the advanced exported-site preview.
- Six actual CSS/layout variants, color controls, font/radius settings and optional logo. Exact generated-site preview at desktop/tablet/mobile widths.
- Optional team names, IDs, roles, bios, contacts, photos, institution and department; reorder/remove; compressed images and four CSS team layouts. HTTPS-only contact links. Consent reminder before sharing.
- CodeMirror 5.65.18 with actual file explorer, read-only learning mode, developer mode, highlighting, line numbers, folding, search, copy/download, indentation and undo/redo. Persistent manual overrides take priority; regeneration explicitly confirms replacement. Edited project.json regenerates the runtime configuration; edited files survive ZIP byte-for-byte.
- Opaque-origin iframe sandbox: allow-scripts and allow-downloads only, no same-origin privilege, no camera/microphone/geolocation, restricted CSP and no external fetch. Inline loading fixes opaque-origin blob script loading. Console/error bridge checks the source frame and nonce. Actual AR has its own trusted path.
- Real asset/JSON/PATT/path checks, file sizes/counts, explicit hardware-test pending states; full ZIP, settings, modified GLB, guide and restorable package. GitHub Pages steps and an expected-URL builder that does not claim deployment.
- Render-on-change for the studio, resource disposal, model/texture loading on demand, compressed photos and debounced saves/preview updates.

## Validation

52 automated tests passed after migrating requirements that intentionally changed (lecturer removal, 100mm default, static cube and preservation of explicit project owners). Tests cover calibration, patterns, raster BGR encoding, GLB dimensions/materials/textures, exact manual file edits, runtime regeneration from JSON, extracted exports, neutral branding, static cube pose and AR configuration/lifecycle stubs.

Browser observations on Windows in the in-app Chromium browser: eleven-stage navigation; English desktop design; 390×844 responsive cube page with document width equal to scroll width; actual MYCHAIR GLB import displaying 7 meshes, 4250 vertices, 1694 triangles, 2 textures and dimensions approximately 66.5×65.1×65.8cm; image-to-marker import; actual CSS edit changed iframe background to rgb(234,242,255) and survived a page reload. A4 marker PDF rendered and visually inspected. Camera tracking is not certified by these observations.

## Remaining limitations

- No physical Android/iOS AR detection, loss/reacquisition, native viewer, raw-camera capture or physical scale certification was possible here. These remain required real-device tests.
- OBJ/MTL import is not offered. GLTF conversion requires all dependencies selected; unsupported SVG elements are rejected rather than guessed.
- Marker borders/ratio are fixed at the tested .50 configuration. The logo image is sampled to 64px, with tracking at 16px; fine detail may not track well. User-supplied PATT image matching cannot be proven without a camera.
- No natural-image target tracking or AI chatbot. Guidance is authored/rule-based.
- The camera test does not expose camera switching or adjustable smoothing. AR.js uses its rear-camera default and fixed smoothing settings.
- Model animation clips are inspected and preserved when supported by export, but no clip playback/hinge/drawer editor is provided in the new basic journey. No previous working hinge editor existed.
- Material maps require suitable model UVs. Glass is approximate alpha transparency, not a full optical glass simulation. Photo cropping uses center/object-fit; no interactive portrait crop editor.
- The code editor does not execute on a server or provide complete language-server diagnostics. Syntax/runtime problems are shown by the isolated browser console; file validation is not a proof of arbitrary edited JavaScript correctness.
- New projects use an English visitor interface. User-entered text may be in other languages; automatic translation is not offered.
- Local projects are device/browser-specific. Storage quota and device AR support vary. Camera-composited markerless screenshots require optional browser camera access; otherwise use a device screenshot.

## Rollback

Local full backup: backups/pre-educational-upgrade-2026-12-06.zip. Extract it to a separate directory first. The hosted previous release is saved as Site version 1, source commit e376963be2707fcdadae58f76b027d01cbae2fbd. Redeploy that saved version through Sites to restore the prior hosted interface. Browser project storage uses a new key; legacy data is not silently overwritten.

## Libraries

Three.js r170 / OrbitControls / GLTFLoader / GLTFExporter (MIT); A-Frame 1.6 (MIT); AR.js 3.4.7 (MIT, ARToolKit LGPL components); model-viewer 4.0 (Apache-2.0); CodeMirror 5.65.18 (MIT); fflate 0.8.2 (MIT) and jsPDF 2.5.2 (MIT), vendored locally. Original procedural chair and approximate material presets: CC0. No new backend, credentials or API keys.

Additional UI verification: a self-contained GLTF was converted to chair.glb with 13 meshes and original dimensions; a geometric SVG logo was accepted after fixing namespace validation, while a script-bearing SVG was rejected. Raster contrast/asymmetry heuristics provide warnings without claiming accuracy percentages.

Independent static-server check: all 34 extracted example files returned HTTP 200 and matched the exported bytes exactly. The revised application passed 52 automated tests.

Published release: Site version 2, commit 85097c37a1f381ff92ffeb14fe1ad6ceda115843.
URL: https://phantom-ar-studio-2027.zidjdhd6d.chatgpt.site/
Audience: public, preserved from the prior release.
Native deployment status: succeeded on 6 December 2026.
Browser handoff verified the English interface, eleven stages, source/example download links and CodeMirror controls. Real-device AR remains unverified.
