import{Matrix4,Euler}from './vendor/three.module.js';
export function furnitureSizeTransform(base,target,mode='real',markerMM=100){
 for(const axis of ['x','y','z'])if(!Number.isFinite(base[axis])||base[axis]<=0||!Number.isFinite(target[axis])||target[axis]<=0)throw Error('Enter positive furniture dimensions.');
 if(!['real','marker'].includes(mode))throw Error('Choose Real size or Fit to marker.');const marker=Number(markerMM)/1000;if(mode==='marker'&&(!Number.isFinite(marker)||marker<=0))throw Error('Enter the measured marker black-square width.');
 const factor=mode==='marker'?marker/Math.max(target.x,target.z):1;
 return {scale:factor,sx:target.x/base.x,sy:target.y/base.y,sz:target.z/base.z};
}

export function furnitureBounds(target,t){const r=new Matrix4().makeRotationFromEuler(new Euler((t.rx||0)*Math.PI/180,(t.ry||0)*Math.PI/180,(t.rz||0)*Math.PI/180)),e=r.elements,f=Number(t.scale)||1,x=target.x*f,y=target.y*f,z=target.z*f;return{x:Math.abs(e[0])*x+Math.abs(e[4])*y+Math.abs(e[8])*z,y:Math.abs(e[1])*x+Math.abs(e[5])*y+Math.abs(e[9])*z,z:Math.abs(e[2])*x+Math.abs(e[6])*y+Math.abs(e[10])*z}}
