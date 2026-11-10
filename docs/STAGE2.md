# Deep explanations: stage 2

The goal remains a complete explanation for every curriculum entry. This release establishes the standard with twelve linked articles: bounded sets; upper and lower bounds; supremum; infimum; maximum/minimum; epsilon characterisation; completeness; rational gaps; real intervals; nested sets; and nested interval property.

This release contains 91 explanatory sections and 21 structured proofs.

Each article uses concept-specific sections guided by motivation, essence, intuition, definition construction, connections, boundaries and higher-level views. The seven questions are editorial guidance, not a fixed seven-tab interface. English definitions and formal proof steps are paired with Chinese reasoning annotations. Learning has no quiz submission or scoring flow.

`lesson-types.ts` defines the article blocks. Authors own data in the two lesson collections; the renderer handles typesetting, readable proofs, optional source details and concept diagrams. `lesson-index.ts` declares available deep articles and is checked against the article registry. Overviews for the rest of the full curriculum remain accessible and explicitly pending detailed treatment.

Source is the user's full 94-page MTH117 notes. Printed pages 24–32 correspond to PDF pages 25–33; detailed source ranges appear on each article. Additional examples and proofs are identified as pedagogical expansions. Source errors are corrected rather than propagated, particularly the cross-index argument for nested intervals and Archimedean assumptions in the converse completeness theorem.

Validation includes TypeScript, strict KaTeX parsing of every formula, complete article/index matching, valid course links and section anchors, mathematical review, and desktop/mobile browser checks. These checks establish published content coverage, not student mastery or progress.
