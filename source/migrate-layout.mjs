import{readFileSync,writeFileSync}from'node:fs';
let p='dist/app.js',s=readFileSync(p,'utf8');s=s.replace('let state=defaults(),viewer','let savedRevision=0;\nlet state=defaults(),viewer');s=s.replace("if(saved?.version===1)state={...defaults(),...saved}","if(saved?.version===1){savedRevision=saved.layoutRevision||0;state={...defaults(),...saved}}")
s=s.replace("if(!state.layoutRevision){state.layoutRevision=2;", "if(!window.PHANTOM_PROJECT&&savedRevision<3){state.layoutRevision=3;");
writeFileSync(p,s);p='dist/core.js';s=readFileSync(p,'utf8').replace('layoutRevision:2','layoutRevision:3');writeFileSync(p,s);
