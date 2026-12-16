import {Suspense} from "react";
import {signature} from "@/lib/subscription";
import {writeJSON} from "@/lib/store";
import {redirect} from "next/navigation";
async function Cancel({query}){
 const {id,token,done}=await query;
 if(done)return <p>You have been unsubscribed.</p>;
 if(!/^[a-f0-9]{32}$/.test(id)||signature(id)!==token)return <p>This link is invalid. Please contact Hearts by Charming.</p>;
 async function cancel(){
  "use server";
  if(signature(id)!==token)throw Error();
  await writeJSON("desk/newsletter/"+id+".json",{id,status:"Unsubscribed"});
  redirect("/unsubscribe?done=1");
 }
 return <form action={cancel}><button className="rounded-full bg-gold p-4">Unsubscribe from Hearts by Charming emails</button></form>
}
export default function Page({searchParams}){return <main className="p-12"><Suspense fallback={null}><Cancel query={searchParams}/></Suspense></main>}
