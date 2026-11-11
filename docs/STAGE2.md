# Deep explanations: stage 2

The goal remains a complete explanation for every curriculum entry. The first batch established the standard with twelve linked articles: bounded sets; upper and lower bounds; supremum; infimum; maximum/minimum; epsilon characterisation; completeness; rational gaps; real intervals; nested sets; and nested interval property.

The current release contains 20 deep articles, 139 explanatory sections and 28 structured proofs. 156 of the 176 knowledge points remain overview-only; the goal is still full coverage.

Each article uses concept-specific sections guided by motivation, essence, intuition, definition construction, connections, boundaries and higher-level views. The seven questions are editorial guidance, not a fixed seven-tab interface. English definitions and formal proof steps are paired with Chinese reasoning annotations. Learning has no quiz submission or scoring flow.

`lesson-types.ts` defines the article blocks. Authors own data in the three lesson collections; the renderer handles typesetting, readable proofs, optional source details and concept diagrams. `lesson-index.ts` declares available deep articles and is checked against the article registry. Overviews for the rest of the full curriculum remain accessible and explicitly pending detailed treatment.

Source is the user's full 94-page MTH117 notes. Printed pages 24–32 correspond to PDF pages 25–33; detailed source ranges appear on each article. Additional examples and proofs are identified as pedagogical expansions. Source errors are corrected rather than propagated, particularly the cross-index argument for nested intervals and Archimedean assumptions in the converse completeness theorem.

Validation includes TypeScript, strict KaTeX parsing of every formula, complete article/index matching, valid course links and section anchors, mathematical review, and desktop/mobile browser checks. These checks establish published content coverage, not student mastery or progress.

## Logic batch · 2026-11-11

Added `lessons-logic.ts`: statements, negation, quantifiers, quantifier-negation, connectives, truth-tables, implication and equivalence. Each has six concept-specific sections, source references, interpreted examples, boundaries and linked course concepts. Seven additional structured proofs explain why each step is valid. No exercises, quiz inputs or scoring were added.

The logic batch distinguishes free variables from closed claims; unknown truth from missing context; dependent from uniform witnesses; restricted quantifiers from complements of their domains; fixed-candidate limit failure from absence of any limit; implication from causation and converse; and pointwise truth agreement from propositional equivalence. The heading of source Theorem 1.16 is clarified rather than copied as a description of contraposition.

The existing local Noto Serif SC font subset was expanded to cover all newly used Chinese characters while retaining prior glyphs and its license. No new design system or animation was introduced.

Checks: TypeScript passed; strict article/index/anchor/link/KaTeX validation passed (1,769 expressions, including existing visual formulas). Mathematical review covers all displayed truth tables, quantified examples, counterexamples, domain restrictions and both directions of each equivalence. Browser and build results are recorded after validation below.

Next content batch: the six proof-method nodes (converse, direct-proof, contrapositive, contradiction, counterexample, induction), then set membership/inclusion. Do not count this roadmap as completed content.

Browser QA for the logic batch: all eight article routes rendered with six sections, no KaTeX error elements and no page-level horizontal overflow at the desktop viewport. Deep-only search found both new quantifier articles and navigated to the selected article; section anchors and the expanded proof rendered correctly. The browser injected its own cursor attributes, producing a development hydration warning unrelated to content. Mobile viewport QA was not completed in this run: responsive emulation was unavailable in the managed browser. Existing responsive styles were preserved; do not report a new mobile test as passed.
