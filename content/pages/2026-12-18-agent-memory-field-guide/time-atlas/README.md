# Agent Memory 时光展


- timeline.tsv: date, type, title, problem, concepts, provenance, detailed interpretation, direct primary URL.
- glossary.json: historical concepts, engineering mapping and teaching fixtures.
- art/*.png: generated Japanese anime-inspired scenery; captions and map are separately typeset. No publisher image copied.
- node build.js --poster generates HTML, catalog and SVG, using source art/*.png. Render SVG to PNG with a CJK font and CairoSVG (2100×2231). The published PNG and WebP are retained.
- Interactive Chrome checked across 3 views: filter, keyboard provenance, rotation, zoom/reset, and 390px width. Physical iPhone touch not tested.
- Motion update: the traveler follows SVG path length, the camera tracks it, and details update only on arrival. Three theme-specific actions, no automatic start, pause/resume at the same position, reduced-motion support and an independent follow toggle.
- Preview acceptance: sample several intermediate path offsets/camera positions in all three themes; verify 1968 → 1972 pause/resume and the filtered Anthropic route. Production HTML/JS/CSS verified after owner-private v32 publication.
