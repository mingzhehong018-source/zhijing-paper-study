# 知径 · 纸上学习

A paper-and-ink visual shell for the learning agent. It follows the user's selected 清墨·松烟 direction: a freely arranged 2D knowledge map, pine-smoke ink, a stable reading note, and motion limited to the map.

The shell includes a knowledge map, concept search, an editorial reading page, and a practice example. Every visible navigation item works. The example catalog contains six topics and twelve concepts, with a question for each topic. All sample explanations and answer feedback are deterministic local examples; there is no connected model, personal learning record, upload pipeline or grading service.

## Main files

- `components/ink/ink-studio.tsx`: site header, navigation, map reading note, native search dialog.
- `components/ink/ink-map.tsx`: interactive SVG, node lift, ink reveal, connected-endpoint animation and pan/zoom.
- `components/ink/paper-pages.tsx`: reading and practice shells.
- `lib/ink/content.ts`: typed example content and graph positions. Replace or adapt this catalog when integrating the real content.
- `lib/ink/questions.ts`: local example questions. Replace with the future practice source.
- `app/globals.css`: paper, ink, typography and responsive design tokens.

Vinext starter and Sites build configuration are retained. Run `npm run dev` for development and use the Sites build helper for deployment packaging. Fonts are served locally; OFL licenses accompany the font files. The Chinese webfont is subset to the example content and falls back to the device's serif font for later text outside the subset.

## Art direction review

The independent art-director agent reviewed the selected image before implementation, then reviewed real screenshots before other pages were extended. The second review retained the overall composition and required smoother ink silhouettes, text clearance for the connections, and stronger body/control contrast. These were applied before building the reading and practice views.

## Integration boundary

The graph's current course hierarchy is meaningful but deliberately small. The generated visual reference's hub labeled Functions was replaced with a course root so that the shell does not imply every topic belongs to Functions. The website is an interface prototype, ready for future course and agent integration, rather than a finished AI tutor.

## Validation

TypeScript and the production build are required. Browser checks covered node lift and return, selection from Chinese search, definition switching, 115% zoom and reset, pointer panning, real page navigation with the concept preserved in the URL, and incorrect/correct answer feedback with retry. The 390px iframe preview showed no horizontal document overflow for the graph, reading and practice views. The preview reported no application console errors. See `ART_REVIEW.md` for the independent visual reviews.
