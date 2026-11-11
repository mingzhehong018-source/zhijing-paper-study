import type {DeepLesson} from "./lesson-types";
import {boundsLessons} from "./lessons-bounds";
import {completenessLessons} from "./lessons-completeness";
import {logicLessons} from "./lessons-logic";
export const deepLessons:DeepLesson[]=[...boundsLessons,...completenessLessons,...logicLessons];
export const getDeepLesson=(id:string)=>deepLessons.find(lesson=>lesson.id===id);
