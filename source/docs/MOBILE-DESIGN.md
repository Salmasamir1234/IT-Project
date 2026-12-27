# Responsive preview and project identity

The student website and exact preview now present an academic project card immediately beneath the academic header. It displays the entered title, group, academic year, exact student names with initial avatars, supervisor and developer credits. The project editor controls the content; names are neither invented nor rewritten. Empty teams receive an edit control. Input is escaped before rendering.

The exported visitor page hides the builder's top toolbar. On phones, names take priority before the longer project description. On desktop, the team sits beside the project title. Both use the selected theme accent and primary color.

The phone layout uses the full screen width, with horizontally scrollable labeled workflow navigation at the top. Studio/property cards stack vertically, form text is 16px, touch controls are larger, and title/identity text wraps. A sidebar rail no longer consumes the phone's usable content width. Desktop/tablet layouts retain appropriate multi-column controls.

Preview opens at 390px by default. Desktop/tablet/phone presets and an explicit 320–1920px width input allow inspection of the actual exported files. The selected width can be constrained by the available screen rather than creating horizontal page overflow. The preview shell uses flex sizing with one iframe scrolling region, avoiding nested dialog/page scrollbars.

## Validation

- Browser checks at 320px: inner document clientWidth=303px and scrollWidth=303px (native scrollbar excluded).
- Browser checks at 390px: inner document clientWidth=374px and scrollWidth=374px. Furniture viewport width=340px; form text=16px. The user's existing uploaded chair was loaded during the check.
- Tablet checks at 768px: clientWidth=751px, scrollWidth=751px.
- Final visitor preview confirmed project identity beneath the academic header, entered Arabic name preserved, and the builder toolbar hidden.
- Screenshots inspected the phone preview, narrow phone layout, and final project identity card.
- 20 automated tests pass, including exact names, escaping, empty-team behavior, existing marker/calibration checks, and full ZIP/model export integration. The exported example now contains 41 files, including identity.js.

Physical phone testing and camera tracking remain outside this browser layout check. Prior advanced-feature limitations still apply.
