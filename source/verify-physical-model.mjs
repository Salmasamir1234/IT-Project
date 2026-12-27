import './tests/native-env.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {buildFurniture,unscaledDimensions,applyTransform} from './dist/models.js';
import {furnitureSizeTransform} from './dist/furniture-size.js';
import {GLTFExporter} from './dist/vendor/GLTFExporter.js';
import {Box3,Vector3} from './dist/vendor/three.module.js';
for(const folder of ['output/mychair-group/site','output/final-student-site']){const state=JSON.parse(fs.readFileSync(folder+'/project.json'));const root=await buildFurniture(state,new Blob([fs.readFileSync(folder+'/models/chair.glb')]));Object.assign(state.transform,furnitureSizeTransform(unscaledDimensions(root),state.physicalDimensions));applyTransform(root,state.transform);fs.writeFileSync(folder+'/models/chair-ar.glb',Buffer.from(await new GLTFExporter().parseAsync(root,{binary:true})));const d=new Box3().setFromObject(root).getSize(new Vector3());for(const a of ['x','y','z'])assert.ok(Math.abs(d[a]-state.physicalDimensions[a])<1e-6);console.log(folder,JSON.stringify(d));}
