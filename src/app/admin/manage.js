"use server";
import {randomUUID,createHash} from "node:crypto";
import {updateTag} from "next/cache";
import {viewer,staffId,credentials} from "@/lib/auth";
import {readJSON,writeJSON} from "@/lib/store";
import {formMeta} from "@/lib/forms";
import {titles,fields,options,choices,publishing} from "@/lib/desk";
import {originals,records} from "@/lib/website";
import {entries} from "@/lib/deskData";
import {site} from "@/content/site";
import {signature} from "@/lib/subscription";
import {setMemberStatus,setSignupStatus} from "@/lib/registry";

const error=message=>({error:message});
export async function saveRecord(input,send=false){
 const u=await viewer(), k=input.section;
 if(typeof k!=="string"||!u||!Object.hasOwn(titles,k)||["home","donations"].includes(k)||u.access&&!u.access.includes(k))return error("Access denied. Sign in again.");
 if(input.id&&(typeof input.id!=="string"||!/^[\w-]{1,180}$/.test(input.id)))return error("Invalid record.");
 if(k==="members"||k==="signups"){
  if(typeof input.id!=="string"||!/^[0-9a-f-]{36}$/.test(input.id))return error("Refresh this record.");
  const ok=k==="members"?await setMemberStatus(input.id,input.status,String(input.notes||"").slice(0,2000),u.name):await setSignupStatus(input.id,input.status,u.name);
  return ok?{ok:true}:error("Choose a status, then refresh and try again.");
 }
 const id=input.id||(k==="accounts"?staffId(String(input.email)):randomUUID());
 const isForm=Object.hasOwn(formMeta,k);
 const path=(isForm?"submissions/":"desk/")+k+"/"+id+".json";
 const old=await readJSON(path);
 if(isForm){
  if(!old||!options(k).includes(input.status))return error("Refresh this submission.");
  await writeJSON(path,{...old,status:input.status,notes:String(input.notes||"").slice(0,2000)});
  return {ok:true};
 }
 if(k==="newsletter"){
  if(!options(k).includes(input.status)||!(await entries(k)).some(x=>x.id===id))return error("Check subscriber.");
  await writeJSON(path,{id,status:input.status});
  return {ok:true};
 }
 const base=originals.find(x=>x.id===id&&x.section===k);
 if(input.id&&!old&&!base||!input.id&&old)return error("Record changed or already exists. Refresh the page.");
 if(old?.updated!==input.updated&&k!=="accounts")return error("This item changed. Reload before saving.");
 const row={section:k,id,updated:new Date().toISOString()};
 if(k==="pages"||k==="contactInfo"){
  if(!base)return error("Invalid page.");
  row.name=base.name;
 }else{
  if(!options(k).includes(input.status))return error("Choose a status.");
  row.status=input.status;
 }
 const keys=k==="pages"?Object.keys(base).filter(f=>!["id","name","section"].includes(f)):fields[k].split(" ");
 for(const f of keys){
  if(f==="password")continue;
  let v=String(input[f]??"").trim();
  if(!v&&!["why","link","notes","progress","reference"].includes(f)&&!(k==="articles"&&f==="photo"))return error("Please complete "+f+".");
  if(/^photo[0-9]*$/.test(f)&&v.startsWith("data:image/jpeg;base64,")){
   const data=v.slice(23);
   if(data.length>700000||!data.startsWith("/9j/"))return error("Choose a smaller photo.");
   const media=randomUUID();
   await writeJSON("media/"+media+".json",{data});
   v="/media/"+media;
  }
  if(/^photo[0-9]*$/.test(f)&&v&&v!==base?.photo&&!/^\/(media\/[a-f0-9-]{36}|images\/[\w./-]+)$/.test(v))return error("Upload a photo from your device.");
  if(["link","facebook","tiktok","whatsapp"].includes(f)&&v&&!/^(https:\/\/[^\s\\]+|\/(?!\/)[^\s\\]*)$/.test(v))return error("Use a secure https link or local path.");
  if(v.length>20000||f==="amount"&&(!Number.isFinite(+v)||+v<=0||+v>1e12))return error("Check "+f+".");
  if(f==="email"&&!/^\S+@\S+\.\S+$/.test(v))return error("Check email.");
  row[f]=v;
 }
 if(choices[k]&&!choices[k].includes(row.kind||row.role))return error("Choose an available option.");
 if(k==="accounts"){
  if(staffId(row.email)!==id)return error("Disable this account to change email.");
  const password=String(input.password||"");
  if((!old||password)&&(password.length<12||password.length>256))return error("Use at least 12 characters.");
  Object.assign(row,password?await credentials(password):{salt:old.salt,hash:old.hash},{version:randomUUID()});
 }
 if(k==="team"&&id==="founder"&&row.status!=="Published")return error("The founder profile stays published.");
 if(k==="matches"){
  const people=await records("participants");
  if(row.status==="Active"&&(!people.some(p=>p.id===row.mentor&&p.kind==="Mentor"&&p.status==="Approved")||!people.some(p=>p.id===row.participant&&p.kind==="Teen"&&p.status==="Approved")))return error("Select an approved teen and mentor.");
  if(row.status==="Active"&&(await records(k)).some(r=>r.id!==id&&r.status==="Active"&&r.participant===row.participant))return error("Pause the existing match first.");
  row.name=people.find(p=>p.id===row.participant)?.name+" with "+people.find(p=>p.id===row.mentor)?.name;
 }
 if(k==="participants"&&old&&(old.kind!==row.kind||row.status!=="Approved")&&(await records("matches")).some(x=>x.status==="Active"&&[x.mentor,x.participant].includes(id)))return error("Pause their active matches first.");
 if(k==="campaigns"){
  if(old?.status==="Sent")return error("Sent campaigns are locked.");
  if(send===true){
   if(!old||old.name!==row.name||old.body!==row.body)return error("Save the draft before sending.");
   if(!process.env.RESEND_API_KEY||!process.env.NOTIFY_FROM)return error("Configure RESEND_API_KEY and NOTIFY_FROM on Vercel first.");
   const recipients=(await entries("newsletter")).filter(r=>r.status==="Subscribed");
   if(!recipients.length||recipients.length>100)return error("Sending supports 1 to 100 active subscribers per campaign.");
   const payload=recipients.map(r=>({from:process.env.NOTIFY_FROM,to:[r.email],subject:row.name,text:row.body+"\n\nUnsubscribe "+site.url+"/unsubscribe?id="+r.id+"&token="+signature(r.id)}));
   const res=await fetch("https://api.resend.com/emails/batch",{method:"POST",headers:{Authorization:"Bearer "+process.env.RESEND_API_KEY,"Content-Type":"application/json","Idempotency-Key":createHash("sha256").update(id+old.updated).digest("hex")},body:JSON.stringify(payload)});
   if(!res.ok)return error("Email provider did not confirm sending. Check Resend before retrying.");
   row.status="Sent";row.recipients=recipients.length;
  }
 }
 await writeJSON(path,row);
 if(publishing.includes(k)||base)updateTag("desk-public");
 return {ok:true};
}
