# Current repair status: see REPAIR-REPORT.md for the latest 17-test export/model/design verification.

# Verification and remaining scope

## Verified

- All 22 pages of the supplied academic reference were extracted and read.
- Twelve automated tests pass; JavaScript syntax checks pass.
- Localhost browser loaded the five-part UI, live WebGL canvas, actual computed dimensions, real model node choices, material controls, and export validation dialog.

## Not verified

- Browser screenshot inspection of the exact website preview succeeded in the latest update. See UPDATE-2026-12-01.md. Mobile breakpoint coverage remains limited.
- The browser automation session expired during the download interaction. ZIP generation is implemented but a complete browser-generated ZIP download/extract/rehost cycle is not confirmed.
- No physical camera, printed marker, room measurement, or phone tracking test has been performed. Marker quality is explicitly heuristic, and camera verification stays pending.
- A4 marker PDFs were generated with the production module using a native canvas adapter. The new 170 mm custom marker PDF was rendered and visually checked.
- GLB imports containing Draco/Meshopt compression, external resources, or unsupported extensions are not supported by bundled decoder configuration.

## Implemented academic workflow

Code A and Kanji scenes; red-to-green cube; Code B custom pattern cube; Code C custom pattern furniture; Practical 4 numeric calibration and A/B measured-space comparison; publishing guide. Camera availability and tracking must be tested on real hardware.

## Master-brief features still outstanding

- Additional architectural/negative-space/monogram/image-upload marker strategies; similarity registry, feature distribution, blur/perspective robustness calibration and physically validated recognition scoring.
- Full PBR texture library, custom texture upload, persistent per-component material override history, texture UV tools, advanced physical materials, and furniture collection beyond the original chair.
- Full procedural hinge/pivot/drawer editor, imported animation-clip controls, sound uploads and synchronized playback.
- Native markerless AR, WebXR hit testing, USDZ generation, orthographic projection and complete camera chooser/context-loss recovery.
- Full Arabic translation (current support is partial: RTL content area and main headings); Unicode PDF font embedding is required before Arabic-name report printing can be considered reliable.
- University logo administration, cover images, student reordering, full global undo/redo, advanced export validation and recovery flows.
- Optional doubled-marker-size experiment logging.

No camera test success, compliant circulation clearance, or academic completion is fabricated. Measurements are provided by students.



