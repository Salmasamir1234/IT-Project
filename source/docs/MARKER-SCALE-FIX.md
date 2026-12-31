# Marker AR unit conversion

The bundled AR.js arjs-anchor schema declares size, but its initialization never forwards that value into the anchor parameters. Its update method is also empty. As a result, assigning the measured marker width to the primitive does not calibrate tracking. The detected black square remains one tracking unit.

The driver now fixes the anchor width at one tracking unit and places all meter-based scene content under ar-meter-space, whose uniform scale is 1 / measured black-square width in meters. Model transforms, offsets and cube dimensions remain in meters. A 170 mm miniature therefore occupies one marker width, while a 665 mm real chair occupies 3.9118 marker widths. Changing the measured print width updates the conversion parent without recreating the tracker.

The load chain is versioned to invalidate cached phone assets. Regression tests cover 100, 170 and 200 mm markers in miniature and real-size modes, plus existing lifecycle, cube and physical GLB tests. Camera pose and printed-size accuracy still need a real phone test.
