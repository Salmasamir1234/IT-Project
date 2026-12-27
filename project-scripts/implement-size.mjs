import fs from 'node:fs';
const dir='phantom-ar/dist/';
fs.writeFileSync(dir+'furniture-size.js',`export function furnitureSizeTransform(base,target,mode='real',markerMM=100){
 for(const axis of ['x','y','z'])if(!Number.isFinite(base[axis])||base[axis]<=0||!Number.isFinite(target[axis])||target[axis]<=0)throw Error('Enter positive furniture dimensions.');
 const marker=Number(markerMM)/1000;if(!Number.isFinite(marker)||marker<=0)throw Error('Enter the measured marker black-square width.');
 const factor=mode==='marker'?marker/Math.max(target.x,target.z):1;
 return {scale:factor,sx:target.x/base.x,sy:target.y/base.y,sz:target.z/base.z};
}
`);
let s=fs.readFileSync(dir+'student.js','utf8');
s="import{furnitureSizeTransform}from './furniture-size.js';\n"+s;
s=s.replace("state.furnitureARMode='markerless';", "state.furnitureSizeMode='real';state.realDimensions=structuredClone(state.physicalDimensions||null);state.furnitureARMode='markerless';");
const at='function furnitureModes()';
s=s.replace(at,`function applyFurnitureSize(){if(!state.furnitureBase||!state.realDimensions)return;Object.assign(state.transform,furnitureSizeTransform(state.furnitureBase,state.realDimensions,state.furnitureSizeMode,state.marker.printMM))}
function sizeControls(){return \`<section class="chair-size-panel"><h3>Chair display size</h3><div class="button-row"><button class="action" data-command="size-real" aria-pressed="\${state.furnitureSizeMode==='real'}">Real size · 1:1</button><button class="action" data-command="size-marker" aria-pressed="\${state.furnitureSizeMode==='marker'}">Fit to marker</button></div><p>\${state.furnitureSizeMode==='real'?'Uses the chair dimensions below, independently of marker size.':'Miniature: the longest footprint side matches the marker black square. Chair proportions are preserved.'}</p><div class="measurement-form">\${['x','y','z'].map((a,i)=>number(['Real width (cm)','Real height (cm)','Real depth (cm)'][i],'realDimensions.'+a,(state.realDimensions?.[a]||0)*100,.1,1000,.01)).join('')}\${number('Measured marker black-square width (mm)','marker.printMM',state.marker.printMM,10,2000,.1)}</div><p class="small-note">Measure the outer black square, excluding the white margin. Print at 100%. Confirm physical scale on your phone against a ruler; tracking and camera calibration affect accuracy.</p></section>\`}
`+at);
s=s.replace('${state.part>=2?furnitureModes():\'\'}', '${state.part>=2?furnitureModes()+sizeControls():\'\'}');
s=s.replace('await v.furniture(model);if',`await v.furniture(model);state.furnitureBase=v.inspect().originalDimensions;if(!state.realDimensions){const b=state.furnitureBase,t=original.transform;state.realDimensions={x:b.x*t.scale*(t.sx||1),y:b.y*t.scale*(t.sy||1),z:b.z*t.scale*(t.sz||1)}}applyFurnitureSize();v.apply();v.view('iso');for(const a of ['x','y','z']){const input=$('[data-value="realDimensions.'+a+'"]');if(input)input.value=Number((state.realDimensions[a]*100).toFixed(4))}if`);
s=s.replace("case'confirm-chair-marker':", "case'size-real':case'size-marker':state.furnitureSizeMode=command.dataset.command==='size-real'?'real':'marker';applyFurnitureSize();await render();break;case'confirm-chair-marker':");
s=s.replace("state[group][name]=value;", "state[group][name]=group==='realDimensions'?value/100:value;if(group==='realDimensions'||group==='marker'){applyFurnitureSize();viewer?.apply();updateAR();dimensions();return}");
s=s.replace("${number('Uniform scale','transform.scale',state.transform.scale)}", "<p class=\"small-note\">Size is controlled by the Real size / Fit to marker selection.</p>");
s=s.replace("state.transform=structuredClone(original.transform);", "state.transform=structuredClone(original.transform);applyFurnitureSize();");
fs.writeFileSync(dir+'student.js',s);
