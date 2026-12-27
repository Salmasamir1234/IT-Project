import fs from 'node:fs';
const d='phantom-ar/dist/';let css=fs.readFileSync(d+'room.css','utf8').split('/* BU\'D academic identity')[0];fs.writeFileSync(d+'room.css',css+'\n'+fs.readFileSync(d+'academic-design.css','utf8'));
for(const folder of ['phantom-ar/output/mychair-group/site','phantom-ar/output/final-student-site'])for(const name of ['room.css','student.css'])fs.copyFileSync(d+name,folder+'/'+name);
