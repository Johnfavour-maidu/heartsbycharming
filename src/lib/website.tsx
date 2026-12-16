import {posts} from "@/content/blog";
import "server-only";
import {cacheTag,cacheLife} from "next/cache";
import {storyTitle,storyParagraphs,storyShort,whoWeAre,aboutFaqs} from "@/content/story";
import {values,tif2025,waysToHelp,mentorshipSteps,site,mission,vision,galleryPicks as picks} from "@/content/site";
import {team,founder} from "@/content/team";
import {gallery,galleryHighlights} from "@/content/gallery";
import {faqs} from "@/content/involve";
import {programmes,guides,type Guide} from "@/app/(site)/programmes/catalogue";
import copy from "./copy.json";
import {listPaths,readJSON} from "./store";

type Row=Record<string,string>;
export const originals:Row[]=[
 ...posts.map(p=>({section:"blog",id:p.slug,name:p.title,summary:p.excerpt,date:p.date,author:p.author,photo:p.image,tag:p.tag,body:p.body.join("\n\n"),status:"Published"})),
 ...copy.map(x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,String(v)]))),
 {section:"pages",id:"identity",name:"Our story and mission",mission,vision,storyTitle,storyShort,intro:whoWeAre[0],body:storyParagraphs.join("\n\n")},
 {section:"pages",id:"partners",name:"Teens in Focus 2025",partners:tif2025.partners.join(", "),theme:tif2025.theme,venue:tif2025.venue},
 ...waysToHelp.map((x,i)=>({section:"pages",id:"help-"+i,name:x.title+" card",title:x.title,description:x.text,button:x.cta})),
 ...mentorshipSteps.map((x,i)=>({section:"pages",id:"step-"+i,name:"Mentorship step "+(i+1),title:x.title,description:x.text})),
 ...values.map((x,i)=>({section:"pages",id:"value-"+i,name:"Our values · "+x.name,title:x.name,description:x.text})),
 ...aboutFaqs.map((x,i)=>({section:"pages",id:"about-faq-"+i,name:"About question "+(i+1),question:x.q,answer:x.a})),
 {section:"contactInfo",id:"main",name:"Organisation",email:site.contact.email,phone:site.contact.phone,location:site.contact.location,whatsapp:site.contact.whatsappHref,facebook:site.socials[0].href,tiktok:site.socials[1].href},
 {section:"team",id:"founder",name:founder.name,role:founder.role,bio:founder.bio.join("\n\n"),photo:founder.photo,why:"",status:"Published"},
 ...team.map((x,i)=>({...x,id:"team-"+i,section:"team",status:"Published"})),
 ...faqs.map((x,i)=>({id:"faq-"+i,name:x.q,answer:x.a,section:"faq",status:"Published"})),
 ...gallery.map((x,i)=>({id:"image-"+i,name:x.alt,album:x.album,photo:x.src,section:"gallery",status:"Published"})),
 ...programmes.map(x=>({id:x.slug,name:x.name,tag:x.tag,summary:guides[x.slug].copy,body:x.body,action:guides[x.slug].action,link:"",photo:x.image,section:"programmes",status:"Published"}))
];
export async function records(section:string){
 const map=new Map(originals.filter(x=>x.section===section).map(x=>[x.id,x]));
 const paths=await listPaths("desk/"+section+"/",10000);
 for(let i=0;i<paths.length;i+=30){
  const rows=await Promise.all(paths.slice(i,i+30).map(p=>readJSON<Row>(p)));
  for(const r of rows)if(r)map.set(r.id,r);
 }
 return Array.from(map.values());
}
async function published(){
 "use cache";
 cacheTag("desk-public");cacheLife("hours");
 const keys=["blog","pages","team","gallery","programmes","contactInfo","events","articles","faq"];
 const data:Record<string,Row[]>={};
 await Promise.all(keys.map(async k=>{data[k]=(await records(k)).filter(r=>!r.status||r.status==="Published")}));
 return data;
}
export async function website(page:string){
 const d=await published();
 const info=d.contactInfo[0];
 const f=d.team.find(x=>x.id==="founder");
 const photos=d.gallery.map(x=>{
 const orig=gallery.find(p=>p.src===x.photo);
 return {src:x.photo,alt:x.name,album:x.album,width:orig?.width||1200,height:orig?.height||900};
 });
 const guideMap:Record<string,Guide>={};
 const list=d.programmes.map(x=>{
 const base=programmes.find(p=>p.slug===x.id);
 guideMap[x.id]={icon:guides[x.id]?.icon||guides.webinars.icon,label:x.updated?x.name:guides[x.id]?.label||x.name,copy:x.summary,action:x.action};
 return {name:x.name,slug:x.id,tag:x.tag,summary:!x.updated&&base?base.summary:x.summary,body:x.body,image:x.photo,link:x.link,action:x.action};
 });
 const changed=d.gallery.some(x=>x.updated)||d.gallery.length!==gallery.length;
 const find=(id:string)=>d.pages.find(x=>x.id===id)!;
 const story=find("identity"),partners=find("partners");
 return {storyTitle:story.storyTitle,storyShort:story.storyShort,whoWeAre:[story.intro],storyParagraphs:story.body.split("\n\n"),
 tif2025:{...tif2025,partners:partners.partners.split(",").map(x=>x.trim()),theme:partners.theme,venue:partners.venue},
 values:values.map((x,i)=>({name:find("value-"+i).title,text:find("value-"+i).description})),
 waysToHelp:waysToHelp.map((x,i)=>({...x,title:find("help-"+i).title,text:find("help-"+i).description,cta:find("help-"+i).button})),
 mentorshipSteps:mentorshipSteps.map((x,i)=>({title:find("step-"+i).title,text:find("step-"+i).description})),
 aboutFaqs:aboutFaqs.map((x,i)=>({q:find("about-faq-"+i).question,a:find("about-faq-"+i).answer})),
 posts:d.blog.map(p=>({slug:p.id,title:p.name,excerpt:p.summary,date:p.date,author:p.author,image:p.photo,tag:p.tag,body:p.body.split("\n\n")})),copy:{...find(page),...(page==="about"?{mission:story.mission,vision:story.vision}:{})} as Row,programmes:list,guides:guideMap,
 founder:f?{...founder,name:f.name,role:f.role,photo:f.photo,bio:f.bio.split("\n\n")}:founder,
 team:d.team.filter(x=>x.id!=="founder"),gallery:photos,galleryAlbums:Array.from(new Set(photos.map(x=>x.album))),
 highlights:changed?photos.slice(0,6):photos.filter(x=>galleryHighlights.some(id=>x.src.includes(id+"."))),
 galleryPicks:changed?photos.slice(0,8):picks,
 faqs:d.faq.map(x=>({q:x.name,a:x.answer})),
 site:{...site,contact:{email:info.email,phone:info.phone,phoneHref:"tel:"+info.phone.replace(/[^+0-9]/g,""),location:info.location,whatsappHref:info.whatsapp},socials:[{label:"Facebook",href:info.facebook},{label:"TikTok",href:info.tiktok}]}};
}
export async function Updates({kind}:{kind:string}){
 const rows=(await published())[kind].slice().sort((a,b)=>b.date.localeCompare(a.date));
 if(!rows.length)return null;
 return <section className="mx-auto max-w-6xl px-6 py-12 text-brown-ink bg-cream"><h2 className="font-display text-3xl font-bold">{kind==="events"?"Events":"News & stories"}</h2><div className="mt-6 grid gap-5 md:grid-cols-2">{rows.map(x=><article key={x.id} className="rounded-3xl bg-sand p-6">
 {x.photo&&<img src={x.photo} alt="" className="mb-4 w-full rounded-xl"/>}
 <p>{x.date} {x.venue}</p><h3 className="text-xl font-bold">{x.name}</h3><p className="my-3 whitespace-pre-line">{x.body}</p>{x.link&&<a className="font-bold underline" href={x.link}>Event details</a>}</article>)}</div></section>
}
