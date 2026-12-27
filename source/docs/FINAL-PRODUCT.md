# Builder and final student product separation

## Delivery contract

The builder is an authoring application. It retains six sections, website styling, exact product review, project import/export, publishing guidance, and the developer credit. Its refreshed interface uses a social-app layout: fixed white top navigation, PHANTOM product icon, workspace search, blue active states, project identity cards, left workflow navigation and a responsive settings panel. Search results route to actual tools. It does not impersonate Facebook or use Facebook branding.

The exported product is a separate application with a separate JavaScript entrypoint (`student.js` bundled to `student-runtime.js`) and stylesheet (`student.css`). It has exactly five visitor experiences: Furniture, Cube experiment, Tracking marker, Interactions, and Room study. There is no website-authoring section, nested website review, project export/import UI, publishing UI or editable team information.

Exports no longer ship builder source modules, the builder stylesheet or its UI code. The current output contains 24 files. The same output collector supplies the builder's review iframe and the ZIP.

## Attribution

The builder keeps “Under the Supervision of Prof. Dr. Ibrahim Waly · Designed and Developed by Ayman Hany”.

The final website and its public project configuration, README, marker cards, report and PDF metadata omit the developer attribution. The default developer-name entries in English or Arabic are removed from the final roster; other entered student names remain unchanged. The builder's source state is cloned and preserved. The supervisor remains identified in the student product.

## Functional visitor experience

The final page uses the exported GLB, configured physical scale, per-mesh finishes and selected site palette. It provides orbit/zoom, screenshot, reset view, marker-based AR, cube color/dimension/scale/rotation/material controls, selected-component finishes, a configured rotation interaction and room-study evidence. It includes exact A4 custom/Hiro/Kanji cards, matching recognition data and the project report. Camera AR continues to require HTTPS/localhost and actual tracking validation.

## Verification

- 24 automated tests pass, including public attribution removal without mutation, five visitor sections, absence of builder UI/developer text in the actual student runtime, workspace search routes, GLB/material preservation, and ZIP extraction.
- The final example ZIP contains 24 files, including the dedicated student runtime and stylesheet, project configuration, model, recognition patterns and PDF documents.
- Four generated PDFs (custom/Hiro/Kanji marker cards plus project report) were inspected with pypdf: neither English nor Arabic developer name appears in extracted text or PDF metadata.
- Browser review confirmed the new builder interface and functional search. An exact product snapshot using the user's uploaded model loaded in the iframe.
- Final visitor DOM inspection on the 390px phone frame found five navigation items, no authoring/review/export buttons, no developer credit, and matching document clientWidth/scrollWidth (374px excluding native scrollbar).
- The extracted student product also loaded successfully on a separate local HTTP server, displaying the natural-size chair and the marker-card section.

Previously downloaded packages are unchanged files. Generate a new ZIP from the updated builder to receive the final student-only application. No external publication occurred.
