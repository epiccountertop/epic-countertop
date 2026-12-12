import { adminRest, adminToken } from "../../../../lib/admin-server";
import { sameOrigin, smallBody } from "../../../../lib/server";
import { seoInventory } from "../../../../lib/seo-engine";
import { pilotContent } from "../../../../lib/seo-pilot";
const reply=(body:unknown,status=200)=>Response.json(body,{status,headers:{"Cache-Control":"private, no-store"}});
export async function GET(){
 try{
 const token=await adminToken();if(!token)return reply({error:"Sign in required"},401);
 const r=await adminRest(token,"epic_seo_reviews?select=path,version,decision,created_at&order=created_at.asc&limit=1000");
 if(!r.ok)throw Error();return reply(await r.json());
 }catch{return reply({error:"Review storage unavailable"},503)}
}
export async function POST(req:Request){
 if(!sameOrigin(req))return reply({error:"Request refused"},403);
 try{
 const token=await adminToken();if(!token)return reply({error:"Sign in required"},401);
 const b=await smallBody(req);
 const p=seoInventory().find(p=>p.path===b.path&&p.status==="draft");
 const pilot=p&&pilotContent[p.city+"/"+p.service];
 if(!pilot||!p||!["reviewed","approved"].includes(b.decision)||b.version!==JSON.stringify(pilot))return reply({error:"Invalid or changed editorial content"},400);
 const r=await adminRest(token,"epic_seo_reviews",{method:"POST",headers:{Prefer:"resolution=ignore-duplicates,return=minimal"},body:JSON.stringify({path:p.path,version:b.version,decision:b.decision})});
 if(!r.ok)return reply({error:"Review could not be saved; review must precede approval"},409);
 return reply({ok:true});
 }catch{return reply({error:"Review storage unavailable"},503)}
}
