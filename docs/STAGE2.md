# Deep explanations: stage 2

The goal remains a complete explanation for every curriculum entry. The first batch established the standard with twelve linked articles: bounded sets; upper and lower bounds; supremum; infimum; maximum/minimum; epsilon characterisation; completeness; rational gaps; real intervals; nested sets; and nested interval property.

The current release contains 56 deep articles, 355 explanatory sections and 83 structured proofs. 120 of the 176 knowledge points remain overview-only; the goal is still full coverage.

Each article uses concept-specific sections guided by motivation, essence, intuition, definition construction, connections, boundaries and higher-level views. The seven questions are editorial guidance, not a fixed seven-tab interface. English definitions and formal proof steps are paired with Chinese reasoning annotations. Learning has no quiz submission or scoring flow.

`lesson-types.ts` defines the article blocks. Authors own data in the eight lesson collections; the renderer handles typesetting, readable proofs, optional source details and concept diagrams. `lesson-index.ts` declares available deep articles and is checked against the article registry. Overviews for the rest of the full curriculum remain accessible and explicitly pending detailed treatment.

Source is the user's full 94-page MTH117 notes. Printed pages 24–32 correspond to PDF pages 25–33; detailed source ranges appear on each article. Additional examples and proofs are identified as pedagogical expansions. Source errors are corrected rather than propagated, particularly the cross-index argument for nested intervals and Archimedean assumptions in the converse completeness theorem.

Validation includes TypeScript, strict KaTeX parsing of every formula, complete article/index matching, valid course links and section anchors, mathematical review, and desktop/mobile browser checks. These checks establish published content coverage, not student mastery or progress.

## Logic batch · 2026-11-11

Added `lessons-logic.ts`: statements, negation, quantifiers, quantifier-negation, connectives, truth-tables, implication and equivalence. Each has six concept-specific sections, source references, interpreted examples, boundaries and linked course concepts. Seven additional structured proofs explain why each step is valid. No exercises, quiz inputs or scoring were added.

The logic batch distinguishes free variables from closed claims; unknown truth from missing context; dependent from uniform witnesses; restricted quantifiers from complements of their domains; fixed-candidate limit failure from absence of any limit; implication from causation and converse; and pointwise truth agreement from propositional equivalence. The heading of source Theorem 1.16 is clarified rather than copied as a description of contraposition.

The existing local Noto Serif SC font subset was expanded to cover all newly used Chinese characters while retaining prior glyphs and its license. No new design system or animation was introduced.

Checks: TypeScript passed; strict article/index/anchor/link/KaTeX validation passed (1,769 expressions, including existing visual formulas). Mathematical review covers all displayed truth tables, quantified examples, counterexamples, domain restrictions and both directions of each equivalence. Browser and build results are recorded after validation below.

Next content batch: the six proof-method nodes (converse, direct-proof, contrapositive, contradiction, counterexample, induction), then set membership/inclusion. Do not count this roadmap as completed content.

Browser QA for the logic batch: all eight article routes rendered with six sections, no KaTeX error elements and no page-level horizontal overflow at the desktop viewport. Deep-only search found both new quantifier articles and navigated to the selected article; section anchors and the expanded proof rendered correctly. The browser injected its own cursor attributes, producing a development hydration warning unrelated to content. Mobile viewport QA was not completed in this run: responsive emulation was unavailable in the managed browser. Existing responsive styles were preserved; do not report a new mobile test as passed.

## Proof methods and elementary sets · 2026-11-11

Added eight articles in `lessons-proofs.ts`: converse, direct-proof, contrapositive, contradiction, counterexample, induction, membership and inclusion. Each includes six sections and linked prerequisites/follow-ups. This batch adds 13 structured proofs. All previous articles remain present; 28/176 entries now have deep explanations and 148 remain overview-only.

Mathematical review checked: original/converse/inverse/contrapositive directions; integer parity assumptions; coprime rational representation and the distinction between nonexistence of rational roots and existence of real roots; range/hypothesis/failure verification for counterexamples; arbitrary-index induction steps, starting indices and strong-induction reduction; object/singleton and empty/singleton-empty distinctions; both directions of set equality and the limits of cardinality arguments for infinite sets. Educational expansions are identified in source references rather than attributed as verbatim lecture material.

TypeScript and article/index/link/anchor/strict-KaTeX checks passed (2,209 mathematical expressions including existing visual formulas). The local font subset gained 26 Chinese characters while retaining existing coverage. The UI and learning/exam separation were preserved. Browser results follow below.

Next batch: set-builder, empty-universe, union, intersection, indexed-sets, complement, de-morgan, logic-sets; Cartesian products follow these. The roadmap is not completed content.

Browser QA: all eight new article pages rendered six sections each, with the expected structured proofs, no KaTeX error elements and no page-level horizontal overflow at the desktop viewport. The induction section anchor scrolled to the complete finite-sum proof. Deep-only search located the new contradiction article and navigated to it. Mobile viewport QA was not repeated because responsive emulation was unavailable in this browser; existing responsive styles were retained. Build is checked by the publication workflow.

## Set operations and logic correspondence · 2026-11-11

Added eight articles in `lessons-sets.ts`: set-builder, empty-universe, union, intersection, indexed-sets, complement, de-morgan and logic-sets. Each has six concept-specific sections. The batch adds 12 complete structured proofs; coverage is now 36/176, with 140 overview-only entries remaining.

Mathematical review checked domain-restricted predicates versus generated images; fixed ambient universes rather than a set of all sets; empty sets versus empty families; least-common-enlargement and greatest-common-subset characterizations; interval endpoint examples; Archimedean index selection; empty versus singleton shrinking intersections; mixed quantifier dependence with an explicit finite counterexample; inclusion reversal and nonassociativity of difference; both binary and indexed De Morgan laws; and the universal quantifier needed to turn implication into inclusion. Supplementary material is identified as teaching expansion.

TypeScript and article/index/link/anchor/strict-KaTeX validation passed (2,668 expressions, including existing visual formulas). Local font coverage was expanded without replacing the established typography or adding animations or exercises. Browser results are recorded below.

Next batch: cartesian, function-definition, dirichlet, domain-image, preimage, elementary-functions, injectivity and surjectivity. This is a roadmap, not completed content.

Browser QA: all eight new article routes rendered six sections each, expected proof counts, no KaTeX error elements and no page-level horizontal overflow at the desktop viewport. Deep-only search found the De Morgan article and navigated into it; the union-complement proof anchor and expanded English/Chinese reasoning rendered correctly. Mobile viewport QA was not repeated because responsive emulation is unavailable in the managed browser. Existing responsive styles remain in place. Build is checked by the publication workflow.

## Maps, operations and cardinality · 2026-11-11

This enlarged batch adds 20 articles: cartesian; function-definition; dirichlet; domain-image; preimage; elementary-functions; injectivity; surjectivity; bijection; inverse; restriction; function-algebra; composition; identity; composition-properties; cardinality; cantor-bernstein; countable-definition; enumeration; countable-products. Each has six concept-specific sections. Added 30 structured proofs; coverage is 56/176, with 120 overview-only entries remaining.

The Cantor–Bernstein article supplements the lecture's omitted proof with a complete forward-chain construction: well-definedness, stability and predecessor properties, all within-piece and cross-piece injectivity cases, and surjectivity. The theorem was independently cross-checked against C. McMullen's Harvard Math 101 notes, Theorem 2.12; the expanded proof is an original pedagogical derivation, not a transcription. Other full arguments include preimage identities; two-sided inverse uniqueness; preservation and cancellation in composition; a real-line/open-interval bijection; infinite natural-subset enumeration; both directions of the nonempty-list characterization; an explicit pairing bijection on positive integers; finite products; and the binary-sequence diagonal obstruction for infinite products.

Clarifications retained: swapped equal coordinates need not differ; products are not universally unequal; inverse functions differ from inverse images and numerical reciprocals; the sine restriction grid uses nπ/2; empty common domains still define empty maps; actual image containment is the essential condition for full-domain composition; countable means countably infinite in this course, and a repeated list need not be a bijection. Dirichlet discontinuity explicitly names density dependencies.

Validation: TypeScript and strict article/index/link/anchor/KaTeX checks passed for 3,271 expressions. Every one of the 56 published IDs also resolves through the asynchronous reader loader; unknown IDs do not resolve. The font subset gained 36 Chinese characters.

As content grows, the reader now loads one article collection on demand, with cached successful imports and a visible recoverable error state. The shared group manifest drives both publication status and lazy routing. The prior reader bundle was 582,528 bytes; production bundle results are recorded separately after build. No UI redesign, quiz, scoring, database or external API was introduced.

Next content: remaining countability topics (countable-unions, integer-countable, rational-countable), then ordered-field, naturals, well-ordering, integers-rationals, irrational-root, and the remaining real-number foundations. Roadmap items remain incomplete until their articles are written and registered.

Browser QA: all 20 new routes rendered six sections each with no KaTeX error elements and no desktop page overflow. Old bounded-sets, quantifiers and de-morgan routes also rendered correctly through the new lazy loader. Deep-only search reported 56 articles, found Cantor–Bernstein, and opened its full construction proof; the section anchor and all three proof blocks were present. A visual review caught tiny inline-math scrollbar tracks, which were hidden while retaining inline scrolling and the display-equation/table scroll behavior. The result was visually rechecked. Mobile viewport QA was not repeated because responsive emulation is unavailable in the managed browser.

Production build passed. The reader entry chunk is now 276237 bytes (previous 582,528 bytes), with eight independently emitted article collection chunks. Largest JavaScript chunk: 276237 bytes. This measures emitted assets, not a guaranteed network-time improvement.
