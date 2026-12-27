import fs from 'node:fs';
const root='phantom-ar/dist/';const css=fs.readFileSync(root+'spatial-design.css','utf8');let base=fs.readFileSync(root+'student.css','utf8');base=base.split('/* Spatial design system')[0].trimEnd();fs.writeFileSync(root+'student.css',base+'\n'+css);
let s=fs.readFileSync(root+'student.js','utf8');s=s.replace("(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')","'dark'");fs.writeFileSync(root+'student.js',s);
for(const folder of ['phantom-ar/output/mychair-group/site','phantom-ar/output/final-student-site']){fs.copyFileSync(root+'student.css',folder+'/student.css')}
