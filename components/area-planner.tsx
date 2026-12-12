"use client";
import { useState } from "react";

export default function AreaPlanner(){
 const [runs,setRuns]=useState([["",""]]);
 const valid=(v:string)=>/^\d+(?:[.,]\d+)?$/.test(v)&&Number(v.replace(",","."))>0&&Number(v.replace(",","."))<=9999;
 const complete=runs.every(r=>r.every(valid));
 const area=runs.reduce((sum,[l,d])=>sum+Number(l.replace(",","."))*Number(d.replace(",","."))/144,0);
 return <details className="faq">
 <summary>Estimate your countertop area</summary>
 <p>Enter each rectangle in inches. On an L-shaped counter, count the shared corner once. Leave sink and grill openings in the total.</p>
 {runs.map((run,i)=><fieldset key={i} style={{minWidth:0,margin:"12px 0",border:"1px solid #dfd9ca",borderRadius:10}}>
 <legend>Section {i+1}</legend><div style={{display:"flex",gap:12}}>
 {run.map((v,j)=><label key={j} style={{flex:1,minWidth:0}}>{j?"Depth":"Length"} (in)
 <input inputMode="decimal" maxLength={10} value={v} aria-invalid={!!v&&!valid(v)} style={{width:"100%",fontSize:16,padding:10}} onChange={e=>setRuns(runs.map((a,b)=>b===i?a.map((x,y)=>j===y?e.target.value:x):a))}/></label>)}</div>
 {runs.length>1&&<button type="button" onClick={()=>setRuns(runs.filter((_,b)=>b!==i))}>Remove section {i+1}</button>}</fieldset>)}
 {runs.length<8&&<button type="button" onClick={()=>setRuns([...runs,["",""]])}>+ Add section</button>}
 <p aria-live="polite">{complete?"Approximate area: "+area.toFixed(2)+" sq. ft.":"Enter a positive length and depth up to 9,999 inches for each section."}</p>
 <p>Use this rough area for the size question below. Slab layout, seams and edge work affect the quote.</p>
 <a href="#estimate" className="cta">Continue to free estimate</a>
 </details>;
}
