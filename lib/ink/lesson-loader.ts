import {deepLessonGroups,type LessonGroup} from './lesson-index';
import type {DeepLesson} from './lesson-types';

// The study route loads one collection on the server and sends only the requested lesson.
const loaders:Record<LessonGroup,()=>Promise<DeepLesson[]>>={
 statistics:()=>import("./lessons-mth113").then(m=>m.statisticsLessons),
 linearSamples:()=>import('./lessons-mth107').then(m=>m.linearLessons),
 linearFoundations:()=>import('./lessons-mth107-foundations').then(m=>m.linearFoundationLessons),
 linearSpaces:()=>import('./lessons-mth107-spaces').then(m=>m.linearSpaceLessons),
 linearSubspaces:()=>import('./lessons-mth107-subspaces').then(m=>m.linearSubspaceLessons),
 linearBases:()=>import('./lessons-mth107-bases').then(m=>m.linearBasisLessons),
 linearDimension:()=>import('./lessons-mth107-dimension').then(m=>m.linearDimensionLessons),
 linearSpaceEnrichment:()=>import('./lessons-mth107-space-enrichment').then(m=>m.linearSpaceEnrichmentLessons),
 linearMapRules:()=>import('./lessons-mth107-map-rules').then(m=>m.linearMapRuleLessons),
 linearMapStructure:()=>import('./lessons-mth107-map-structure').then(m=>m.linearMapStructureLessons),
 linearMatrices:()=>import('./lessons-mth107-matrices').then(m=>m.linearMatrixLessons),
 linearProjections:()=>import('./lessons-mth107-projections').then(m=>m.linearProjectionLessons),
 linearMetricFoundations:()=>import('./lessons-mth107-metric-foundations').then(m=>m.linearMetricFoundationLessons),
 linearOrthogonality:()=>import('./lessons-mth107-orthogonality').then(m=>m.linearOrthogonalityLessons),
 linearOrthonormal:()=>import('./lessons-mth107-orthonormal').then(m=>m.linearOrthonormalLessons),
 linearBestApproximation:()=>import('./lessons-mth107-best-approximation').then(m=>m.linearBestApproximationLessons),
 linearMetricEnrichment:()=>import('./lessons-mth107-metric-enrichment').then(m=>m.linearMetricEnrichmentLessons),
 linearEigenDirections:()=>import('./lessons-mth107-eigen-directions').then(m=>m.linearEigenDirectionLessons),
 linearGeneralised:()=>import('./lessons-mth107-generalised').then(m=>m.linearGeneralisedLessons),
 linearCharacteristic:()=>import('./lessons-mth107-characteristic').then(m=>m.linearCharacteristicLessons),
 linearOperatorPolynomials:()=>import('./lessons-mth107-operator-polynomials').then(m=>m.linearOperatorPolynomialLessons),
 linearJordan:()=>import('./lessons-mth107-jordan').then(m=>m.linearJordanLessons),
 linearEigenFields:()=>import('./lessons-mth107-eigen-fields').then(m=>m.linearEigenFieldLessons),
 bounds:()=>import('./lessons-bounds').then(m=>m.boundsLessons),
 completeness:()=>import('./lessons-completeness').then(m=>m.completenessLessons),
 logic:()=>import('./lessons-logic').then(m=>m.logicLessons),
 proofs:()=>import('./lessons-proofs').then(m=>m.proofLessons),
 sets:()=>import('./lessons-sets').then(m=>m.setLessons),
 maps:()=>import('./lessons-maps').then(m=>m.mapLessons),
 operations:()=>import('./lessons-operations').then(m=>m.operationLessons),
 cardinality:()=>import('./lessons-cardinality').then(m=>m.cardinalityLessons),
 countabilityExtra:()=>import('./lessons-countability-extra').then(m=>m.countabilityExtraLessons),
 realFoundations:()=>import('./lessons-real-foundations').then(m=>m.realFoundationLessons),
 realDensity:()=>import('./lessons-real-density').then(m=>m.realDensityLessons),
 topologyPoints:()=>import('./lessons-topology-points').then(m=>m.topologyPointLessons),
 topologySets:()=>import('./lessons-topology-sets').then(m=>m.topologySetLessons),
 topologyResults:()=>import('./lessons-topology-results').then(m=>m.topologyResultLessons),
 limitFoundations:()=>import('./lessons-limit-foundations').then(m=>m.limitFoundationLessons),
 limitCalculus:()=>import('./lessons-limit-calculus').then(m=>m.limitCalculusLessons),
 continuity:()=>import('./lessons-continuity').then(m=>m.continuityLessons),
 continuousExistence:()=>import('./lessons-continuous-existence').then(m=>m.continuousExistenceLessons),
 monotoneFunctions:()=>import('./lessons-monotone-functions').then(m=>m.monotoneFunctionLessons),
 sequenceFoundations:()=>import('./lessons-sequence-foundations').then(m=>m.sequenceFoundationLessons),
 sequenceConstruction:()=>import('./lessons-sequence-construction').then(m=>m.sequenceConstructionLessons),
 subsequences:()=>import('./lessons-subsequences').then(m=>m.subsequenceLessons),
 cauchy:()=>import('./lessons-cauchy').then(m=>m.cauchyLessons),
 seriesFoundations:()=>import('./lessons-series-foundations').then(m=>m.seriesFoundationLessons),
 positiveSeries:()=>import('./lessons-positive-series').then(m=>m.positiveSeriesLessons),
 signedSeries:()=>import('./lessons-signed-series').then(m=>m.signedSeriesLessons),
 exponential:()=>import('./lessons-exponential').then(m=>m.exponentialLessons),
 logarithms:()=>import('./lessons-logarithms').then(m=>m.logarithmLessons),
};
const cache=new Map<LessonGroup,Promise<DeepLesson[]>>();
export async function loadDeepLesson(id:string):Promise<DeepLesson|undefined>{
 const group=(Object.keys(deepLessonGroups) as LessonGroup[]).find(key=>deepLessonGroups[key].some(value=>value===id));
 if(!group)return undefined;
 let pending=cache.get(group);
 if(!pending){pending=loaders[group]();cache.set(group,pending);pending.catch(()=>cache.delete(group));}
 return (await pending).find(lesson=>lesson.id===id);
}
