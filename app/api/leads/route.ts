import {NextResponse} from 'next/server';
export async function POST(req:Request){
try{
const key=process.env.SUPABASE_SERVER_KEY,url=process.env.SUPABASE_URL;
if(!key||!url||process.env.LEADS_ENABLED!=='true')return NextResponse.json({error:'Online estimates are not available yet.'},{status:503});
if(Number(req.headers.get('content-length')||0)>8192)return NextResponse.json({error:'Request too large.'},{status:413});
const b=await req.json();const {name,email,phone,zip,answers,consent}=b;
const allowed=[['Kitchen countertops','Bathroom countertops','Outdoor kitchen','Other project'],['Quartz','Granite','Marble','Quartzite','Not sure yet'],['Under 30 sq. ft.','30–50 sq. ft.','Over 50 sq. ft.','Not sure yet'],['As soon as possible','Within 30 days','Within 3 months','Just exploring']];
if(typeof name!=='string'||name.trim().length<2||name.length>120||typeof email!=='string'||email.length>254||!/^\S+@\S+\.\S+$/.test(email)||typeof phone!=='string'||!/^\d{10}$/.test(phone)||typeof zip!=='string'||!/^\d{5}$/.test(zip)||consent!==true||!Array.isArray(answers)||answers.length!==4||!allowed.every((a,i)=>a.includes(answers[i])))return NextResponse.json({error:'Please check your information.'},{status:400});
const z=await fetch('https://api.zippopotam.us/us/'+zip,{signal:AbortSignal.timeout(5000)});if(!z.ok)return NextResponse.json({error:'Unable to verify ZIP code.'},{status:400});const data=await z.json();const p=data.places.find((x:any)=>x['state abbreviation']==='FL');if(!p)return NextResponse.json({error:'Please enter a Florida ZIP code.'},{status:400});
const r=await fetch(url+'/rest/v1/leads',{method:'POST',headers:{apikey:key,'Content-Type':'application/json',Prefer:'return=minimal',...(key.startsWith('eyJ')?{Authorization:'Bearer '+key}:{})},body:JSON.stringify({name:name.trim(),email:email.trim(),phone,zip,city:p['place name'],project:answers[0],material:answers[1],size:answers[2],timeline:answers[3],consent:true}),signal:AbortSignal.timeout(10000)});
if(!r.ok)return NextResponse.json({error:'Unable to save your request. Please try again.'},{status:503});return NextResponse.json({ok:true},{status:201});
}catch{return NextResponse.json({error:'Unable to process your request. Please try again.'},{status:400});}}
