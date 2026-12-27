# Marker alignment and markerless delivery

The exported student website has no builder controls or developer attribution. Fictional demo students: Sara Ahmed, Omar Hassan, Lina Mostafa.

Cube: the selected marker is shown on a horizontal plane. The default cube is centered and upright. Bottom clearance is controlled by Height above marker (marker widths), with zero meaning resting on the marker. Center & align resets translations, rotations, and optional orbit. Preview and marker tracking share cubePose in ar-policy.js. Spin starts on markerFound and pauses on markerLost. Orbit requires explicit selection.

Furniture: markerless floor placement, with WebXR hit testing and an interactive DOM overlay for rotation and per-component material changes. A native viewer fallback has fewer controls. Full-height 3D PNG capture is available. Camera-composited AR capture requires optional raw camera access; when unavailable, the UI asks for the device screenshot instead of exporting a misleading image.

Validation: 37 automated tests passed, including cube center/height/scale calculations, export extraction, natural chair dimensions, attribution filtering, marker pattern data and AR configuration/lifecycle stubs. Exported mobile layout inspected at 390x844: marker visible below centered cube; height input tested at 0.3; document width equals scroll width. AR DOM tests simulate events and do not prove camera tracking. Physical marker recognition, floor detection, and raw-camera screenshot capture still require a compatible real phone. Earlier browser camera attempt returned NotAllowedError.

Latest local demo: http://localhost:4176/
