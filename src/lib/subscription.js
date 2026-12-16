import "server-only";
import {createHash,createHmac} from "node:crypto";
export function keyFor(email){return createHash("sha256").update(email.toLowerCase()).digest("hex").slice(0,32)}
export function signature(id){return createHmac("sha256",process.env.ADMIN_PASSWORD).update("unsubscribe:"+id).digest("hex")}
