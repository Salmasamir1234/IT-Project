import fs from 'node:fs';
const p='dist/engine.js';let s=fs.readFileSync(p,'utf8').replace('this.grid.material.transparent=true;','this.grid.position.y=-.003;this.grid.material.transparent=true;');fs.writeFileSync(p,s);
const j='dist/student.js';s=fs.readFileSync(j,'utf8').replace("<span>Width</span>","<span>Width</span>");fs.writeFileSync(j,s);
