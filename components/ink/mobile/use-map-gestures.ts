import {useLayoutEffect,useRef,useState,type PointerEvent} from "react";
import type {MapView} from "./map-layout";

type Point={x:number;y:number};
type Frame={point:Point;distance:number};

function gestureFrame(pointers:Map<number,Point>):Frame {
 const [first,second]=pointers.values();
 if(!second)return {point:first,distance:0};
 return {
  point:{x:(first.x+second.x)/2,y:(first.y+second.y)/2},
  distance:Math.hypot(first.x-second.x,first.y-second.y),
 };
}

export function mapZoom(value:number,mobile:boolean){
 return Math.max(mobile?.56:.65,Math.min(mobile?4:3,value));
}

export function useMapGestures({scope,mobile,focusedId,busy,center,view,updateView}:{
 scope:string;mobile:boolean;focusedId?:string;busy:boolean;center:Point;
 view:MapView;updateView:(next:MapView)=>void;
}){
 const pointers=useRef(new Map<number,Point>());
 const start=useRef<{frame:Frame;view:MapView}|null>(null);
 const latest=useRef(view);
 const moved=useRef(false);
 const glide=useRef(0);
 const sample=useRef<{time:number;vx:number;vy:number}|null>(null);
 const [dragging,setDragging]=useState(false);

 useLayoutEffect(()=>{latest.current=view},[view]);
 useLayoutEffect(()=>{
  pointers.current.clear();
  start.current=null;
  setDragging(false);
  sample.current=null;
  return()=>cancelAnimationFrame(glide.current);
 },[scope,mobile,focusedId]);

 function onPointerDown(e:PointerEvent<HTMLDivElement>){
  const target=e.target as Element;
  const active=pointers.current;
  if(target.closest("[data-controls]")||busy||e.button!==0||active.size===2)return;
  if(!active.size)moved.current=false;
  if(!mobile&&e.pointerType!=="touch"&&!e.isPrimary)return;
  if(active.size&&e.pointerType!=="touch")return;

  cancelAnimationFrame(glide.current);
  sample.current=null;

  // Capturing on the original target preserves taps on labels.
  target.setPointerCapture(e.pointerId);
  active.set(e.pointerId,{x:e.clientX,y:e.clientY});
  start.current={frame:gestureFrame(active),view:latest.current};
  if(active.size===1)moved.current=false;
  else{
   moved.current=true;
   setDragging(true);
  }
 }

 function onPointerMove(e:PointerEvent<HTMLDivElement>){
  const active=pointers.current,initial=start.current;
  if(!initial||!active.has(e.pointerId))return;
  active.set(e.pointerId,{x:e.clientX,y:e.clientY});
  const frame=gestureFrame(active);
  const dx=frame.point.x-initial.frame.point.x,dy=frame.point.y-initial.frame.point.y;
  if(!moved.current&&Math.hypot(dx,dy)<6)return;
  const box=e.currentTarget.getBoundingClientRect();
  if(!moved.current){
   moved.current=true;
   setDragging(true);
  }

  const origin={x:initial.frame.point.x-box.left,y:initial.frame.point.y-box.top};
  const target={x:frame.point.x-box.left,y:frame.point.y-box.top};
  const zoom=initial.frame.distance>0
   ?mapZoom(initial.view.zoom*frame.distance/initial.frame.distance,mobile)
   :initial.view.zoom;
  const ratio=zoom/initial.view.zoom;
  const next={
   x:target.x-center.x-(origin.x-center.x-initial.view.x)*ratio,
   y:target.y-center.y-(origin.y-center.y-initial.view.y)*ratio,
   zoom,
  };
  if(active.size===1&&e.pointerType==="touch"){
   const last=sample.current;
   const dt=last?Math.max(8,e.timeStamp-last.time):16;
   sample.current={
    time:e.timeStamp,
    vx:(next.x-latest.current.x)/dt,
    vy:(next.y-latest.current.y)/dt,
   };
  }
  latest.current=next;
  updateView(next);
 }

 function startGlide(e:PointerEvent<HTMLDivElement>){
  const last=sample.current;
  if(!last||e.type!=="pointerup"||e.timeStamp-last.time>70||
   Math.hypot(last.vx,last.vy)<.35||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const from=latest.current;
  const {vx,vy}=last;
  const speed=Math.hypot(vx,vy);
  const travel=82*Math.min(1,2.4/speed);
  const startTime=performance.now();
  function tick(now:number){
   const elapsed=now-startTime;
   const distance=travel*(1-Math.exp(-elapsed/82));
   const next={...from,x:from.x+vx*distance,y:from.y+vy*distance};
   latest.current=next;
   updateView(next);
   if(elapsed<260)glide.current=requestAnimationFrame(tick);
  }
  glide.current=requestAnimationFrame(tick);
 }

 function endPointer(e:PointerEvent<HTMLDivElement>){
  const active=pointers.current;
  if(!active.delete(e.pointerId))return;
  if(active.size){
   sample.current=null;
   start.current={frame:gestureFrame(active),view:latest.current};
  }else{
   start.current=null;
   setDragging(false);
   startGlide(e);
   sample.current=null;
  }
 }

 return {dragging,moved,onPointerDown,onPointerMove,endPointer};
}
