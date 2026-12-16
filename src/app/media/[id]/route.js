import {readJSON} from "@/lib/store";
export async function GET(request,{params}){
 const {id}=await params;
 const file=/^[a-f0-9-]{36}$/.test(id)&&await readJSON("media/"+id+".json");
 if(!file)return new Response(null,{status:404});
 return new Response(Buffer.from(file.data,"base64"),{headers:{"Content-Type":"image/jpeg","X-Content-Type-Options":"nosniff","Cache-Control":"public,max-age=86400"}});
}
