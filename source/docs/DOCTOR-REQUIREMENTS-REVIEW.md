# Review against the 22-page student guide

Reviewed 1 December 2026. Source: WebAR_GitHub_Pages_Student_Guide7 - All.pdf, supplied by the user. This review treats the document as assignment requirements, not authorization to publish, message anyone, or alter the user's explicit markerless preference.

## Result

The project covers substantial functionality but is not yet a fully evidenced submission against this guide. In particular, the student's default chair experience is markerless by explicit user request; the assignment's Code C and Practical 4 require a chair attached to the same custom marker. These are different experiences. Markerless cannot be counted as completion of those marker-based criteria.

| Guide pages | Requirement | Current evidence and remaining work |
|---|---|---|
| 2-4, 15 | Code A: red cube on Hiro, smoothing, mobile tracking | Hiro selection, red cube, AR.js and smoothing 10 / .01 / 5 implemented. Tracking has configuration tests; real phone recognition remains unverified. |
| 5-6, 10 | Code B: cube on custom pattern | Custom pattern and matching printable image exported; runtime selects it. Real detection still needs a phone test. |
| 7-8, 10 | Code C: student GLB chair on custom marker, initial scale .5 | GLB upload/material edits/export and .5 scale control exist in builder. Final student chair uses markerless, so this exact assignment path is not covered there. Supplied procedural demo chair is not proof of a student-authored 3ds Max model. |
| 9, 19 | Local Code A test before staged publishing A, B, C | Local 3D/export tests exist; there is no evidence of the specified CodePen test or successive GitHub deployments. Automated stubs are not camera evidence. |
| 11-17 | GitHub Pages publication, HTTPS, update red to green, check deployment/cache | Static export and publishing instructions exist; red/green controls exist. No verified public Pages URL or completed redeployment evidence. Clicking green locally is not evidence of publishing an update. |
| 18 | Own marker, ratio .50, 512px, black border, matching marker01.patt | Generated custom marker and matching image/pattern present. The builder's generated marker workflow is an alternative to the guide's uploaded-image Marker Training workflow. Exact upload/training workflow has not been demonstrated. |
| 20-21 | Change chair scale .5 to 1, retain marker attachment | Builder has lab .5/natural 1 scale controls; final markerless furniture differs from the required attachment. Physical before/after evidence remains missing. |
| 21 | Verify source model width/depth; floor tape reference; correction current * target / observed | Model dimensions and correction implemented and tested, including 60/48=1.25. Measurements against a real source model and floor reference remain required. |
| 22 | Same calibrated marker, orientation and scale in two real room locations | Two-location records and screenshot uploads exist in builder and render in student site/report. Demo values are explicitly illustrative; no physical comparison completed. Markerless default differs from this prescribed method. |
| 22 | Submit HTTPS URL, screenshot A/B, measured gap A/B, one-sentence choice | Fields/report support screenshots, clearances, wall distance, door check and decision. Current demo lacks genuine room screenshots/measurements and a verified HTTPS URL. |
| 22 | Optional: double marker print width, compare apparent chair size | Not evidenced; optional, not a mandatory completion blocker. |

## Verified software checks

37 automated tests pass. They cover export extraction, library/assets inclusion, marker encoding, calibration, natural chair size, material isolation, student attribution and builder-tool exclusion, cube pose and AR lifecycle/configuration. The visitor sequence is now Marker > Cube > Furniture > Interactions > Room study; builder-only design is still separate. Physical recognition, floor hit testing, native mobile viewers and camera-composited screenshots have not been certified on hardware. Earlier camera attempt returned NotAllowedError.

## To reach full assignment evidence

1. Retain the preferred markerless chair as the main product experience; add a clearly optional academic marker-based chair path if strict conformity to Code C / Practical 4 is required.
2. Use an actual student-authored self-contained GLB and verify its source dimensions.
3. Publish and verify the required A/B/C progression on the same GitHub Pages site, including the red-to-green update.
4. On a real phone, test Hiro/custom cube and marker-attached chair, including marker loss and reacquisition.
5. Calibrate using measured floor references and capture both real locations with the same marker, orientation and scale.
6. Replace illustrative records with actual photos, measured gaps and the final decision; submit the verified HTTPS link and supporting evidence.

## Update: dual furniture AR implemented

The previously missing final-student marker-based chair path now exists as an adjacent option under Furniture, Interactions and Room study. It reuses the initially selected marker, physical marker width, GLB, scale and material edits. Markerless remains the default. See DUAL-FURNITURE-AR.md for 39-test and mobile UI verification. The physical tests and submission evidence listed above remain necessary; implementation is not proof of real-world tracking.
