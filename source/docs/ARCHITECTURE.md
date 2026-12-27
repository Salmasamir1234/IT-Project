# Architecture

Buildless static browser application. `app.js` owns UI, actions and lightweight shared state. `core.js` contains marker generation, pattern encoding, calibration validation, filenames and storage helpers. `engine.js` owns one Three.js renderer and one model root per active workspace. `ar.html` isolates A-Frame/AR.js and camera lifecycle in a same-origin iframe, communicating through origin-checked postMessage.

Light project state uses LocalStorage; model binaries use IndexedDB. GLB upload validation checks binary magic and size. User strings are escaped before HTML interpolation. A model loader normalizes via its scene wrapper. ZIP generation uses fflate and locally served source files. jsPDF uses millimeter dimensions and A4 format.

Three.js 0.170.0 renders the editing scene; A-Frame 1.6.0 owns a separate Three.js version inside the AR iframe. AR.js 3.4.7 provides pattern tracking. Academic smoothing defaults: true / count 10 / tolerance .01 / threshold 5. Pattern ratio .50. No Node runtime is required by a published site.

The procedural lounge chair is original geometry. No third-party furniture, photographs, or institutional logos are misrepresented as licensed assets. Material swatches are color/roughness presets rather than photographic PBR texture scans.

Security boundaries: no camera imagery is sent to a server; uploaded project data is local until users explicitly publish or export. Generated project files may expose selected names; the information editor explains this. Project file import needs further schema hardening before accepting untrusted external project packages.

