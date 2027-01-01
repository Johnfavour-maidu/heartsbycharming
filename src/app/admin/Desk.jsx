"use client";
import {useState,useRef} from "react";
import {useRouter} from "next/navigation";
import {logout} from "@/app/actions/admin";
import {saveRecord} from "./manage";
import {groups,titles,fields,options,choices,totals,publishing} from "@/lib/desk";
import "./desk.css";
import {SettingsForm} from "./settings/SettingsForm";

const money=n=>"₦"+Number(n).toLocaleString("en-NG",{maximumFractionDigits:2});
const labels={name:"Name",kind:"Type",photo:"Photo",bio:"Biography",why:"Why I serve (optional)",link:"Link (optional)",amount:"Amount (₦)",notes:"Internal notes",progress:"Progress notes",participant:"Teen",date:"Date",body:"Full text",tag:"Category",reference:"Reference (optional)",middle:"Headline continuation",action:"Button text"};
const hints={
 pages:"Choose a page to edit its text. The fields follow the order on the website.",
 gallery:"Add photos with permission. Use Hidden to remove a photo from the gallery.",
 team:"Open a profile to update its role, biography or portrait. Hide profiles when someone leaves.",
 events:"Published events appear on the homepage and Programmes page.",
 programmes:"Update a programme once to change its listing and detail page.",
 accounts:"Give each person only the access they need. Disabling a staff account ends its access.",
 members:"Everyone who created an account or applied through a website form. Approve people after checking consent and screening. Set Inactive to stop someone signing in.",
 signups:"Teens and mentors who signed up for an event from their account. Mark them confirmed or attended.",
 participants:"Review consent and screening before approving anyone for a match.",
 matches:"Choose an approved teenager and mentor. Set a check-in date and keep notes.",
 ledger:"Record offline gifts, other income and expenses. Void mistakes to exclude them from totals.",
 budgets:"Use the same programme name in the budget and expense records.",
 donations:"Online payment results are read-only. Only successful gifts count towards income.",
 campaigns:"Save a draft, reopen it and review the audience before sending.",
 newsletter:"Only subscribed addresses receive campaigns. Confirm consent before reactivating anyone.",
 blog:"Published posts appear on the Blog page. Separate paragraphs with a blank line.",
 articles:"Published items appear on Stories. Check permission before sharing personal information.",
 contactInfo:"Update the public contact details and social links.",
 faq:"Manage shared questions on the Programmes and Contact pages."
};
function Stats({rows,go,can}){
 const t=totals(rows), people=rows.filter(r=>r.section==="participants"),fresh=rows.filter(r=>r.status==="new");
 const [days,setDays]=useState(30);
 const since=Date.now()-days*86400000;
 const within=rows.filter(r=>r.date&&Date.parse(r.date)>=since&&Date.parse(r.date)<=Date.now());
 const group=Object.keys(titles).filter(k=>can(k)&&rows.some(r=>r.section===k&&["new","in progress","done"].includes(r.status)));
 const counts=group.map(k=>within.filter(r=>r.section===k).length);
 const metrics=[
 ["New submissions",fresh.length,fresh[0]?.section||"join"],["Participants & mentors",people.length,"participants"],["Total income",money(t.income),"ledger"],["Subscribers",rows.filter(r=>r.status==="Subscribed").length,"newsletter"],
 ["Online gifts",money(t.online),"donations"],["Expenses",money(t.expense),"ledger"],["Balance",money(t.balance),"ledger"],["Active matches",rows.filter(r=>r.section==="matches"&&r.status==="Active").length,"matches"]
 ].filter(([, ,k])=>can(k));
 if(metrics.length<4)for(const k of Object.keys(titles))if(can(k)&&k!=="home"&&!metrics.some(x=>x[2]===k)&&metrics.length<4)metrics.push([titles[k],rows.filter(r=>r.section===k).length,k]);
 const finances=totals(within);
 const graph=can("ledger")?[["Online",finances.online],["Offline",finances.income-finances.online],["Expenses",finances.expense]]:["Draft","Published","Hidden","Active","Approved","Subscribed","Sent","new","done"].map(s=>[s,rows.filter(r=>r.status===s).length]).filter(x=>x[1]);
 return <>
 <div className="metrics">{metrics.map(([label,value,k])=><button key={label} onClick={()=>go(k)}><small>{label} ↗</small><b>{value}</b></button>)}</div>
 <div className="line"><h2>Activity</h2><select aria-label="Reporting period" value={days} onChange={e=>setDays(+e.target.value)}>{[7,30,90,365].map(n=><option key={n} value={n}>Last {n} days</option>)}</select></div>
 <div className="charts">
 {group.length>0&&<section><h3>Applications & messages</h3>{group.map((k,i)=><button className="bar" key={k} onClick={()=>go(k)}><span>{titles[k]}</span><i><em style={{width:100*counts[i]/Math.max(1,...counts)+"%"}}/></i><strong>{counts[i]}</strong></button>)}</section>}
 <section><h3>{can("ledger")?"Money in & out":"Current status · all time"}</h3>
 <div className="columns">{graph.map(([label,n])=><div key={label}><strong>{can("ledger")?money(n):n}</strong><i style={{height:Math.max(2,n*125/Math.max(1,...graph.map(x=>x[1])))}}/><small>{label}</small></div>)}</div>
 {!graph.length&&<p>No entries yet.</p>}</section>
 </div>
 <h2>{fresh.length?"Needs attention":"Recently updated"}</h2>
 <section>{(fresh.length?fresh:rows).slice().sort((a,b)=>(b.updated||b.date||"").localeCompare(a.updated||a.date||"")).slice(0,5).map(r=><button className="line item" key={r.section+r.id} onClick={()=>go(r.section,r)}><strong>{r.name}</strong><small>{titles[r.section]} →</small></button>)}{!rows.length&&<p>Choose a section to get started.</p>}</section>
 </>;
}
async function resize(file){
 const img=await createImageBitmap(file);
 const scale=Math.min(1,1450/Math.max(img.width,img.height));
 const canvas=document.createElement("canvas");
 canvas.width=img.width*scale;canvas.height=img.height*scale;
 canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);
 img.close();
 for(const q of [.85,.7,.5,.35]){
  const result=canvas.toDataURL("image/jpeg",q);
  if(result.length<680000)return result;
 }
 throw Error();
}
export default function Desk({initial,user,demo,mailReady,settings}){
 const [sandbox,setSandbox]=useState(initial),rows=demo?sandbox:initial;
 const [k,setK]=useState("home"),[edit,setEdit]=useState(null),[menu,setMenu]=useState(false);
 const [global,find]=useState("");
 const [q,search]=useState(""),[filter,select]=useState(""),[page,turn]=useState(0),[date,month]=useState("");
 const [msg,tell]=useState(""),[busy,wait]=useState(false);
 const router=useRouter(),top=useRef(null);
 const can=x=>!user.access||user.access.includes(x);
 function go(section,r=null){
  find("");setK(section);setEdit(r);setMenu(false);search("");select("");month("");turn(0);tell("");window.scrollTo(0,0);
 }
 const all=rows.filter(r=>r.section===k);
 const results=all.filter(r=>(!filter||r.status===filter)&&(!date||(r.date||r.updated||"").startsWith(date))&&Object.values(r).some(v=>!String(v).startsWith("data:")&&String(v).toLowerCase().includes(q.trim().toLowerCase()))).sort((a,b)=>(b.updated||b.date||"").localeCompare(a.updated||a.date||""));
 const max=Math.max(0,Math.ceil(results.length/10)-1),current=Math.min(page,max);
 const readonly=k==="donations"||edit?.status==="Sent";
 const keys=k==="pages"&&edit?Object.keys(edit).filter(f=>!["name","section","updated","id"].includes(f)):fields[k]?.split(" ")||(["newsletter","signups"].includes(k)?[]:["notes"]);
 const active=rows.filter(r=>r.section==="newsletter"&&r.status==="Subscribed").length;
 const info=totals(rows);
 const change=(f,v)=>setEdit(old=>({...old,[f]:v}));
 const add=()=>go(k,{section:k,status:options(k)[0],date:new Date().toISOString().slice(0,10),...(choices[k]?{[k==="accounts"?"role":"kind"]:choices[k][0]}:{})});
 async function save(e){
  e.preventDefault();
  const send=e.nativeEvent.submitter?.value==="send";
  if(send&&!confirm((demo?"Simulate sending to ":"Send this email now to ")+active+" subscribers?"))return;
  if(!demo&&(publishing.includes(k)||["pages","contactInfo"].includes(k))&&!confirm("Save these changes to the live website? Draft or hidden items will no longer appear."))return;
  wait(true);tell("");
  try{
   if(demo){
    const r={...edit,id:edit.id||crypto.randomUUID(),updated:new Date().toISOString()};
    delete r.password;
    if(k==="matches"){
     r.name=[r.participant,r.mentor].map(id=>rows.find(p=>p.section==="participants"&&p.id===id)?.name).join(" with ");
     if(r.status==="Active"&&all.some(x=>x.status==="Active"&&x.participant===r.participant&&x.id!==r.id))return tell("Pause the existing match first.");
    }
    if(send)r.status="Sent";
    setSandbox([r,...rows.filter(x=>x.section!==k||x.id!==r.id)]);
   }else{
    const res=await saveRecord(edit,send);
    if(res.error)return tell(res.error);
    router.refresh();
   }
   setEdit(null);search("");select("");month("");turn(0);tell(demo?"Demo updated. No live changes.":send?"Accepted by the email provider.":"Changes saved.");
  }catch{tell("Could not confirm the change. Refresh and check before retrying.")}
  finally{wait(false);window.scrollTo(0,0)}
 }
 function field(f){
  const v=edit[f]??"";
  const required=!["why","link","notes","reference","progress"].includes(f)&&!(f==="password"&&(edit.id||demo));
  const list=f==="status"?options(k):f==="kind"||f==="role"&&k==="accounts"?choices[k]:null;
  const label=f==="partners"?"Partners (separate names with commas)":f==="name"?({gallery:"Photo description",faq:"Question",campaigns:"Subject",budgets:"Programme name",ledger:"Description",articles:"Headline",blog:"Title"}[k]||"Name"):f==="password"?edit.id?"New password (leave blank to keep)":"Password (12 characters minimum)":labels[f]||f.replace(/^text/,"Text ").replace(/^./,x=>x.toUpperCase());
  const props={value:v,required,onChange:e=>change(f,e.target.value)};
  return <label key={f}>{label}
  {/^photo[0-9]*$/.test(f)?<>
  {v&&<img className="preview" src={v} alt="Selected"/>}
  <input type="file" accept="image/png,image/jpeg,image/webp" required={!v&&k!=="articles"} onChange={async e=>{if(!e.target.files[0])return;wait(true);try{change("photo",await resize(e.target.files[0]));tell("")}catch{tell("Choose a smaller JPG or PNG.")}finally{wait(false)}}}/>
  <small>Use only images approved for public sharing.</small></>:
  list?<select {...props}>{list.map(o=><option key={o}>{o}</option>)}</select>:
  ["participant","mentor"].includes(f)?<select {...props}><option value="">Select approved {label.toLowerCase()}</option>{rows.filter(x=>x.section==="participants"&&x.kind===(f==="mentor"?"Mentor":"Teen")&&(x.status==="Approved"||x.id===v)).map(x=><option key={x.id} value={x.id}>{x.name} · {x.city}</option>)}</select>:
  ["body","summary","bio","notes","answer","progress","mission","vision","storyShort","intro","description"].includes(f)||f.startsWith("text")?<textarea {...props} rows={f==="body"?9:Math.min(6,Math.ceil(v.length/65)+1)}/>:
  <input {...props} type={f==="amount"?"number":["date","email","password"].includes(f)?f:"text"} min={f==="amount"?0.01:undefined} step={f==="amount"?"0.01":undefined} minLength={f==="password"?12:undefined} autoComplete={f==="password"?"new-password":"off"} readOnly={k==="accounts"&&f==="email"&&!!edit.id}/>}
  </label>
 }
 return <div className="desk" ref={top}>
 <aside className={menu?"open":""}>
 <div className="line"><img src="/brand/logo-light.png" alt="Hearts by Charming" width="134"/><button className="mobile" aria-expanded={menu} onClick={()=>setMenu(!menu)}>☰ Menu</button></div>
 <nav><button className={k==="home"?"chosen":""} onClick={()=>go("home")}>Overview</button>
 {Object.entries(groups).map(([g,items])=>items.some(can)&&<details key={g+k} open={items.includes(k)||k==="home"&&g==="People"}>
 <summary>{g}</summary>{items.filter(can).map(x=><button key={x} className={k===x?"chosen":""} onClick={()=>go(x)}>{titles[x]}</button>)}</details>)}
 {settings&&<button className={k==="settings"?"chosen":""} onClick={()=>go("settings")}>Website settings</button>}
 <a href="/" target="_blank">View website ↗</a><form action={logout}><button>Sign out</button></form></nav></aside>
 <main><div className="line"><span>{user.name} · {user.role}</span><a className="pill" href={demo?"/admin":"/admin?demo=1"}>{demo?"Exit demo":"Try demo data"}</a></div>
 {demo&&<div className="line notice"><strong>Practice mode · Nothing goes live. Refresh to reset.</strong><button onClick={()=>{setSandbox(initial);go("home")}}>Reset demo</button></div>}
 <div className="line"><h1>{k==="settings"?"Website settings":titles[k]}</h1>{!edit&&fields[k]&&k!=="contactInfo"&&<button className="primary" onClick={add}>＋ Add new</button>}</div>
 <p>{k==="settings"?"Announcements, featured event, impact and testimonials.":k==="home"?"All-time totals. Select a card to see the records behind it.":hints[k]||"Open a submission to review details, add notes and change its status."}</p>
 {msg&&<div role="status" className="notice">{msg}</div>}
 {k==="settings"?<SettingsForm s={settings} demo={demo}/>:k==="home"?<>
 <div className="tools"><input aria-label="Search all sections" type="search" placeholder="Search names, messages or sections…" value={global} onChange={e=>find(e.target.value)}/></div>
 {global.trim()?<section><h3>Search results</h3>{Object.keys(titles).filter(x=>x!=="home"&&can(x)).map(x=>{
 const hits=rows.filter(r=>r.section===x&&[r.name,r.email,r.notes,r.city,r.role,r.venue,r.reference,r.info].join(" ").toLowerCase().includes(global.trim().toLowerCase()));
 return hits.length||titles[x].toLowerCase().includes(global.toLowerCase())?<details key={x} open><summary>{titles[x]} · {hits.length}</summary>{hits.slice(0,5).map(r=><button className="item" key={r.id} onClick={()=>go(x,r)}>{r.name} →</button>)}<button onClick={()=>go(x)}>Open section</button></details>:null;
 })}<small>Showing up to five matches per section. Clear the search to return.</small></section>:<Stats rows={rows} go={go} can={can}/>}</>:<>
 {k==="accounts"&&<section><strong>Who can do what?</strong><p>Editor — website, programmes and events<br/>Coordinator — people, applications and events<br/>Finance — donations, expenses and budgets<br/>Communications — messages, stories and email<br/>Owner — everything including staff access</p>{demo&&<small>Use fictional details. Demo accounts cannot sign in.</small>}</section>}
 {k==="campaigns"&&<section>{active} active subscribers · {demo?"Simulated sending only":mailReady?"Resend configured · up to 100 recipients":"Email setup needed before sending"}</section>}
 {["ledger","donations","budgets"].includes(k)&&<section>All time · Income {money(info.income)} · Expenses {money(info.expense)} · Balance {money(info.balance)}</section>}
 {edit?<form key={k} className="editor" onSubmit={save}>
 <div className="line"><h2>{edit.name||"New record"}</h2><button type="button" onClick={()=>{setEdit(null);tell("")}}>← Back to list</button></div>
 {(edit.info||!fields[k]&&k!=="pages"||readonly)&&<dl>{(edit.info||Object.entries(edit).filter(([key])=>!["section","id","name"].includes(key))).map(([a,b])=><div key={a}><dt>{labels[a]||a}</dt><dd>{String(b??"")}</dd></div>)}</dl>}
 {["join","mentor","mentorship"].includes(k)&&can("participants")&&<button type="button" onClick={()=>go("participants",{section:"participants",kind:k==="mentor"?"Mentor":"Teen",status:"Pending",name:edit.name,city:edit.city||"",progress:"From "+titles[k]+" · "+edit.id})}>Create participant profile →</button>}
 {!readonly&&<>{keys.map(field)}{!["pages","contactInfo"].includes(k)&&edit.id!=="founder"&&field("status")}
 <div className="line"><button disabled={busy} className="primary">{busy?"Working…":demo?"Save demo changes":"Save changes"}</button>
 {k==="campaigns"&&edit.id&&<button disabled={busy||!active||!demo&&!mailReady} value="send">{demo?"Simulate send":"Send to subscribers"}</button>}</div></>}
 </form>:<>
 <div className="tools"><input type="search" placeholder="Search this section" aria-label="Search records" value={q} onChange={e=>{search(e.target.value);turn(0)}}/>
 {all.some(x=>x.status)&&<select aria-label="Filter by status" value={filter} onChange={e=>{select(e.target.value);turn(0)}}><option value="">All statuses</option>{[...new Set(all.map(x=>x.status))].filter(Boolean).map(x=><option key={x}>{x}</option>)}</select>}
 {all.some(x=>x.date||x.updated)&&<input type="month" aria-label="Filter by month" value={date} onChange={e=>{month(e.target.value);turn(0)}}/>}
 <button onClick={()=>go(k)}>Clear</button></div>
 <div className="line"><p>{results.length} records</p>{!demo&&!user.access&&!fields[k]&&k!=="pages"&&<a href={"/admin/export?type="+k}>Export all CSV ↓</a>}</div>
 <section>{!results.length&&<p>{all.length?"No matches. Clear your filters.":"No records here yet."}</p>}
 {results.slice(current*10,current*10+10).map(r=><button className="item" key={r.id} onClick={()=>{setEdit(r);tell("");window.scrollTo(0,0)}}>
 {r.photo&&<img src={r.photo} alt=""/>}<span className="grow"><strong>{r.name}</strong><small>{[r.role,r.kind,r.city,r.album,r.venue,r.programme,r.date||r.updated?.slice(0,10)].filter(Boolean).join(" · ")}</small>
 {k==="budgets"&&<small>Remaining {money(r.amount-totals(rows.filter(x=>x.programme===r.name)).expense)}</small>}</span>
 {r.amount&&<strong>{money(r.amount)}</strong>}{r.status&&<span className="badge">{r.status}</span>}<span>›</span></button>)}</section>
 {max>0&&<div className="line"><button disabled={!current} onClick={()=>turn(current-1)}>← Previous</button> Page {current+1} of {max+1}<button disabled={current===max} onClick={()=>turn(current+1)}>Next →</button></div>}
 </>}
 </>}
 </main></div>
}
