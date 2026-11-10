import type {DeepLesson} from "./lesson-types";
import {boundsLessons} from "./lessons-bounds";
import {completenessLessons} from "./lessons-completeness";
export const deepLessons:DeepLesson[]=[...boundsLessons,...completenessLessons];
export const getDeepLesson=(id:string)=>deepLessons.find(lesson=>lesson.id===id);
