import {courseFor,type Knowledge} from "@/lib/ink/content";
import {narrowCaption} from "./map-layout";

export default function NarrowMapCaption({node,root=false,side}:{node:Knowledge;root?:boolean;side?:"left"|"right"}){
 if(root){
  return <text textAnchor="middle" className="narrow-root-title" y="0">{node.kind==="course"?courseFor(node.id).code:node.zh}</text>;
 }
 const {primary,secondary}=narrowCaption(node);
 const anchor=side==="left"?"end":side==="right"?"start":"middle";
 return <g className="node-caption">
  <text textAnchor={anchor} className="narrow-node-title" y="0">
   {primary.map((line,index)=><tspan x="0" dy={index?19:0} key={index}>{line}</tspan>)}
  </text>
  <text textAnchor={anchor} className="narrow-node-translation" y={19+(primary.length-1)*19}>
   {secondary.map((line,index)=><tspan x="0" dy={index?15:0} key={index}>{line}</tspan>)}
  </text>
 </g>;
}
