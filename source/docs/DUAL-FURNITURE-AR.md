# Dual furniture AR update

Furniture now has adjacent Markerless chair and Marker-based chair experiences. The marker alternative is also available in Interactions and Room study. Markerless remains the default. The same runtime model, per-component material overrides and transform scale are shared between modes.

The marker experience uses activeMarker(state), exactly the choice made at the start: custom, Hiro or Kanji. No second marker selector or independently generated pattern is introduced. Its printable card matches that selection. Furniture tracking specifies the black square width in meters (170 mm -> .17 m). The 3D marker plane uses the same physical width and is excluded from chair dimensions. Marker confirmation is required for camera mode; markerless remains independent of it.

39 automated tests passed. New tests verify opt-in mode routing and custom/Hiro/Kanji furniture configuration, pattern URL, physical marker width, GLB loading, and chair-specific found/lost messages. Exported site checked at mobile width: both mode cards and actions visible, no horizontal overflow. Camera iframe startup inspected: a-marker size .17 and actual exported chair blob assigned. Physical camera recognition was not verified; no phone hardware is available in this test.

This closes the software-path gap identified in DOCTOR-REQUIREMENTS-REVIEW.md for Code C / Practical 4. That earlier review describes the pre-update implementation. Genuine student GLB authorship, HTTPS deployment, physical calibration, real room screenshots/measurements and phone tracking evidence remain outstanding. The application does not fabricate them.
