import './tests/native-env.mjs';
import fs from 'node:fs';
import * as T from './dist/vendor/three.module.js';
import {GLTFLoader} from './dist/vendor/GLTFLoader.js';
const N=512,tau=Math.PI*2;
function normal(wood){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=N;
 const ctx=canvas.getContext('2d'),im=ctx.createImageData(N,N);
 function height(x,y){
  const u=x*tau/N,v=y*tau/N;
  if(wood){const p=u*37+1.3*Math.sin(v*2+Math.sin(u*3))+.45*Math.sin(5*v+u*7);return .065*Math.sin(p)+.035*Math.sin(p*3)+.024*Math.sin(173*u+3*Math.sin(v*4))}
  const a=u*64+.13*Math.sin(v*5),b=v*64+.14*Math.sin(u*7);
  return .19*(Math.cos(a)+Math.cos(b))+.22*Math.sin(a/2)*Math.sin(b/2)+.045*Math.cos(3*a+b);
 }
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const a=height(x-1,y)-height(x+1,y),b=height(x,y+1)-height(x,y-1),k=127/Math.hypot(a,b,1);
  im.data.set([128+a*k,128+b*k,128+k,255],4*(y*N+x));
 }
 ctx.putImageData(im,0,0);return canvas.toBuffer('image/png');
}
const maps=[normal(false),normal(true)];
const src='output/mychair-group/site/',dest='../';
const scene=(await new GLTFLoader().parseAsync(await new Blob([fs.readFileSync(src+'models/chair.glb')]).arrayBuffer(),'')).scene;
scene.updateMatrixWorld(true);
const parts=[];scene.traverse(m=>{if(m.isMesh)parts.push(m)});
const ray=new T.Raycaster(),v=new T.Vector3(),d=new T.Vector3(),n=new T.Vector3();
const colors=parts.map(m=>{
 const geo=m.geometry,mat=new T.Matrix3().getNormalMatrix(m.matrixWorld),out=Buffer.alloc(geo.attributes.position.count*4,255);
 for(let i=0;i<geo.attributes.position.count;i++){
  v.fromBufferAttribute(geo.attributes.position,i).applyMatrix4(m.matrixWorld);
  n.fromBufferAttribute(geo.attributes.normal,i).applyMatrix3(mat).normalize();
  v.addScaledVector(n,.0015);let blocked=0,total=0;
  for(let j=0;j<36;j++){
   const z=(j+.5)/18-1,r=Math.sqrt(1-z*z);d.set(r*Math.cos(j*2.39996),z,r*Math.sin(j*2.39996));
   const w=n.dot(d);if(w<=0)continue;total+=w;
   ray.set(v,d);ray.far=.22;const hit=ray.intersectObjects(parts,false)[0];
   if(hit)blocked+=w*(1-hit.distance/.22);
  }
  out.fill(Math.round(255*(1-.68*blocked/total)),4*i,4*i+3);
 }
 return out;
});
for(const name of ['chair','chair-ar']){
 const file='models/'+name+'.glb',b=fs.readFileSync(src+file),end=20+b.readUInt32LE(12),g=JSON.parse(b.toString('utf8',20,end));
 let bin=b.subarray(end+8);
 function add(buf){const id=g.bufferViews.push({buffer:0,byteOffset:bin.length,byteLength:buf.length})-1;bin=Buffer.concat([bin,buf,Buffer.alloc((-buf.length)&3)]);return id}
 const textures=maps.map(buf=>g.textures.push({sampler:0,source:g.images.push({bufferView:add(buf),mimeType:'image/png'})-1})-1);
 g.meshes.forEach((m,i)=>{
  const p=m.primitives[0],count=g.accessors[p.attributes.POSITION].count;
  if(count*4!==colors[i].length)throw Error('mesh mismatch');
  p.attributes.COLOR_0=g.accessors.push({bufferView:add(colors[i]),componentType:5121,type:'VEC4',count,normalized:true})-1;
 });
 g.materials.forEach((m,i)=>{
  const p=m.pbrMetallicRoughness;p.metallicFactor=0;p.roughnessFactor=i===0?.91:i===1?.84:.49;
  if(i===1)p.baseColorFactor=[.105,.067,.041,1];
  else m.normalTexture={index:textures[Number(i>1)],scale:i===0?.49:.38};
  delete m.extras?.gltfExtensions?.KHR_materials_pbrSpecularGlossiness;
 });
 g.buffers[0].byteLength=bin.length;
 const json=Buffer.from(JSON.stringify(g)),len=(json.length+3)&~3,head=Buffer.alloc(20+len+8,32);
 b.copy(head,0,0,20);head.writeUInt32LE(head.length+bin.length,8);head.writeUInt32LE(len,12);json.copy(head,20);head.writeUInt32LE(bin.length,20+len);head.write('BIN\0',24+len);
 const data=Buffer.concat([head,bin]);fs.writeFileSync(dest+file,data);
 if(name==='chair'){const path=dest+'project-data.js';fs.writeFileSync(path,fs.readFileSync(path,'utf8').replace(/window.PHANTOM_MODEL="[^"]+"/,'window.PHANTOM_MODEL="'+data.toString('base64')+'"'))}
 console.log(name,data.length);
}
