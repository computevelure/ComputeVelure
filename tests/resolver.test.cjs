const assert=require('node:assert/strict');
const ts=require('typescript'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(require('node:path').join(__dirname,'../src/resolver.ts'),'utf8');
const out=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
const sandbox={exports:{},TextEncoder,crypto:require('node:crypto').webcrypto,performance};
vm.runInNewContext(out,sandbox);
(async()=>{
 const {resolveText,resolveTask,checkIntegrity}=sandbox.exports;
 const a=await resolveText('Velure Compute'),b=await resolveText('Velure Compute'),c=await resolveText('Velure Compute!');
 assert.equal(a.mode,'execute');assert.equal(b.mode,'reuse');assert.equal(a.id,b.id);assert.equal(a.words,2);assert.equal(a.characters,14);assert.notEqual(a.id,c.id);assert.equal(c.mode,'execute');
 assert.match(a.id,/^[a-f0-9]{64}$/);assert.match(a.inputHash,/^[a-f0-9]{64}$/);assert.match(a.outputHash,/^[a-f0-9]{64}$/);
 assert.equal(await checkIntegrity(a),true);assert.equal(await checkIntegrity({...a,output:'tampered'}),false);
 const corePath=process.env.VELURE_CORE_PATH;
 const core=a.coreArtifact;assert.ok(core);assert.equal(core.schema,'velure:artifact@1');assert.equal(core.task,'velure:text-analysis@1');
 const hash=value=>require('node:crypto').createHash('sha256').update(JSON.stringify(value),'utf8').digest('hex');
 assert.equal(core.id,hash([core.task,'Velure Compute']));assert.equal(core.outputDigest,hash([core.schema,core.id,core.task,2,14]));
 if(corePath){
   const {createResolver,verifyArtifact}=await import(require('node:url').pathToFileURL(require('node:path').resolve(corePath)).href);
   for(const input of ['Velure Compute','😀 café','','a\\uD800','  one\\n two  ']){
     const web=(await resolveText(input)).coreArtifact;
     const node=createResolver().resolveText(input);
     assert.equal(verifyArtifact(web),true);
     for(const key of Object.keys(web))assert.equal(web[key],node[key]);
   }
 }
 a.coreArtifact.words=999;assert.equal((await resolveText('Velure Compute')).coreArtifact.words,2);
 const n=await resolveTask('normalize-lines','  Alpha   alpha  ');assert.equal(JSON.parse(n.output),'Alpha alpha');assert.equal(n.coreArtifact,undefined);
 const f=await resolveTask('word-frequency','Alpha alpha');assert.equal(f.output,'[["alpha",2]]');
 assert.notEqual(f.id,n.id);
 const w=await resolveTask('workflow','  Alpha   alpha  ');assert.equal(w.dependencies.length,2);assert.equal(w.dependencies[0].mode,'reuse');assert.equal(w.dependencies[1].mode,'reuse');assert.equal(w.output,f.output);
 w.dependencies[0].id='modified';const w2=await resolveTask('workflow','  Alpha   alpha  ');assert.equal(w2.mode,'reuse');assert.equal(w2.dependencies[0].id,n.id);
 const pair=await Promise.all([resolveText('concurrent'),resolveText('concurrent')]);assert.equal(pair[0].mode,'execute');assert.equal(pair[1].mode,'reuse');
 await assert.rejects(resolveTask('unknown','x'));await assert.rejects(resolveText('x'.repeat(50001)));
 console.log('PASS: task identities, reuse, changed inputs, output integrity, normalization, frequency, workflow dependencies, concurrent deduplication, invalid inputs');
})().catch(e=>{console.error(e);process.exitCode=1});
