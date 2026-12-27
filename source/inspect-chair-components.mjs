import './tests/native-env.mjs';
import fs from 'node:fs';
import {buildFurniture,meshes} from './dist/models.js';
import {Box3,Vector3} from './dist/vendor/three.module.js';
const p=JSON.parse(fs.readFileSync('output/mychair-group/site/project.json'));
const root=await buildFurniture(p,new Blob([fs.readFileSync('output/mychair-group/site/models/chair.glb')]));
const parts=meshes(root).map(n=>{const b=new Box3().setFromObject(n);return {id:n.userData.phantomId,name:n.name,vertices:n.geometry.attributes.position.count,dimensions:b.getSize(new Vector3()).toArray(),center:b.getCenter(new Vector3()).toArray(),material:(Array.isArray(n.material)?n.material:[n.material]).map(m=>({name:m.name,color:m.color?.getHexString(),texture:!!m.map}))};});
console.log(JSON.stringify(parts,null,2));
