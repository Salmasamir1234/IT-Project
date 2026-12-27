import {readFileSync,writeFileSync} from 'node:fs';
let path='dist/core.js',s=readFileSync(path,'utf8');s=s.replace('version:1,part:2','version:1,layoutRevision:2,part:1').replace("students:['']","students:['أيمن هاني']").replace('printMM:100','printMM:170');writeFileSync(path,s);
path='dist/app.js';s=readFileSync(path,'utf8');s="import {createMarkerPDF,loadPdf,arabicLine,academic} from './pdf.js';\nimport {stagePreview} from './preview.js';\n"+s;
s=s.replace("let state=defaults()","const workflow=[1,0,2,3,4];\nconst orderedParts=workflow.map(id=>({id,part:parts[id]}));\nconst projectKey=window.PHANTOM_PROJECT?'phantom-student:'+location.pathname:'phantom-project';\nlet state=defaults()");s=s.replaceAll("localStorage.getItem('phantom-project')","localStorage.getItem(projectKey)").replaceAll("localStorage.setItem('phantom-project',","localStorage.setItem(projectKey,");
s=s.replace("if(!state.marker.cells.length)","if(!state.layoutRevision){state.layoutRevision=2;state.part=1;state.marker.printMM=170;if(!state.students.some(n=>n.trim()))state.students=['أيمن هاني'];}\nif(!state.marker.cells.length)");
s=s.replaceAll('Prof. Dr. Ibrahim Wafi','Prof. Dr. Ibrahim Wali');
s=s.replaceAll('parts.map((x,i)=>','orderedParts.map(({part:x,id:i},step)=>').replaceAll('0${i+1}</span>','0${step+1}</span>').replaceAll('0${state.part+1}','0${workflow.indexOf(state.part)+1}');
s=s.replace("next:()=>changePart(Math.min(4,state.part+1)),previous:()=>changePart(Math.max(0,state.part-1))","next:()=>changePart(workflow[Math.min(4,workflow.indexOf(state.part)+1)]),previous:()=>changePart(workflow[Math.max(0,workflow.indexOf(state.part)-1)])");
s=s.replace('max="140"','max="170"');s=s.replace('Printed tracking square (mm)','Printed tracking square (mm) · max 170');
s=s.replace(' / &nbsp; Prof. Dr. Ibrahim Wali',' / &nbsp; أ.د. إبراهيم والي &nbsp; · &nbsp; شغل الطالب / أيمن هاني');
// Footer is literal HTML: retain exact Arabic names and add readable authorship.
s=s.replace('Prof. Dr. Ibrahim Wali</span><span>','أ.د. إبراهيم والي &nbsp; · &nbsp; شغل الطالب / أيمن هاني</span><span>');
s=s.replace('FACULTY OF ART & APPLIED ART</span></div>','FACULTY OF ART & APPLIED ART</span></div>');
const start=s.indexOf('function loadPdf(){'),end=s.indexOf('async function reportPDF()',start);if(start<0||end<0)throw Error('PDF function boundaries not found');s=s.slice(0,start)+"async function markerPDF(type='custom'){return createMarkerPDF(state,type)}\n"+s.slice(end);
s=s.replace("line('Prof. Dr. Ibrahim Wali / Web Augmented Reality & Interior Design',9);","arabicLine(doc,'أ.د. إبراهيم والي',y);y+=12;arabicLine(doc,'شغل الطالب / أيمن هاني',y);y+=15;line('Web Augmented Reality & Interior Design',9);");
s=s.replace("'index.html','style.css','app.js','core.js','engine.js','ar.html'","'index.html','style.css','app.js','core.js','engine.js','ar.html','pdf.js','preview.js','preview-sw.js'");
s=s.replace("'hiro.png','hiro.patt'","'hiro.png','guide-marker-0.png','guide-marker-1.png','hiro.patt'");
// One file collector powers BOTH exact preview and downloadable ZIP.
s=s.replace('async function buildWebsite(){','async function buildWebsite(mode=\'download\'){');s=s.replace('clean.part=0;','clean.part=1;');
s=s.replace("const zip=zipSync(files,{level:6});", "if(mode==='preview')return files;const zip=zipSync(files,{level:6});");
s=s.replace("}catch(e){toast('Export failed: '+e.message);", "}catch(e){if(mode==='preview')throw e;toast('Export failed: '+e.message);");
const previewStart=s.indexOf('preview:()=>{modal('),previewEnd=s.indexOf(',save:()=>',previewStart);if(previewStart<0||previewEnd<0)throw Error('Preview action boundary missing');s=s.slice(0,previewStart)+'preview:previewWebsite'+s.slice(previewEnd);
const officialStart=s.indexOf("'official-marker':async()=>{"),officialEnd=s.indexOf(',locations:',officialStart);if(officialStart<0||officialEnd<0)throw Error('Official marker boundary missing');s=s.slice(0,officialStart)+"'official-marker':async()=>{const type=state.cube.marker||'hiro';(await markerPDF(type)).save(type+'-marker-a4.pdf');toast('A4 '+type+' marker card downloaded · '+state.marker.printMM+' mm') }"+s.slice(officialEnd);
s=s.replace("modal('Project information',`<div", "modal('Project information',`<p class=\"authorship\" dir=\"rtl\">أ.د. إبراهيم والي · شغل الطالب / أيمن هاني</p><div");
s=s.replace('<li>Explore the cube and test Hiro / Kanji.</li><li>Create a custom marker and download its pattern and exact A4 card.</li>','<li>Create your marker and download its pattern and A4 card.</li><li>Explore the cube and test your custom marker, Hiro, or Kanji.</li>');
// Suppress the preview-in-preview entrypoint while keeping the exported workspace identical.
s=s.replace("${btn(arabic?'معاينة':'Preview site','preview','eye')}","${window.PHANTOM_PROJECT?'':btn(arabic?'معاينة':'Preview site','preview','eye')}");
const markerSelector="<option value=\"hiro\" ${c.marker!=='kanji'?'selected':''}>Hiro marker · Code A</option><option value=\"kanji\" ${c.marker==='kanji'?'selected':''}>Kanji marker</option>";
s=s.replace(markerSelector,"<option value=\"custom\" ${!c.marker||c.marker==='custom'?'selected':''}>My custom marker · Code B</option><option value=\"hiro\" ${c.marker==='hiro'?'selected':''}>Hiro marker · Code A</option><option value=\"kanji\" ${c.marker==='kanji'?'selected':''}>Kanji marker</option>");
s=s.replace("state.cube.marker||'hiro'","state.cube.marker||'custom'");
s+=`\nasync function previewWebsite(){
 modal('Exact website preview','<div class="preview-loading">Preparing the same files included in your website ZIP…</div>');
 try{const files=await buildWebsite('preview'),url=await stagePreview(files);const d=$('#modal');d.classList.add('website-preview');modal('Website preview',\`<div class="preview-toolbar"><span>Exact exported website · current project snapshot</span><div><button class="btn" data-preview-width="100%">Desktop</button><button class="btn" data-preview-width="768px">Tablet</button><button class="btn" data-preview-width="390px">Phone</button><a class="btn" href="\${url}" target="_blank" rel="noopener">Open full page ↗</a></div></div><div class="preview-stage"><iframe id="website-preview-frame" title="Exact exported student website" src="\${url}" allow="camera; fullscreen"></iframe></div>\`);}
 catch(e){modal('Preview could not load','<p class="attention">'+esc(e.message)+'</p>');}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-preview-width]');if(b)$('#website-preview-frame').style.width=b.dataset.previewWidth;});
$('#modal').addEventListener('close',()=>{$('#modal').classList.remove('website-preview');const f=$('#website-preview-frame');if(f){f.src='about:blank';f.remove()}});
`;
writeFileSync(path,s);
