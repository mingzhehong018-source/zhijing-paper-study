import type {DeepLesson} from "./lesson-types";
import {boundsLessons} from "./lessons-bounds";
import {completenessLessons} from "./lessons-completeness";
import {logicLessons} from "./lessons-logic";
import {proofLessons} from "./lessons-proofs";
import {setLessons} from "./lessons-sets";
export const deepLessons:DeepLesson[]=[...boundsLessons,...completenessLessons,...logicLessons,...proofLessons,...setLessons];
export const getDeepLesson=(id:string)=>deepLessons.find(lesson=>lesson.id===id);
