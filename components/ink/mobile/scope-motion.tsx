import {mapLayout,scopeTransition,type MapSnapshot,type Point} from "./map-layout";

// Carry one contour between the old and new positions of the branch that
// was opened. Captions themselves stay in HTML and never morph into text.
export default function ScopeMotion({from,to,progress}:{from:MapSnapshot;to:MapSnapshot;progress:number}){
  const route=scopeTransition(from.scope,to.scope);
  if(!route)return null;
  function pivot(snapshot:MapSnapshot,id:string):Point {
    const {root,nodes,center,width,height}=mapLayout(snapshot.scope,snapshot.mobile,snapshot.size);
    const node=nodes.find(n=>n.id===id)??root;
    const {x,y,zoom}=snapshot.view;
    return {
      x:center.x+(node.x-center.x)*zoom+x+((snapshot.size?.width??width)-width)/2,
      y:center.y+(node.y-center.y)*zoom+y+((snapshot.size?.height??height)-height)/2,
    };
  }
  const a=pivot(from,route.fromPivot),b=pivot(to,route.toPivot);
  const t=1-(1-progress)**3,selected=to.selected!==to.scope;
  return <g data-transition={route.kind} aria-hidden="true" pointerEvents="none"
    opacity={Math.sin(progress*Math.PI)*.55} transform={`translate(${a.x+(b.x-a.x)*t},${a.y+(b.y-a.y)*t}) scale(${selected?1.07:1})`}>
    <ellipse fill="none" stroke="currentColor" rx={24+32*t} ry={9+14*t}/>
  </g>;
}
