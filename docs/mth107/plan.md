# MTH107 integration plan

Source: Paul-Henry Leemann, Advanced Linear Algebra, lecture notes for MTH107 2026–2027, 23 September 2026. Supplied PDF: 226 pages. Printed Arabic page p corresponds to PDF page p+6.

## Stage 1 — course and conceptual map

- Add a course switch while preserving the current MTH117 URLs and paper/ink design.
- Follow the five main chapters. Give each concept its own summary, formal core, printed-page reference and explicit prerequisites.
- Separate optional material from the main route. Quotient spaces are explicitly optional in section 2.3.4; appendix A is enrichment.
- Keep course conventions local: MTH107 uses N={0,1,...}; complex inner products are linear in the first variable. MTH117 conventions remain unchanged.
- Coverage here means the main concepts and relationships, not a separate article for every numbered exercise or remark.

## Stage 2 — three deep samples

1. Basis: one fixed vector in changing coordinates; span supplies existence and independence supplies uniqueness. Include a complete equivalence proof and a failed dependent frame.
2. Kernel: different inputs with one output; all invisible input differences form the kernel. Prove subspace and injectivity criteria; derive the fibre v0+ker T.
3. Orthogonal projection: a restricted set of reachable vectors and a unique nearest one. Prove the residual criterion and Pythagorean minimisation; distinguish oblique projection and retain the complex convention.

Each sample has a concrete opening, exact formal statement, an interactive mathematical illustration, a worked example, structured proofs with reasons, boundary cases and references. Learning content has no exam drills or grading.

## Stage 3 — complete the course by chapter

1. Vector spaces: scalars, spaces, subspaces, sums/intersections, independence, bases and dimension.
2. Linear maps: linearity, image/kernel, rank-nullity, systems, isomorphisms, representations, basis changes and projections.
3. Inner product spaces: conjugate symmetry, norms, orthogonality, Cauchy–Schwarz, orthonormality, Gram–Schmidt, QR and least squares.
4. Eigen-theory: invariant subspaces, eigenvectors/eigenspaces, diagonalisation, nilpotent maps, generalised eigenspaces, characteristic/minimal polynomials and Jordan chains.
5. Foundation refreshers and optional enrichment are completed as needed without obscuring the five-chapter route.

## Stage 4 — review and completion criteria

- Verify every prerequisite target and eliminate cycles in the proposed learning prerequisites.
- Validate formal conditions, complex conjugation, zero-dimensional cases, printed/PDF page references and main/enrichment status.
- Check every new formula with KaTeX and every published sample through lazy loading.
- Exercise the new visual models at ordinary and degenerate inputs; preserve reduced-motion behavior and keyboard operation.
- Browser-check course switching, graph levels, search, overview/sample routes and MTH117 regressions. Publish the exact tested source state.

Current status: the agreed MTH107 concept map has complete deep content at all 99/99 nodes: Sets & functions 12/12, Vector spaces 24/24, Linear maps 21/21, Inner product spaces 20/20 and Eigenvalues & structure 22/22. All four original samples remain intact. Scope is 94 main-route concepts plus 5 marked enrichment concepts; it is not a separate article for every numbered item in the lecture notes. See [coverage.md](coverage.md) for the full checklist.

## First implementation completed

- Course map: 5 chapters, 21 groups, 99 concepts (94 main-route concepts and 5 marked enrichment concepts).
- All 99 concepts have a readable overview, a formal core, page references and explicit prerequisites.
- Basis, Kernel and Orthogonal projection have 7 sections each, with 6 new structured proofs in total and 3 interactive illustrations.
- The other 96 concepts remain explicitly marked as overviews pending full-depth writing.
- Next content batch: abstract vector spaces, subspaces, span, linear independence, direct sums and dimension. Basis is the depth template; existing overview links already point to the correct course.

## Validation record

- TypeScript and the course lesson checker passed: 179 published articles, 1,103 sections, 269 structured proofs, 6,780 checked mathematical expressions.
- MTH107 catalogue: all IDs unique, all prerequisites resolve, no prerequisite cycles, all formal overview formulas render, correct printed/PDF page offsets and enrichment flags.
- Mathematical models: 268 sampled states check reconstruction, orthogonality, identical sum fibres, recovery using a second measurement, and the Pythagorean minimum identity.
- Browser: all 99 MTH107 concept routes opened, with matching article titles/course labels, no KaTeX errors and no desktop horizontal overflow.
- Course switch, three-sample search, multi-level map navigation and all three interactive models exercised.
- Responsive iframe viewports of 390 and 320 pixels inspected; the narrowest scrollable article viewport was 305 pixels. Representative main map and sample/overview pages had no document overflow. Shortened one mobile graph label after observing clipping.
- MTH117: 176 existing article data files preserved; course count remains 176. Supremum, sequence limit and closure regression routes loaded correctly.

The planning and validation files belong to the Site source repository. No new AI backend or exam content is included in this stage.
- Final runtime review found a server/browser floating-point serialization difference in SVG ink paths. Map coordinates are now rounded to four decimal places before serialization; a fresh load and branch expansion produced no application console errors. The visible ink shapes are unchanged at display scale.

## Opening revision — 17 November 2026

- Basis now starts with an ideal digital-audio mixing problem; Kernel with a simplified grayscale conversion; Orthogonal projection with repeated measurements and the mean. Each returns to its initial example after the formal argument. Existing demonstrations and proofs remain.
- New deep sample: Eigenvalues and eigenvectors. Horizontal image stretch leads to the definition, exhaustive eigen-directions, shifted kernels and invariant lines, repeated action, rotation/shear counterexamples, and the link to diagonalisation. Includes two structured proofs. Source definitions and page references checked directly against the supplied PDF, printed pp.148–155.
- Eight selected overviews receive short introductions: Span, Linear independence, Dimension, Rank–nullity, Direct sum, Change of basis, Least squares and Diagonalisation. Compact map summaries, formal definitions and source references remain separate from teaching stories.
- Scope boundaries are explicit: ideal audio mixing permits real coefficients; valid RGB values are not a vector space; account changes form a subspace while fixed-total balances are affine; averaging is optimal for the specified squared loss; coordinate translation requires decoding; eigenvectors depend on the scalar field and may not span.
- Validation: 180 articles, 1,113 sections, 271 structured proofs, 6,850 mathematical expressions and all 180 lazy routes checked. All 176 MTH117 articles retained. Catalogue, 273 next/previous links, 268 existing interactive model states and 291 new opening-example states passed.
- Browser: all four deep samples and eight revised overviews loaded with correct content/status, no KaTeX errors or desktop document overflow. Four samples and Change of basis also checked at a 320px iframe viewport (305px scrollable content width), with no document overflow. The temporary responsive fixture is removed before packaging.

The opening revision above was an intermediate step. The subsequent chapter-completion batch is recorded below; full MTH107 coverage is not yet claimed.

## First chapter-completion batch — 17 November 2026

- Added 35 complete articles, rather than adding only opening paragraphs: 12 foundation articles and 23 remaining Vector spaces articles. Each includes its own formal core, developed examples, reasoning, conditions, boundaries and takeaways. The articles have 5–6 sections each; together they add 198 sections and 31 structured proofs.
- The full path now connects sets, functions and quantifiers to scalar fields, abstract vector spaces, zero/inverses, function/polynomial spaces, subspace criteria, sums/intersections, direct sums, complements, combinations, span, independence, coordinates, deletion/exchange, finite dimension, basis extension and dimension identities.
- Quotient spaces and other fields are explicitly optional. Distinguish cosets from representatives, formal polynomials from polynomial functions over finite fields, zero vectors from empty sets, affine constraints from subspaces, and pairwise intersections from collective directness.
- The supplied PDF was checked for the subspace criterion, sums, direct-sum/complement definitions, span, independence, coordinates, exchange, extension and dimension formulas. Corrected several old catalogue page references: criterion p.30, direct sum p.37, complement p.40, span p.43, independence p.46, sum-dimension formula pp.57–58.
- Chapter/group overview progress now reflects its own descendant concepts. Completed chapters do not inherit the whole course's unfinished status; remaining chapter summaries report their actual complete/total counts.
- Validation: 215 articles across both courses; 1,311 sections; 302 structured proofs; 7,158 checked mathematical expressions; all 215 lazy article routes. All 176 MTH117 articles remain unchanged. The MTH107 checker covers chapter totals, 273 reading links, existing models, 291 opening-example states and 343 additional reconstruction/complement states, plus independent direction-rank checks over R and F₂.
- Browser: all 35 new article routes rendered full deep content with zero KaTeX errors and no desktop document overflow. Chapter completion/remaining summaries and cross-chapter next links were exercised. Quantifiers, Vector space, Direct sum, Dimension formula and Other fields also passed a 320px iframe viewport (305px document content width) without overflow. Temporary QA fixture removed before packaging.

The first batch above is complete. The Linear maps follow-up is recorded below.

## Linear maps chapter completion — 17 November 2026

- Added all 20 remaining articles, preserving the original Kernel sample. Each new article has 6 developed sections, a formal core, worked examples, conditions, boundaries and takeaways. The batch adds 120 sections and 21 structured proofs.
- The route connects linearity, the space of rules, extension from a basis, images, injectivity, rank–nullity, solution fibres, isomorphism, dimension classification, matrix spaces/representations/products, invertibility, changes of basis, similarity, projections and partial inverses.
- Worked examples connect basis images to matrices, a three-input/two-output map to kernel/image and complete solution sets, stereo mid/side coordinates to basis change, and redundant encoding/decoding to projections. Their model assumptions are explicit.
- Important distinctions: real versus complex linearity; affine versus linear rules; fixed output count versus rank; two-sided versus one-sided inverse; similarity versus independent input/output matrix equivalence; algebraic versus orthogonal projection. Infinite matrices remain optional and distinguish finite-support inputs, all sequences, column-finiteness, and row-wise summation conditions.
- Checked the supplied lecture notes for statements and page references. Corrected old catalogue references for map-space operations/theorem (p.65), extension from a basis (pp.64–65), and matrix representation (p.81). Similarity notation explicitly reconciles the lecture's PAP⁻¹ convention with the article's P⁻¹AP coordinate convention.
- Validation: 235 articles, 1,431 sections, 323 structured proofs, 7,254 checked mathematical expressions and all 235 lazy routes. The new batch has no TeX commands outside math delimiters. Matrix reconstruction, derivative coordinates, multiplication order, inverse identities, conjugation, rank examples and projection identities were cross-checked, with 625 sampled linear-system/linearity states. Previous 176 MTH117 articles remain unchanged.
- Browser: all 20 new routes render full deep articles with no KaTeX errors or desktop document overflow. Rank–nullity, Matrix representation, Change of basis, Projections from one-sided inverses and Infinite matrices also pass a 320px iframe viewport (305px scrollable content width). Linear maps overview reports chapter completion, the last article's next link enters Real dot products, and MTH117 Supremum still renders. Temporary QA fixture removed before packaging.

The Linear maps batch above is complete. The Inner product spaces follow-up is recorded below.


## Inner product spaces chapter completion — 17 November 2026

- Added the 19 remaining complete articles, preserving the original Orthogonal projection sample. Each new article has 6 developed sections, a formal core, worked examples, conditions and takeaways. The batch adds 114 sections and 20 structured proofs. MTH107 now has 78/99 complete articles; the chapter is 20/20.
- The route connects real dot products, complex conjugation and the first-variable-linear convention, inner-product axioms, norms/distances, orthogonality, Pythagoras, Cauchy–Schwarz, angles/triangle inequality, orthonormal families/bases, orthogonal complements/decomposition, Gram–Schmidt, conjugate transpose, orthogonal/unitary matrices, reduced QR, least squares and normal equations. Other scalar structures remain optional.
- Teaching examples distinguish mechanical work from physiological energy, a chosen metric from coordinate notation, functions from their point values, nonunit orthogonal coordinates from orthonormal coordinates, the uniqueness of a fitted output from parameter identifiability, and finite-dimensional projection from unsupported infinite-dimensional claims. The same three observations (20,24,22) are followed through fitting, residual orthogonality, normal equations and QR.
- Boundary examples: complex Pythagorean equality does not imply complex orthogonality; Cauchy–Schwarz equality need not imply triangle equality; a proper infinite-dimensional finite-support subspace can have zero orthogonal complement and no nearest point; a geometric orthogonal projection need not have a symmetric matrix in a nonorthonormal basis. Scalar-field enrichment separates positivity, involution, internal square roots and completeness.
- Validation passed: 254 articles, 1,545 sections, 343 structured proofs, 7,390 mathematical expressions and all 254 lazy routes. MTH107 coverage is 78/99 and all 176 MTH117 articles remain unchanged. Independent checks cover both QR examples, complex inner-product order, weighted orthogonality, projection idempotence/self-adjointness, normal equations and 69 sampled fitting/infinite-support-approximation states. Existing checks on 273 reading links and all earlier models also pass; TypeScript and diff checks are clean.
- Browser: all 19 new routes render 6 sections and their authored proofs, zero KaTeX errors and no desktop document overflow. Complex inner products, Orthonormal bases, Orthogonal decomposition, QR and Normal equations also pass a 320px iframe viewport (305px document width) without overflow. Chapter overview reports complete content. The final article's next link reaches Endomorphisms and powers in Eigen-theory. The temporary QA fixture is removed before publication. Existing paper/ink layout, graph animations and original deep samples are retained.

The Inner product spaces batch above is complete. The Eigen-theory completion and whole-map review are recorded below.


## Eigen-theory completion and whole-map review — 17 November 2026

- Added all 21 remaining Eigen-theory articles, retaining the original Eigenvalue sample. The new batch has 126 developed sections and 23 structured proofs. The agreed MTH107 map is now complete at 99/99 concept nodes, including 94 main-route nodes and 5 marked enrichment nodes; the final chapter is 22/22. This is concept-map coverage, not a claim to a separate article for every numbered exercise or remark.
- The route covers iteration, invariant subspaces, eigenspaces, distinct-eigenvalue independence, diagonalisation, nilpotence, generalised eigenvectors/spaces, primary decomposition, determinant prerequisites, characteristic/multiplicity structure, operator polynomials, Cayley–Hamilton, minimal polynomials, the square-free split criterion, Jordan chains/blocks/existence/computation and optional algebraically closed fields.
- Reused a precise two-channel mixing model to connect iteration to diagonalisation. Coupled shear/Jordan examples distinguish root counts from independent directions and polynomial growth from scalar powers. The four-dimensional Jordan calculation builds an explicit P and verifies AP=PJ, rather than reporting block sizes alone.
- Proof dependencies were checked for circularity: primary decomposition uses stable kernel–image splitting and invariant-subspace characteristic factors; Cayley–Hamilton also has an independent coefficient/adjugate proof; the diagonal criterion uses polynomial selectors; Jordan existence uses a commuting projection onto a longest nilpotent chain and an invariant complement. The alternative proof perspective is explicitly attributed to supplied notes pp.212–213.
- Boundaries include zero versus nonzero vectors/spaces, fixed versus input-dependent nilpotence indices, original versus extended scalar fields, splitting versus diagonalisation, ordinary versus generalised dimensions, geometric versus algebraic multiplicity, a direct sum versus an orthogonal sum, and exact Jordan classification versus numerical perturbations.
- Validation passed: 275 articles across both courses, 1,671 sections, 366 structured proofs, 7,472 checked mathematical expressions and all 275 lazy routes. All 99 MTH107 nodes have deep articles; all 176 MTH117 articles remain. Existing prerequisite-cycle, course-boundary and 273 reading-link checks pass. Added 353 sampled mixing/power/block-count states, explicit shifted-kernel ranks, polynomial selectors, Cayley–Hamilton/minimal relations, Jordan-basis multiplication and a nontrivial-coordinate test of the commuting-projection construction. TypeScript and diff checks are clean.
- Browser: all 21 new pages render 6 sections with the authored proofs, no KaTeX errors and no desktop document overflow. Six long-form pages also pass a 320px iframe viewport (305px content width): Diagonalisation, Primary decomposition, Cayley–Hamilton, Diagonal criterion, Jordan existence and Jordan computation. Course overview reports complete content; the final article has no erroneous next-course link. Existing Eigenvalue, Orthogonal projection and MTH117 Supremum render correctly. Course switching, the graph's 99/99 deep-content counter, Jordan search results, node float card and its deep-reader link all work. The historical “deep samples” entry now reads “all course articles”. Temporary QA fixture removed before packaging.

Content completion phase is finished for the agreed map. Further work can refine comprehension from learner feedback or add the separately planned explanatory agent; no new AI backend or exam content is introduced here.

## First comprehension refinement after the 99-node audit — 18 November 2026

- Corrected two conceptual statements: only the zero vector space is necessarily the singleton {0}; a general kernel need not be. A matrix column space is the output-coordinate image of Im(T), not the input/preimage space. Aligned the left/right inverse opening with its actual (x,0) embedding example.
- Separated the reading route from the visual chapter catalogue. The 94-node MTH107 core route follows its recorded core prerequisites, placing determinant and characteristic polynomial before primary decomposition. Five enrichment articles remain accessible from graph/search and receive explicit chapter-return navigation, rather than being mandatory next articles. The 176-node MTH117 route is unchanged.
- Added eight concept-specific explanation pauses and returns to the opening example: Vector space, Linear independence, Matrix representation, Change of basis, Cauchy–Schwarz, Gram–Schmidt, Generalised eigenvectors and Jordan chains. The pauses invite a causal explanation or distinction, rather than exam practice; answers expand on demand.
- For Primary decomposition, Cayley–Hamilton, the diagonalisation criterion and Jordan existence, show a short proof idea first and initially collapse the complete proofs. All seven full proofs and their 22 steps remain present. Other proofs retain their existing initial state. Added a brief definition of the cofactor adjugate before the Cayley–Hamilton proof.
- Checks: all 275 articles, 1,671 sections, 366 proofs, 7,472 mathematical expressions and 275 lazy routes pass; MTH107 still has all 99 articles. Navigation checks cover all 268 core links across the two courses, the 94-node prerequisite order, all five optional exits, and the unchanged MTH117 route. TypeScript and whitespace checks pass.
- Browser QA: all eight revised explanations and four layered theorem pages render with no KaTeX errors or desktop overflow. Pause answers and full proofs expand correctly. Checked the three optional-skipping chapter bridges, characteristic polynomial → primary decomposition, the core endpoint, all five optional-page exits and MTH117 Supremum. Change of basis and Cayley–Hamilton also pass 320px iframe viewports (305px content width), including the pause expansion. The temporary fixture was removed before packaging.

This is a targeted first refinement, not a claim that all 99 articles have been rewritten or user-tested. Further changes should respond to where a learner actually loses the chain of reasoning.

## Paired MTH107 / MTH117 trial-reading refinement — 18 November 2026

This is a simulated beginner reading review, not a study with real novice participants or a new formal verification of every theorem. Selected MTH117 readings covered supremum, completeness, limit points/adherence, sequence/function limits, continuity, sequential BW, Cauchy criterion and series. Effective opening models are retained.

MTH117: made b<1 explicit before the exploratory supremum construction; replaced layout-dependent wording; unpacked the rational set and exhibited its member 1 and upper bound 2; added a shared-set adherence/limit-point explanation pause; explicitly distinguished BW's bisection intuition from its formal monotone-subsequence proof; recalled the two-index Cauchy condition and explained the role of the subsequence anchor; separated the 1/n² convergence example from index conventions, preserving the full argument and all source sections/anchors. Six articles changed.

MTH107: corrected the overly restrictive Jordan-chain pause (every initial chain span is invariant), including the awkward matching body sentence; moved the derivative example before the general coordinate proof, QR's worked example before its construction proof, and the Jordan-chain example before its abstract construction/independence proof. Added the missing data matrix, observation vector and parameter meanings to the normal-equations example; expanded the first Gram–Schmidt overlap coefficient; showed why the two-dimensional example lacks an eigenvector basis before defining generalised eigenvectors. Six articles changed; the graph, core route and original samples remain intact.

Checks and browser QA: all 275 articles and lazy routes, 366 proofs and all mathematical expressions checked. Twelve changed routes render without KaTeX errors or desktop overflow; reordered section anchors were inspected in the actual reader. New pause answers were checked through their disclosure controls. This targeted change does not claim every article in either course has been rewritten.
