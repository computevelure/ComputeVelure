export type TextResult = {id:string; words:number; characters:number; mode:"execute"|"reuse"};
const cache = new Map<string,Omit<TextResult,"mode">>();
export async function resolveText(input:string): Promise<TextResult> {
  const key = JSON.stringify(["text-analysis@1",input]);
  const previous=cache.get(key); if(previous) return {...previous,mode:"reuse"};
  const bytes=new TextEncoder().encode(key);
  const id=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),x=>x.toString(16).padStart(2,"0")).join("");
  const result={id,words:input.trim()?input.trim().split(/\s+/u).length:0,characters:Array.from(input).length};
  cache.set(key,result); return {...result,mode:"execute"};
}
