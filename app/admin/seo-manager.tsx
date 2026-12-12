"use client";
import { useMemo, useState } from "react";
import { seoInventory, SEO_TARGET } from "../../lib/seo-engine";
export default function SeoManager() {
 const inventory = useMemo(()=>seoInventory(),[]);
 const [query,setQuery]=useState("");
 const [status,setStatus]=useState("all");
 const [page,setPage]=useState(0);
 const filtered=useMemo(()=>inventory.filter(p=>(status==="all"||p.status===status)&& (p.title+" "+p.path).toLowerCase().includes(query.toLowerCase())),[inventory,query,status]);
 const existing=inventory.filter(p=>p.status==="existing").length;
 const size=50;
 function exportCsv(){
  const quote=(v:string)=>'"'+v.replace(/"/g,'""')+'"';
  const csv=["city,title,path,status",...filtered.map(p=>[p.cityName,p.title,p.path,p.status].map(quote).join(","))].join("\n");
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;a.download="epic-seo-inventory.csv";a.click();URL.revokeObjectURL(url);
 }
 return <main id="main" className="admin admin-shell">
 <h1>SEO Manager</h1>
 <section className="panel"><h2>Page inventory</h2><p>Target: {SEO_TARGET.toLocaleString()} | Candidates: {inventory.length.toLocaleString()} | Existing editorial routes: {existing} | Drafts: {inventory.length-existing}</p>
 <p>Google indexing and organic performance: not connected. Drafts are noindex and excluded from the sitemap. Existing routes are not proof of Google indexing.</p></section>
 <section className="panel"><div className="tool-row"><label>Search pages<input value={query} onChange={e=>{setQuery(e.target.value);setPage(0)}} placeholder="City, material or service"/></label><label>Status<select value={status} onChange={e=>{setStatus(e.target.value);setPage(0)}}><option value="all">All</option><option value="existing">Existing editorial</option><option value="draft">Draft / noindex</option></select></label><button type="button" onClick={exportCsv}>Export CSV</button></div>
 <p>{filtered.length.toLocaleString()} matching pages</p>
 <div style={{overflowX:"auto"}}><table><thead><tr><th>Page</th><th>Status</th><th>Preview</th></tr></thead><tbody>{filtered.slice(page*size,(page+1)*size).map(p=><tr key={p.path}><td>{p.title}<br/><small>{p.path}</small></td><td>{p.status==="draft"?"Draft / noindex":"Existing editorial"}</td><td><a href={p.path} target="_blank" rel="noopener noreferrer">Open</a></td></tr>)}</tbody></table></div>
 <div className="tool-row"><button disabled={page===0} onClick={()=>setPage(p=>p-1)}>Previous</button><span>Page {page+1} of {Math.max(1,Math.ceil(filtered.length/size))}</span><button disabled={(page+1)*size>=filtered.length} onClick={()=>setPage(p=>p+1)}>Next</button></div></section>
 </main>;
}
