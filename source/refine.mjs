import {readFileSync,writeFileSync} from 'node:fs';
let p='dist/engine.js',s=readFileSync(p,'utf8');s=s.replaceAll('this.apply();this.updateDimensions()}','this.apply();this.updateDimensions();this.view(\'iso\')}');s=s.replace('this.fabric=node.material;this.apply()','this.fabric=node.material;this.selectedName=name;this.state.material={...this.state.material,color:this.fabric.color.getHexString().replace(/^/,\'#\'),roughness:this.fabric.roughness,metalness:this.fabric.metalness};');writeFileSync(p,s);
p='dist/app.js';s=readFileSync(p,'utf8');s=s.replace("viewer.chair();updateDims();","viewer.chair();viewer.view('iso');updateDims();");
// Export untransformed geometry so live controls are not applied twice on re-import.
s=s.replace("try{return await new GLTFExporter().parseAsync(source,{binary:true})}","try{const copy=source.clone(true);copy.position.set(0,0,0);copy.rotation.set(0,0,0);copy.scale.set(1,1,1);return await new GLTFExporter().parseAsync(copy,{binary:true})}");
s=s.replace('settings.baked=true','settings.baked=false');
s=s.replace("const clean=structuredClone(state);clean.part=0;","const clean=structuredClone(state);clean.part=0;");
s=s.replace('async function markerPDF(){const jsPDF',"async function markerPDF(){if(!Number.isFinite(+state.marker.printMM)||state.marker.printMM<30||state.marker.printMM>140)throw Error('Choose a printed marker width between 30 and 140 mm.');const jsPDF");
s=s.replace('max="180"','max="140"');
writeFileSync(p,s);
