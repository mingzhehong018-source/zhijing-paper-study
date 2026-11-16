export function signWindow(limit:number,radiusHundredths:number){
 const radius=radiusHundredths/100;
 if(limit===0)return {radius,valid:false,witness:radius/2};
 const valid=4*radiusHundredths<=100*Math.abs(limit);
 const witness=-Math.sign(limit)*(radius+Math.abs(limit)/4)/2;
 return {radius,valid,witness};
}
