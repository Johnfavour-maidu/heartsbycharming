import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "hbc_admin";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export const adminConfigured = () => (process.env.ADMIN_PASSWORD ?? "").length >= 8;

function key() {
  return createHmac("sha256", "hbc-admin-v1").update(process.env.ADMIN_PASSWORD ?? "").digest();
}
function sign(value: string) {
  return createHmac("sha256", key()).update(value).digest("base64url");
}
function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function checkPassword(input: string) {
  if (!adminConfigured()) return false;
  const a = createHmac("sha256", "cmp").update(input).digest();
  const b = createHmac("sha256", "cmp").update(process.env.ADMIN_PASSWORD!).digest();
  return timingSafeEqual(a, b);
}

export async function startSession() {
  const exp = String(Math.floor(Date.now() / 1000) + MAX_AGE);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  if (!adminConfigured()) return false;
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return false;
  const [exp, sig] = raw.split(".");
  if (!exp || !sig || !safeEqual(sig, sign(exp))) return false;
  return Number(exp) > Date.now() / 1000;
}

export async function requireAdmin() {
  if (!(await isAdmin())) throw new Error("Not authorised");
}

import { readJSON } from "./store";
import { scrypt, randomBytes } from "node:crypto";
import { promisify } from "node:util";
const derive = promisify(scrypt);
export const rights = {
  Editor: ["pages","contactInfo","programmes","events","team","gallery","faq","blog","articles"],
  Coordinator: ["members","signups","mentor","mentorship","join","volunteer","partner","participants","matches","events"],
  Finance: ["donations","ledger","budgets"],
  Communications: ["newsletter","campaigns","contact","story"],
};
export type Staff = { name:string; email:string; role:keyof typeof rights; status:string; salt:string; hash:string; version:string };
export async function credentials(password:string, salt=randomBytes(16).toString("hex")){
  const hash = (await derive(password,salt,64)) as Buffer;
  return { salt, hash:hash.toString("hex") };
}
export function staffId(email:string){return createHmac("sha256","staff").update(email.trim().toLowerCase()).digest("hex")}
export async function staffLogin(email:string,password:string){
  if(!adminConfigured() || password.length>256) return false;
  const id=staffId(email);
  const row=await readJSON<Staff>("desk/accounts/"+id+".json");
  const {hash}=await credentials(password,row?.salt);
  if(!row || row.status!=="Active" || !safeEqual(hash,row.hash)) return false;
  const token=[Math.floor(Date.now()/1000)+MAX_AGE,id,row.version].join(".");
  (await cookies()).set(COOKIE,token+"."+sign(token),{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:MAX_AGE});
  return true;
}
export async function viewer(){
  if(!adminConfigured()) return null;
  if(await isAdmin()) return {name:"Owner",role:"Owner",access:null};
  const parts=((await cookies()).get(COOKIE)?.value||"").split(".");
  const sig=parts.pop();
  if(!sig||parts.length!==3||!safeEqual(sig,sign(parts.join(".")))||!(Number(parts[0])>Date.now()/1000)) return null;
  const row=await readJSON<Staff>("desk/accounts/"+parts[1]+".json");
  if(!row||row.version!==parts[2]||row.status!=="Active"||!Object.hasOwn(rights,row.role))return null;
  return {name:row.name,role:row.role,access:rights[row.role]};
}
