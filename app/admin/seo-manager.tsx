"use client";
import { useMemo, useState } from "react";
import { seoInventory, SEO_TARGET } from "../../lib/seo-engine";
import { pilotContent } from "../../lib/seo-pilot";
import { useEffect } from "react";
import { isReleased } from "../../lib/seo-release";
type Review = { version:string; decision:"reviewed"|"approved"; date:string };

export default function SeoManager() {
 const inventory = useMemo(()=>seoInventory(),[]);
 const [reviews,setReviews]=useState<Record<string,Review>>({});
 const [ready,setReady]=useState(false);
 const [error,setError]=useState("");
 async function refresh(){
 try{const r=await fetch("/api/admin/seo-reviews",{cache:"no-store"});if(!r.ok)throw Error();const rows=await r.json();const next:Record<string,Review>={};for(const row of rows){if(next[row.path]?.version===row.version&&next[row.path]?.decision==="approved")continue;next[row.path]={version:row.version,decision:row.decision,date:row.created_at}}setReviews(next);setReady(true);setError("")}catch{setReady(false);setError("Review storage unavailable. Reload to retry.")}
 }
 useEffect(()=>{void refresh()},[]);
 const version=(p:typeof inventory[number])=>JSON.stringify(pilotContent[p.city+"/"+p.service]||null);
 const review=(p:typeof inventory[number])=>reviews[p.path]?.version===version(p)?reviews[p.path]?.decision:undefined;
 async function decide(p:typeof inventory[number],decision:Review["decision"]){
  if(!ready||!pilotContent[p.city+"/"+p.service]||p.status!=="draft")return;
  if(decision==="approved"&&review(p)!=="reviewed")return;
  setReady(false);
  try{const r=await fetch("/api/admin/seo-reviews",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:p.path,version:version(p),decision})});if(!r.ok)throw Error();await refresh()}catch{setError("Could not save review. Reload to retry.")}
 }
 const [query,setQuery]=useState("");
 const [status,setStatus]=useState("all");
 const [page,setPage]=useState(0);
 const filtered=useMemo(()=>inventory.filter(p=>(status==="all"||(status==="pilot"?!!pilotContent[p.city+"/"+p.service]:status==="released"?isReleased(p):status==="draft"?p.status==="draft"&&!isReleased(p):p.status===status))&& (p.title+" "+p.path).toLowerCase().includes(query.toLowerCase())),[inventory,query,status]);
 const existing=inventory.filter(p=>p.status==="existing").length;
 const size=50;
 function exportCsv(){
  const quote=(v:string)=>'"'+v.replace(/"/g,'""')+'"';
  const csv=["city,title,path,status,editorial_review",...filtered.map(p=>[p.cityName,p.title,p.path,isReleased(p)?"released":p.status,ready?(review(p)||"pending"):"unverified"].map(quote).join(","))].join("\n");
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;a.download="epic-seo-inventory.csv";a.click();URL.revokeObjectURL(url);
 }
 return <main id="main" className="admin admin-shell">
 <h1>SEO Manager</h1>{error&&<p role="alert">{error} <button type="button" onClick={()=>void refresh()}>Retry</button></p>}
 <section className="panel"><h2>Page inventory</h2><p>Target: {SEO_TARGET.toLocaleString()} | Candidates: {inventory.length.toLocaleString()} | Existing editorial routes: {existing} | Drafts: {inventory.length-existing}</p>
 <p>Editorial pilot: {Object.keys(pilotContent).length} pages. Reviewed (awaiting approval): {ready?inventory.filter(p=>review(p)==="reviewed").length:"Unavailable"}. Approved: {ready?inventory.filter(p=>review(p)==="approved").length:"Unavailable"}.</p><p>Review decisions are stored on the server. Releases require a separate owner-authorized deployment.</p><p>Google indexing and organic performance: not connected. Unreleased drafts are noindex and excluded from the sitemap. Existing routes are not proof of Google indexing.</p></section>
 <section className="panel"><div className="tool-row"><label>Search pages<input value={query} onChange={e=>{setQuery(e.target.value);setPage(0)}} placeholder="City, material or service"/></label><label>Status<select value={status} onChange={e=>{setStatus(e.target.value);setPage(0)}}><option value="all">All</option><option value="existing">Existing editorial</option><option value="draft">Draft / noindex</option><option value="pilot">Editorial pilot</option><option value="released">Released in this build</option></select></label><button type="button" onClick={exportCsv}>Export CSV</button></div>
 <p>{filtered.length.toLocaleString()} matching pages</p>
 <div style={{overflowX:"auto"}}><table><thead><tr><th>Page</th><th>Status</th><th>Preview</th><th>Editorial review</th></tr></thead><tbody>{filtered.slice(page*size,(page+1)*size).map(p=><tr key={p.path}><td>{p.title}<br/><small>{p.path}</small></td><td>{p.status==="draft"?(isReleased(p)?"Released in this build":"Draft / noindex"):"Existing editorial"}</td><td><a href={p.path} target="_blank" rel="noopener noreferrer">Open</a></td><td>{p.status==="existing"?"Existing":pilotContent[p.city+"/"+p.service]?<><span>{review(p)||"Pending review"}</span> <button disabled={!ready||!!review(p)} onClick={()=>decide(p,"reviewed")}>Mark reviewed</button> <button disabled={!ready||review(p)!=="reviewed"} onClick={()=>decide(p,"approved")}>Approve</button></>:"Content pending"}</td></tr>)}</tbody></table></div>
 <div className="tool-row"><button disabled={page===0} onClick={()=>setPage(p=>p-1)}>Previous</button><span>Page {page+1} of {Math.max(1,Math.ceil(filtered.length/size))}</span><button disabled={(page+1)*size>=filtered.length} onClick={()=>setPage(p=>p+1)}>Next</button></div></section>
 </main>;
}
