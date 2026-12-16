import {defaultSettings,getSettings} from "@/lib/settings";
import {Suspense} from "react";
import {connection} from "next/server";
import {viewer,adminConfigured} from "@/lib/auth";
import {dashboard} from "@/lib/deskData";
import {samples} from "@/lib/demo";
import {originals} from "@/lib/website";
import {LoginForm} from "./LoginForm";
import Desk from "./Desk";

async function Workspace({query}:{query:Promise<Record<string,string|string[]|undefined>>}){
 await connection();
 const demo=(await query).demo==="1";
 if(!adminConfigured())return <main className="p-10">Add ADMIN_PASSWORD in Vercel to set up the owner account.</main>;
 const user=await viewer();
 if(!user)return <LoginForm demo={demo}/>;
 const rows=demo?samples(originals).filter((r:{section:string})=>!user.access||user.access.includes(r.section)):await dashboard(user);
 return <Desk key={String(demo)+user.role} settings={user.access?null:demo?defaultSettings:await getSettings()} user={user} initial={rows} demo={demo} mailReady={!!(process.env.RESEND_API_KEY&&process.env.NOTIFY_FROM)}/>;
}
export default function AdminHome({searchParams}:PageProps<"/admin">){
 return <Suspense fallback={<p className="p-10">Opening your workspace…</p>}><Workspace query={searchParams}/></Suspense>
}
