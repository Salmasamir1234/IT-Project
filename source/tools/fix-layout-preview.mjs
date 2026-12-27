import fs from 'node:fs';
const p='dist/isolated-preview.js';let s=fs.readFileSync(p,'utf8');s=s.replace('/<script src="([^"]+)"><\\/script>/g','/<script\\s+src="([^"]+)"\\s*>\\s*<\\/script>/g').replace('/<link rel="stylesheet" href="([^"]+)">/g','/<link\\s+rel="stylesheet"\\s+href="([^"]+)"\\s*\\/?>/g');fs.writeFileSync(p,s);
const a='dist/studio-app.js';s=fs.readFileSync(a,'utf8').replace("String(state.developerMode===(action==='developer'))","String(Boolean(state.developerMode)===(action==='developer'))");fs.writeFileSync(a,s);
