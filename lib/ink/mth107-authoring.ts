import type {DeepLesson,LessonSection} from './lesson-types';

// Only bibliographic metadata is shared. Each article supplies its own explanations and arguments.
export function linearLesson(id:string,lead:string,pages:[number,number],sections:LessonSection[],takeaways:string[],links:string[]=[],minutes=14):DeepLesson{
 return {id:'la-'+id,lead,minutes,sourcePages:pages,
  sourceRefs:[`MTH107 Advanced Linear Algebra · printed pp.${pages[0]}${pages[1]===pages[0]?'':'–'+pages[1]}; PDF pages are printed pages + 6.`,
   'Formal concepts and course conventions follow the supplied lecture notes. Motivations, worked examples, counterexamples and expanded proof explanations are original teaching material.'],
  sections,takeaways,connections:links.map(id=>({id:'la-'+id,reason:'沿本篇的定义与推导继续理解。'}))};
}
