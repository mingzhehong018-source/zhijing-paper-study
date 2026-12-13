import {hasFreshmanArticle} from "./freshman-curriculum";
import {hasPhysicsArticle} from "./physics-curriculum";
import {statisticsLessonIds} from "./mth113-curriculum";

export const deepLessonGroups={
  statistics:statisticsLessonIds,
  linearSamples:["la-basis","la-kernel","la-orthogonal-projection","la-eigenvalue"],
  linearFoundations:["la-sets","la-set-operations","la-families","la-cartesian","la-quantifiers","la-functions","la-image-preimage","la-injectivity","la-surjectivity","la-bijections","la-composition","la-restrictions"],
  linearSpaces:["la-real-vectors","la-complex-scalars","la-vector-space","la-zero-vector","la-function-spaces"],
  linearSubspaces:["la-subspace","la-subspace-test","la-subspace-sum","la-direct-sum","la-complements","la-subspace-intersection"],
  linearBases:["la-linear-combination","la-span","la-independence","la-coordinates","la-basis-exchange"],
  linearDimension:["la-finite-dimensional","la-dimension","la-basis-extension","la-dimension-formula","la-direct-dimension"],
  linearSpaceEnrichment:["la-quotient","la-other-fields"],
  linearMapRules:["la-linear-map","la-linear-map-space","la-map-on-basis","la-image","la-kernel-injectivity"],
  linearMapStructure:["la-rank-nullity","la-linear-systems","la-isomorphism","la-dimension-isomorphism"],
  linearMatrices:["la-matrix-space","la-matrix-representation","la-matrix-product","la-invertible-matrix","la-change-basis","la-similarity"],
  linearProjections:["la-projection","la-projection-decomposition","la-left-right-inverse","la-inverse-projections","la-infinite-matrices"],
  linearMetricFoundations:["la-dot-product", "la-complex-inner-product", "la-inner-product", "la-norm"],
  linearOrthogonality:["la-orthogonality", "la-pythagoras", "la-cauchy-schwarz", "la-angles"],
  linearOrthonormal:["la-orthonormal-family", "la-orthonormal-basis", "la-orthogonal-complement", "la-orthogonal-decomposition", "la-gram-schmidt"],
  linearBestApproximation:["la-adjoint", "la-orthogonal-matrix", "la-qr", "la-least-squares", "la-normal-equations"],
  linearMetricEnrichment:["la-inner-product-fields"],
  linearEigenDirections:["la-endomorphism", "la-invariant-subspace", "la-eigenspace", "la-eigen-independence", "la-diagonalisation"],
  linearGeneralised:["la-nilpotent", "la-generalised-eigenvector", "la-generalised-eigenspace", "la-primary-decomposition"],
  linearCharacteristic:["la-determinant", "la-characteristic-polynomial", "la-algebraic-geometric"],
  linearOperatorPolynomials:["la-polynomial-operator", "la-cayley-hamilton", "la-minimal-polynomial", "la-diagonal-criterion"],
  linearJordan:["la-jordan-chain", "la-jordan-block", "la-jordan-existence", "la-jordan-computation"],
  linearEigenFields:["la-algebraically-closed"],
  "bounds": [
    "bounded-sets",
    "upper-bound",
    "lower-bound",
    "supremum",
    "infimum",
    "maximum-minimum"
  ],
  "completeness": [
    "approximation",
    "completeness",
    "rational-gap",
    "real-intervals",
    "nested",
    "nested-intervals"
  ],
  "logic": [
    "statements",
    "negation",
    "quantifiers",
    "quantifier-negation",
    "connectives",
    "truth-tables",
    "implication",
    "equivalence"
  ],
  "proofs": [
    "converse",
    "direct-proof",
    "contrapositive",
    "contradiction",
    "counterexample",
    "induction",
    "membership",
    "inclusion"
  ],
  "sets": [
    "set-builder",
    "empty-universe",
    "union",
    "intersection",
    "indexed-sets",
    "complement",
    "de-morgan",
    "logic-sets"
  ],
  "maps": [
    "cartesian",
    "function-definition",
    "dirichlet",
    "domain-image",
    "preimage",
    "elementary-functions",
    "injectivity",
    "surjectivity"
  ],
  "operations": [
    "bijection",
    "inverse",
    "restriction",
    "function-algebra",
    "composition",
    "identity",
    "composition-properties"
  ],
  "cardinality": [
    "cardinality",
    "cantor-bernstein",
    "countable-definition",
    "enumeration",
    "countable-products"
  ],
  "countabilityExtra": [
    "countable-unions",
    "integer-countable",
    "rational-countable"
  ],
  "realFoundations": [
    "ordered-field",
    "naturals",
    "well-ordering",
    "integers-rationals",
    "absolute-value",
    "irrational-root",
    "root-existence",
    "naturals-unbounded"
  ],
  "realDensity": [
    "archimedean",
    "floor",
    "rational-density",
    "irrational-density",
    "uncountable-reals",
    "diagonal"
  ],
  "topologyPoints": [
    "neighbourhood",
    "interior-point",
    "limit-point",
    "adherence",
    "interior",
    "closure",
    "isolated"
  ],
  "topologySets": [
    "open-sets",
    "closed-sets",
    "finite-closed",
    "closed-complement",
    "dense-sets",
    "compact"
  ],
  "topologyResults": [
    "connected",
    "bw-sets",
    "compact-characterisation",
    "completeness-equivalences"
  ],
  "limitFoundations": [
    "function-limit",
    "epsilon-delta",
    "limit-uniqueness",
    "one-sided",
    "infinite-limits",
    "limits-at-infinity",
    "local-boundedness",
    "sign-preservation"
  ],
  "limitCalculus": [
    "limit-algebra",
    "composition-limits",
    "order-limits",
    "squeeze",
    "indeterminate",
    "standard-limits",
    "sine-limit"
  ],
  "continuity": [
    "continuity",
    "continuity-algebra",
    "elementary-continuity",
    "removable",
    "jump",
    "essential-discontinuity",
    "endpoint-behaviour"
  ],
  "continuousExistence": [
    "function-extrema",
    "extrema-limits",
    "continuous-bounded",
    "weierstrass",
    "bolzano",
    "odd-polynomial",
    "intermediate-value"
  ],
  "monotoneFunctions": [
    "monotonicity",
    "monotone-jumps",
    "continuous-inverse",
    "inverse-elementary"
  ],
  "sequenceFoundations": [
    "sequence-definition",
    "sequence-limit",
    "sequence-infinity",
    "sequence-classification",
    "convergent-bounded",
    "sequence-uniqueness",
    "transference",
    "sequence-algebra",
    "sequence-powers"
  ],
  "sequenceConstruction": [
    "arithmetic-mean-limit",
    "geometric-mean-limit",
    "ratio-root",
    "monotone-sequences",
    "monotone-convergence",
    "recurrence"
  ],
  "subsequences": [
    "subsequence-definition",
    "subsequence-convergence",
    "monotone-subsequence",
    "cluster-limits",
    "bw-sequences",
    "unique-cluster",
    "unbounded-subsequence"
  ],
  "cauchy": [
    "cauchy",
    "cauchy-criterion",
    "sequence-completeness"
  ],
  "seriesFoundations": [
    "series-definition",
    "geometric-series",
    "harmonic-series",
    "telescoping",
    "series-cauchy",
    "term-test",
    "series-algebra"
  ],
  "positiveSeries": [
    "positive-bounded",
    "comparison-test",
    "p-series",
    "limit-comparison",
    "ratio-test"
  ],
  "signedSeries": [
    "absolute-convergence",
    "absolute-implies",
    "positive-negative-parts",
    "conditional",
    "leibniz",
    "rearrangements"
  ],
  "exponential": [
    "am-gm",
    "exp-sequence",
    "exp-definition",
    "exp-perturbation",
    "exp-laws",
    "exp-bijection"
  ],
  "logarithms": [
    "log-definition",
    "log-laws",
    "growth-hierarchy",
    "real-powers"
  ]
} as const;
export type LessonGroup=keyof typeof deepLessonGroups;
export const deepLessonIds=Object.values(deepLessonGroups).flat();
export const hasDeepLesson=(id:string)=>hasFreshmanArticle(id)||hasPhysicsArticle(id)||deepLessonIds.some(value=>value===id);
