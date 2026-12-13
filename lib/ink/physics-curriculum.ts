import type {Knowledge} from "./content";
import {physicsData} from "./physics-data";
export const physicsCourse:Knowledge={id:"hs-physics",title:"High School Physics",zh:"高中物理",kind:"course",parent:"",chapter:"",essence:"从实验观察走向物理模型。",description:"12 个课程主题，161 篇知识点讲解，另附机械能守恒实验。按课程框架与学习顺序自由探索。",pages:[1,12],prerequisites:[],sample:false};
export const physicsArticleMeta=new Map(physicsData.articles.map(article=>[article.id,article]));
export const isPhysicsId=(id:string)=>id==="hs-physics"||id.startsWith("hs-physics-")||id.startsWith("HS-PHY-");
export const hasPhysicsArticle=(id:string)=>physicsArticleMeta.has(id);
export const physicsKnowledge:Knowledge[]=[physicsCourse];
for(const [i,ch] of physicsData.chapters.entries()){
 const entries=physicsData.articles.filter(n=>n.chapter===i+1);
 physicsKnowledge.push({id:ch.id,title:ch.title,zh:ch.zh,kind:"chapter",parent:physicsCourse.id,chapter:ch.id,essence:ch.zh,description:`本章沿 ${ch.groups.map(g=>g.zh).join("、")} 展开，共 ${entries.filter(a=>!a.supplement).length} 个知识点。`,pages:[i+1,i+1],prerequisites:[],sample:false});
 for(const [j,g] of ch.groups.entries()){
  const nodes=entries.filter(n=>n.group===j+1);
  physicsKnowledge.push({id:g.id,title:g.title,zh:g.zh,kind:"group",parent:ch.id,chapter:ch.id,essence:g.zh,description:nodes.map(n=>n.zh).join("、"),pages:[i+1,i+1],prerequisites:[],sample:false});
  for(const n of nodes)physicsKnowledge.push({id:n.id,title:n.title,zh:n.zh,kind:"concept",parent:g.id,chapter:ch.id,essence:n.lead,description:n.lead,pages:[i+1,i+1],prerequisites:[],sample:false});
 }
}
