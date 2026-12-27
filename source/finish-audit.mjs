import{readFileSync,writeFileSync}from'node:fs';let p='dist/app.js',s=readFileSync(p,'utf8');
s=s.replace("if(!path)return;if(!['INPUT','TEXTAREA'].includes(el.tagName))return;", "if(!path)return;");
s=s.replace('class="nav-item ${i===state.part?', 'aria-label="${esc(x[1])}" class="nav-item ${i===state.part?');
s=s.replace('class="step ${i===state.part?', 'aria-label="${esc(x[1])}" class="step ${i===state.part?');
s=s.replace('class="utility" data-action="project"','class="utility" aria-label="Project information" data-action="project"').replace('class="utility" data-action="files"','class="utility" aria-label="Project files" data-action="files"').replace('class="utility" data-action="guide"','class="utility" aria-label="Publishing guide" data-action="guide"');
s=s.replace('marker:p===0?', 'markerWidthMeters:state.marker.printMM/1000,marker:p===0?');
s=s.replace("${['Width','Height','Depth'].map", "${['Width','Height','Depth'].map");
// The design page should not announce a nonexistent 3D scene or empty dimensions.
s=s.replace("${state.part===1?'Camera test pending':'Ready to explore'}", "${state.part===5?'Theme ready to preview':state.part===1?'Camera test pending':'Ready to explore'}");
s=s.replace("${state.part===1?'Click cells to edit · Border protected':'REAL-TIME RENDERING'}", "${state.part===5?'LIVE WEBSITE THEME':state.part===1?'Click cells to edit · Border protected':'REAL-TIME RENDERING'}");
s=s.replace("${state.part===1?'B/W':'WebGL'}", "${state.part===5?'CSS':state.part===1?'B/W':'WebGL'}");
s=s.replace("${state.part===1?'Tracking specification':state.part===0?'Effective dimensions':'Model dimensions'}", "${state.part===5?'Project summary':state.part===1?'Tracking specification':state.part===0?'Effective dimensions':'Model dimensions'}");
s=s.replace("${state.part===1?'STANDARD':'METRIC'}", "${state.part===5?'WEBSITE':state.part===1?'STANDARD':'METRIC'}");
s=s.replace("${state.part===1?'<div><small>Pattern ratio", "${state.part===5?'<div><small>Workflow</small><strong>6 parts</strong></div><div><small>Palette</small><strong>Customizable</strong></div><div><small>Preview</small><strong>Exact files</strong></div>':state.part===1?'<div><small>Pattern ratio");
writeFileSync(p,s);p='dist/ar.html';s=readFileSync(p,'utf8').replace("marker.setAttribute('smooth','true');", "if(settings.part>=2)marker.setAttribute('size',String(settings.markerWidthMeters||.17));marker.setAttribute('smooth','true');");writeFileSync(p,s);
p='dist/style.css';s=readFileSync(p,'utf8');s+='\n.theme-presets{grid-template-columns:1fr}.palette-preset{font-size:12px;min-height:35px}.main-footer>span:first-child{max-width:82%;font-size:10px;line-height:1.8}.steps .step{min-width:0}.design-viewport{overflow:auto}\n';writeFileSync(p,s);
