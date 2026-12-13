import type {Knowledge,Relation} from "./content";
import {freshmanData} from "./freshman-data";

type FreshmanArticle = {id:string;code:string;section:string;source:string;available:boolean;optional:boolean;scope:string};
export const freshmanKnowledge:Knowledge[]=freshmanData.nodes.map(n=>({...n,pages:[n.pages[0],n.pages[1]],prerequisites:[...n.prerequisites]}));
export const freshmanCourses=freshmanKnowledge.filter(n=>n.kind==="course");
export const freshmanArticleMeta=new Map<string,FreshmanArticle>(freshmanData.articles.map(a=>[a.id,a]));
export const isFreshmanId=(id:string)=>/^mth02[68](?:-|$)/.test(id);
export const hasFreshmanArticle=(id:string)=>freshmanArticleMeta.get(id)?.available===true;
export const freshmanRelations:Relation[]=freshmanData.relations.map(r=>({...r}));
