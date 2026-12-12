"use client";
import { groups, groupByPath } from "../../lib/phase-two";
import { useMemo, useState } from "react";
import { seoInventory, SEO_TARGET } from "../../lib/seo-engine";
import { pilotContent } from "../../lib/seo-pilot";
import { useEffect } from "react";
import { isReleased } from "../../lib/seo-release";
type Review = { version:string; decision:"reviewed"|"approved"; date:string };

export default function SeoManager() {
 const inventory = useMemo(()=>seoInventory(),[]);
 const [reviews,setReviews]=useState<Record<string,Review>>({});
 const [progress,setProgress]=useState("");
 const [busy,setBusy]=useState(false);
 const [ready,setReady]=useState(false);
 const [error,setError]=useState("");
 async function refresh(){
 try{const r=await fetch("/api/admin/seo-reviews",{cache:"no-store"});if(!r.ok)throw Error();const rows=await r.json();const next:Record<string,Review>={};for(const row of rows){if(JSON.stringify(pilotContent[row.path.slice("/florida/".length)])!==row.version)continue;if(next[row.path]?.version===row.version&&next[row.path]?.decision==="approved")continue;next[row.path]={version:row.version,decision:row.decision,date:row.created_at}}setReviews(next);setReady(true);setError("")}catch{setReady(false);setError("Review storage unavailable. Reload to retry.")}
 }
 useEffect(()=>{void refresh()},[]);
 const version=(p:typeof inventory[number])=>JSON.stringify(pilotContent[p.city+"/"+p.service]||null);
 const review=(p:typeof inventory[number])=>reviews[p.path]?.version===version(p)?reviews[p.path]?.decision:undefined;
 async function decide(p:typeof inventory[number],decision:Review["decision"]){
  if(busy||!ready||!pilotContent[p.city+"/"+p.service]||p.status!=="draft")return;
  if(decision==="approved"&&review(p)!=="reviewed")return;
  setReady(false);setProgress("");
  try{const r=await fetch("/api/admin/seo-reviews",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:p.path,version:version(p),decision})});if(!r.ok)throw Error();await refresh()}catch{await refresh();setError("Could not save review. Refresh and try again.")}
 }
 const [category,setCategory]=useState("");
 const [query,setQuery]=useState("");
 const [status,setStatus]=useState("pending");
 const [page,setPage]=useState(0);
 const filtered=useMemo(()=>inventory.filter(p=>(!category||groupByPath[p.path]===category)&&(status==="all"||(status==="pending"&&ready&&p.status==="draft"&&!!pilotContent[p.city+"/"+p.service]&&!isReleased(p)&&review(p)!=="approved")||(status==="pilot"?!!pilotContent[p.city+"/"+p.service]:status==="released"?isReleased(p):status==="draft"?p.status==="draft"&&!isReleased(p):p.status===status))&& (p.title+" "+p.path).toLowerCase().includes(query.toLowerCase())),[inventory,query,status,reviews,ready,category]);
 const existing=inventory.filter(p=>p.status==="existing").length;
 const size=50;
 const waiting=inventory.filter(p=>p.status==="draft"&&!!pilotContent[p.city+"/"+p.service]&&!isReleased(p)&&review(p)!=="approved");
 const visible=filtered.slice(page*size,(page+1)*size);
 const eligible=(decision:Review["decision"])=>visible.filter(p=>p.status==="draft"&&!!pilotContent[p.city+"/"+p.service]&&!isReleased(p)&&review(p)===(decision==="reviewed"?undefined:"reviewed"));
 async function batch(decision:Review["decision"]){
   const targets=eligible(decision);
   if(!ready||busy||!targets.length)return;
   const action=decision==="reviewed"?"Mark as reviewed":"Approve";
   if(!window.confirm(action+" — "+targets.length+" pages in this view?"+(category?" "+category:"")+(query?" Filter: "+query:"")+" This will not release them to Google."))return;
   setBusy(true);setError("");
   let saved=0;
   try {
     for(const p of targets){
       setProgress(action+" · "+(saved+1)+" / "+targets.length);
       const r=await fetch("/api/admin/seo-reviews",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:p.path,version:version(p),decision})});
       if(!r.ok)break;
       saved++;
     }
   } catch {} finally {
     await refresh();setBusy(false);setPage(0);
     setProgress(saved+" of "+targets.length+" saved.");
     if(saved!==targets.length)setError("Batch interrupted. Refresh to check remaining pages before retrying.");
   }
 }
 function exportCsv(){
  const quote=(v:string)=>'"'+v.replace(/"/g,'""')+'"';
  const csv=["city,title,path,status,editorial_review",...filtered.map(p=>[p.cityName,p.title,p.path,isReleased(p)?"released":p.status,ready?(review(p)||"pending"):"unverified"].map(quote).join(","))].join("\n");
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;a.download="epic-seo-inventory.csv";a.click();URL.revokeObjectURL(url);
 }
 return <main id="main" className="admin admin-shell">
 <h1>SEO Manager</h1>{error&&<p role="alert">{error} <button type="button" onClick={()=>void refresh()}>Retry</button></p>}
 <section className="panel"><h2>Pending approvals {ready?"("+waiting.length+")":""}</h2>
 <p>Filter by service to review a complete group. Batch actions apply to the current page only (up to 50). Approved pages leave this list. Release for indexing is separate.</p>
 <p role="status">{progress}</p>
 <details><summary>Page inventory</summary><p>Target: {SEO_TARGET.toLocaleString()} | Candidates: {inventory.length.toLocaleString()} | Existing editorial routes: {existing} | Drafts: {inventory.length-existing}</p>
 <p>Prepared guides: {Object.keys(pilotContent).length} pages. Reviewed (awaiting approval): {ready?inventory.filter(p=>review(p)==="reviewed").length:"Unavailable"}. Approved: {ready?inventory.filter(p=>review(p)==="approved").length:"Unavailable"}.</p><p>Review decisions are stored on the server. Releases require a separate owner-authorized deployment.</p><p>Unreleased drafts are noindex and excluded from the sitemap. Existing routes are not proof of Google indexing.</p></details></section>
 <section className="panel"><fieldset disabled={busy} style={{border:0,padding:0,minWidth:0}}><div className="tool-row"><label>Search pages<input value={query} onChange={e=>{setQuery(e.target.value);setPage(0)}} placeholder="City, material or service"/></label><label>Phase 2 service<select value={category} onChange={e=>{setPage(0);setCategory(e.target.value)}}><option value="">All services</option>{groups.map(g=><option key={g} value={g}>{g}</option>)}</select></label><label>Status<select value={status} onChange={e=>{setStatus(e.target.value);setPage(0)}}><option value="pending">Pending approvals</option><option value="all">All</option><option value="existing">Existing editorial</option><option value="draft">Draft / noindex</option><option value="pilot">All prepared guides</option><option value="released">Released in this build</option></select></label><button type="button" onClick={exportCsv}>Export CSV</button></div>
 <p>{filtered.length.toLocaleString()} matching pages</p>
 {status==="pending"&&ready&&<div className="tool-row">
 <button type="button" disabled={!eligible("reviewed").length} onClick={()=>void batch("reviewed")}>Mark visible reviewed ({eligible("reviewed").length})</button>
 <button type="button" disabled={!eligible("approved").length} onClick={()=>void batch("approved")}>Approve visible reviewed ({eligible("approved").length})</button>
 </div>}
 {status==="pending"&&ready?<div>{visible.map(p=><div key={p.path} style={{padding:"12px 0",borderBottom:"1px solid #dedede"}}>
 <a href={p.path} target="_blank" rel="noopener noreferrer"><strong>{p.title} ↗</strong></a>
 <details><summary>Read copy</summary>{Object.entries(pilotContent[p.city+"/"+p.service]).map(([k,v])=><p key={k}>{v}</p>)}</details>
 <button type="button" onClick={()=>void decide(p,review(p)?"approved":"reviewed")}>{review(p)?"Approve":"Mark reviewed"}</button>
 </div>)}</div>:<div style={{overflowX:"auto"}}><table><thead><tr><th>Page</th><th>Status</th><th>Preview</th><th>Editorial review</th></tr></thead><tbody>{filtered.slice(page*size,(page+1)*size).map(p=><tr key={p.path}><td>{p.title}<br/><small>{p.path}</small></td><td>{p.status==="draft"?(isReleased(p)?"Released in this build":"Draft / noindex"):"Existing editorial"}</td><td><a href={p.path} target="_blank" rel="noopener noreferrer">Open</a></td><td>{p.status==="existing"?"Existing":pilotContent[p.city+"/"+p.service]?<><span>{review(p)||"Pending review"}</span> <button disabled={!ready||!!review(p)} onClick={()=>decide(p,"reviewed")}>Mark reviewed</button> <button disabled={!ready||review(p)!=="reviewed"} onClick={()=>decide(p,"approved")}>Approve</button></>:"Content pending"}</td></tr>)}</tbody></table></div>}
 <div className="tool-row"><button disabled={page===0} onClick={()=>setPage(p=>p-1)}>Previous</button><span>Page {page+1} of {Math.max(1,Math.ceil(filtered.length/size))}</span><button disabled={(page+1)*size>=filtered.length} onClick={()=>setPage(p=>p+1)}>Next</button></div></fieldset></section>
 </main>;
}
