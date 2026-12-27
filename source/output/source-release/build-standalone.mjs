import{spawnSync}from'node:child_process';import{fileURLToPath}from'node:url';import path from'node:path';
const root=path.dirname(fileURLToPath(import.meta.url));
const esbuildBin=process.platform==='win32'?path.join(root,'tools/esbuild/package/esbuild.exe'):path.join(root,'node_modules/esbuild/bin/esbuild');
const args=['dist/student.js','--bundle','--format=iife','--target=es2020','--minify','--outfile=dist/student-runtime.js','--define:import.meta.url=PHANTOM_RUNTIME_URL','--banner:js=var PHANTOM_RUNTIME_URL = document.currentScript ? document.currentScript.src : new URL("student-runtime.js", location.href).href;'];
const result=spawnSync(esbuildBin,args,{cwd:root,stdio:'inherit'});process.exitCode=result.status||0;

if(!process.exitCode){const ar=spawnSync(esbuildBin,['dist/ar-driver.js','--bundle','--format=iife','--target=es2020','--outfile=dist/ar-runtime.js'],{cwd:root,stdio:'inherit'});process.exitCode=ar.status||0}
