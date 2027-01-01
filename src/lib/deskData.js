import "server-only";
import {listDonations,listSubscribers,listSubmissions} from "./data";
import {formMeta,fieldLabels} from "./forms";
import {records} from "./website";
import {keyFor} from "./subscription";
import {titles} from "./desk";
import {listMembers,listSignups} from "./registry";

export async function entries(k){
 if(k==="members")return (await listMembers()).map(r=>({...r,section:k}));
 if(k==="signups")return (await listSignups()).map(r=>({...r,section:k}));
 if(Object.hasOwn(formMeta,k))return (await listSubmissions(k)).map(({item:r,path})=>({
  id:path.split("/").pop().slice(0,-5),section:k,name:r.data.fullName||r.data.firstName||r.data.name||r.data.organisation||r.data.subject||r.data.email||"Submission",date:r.createdAt.slice(0,10),status:r.status,notes:r.notes||"",info:Object.entries(r.data).map(([a,b])=>[fieldLabels[a]||a,String(b)])
 }));
 if(k==="donations")return (await listDonations()).map(d=>({section:k,name:d.name||d.email,id:d.reference,reference:d.reference,date:d.createdAt.slice(0,10),amount:d.amount,status:d.status,email:d.email,notes:d.message||""}));
 const data=await records(k);
 if(k==="newsletter"){
  const overrides=new Map(data.map(x=>[x.id,x.status]));
  return (await listSubscribers()).map(x=>({id:keyFor(x.email),name:x.email,email:x.email,section:k,date:x.createdAt.slice(0,10),source:x.source,status:overrides.get(keyFor(x.email))||"Subscribed"}));
 }
 if(k==="accounts")return data.map(({id,name,email,role,status})=>({id,name,email,role,status,section:k}));
 return data;
}
export async function dashboard(user){
 const all=[];
 for(const k of user.access||Object.keys(titles).filter(k=>k!=="home"))all.push(...await entries(k));
 return all;
}
