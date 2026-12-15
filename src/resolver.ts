export type Task = "text-analysis" | "normalize-lines" | "word-frequency" | "workflow";
export const TASKS: {id:Task; label:string}[] = [
  {id:"text-analysis",label:"Text analysis"},
  {id:"normalize-lines",label:"Normalize lines"},
  {id:"word-frequency",label:"Word frequency"},
  {id:"workflow",label:"Normalize + frequency"}
];
export type Dependency = {id:string; task:Task; mode:"execute"|"reuse"};
export type CoreArtifact = {schema:"velure:artifact@1";id:string;task:"velure:text-analysis@1";words:number;characters:number;outputDigest:string};
export type TextResult = {coreArtifact?:CoreArtifact;id:string; task:Task; inputHash:string; outputHash:string; output:string; words:number; characters:number; mode:"execute"|"reuse"; elapsedMs:number; dependencies:Dependency[]};
type Artifact = Omit<TextResult,"mode"|"elapsedMs">;
const cache = new Map<string,Artifact>();
let queue:Promise<unknown> = Promise.resolve();
const now = () => typeof performance === "undefined" ? Date.now() : performance.now();
export async function digest(text:string):Promise<string> {
  return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text))),x=>x.toString(16).padStart(2,"0")).join("");
}
export async function checkIntegrity(result:TextResult):Promise<boolean> {
  return await digest(result.output) === result.outputHash;
}
function copy(a:Artifact,mode:TextResult["mode"],start:number):TextResult {
  return {...a,coreArtifact:a.coreArtifact?{...a.coreArtifact}:undefined,dependencies:a.dependencies.map(d=>({...d})),mode,elapsedMs:Math.max(0,now()-start)};
}
async function execute(task:Task,input:string):Promise<TextResult> {
  const start=now();
  const inputHash=await digest(input);
  const id=await digest(JSON.stringify(["velure-local",task,2,inputHash]));
  const previous=cache.get(id);
  if(previous)return copy(previous,"reuse",start);
  const tokens=input.trim()?input.trim().split(/\s+/u):[];
  const words=tokens.length,characters=Array.from(input).length;
  let output:string;
  const dependencies:Dependency[]=[];
  if(task==="text-analysis")output=JSON.stringify({words,characters});
  else if(task==="normalize-lines")output=JSON.stringify(input.split(/\r\n|\r|\n/u).map(s=>s.trim().replace(/\s+/gu," ")).filter(Boolean).join("\n"));
  else if(task==="word-frequency"){
    const counts=new Map<string,number>();
    for(const token of tokens){const key=token.toLowerCase();counts.set(key,(counts.get(key)??0)+1)}
    output=JSON.stringify([...counts.entries()].sort(([a],[b])=>a<b?-1:a>b?1:0));
  } else {
    const normalized=await execute("normalize-lines",input);
    const frequency=await execute("word-frequency",JSON.parse(normalized.output));
    dependencies.push({id:normalized.id,task:normalized.task,mode:normalized.mode},{id:frequency.id,task:frequency.task,mode:frequency.mode});
    output=frequency.output;
  }
  let coreArtifact:CoreArtifact|undefined;
  if(task==="text-analysis"){
    const schema="velure:artifact@1",coreTask="velure:text-analysis@1";
    const coreId=await digest(JSON.stringify([coreTask,input]));
    coreArtifact={schema,id:coreId,task:coreTask,words,characters,outputDigest:await digest(JSON.stringify([schema,coreId,coreTask,words,characters]))};
  }
  const artifact:Artifact={id,task,inputHash,outputHash:await digest(output),output,words,characters,dependencies,coreArtifact};
  cache.set(id,artifact);
  return copy(artifact,"execute",start);
}
export function resolveTask(task:Task,input:string):Promise<TextResult> {
  if(!TASKS.some(t=>t.id===task)||typeof input!=="string"||input.length>50000)return Promise.reject(new Error("Invalid task or input exceeds 50,000 characters"));
  const next=queue.then(()=>execute(task,input));
  queue=next.catch(()=>undefined);
  return next;
}
export const resolveText=(input:string)=>resolveTask("text-analysis",input);
