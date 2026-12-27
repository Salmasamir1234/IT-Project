# Size, export and website design repair

Under the Supervision of Prof. Dr. Ibrahim Waly · Designed and Developed by Ayman Hany

## Changes

- Natural chair scale defaults to 1. The original chair measures approximately 61.0 cm wide, 93.8 cm tall and 60.1 cm deep, with the seat around normal chair-seat height. A one-time migration corrects the old built-in 0.5 default without overwriting an uploaded model's chosen scale. Natural-size and academic 0.5 controls are explicit.
- Model construction/export no longer creates an invisible zero-sized WebGL renderer. One pure model factory serves the editor and GLB exporter. The selected studio cannot cause an uploaded model to be replaced by a default chair during export.
- Render setup awaits imported models, fits the camera to their actual bounds and guards against asynchronous navigation races. Material arrays are supported. Missing models show an error rather than a successful-ready label or silent chair replacement.
- Stable mesh IDs preserve independent component edits across studio navigation, saves, preview and GLB export. Shared source materials are cloned to avoid recoloring unrelated parts. Selected-material controls now refresh from actual mesh material values.
- Legacy IndexedDB model data migrates into project-scoped keys, preserving existing uploads. Preview/exported-site state and model storage are isolated. The exported file includes an embedded copy of the GLB so initial model loading does not depend on fetching file URLs.
- Downloaded HTML uses a bundled classic-script runtime instead of browser ES modules. This removes the module-origin failure encountered when opening exported files from disk. Required model data and official marker images are embedded in project-data.js. Libraries/assets also remain bundled for HTTPS hosting.
- Preview and ZIP share the same immutable project snapshot, model export and PDF generator. Packaging errors are shown. Export review explains extracting the full ZIP, opening index.html and the HTTPS/localhost requirement for camera AR.
- Six workflow sections now exist at the user's request: marker, cube, furniture/materials, interaction, real-space calibration, and website design/preview. The sixth section provides four palettes, custom primary/accent/background/text colors, editable title/introduction, and exact exported-site preview at desktop/tablet/phone widths. Theme and content changes survive export.
- Global attribution uses the requested exact English wording. All actual palette/sample elements use live state. Mobile icon navigation has explicit accessible labels.
- AR furniture tracking receives printed-marker width in meters. Physical accuracy still requires the supplied tape-measure calibration workflow; cube experiments retain their academic scene-unit convention.

## Verification

17 automated tests passed, including natural dimensions, independent mesh materials, GLB re-import preserving dimensions/materials, binary embedding, ZIP creation, extraction and required relative files. The extracted example contains 40 files. The production marker and report PDF generators participate in the export integration test.

Browser validation opened the extracted website on an independent local server. It rendered the chair at 61.0 × 93.8 × 60.1 cm with the exported sage material, forest palette, six sections and English attribution. Browser validation also loaded the user's existing `my chair.glb` inside an exact exported-site preview, confirming recovery of the legacy upload. Desktop/phone preview controls were exercised. Sixth-section layout and the exported chair were inspected through screenshots.

Direct file:// browser navigation is blocked by the available browser tool's protocol policy, so the direct-double-click path was not browser-tested. The classic runtime, embedded GLB and absence of module entrypoints were checked structurally; independent HTTP serving was browser-tested. No alternate browser surface was used to bypass that policy.

No real camera, printed-marker or physical-room test was performed. Existing scope limits in STATUS.md (advanced texture library, hinge editor, native markerless AR, etc.) remain; this repair does not claim full delivery of every item in the original master brief.

## Use

1. Run `node server.mjs` and open http://localhost:4173.
2. Create your marker, configure the cube/furniture, then use section 06 to choose the site palette and preview the exact files.
3. Build & download, extract the entire ZIP, and open its index.html for the 3D experience. Publish the same contents on GitHub Pages for camera AR.
4. Print A4 cards at 100% actual size. Verify the 50 mm ruler. Use the same printed marker during physical calibration and both location comparisons.
