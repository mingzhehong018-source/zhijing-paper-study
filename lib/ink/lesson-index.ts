export const deepLessonIds=["bounded-sets","upper-bound","lower-bound","supremum","infimum","maximum-minimum","approximation","completeness","rational-gap","real-intervals","nested","nested-intervals"] as const;
export const hasDeepLesson=(id:string)=>deepLessonIds.some(value=>value===id);
