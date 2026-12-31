import test from'node:test';import assert from'node:assert/strict';import vm from'node:vm';import{readFileSync}from'node:fs';
// Configuration/lifecycle unit tests with a DOM stub: these do NOT prove camera tracking.
function setup(){const created=[],listeners={},posted=[],status={textContent:''},stopButton={},track={stopped:false,stop(){this.stopped=true}},video={srcObject:{getTracks:()=>[track]},remove(){this.removed=true}};let animation;
class Element{constructor(tag){this.tagName=tag;this.attrs={};this.children=[];this.events={};this.object3D={rotation:{y:0}};created.push(this)}setAttribute(k,v){this.attrs[k]=v}append(c){this.children.push(c)}addEventListener(k,f){this.events[k]=f}remove(){this.removed=true}getObject3D(){return{traverse(){}}}}
const parent={postMessage(message){posted.push(message)}},document={documentElement:{},getElementById:id=>id==='status'?status:stopButton,querySelectorAll:()=>[video],createElement:tag=>new Element(tag),body:{append(e){this.scene=e}}},window={addEventListener:(k,f)=>listeners[k]=f};vm.runInNewContext(readFileSync('dist/ar-runtime.js','utf8'),{document,window,parent,location:{origin:'https://example.test'},URL:{createObjectURL:()=> 'blob:test-pattern',revokeObjectURL(){}},Blob,performance:{now:()=>0},requestAnimationFrame:f=>{animation=f;return 1},cancelAnimationFrame(){},console});return{created,listeners,posted,status,track,document,parent,fire(data,origin='https://example.test'){listeners.message({origin,source:parent,data})},animate(time){animation(time)}}}
const settings=()=>({part:2,marker:'custom',pattern:'valid pattern fixture',markerWidthMeters:.17,model:'blob:model',transform:{scale:1,rx:0,ry:0,rz:0,x:0,y:0,z:0},cube:{width:1,height:1,depth:1,scale:1,color:'#ff0000',roughness:.5,metalness:0,opacity:1,rx:0,ry:0,rz:0},materialOverrides:{}});
test('AR rejects a message from another origin',()=>{const s=setup();s.fire({type:'phantom-ar',settings:settings()},'https://other.test');assert.equal(s.created.length,0)});
test('AR uses selected marker, physical print width and academic smoothing',()=>{const s=setup();s.fire({type:'phantom-ar',settings:settings()});const marker=s.created.find(e=>e.tagName==='a-marker');assert.equal(marker.attrs.url,'blob:test-pattern');assert.equal(marker.attrs.size,'1');assert.equal(marker.attrs.smoothCount,'10');assert.equal(marker.attrs.smoothTolerance,'0.01');assert.equal(marker.attrs.smoothThreshold,'5');assert.ok(s.document.body.scene.attrs.arjs.includes('cameraParametersUrl: vendor/camera_para.dat'));assert.equal(s.document.body.scene.attrs['xr-mode-ui'],'enabled: false')});
test('AR updates cube dimensions and scale without another scene',()=>{const s=setup(),config=settings();config.part=0;config.marker='kanji';s.fire({type:'phantom-ar',settings:config});config.cube.scale=1.5;config.cube.width=.6;s.fire({type:'update',settings:config});const cube=s.created.find(e=>e.tagName==='a-box');assert.equal(cube.attrs.width,.6);assert.equal(cube.attrs.scale,'1.5 1.5 1.5');assert.equal(s.created.filter(e=>e.tagName==='a-scene').length,1);assert.equal(s.created.find(e=>e.tagName==='a-marker').attrs.url,'vendor/kanji.patt')});
test('AR camera permission error is explicit and Stop releases video tracks',()=>{const s=setup();s.fire({type:'phantom-ar',settings:settings()});s.listeners['camera-error']({detail:{name:'NotAllowedError'}});assert.match(s.status.textContent,/access denied/i);s.fire({type:'stop'});assert.equal(s.track.stopped,true);assert.equal(s.status.textContent,'Camera stopped')});
test('AR configured rotation reports final transformation',()=>{const s=setup();s.fire({type:'phantom-ar',settings:settings()});s.fire({type:'rotate',angle:90,duration:1});s.animate(1000);assert.ok(s.posted.some(p=>p.type==='ar-transform'&&Math.abs(p.ry-90)<.001))});
test('chair marker alternative preserves chosen pattern and measured print size',()=>{for(const marker of ['custom','hiro','kanji']){const s=setup(),config=settings();config.marker=marker;s.fire({type:'phantom-ar',settings:config});const element=s.created.find(e=>e.tagName==='a-marker');assert.equal(element.attrs.url,marker==='custom'?'blob:test-pattern':'vendor/'+marker+'.patt');assert.equal(element.attrs.size,'1');assert.equal(s.created.find(e=>e.tagName==='a-entity'&&e.attrs.id==='ar-object').attrs['gltf-model'],'blob:model');element.events.markerFound();assert.match(s.status.textContent,/chair anchored/);element.events.markerLost();assert.match(s.status.textContent,/restore the chair/)}});

test('Camera UI stays English without changing marker or model scale',()=>{const s=setup();s.fire({type:'phantom-ar',settings:{...settings(),language:'ar'}});assert.equal(s.document.documentElement.lang,'en');assert.equal(s.document.documentElement.dir,'ltr');assert.match(s.status.textContent,/Camera/);const marker=s.created.find(e=>e.tagName==='a-marker');assert.equal(marker.attrs.size,'1');const object=s.created.find(e=>e.attrs.id==='ar-object');assert.equal(object.attrs.scale,'1 1 1')});

test('live measured marker changes update its reference without rescaling the chair',()=>{const s=setup();s.fire({type:'phantom-ar',settings:settings()});s.fire({type:'update',settings:{...settings(),markerWidthMeters:.1}});const marker=s.created.find(e=>e.tagName==='a-marker');assert.equal(marker.attrs.size,'1');assert.equal(s.created.find(e=>e.attrs.id==='ar-meter-space').attrs.scale,'10 10 10');const entity=s.created.find(e=>e.attrs.id==='ar-object');assert.equal(entity.attrs.scale,'1 1 1')});

// AR.js treats the detected black square as one tracking unit. Verify the
// composed entity + meter-space parent scale at several printed marker sizes.
for (const width of [.1, .17, .2]) {
 test('fit-to-marker occupies one tracking square at ' + width + ' meters', () => {
  const s=setup(),config=settings();config.markerWidthMeters=width;
  config.transform={...config.transform,scale:width/.665,sx:1,sy:1,sz:1};
  s.fire({type:'phantom-ar',settings:config});
  const entity=s.created.find(e=>e.attrs.id==='ar-object');
  const parent=s.created.find(e=>e.children.includes(entity));
  const units=Number((parent.attrs.scale||'1 1 1').split(' ')[0]);
  const scale=Number(entity.attrs.scale.split(' ')[0]);
  assert.ok(Math.abs(.665*scale*units-1)<1e-10, 'chair footprint must span the marker, not '+(.665*scale*units)+' marker widths');
 });
 test('real-size chair preserves meters against a ' + width + ' meter marker', () => {
  const s=setup(),config=settings();config.markerWidthMeters=width;
  s.fire({type:'phantom-ar',settings:config});
  const entity=s.created.find(e=>e.attrs.id==='ar-object');
  const parent=s.created.find(e=>e.children.includes(entity));
  const units=Number((parent.attrs.scale||'1 1 1').split(' ')[0]);
  assert.ok(Math.abs(.665*units*width-.665)<1e-10);
 });
}
