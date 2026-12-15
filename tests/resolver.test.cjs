// Run after npm install: node tests/resolver.test.cjs
const assert = require('node:assert/strict');
const ts = require('typescript'); const fs = require('node:fs'); const vm=require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname,'../src/resolver.ts'),'utf8');
const out=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
const sandbox={exports:{},TextEncoder,crypto:require('node:crypto').webcrypto};vm.runInNewContext(out,sandbox);
(async()=>{const resolve=sandbox.exports.resolveText; const a=await resolve('Velure Compute'); const b=await resolve('Velure Compute');const c=await resolve('Velure Compute!');assert.equal(a.mode,'execute');assert.equal(b.mode,'reuse');assert.equal(a.id,b.id);assert.equal(a.words,2);assert.equal(a.characters,14);assert.notEqual(a.id,c.id);assert.equal(c.mode,'execute');assert.equal(a.id.length,64); console.log('PASS: initial execution, exact-match reuse, changed-input miss, output counts, SHA-256 format');})().catch(e=>{console.error(e);process.exitCode=1});
