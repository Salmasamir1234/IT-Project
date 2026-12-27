# Final exported student-site acceptance test

## Fixture and delivery

The test project is “Quiet Form”, Group 07, with fictional names Sara Ahmed, Omar Hassan and Lina Mostafa. Room comparison values are explicitly labeled illustrative, not real measurements. The fixture was passed through the production exporter, downloaded-format ZIP was generated, unzipped into an independent directory, and served at http://localhost:4175. It does not load the builder application.

## Current user journey

1. Choose the project marker, Hiro or Kanji. The image, print-card link and recognition pattern match the selection.
2. Print the selected A4 card at actual size. The black tracking square is 170 × 170 mm.
3. Use the direct chair or cube action. The confirmed marker appears above the experience and is remembered for the exported project.
4. Start the AR camera when using HTTPS/localhost. Unconfirmed selections return to the marker step before camera startup.
5. Reach every experience through the persistent five-button phone navigation. There is no clipped horizontal tab carousel. Desktop navigation shows all five experiences.

Dark mode has a real Light/Dark toggle, respects a saved preference and the initial OS preference, and applies to surfaces, text, controls and the 3D background. The selected site palette still controls the light appearance.

## Browser results

| Area | Observed result |
|---|---|
| Fictional team and project information | Exact names and title rendered; no developer credit or builder controls |
| Phone 390 × 844 | Document clientWidth/scrollWidth both 375px, excluding scrollbar |
| Phone 320 × 844 | Document clientWidth/scrollWidth both 305px; all five navigation buttons fully visible |
| Five navigation buttons | Marker, Furniture, Cube, Motion and Room each reached its actual experience |
| Marker-first flow | Hiro confirmation opened the chair with “Hiro marker · 170 mm”; selecting another marker reset confirmation |
| Camera gate | Trying AR with an unconfirmed selection returned to marker choice; no camera iframe was opened |
| Cube red/green | Color input changed between #ff0000 and #008000 |
| Cube geometry/scale | .6 × .8 × .5 m at 1.25 produced 75.0 × 100.0 × 62.5 cm |
| Cube advanced controls | X/Y/Z rotation, opacity, roughness and metalness inputs exercised |
| Furniture scale | 1 → 1.5 changed width 61.0 → 91.5 cm; restore returned natural dimensions |
| Furniture finishes | All four buttons updated the visible selected color: #C8BCA4, #8E9A81, #354651, #B78D5B |
| Component selection | Backrest roughness .85 and upholstery .78 refreshed correctly after selection |
| Furniture material fields | Roughness/metalness inputs exercised and project reset succeeded |
| Rotation | 90° completed, emitted completion feedback and updated displayed dimensions; restore succeeded |
| Calibration | 60/48 at scale 1 produced 1.25; visible zero input was rejected without changing dimensions |
| PDFs and pattern actions | Custom, Hiro and Kanji download actions invoked; matching hrefs/patterns checked; report action invoked |
| Screenshot/reset view | 3D screenshot action invoked and camera reset remained functional |
| Dark/light toggle | Both modes rendered; light selection survived a page reload; dark mode subsequently displayed |
| AR selected marker | Actual iframe DOM contained vendor/hiro.patt and smoothing count 10 |
| Camera stop/3D return | Stop displayed “Camera stopped”; returning to 3D rebuilt the scene and kept marker choice |

The browser download-event inspection API was not used because it stalled in prior runs. File existence, ZIP integrity, PDF dimensions and HTTP delivery are verified independently; download actions were invoked in the UI without claiming an observed OS save location.

## AR boundary — not a physical tracking pass

Real camera startup was attempted. The available in-app browser denied camera access with `NotAllowedError / Permission denied`. No camera tracking, marker acquisition/reacquisition, real-room placement or physical scale was confirmed. These require an actual permitted camera, the matching printed/displayed marker and a physical test. A responsive viewport check is not a real phone hardware test.

Five AR-driver unit tests use a DOM stub to check origin validation, exact marker configuration/smoothing, live settings updates, permission-error handling/track cleanup and rotation messages. They are configuration/lifecycle tests, not simulated claims of real recognition.

## Repairs made during this acceptance pass

- Invalid visible measurements previously reused stale valid state; calibration now validates the visible inputs directly and refuses zero/blank/invalid values.
- Material controls now synchronize with the actual selected component, and swatches expose their selected state/color.
- Rotation now reports completion, updates dimensions, and preserves the completed orientation.
- AR receives the visitor's edited furniture materials rather than the original binary alone. Live transforms/materials, rotation and composite-capture messages have handlers.
- AR startup requires a confirmed marker and uses the exact selection. Print-card selection and matching recognition-file downloads remain aligned.
- Camera resources and blob URLs are released on scene changes. VR controls are hidden in the AR-only experience.

## Automated verification

33 tests passed across core math/markers, identity escaping, public-product isolation, model/material export, ZIP extraction, marker-first flow and AR configuration/lifecycle. The current student ZIP contains 26 files. No external publication was performed.
