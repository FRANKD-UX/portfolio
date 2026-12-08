import assert from 'node:assert/strict';
import {readFile,access,readdir} from 'node:fs/promises';
import {PROJECTS,PROFILE} from '../portfolio-data.js';
import {LIVE_PAGES} from '../github-pages-data.js';
const root=new URL('../',import.meta.url);
assert.ok(PROJECTS.length>=25);
assert.equal(new Set(PROJECTS.map(p=>p.id)).size,PROJECTS.length);
assert.equal(PROFILE.skillGroups.length,8);
for(const p of PROJECTS){
 for(const field of ['summary','status','evidence','diagramCaption','description'])assert.ok(p[field]?.length>20,p.id+': '+field);
 assert.ok(p.sections.length>=3,p.id);
 assert.ok(p.sections.every(s=>s.title&&s.paragraphs.every(p=>p.length>30)),p.id);
 for(const path of [p.diagram,p.thumbnail,...(p.diagrams||[]).map(id=>'assets/technical/'+id+'.svg')]){
  await access(new URL(path,root));
  const svg=await readFile(new URL(path,root),'utf8');
  assert.match(svg,/<title id="title">/);
  assert.match(svg,/<desc id="desc">/);
  assert.ok(!/<script|<foreignObject|href=["']https?:|data:/i.test(svg),path);
 }
 const serialized=JSON.stringify(p);
 assert.ok(!/\b929\b|\b785\b|\b12-file\b|\bQCTO accredited\b/i.test(serialized),p.id);
 assert.ok(!/https?:\/\/(?:10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)/i.test(serialized),p.id);
}
for(const page of LIVE_PAGES)assert.ok(PROJECTS.find(p=>p.id===page.caseId));
const academy=PROJECTS.find(p=>p.id==='frankacademy');
assert.match(academy.stack.join(' '),/8.*10/);
assert.ok(!academy.link&&!academy.source);
assert.match(academy.sections.map(s=>s.paragraphs.join(' ')).join(' '),/NO-GO/);
const boom=PROJECTS.find(p=>p.id==='boomerang');
assert.match(boom.summary,/IntegrationGateway.Api/);
assert.match(boom.sections.map(s=>s.paragraphs.join(' ')).join(' '),/different purposes/);
const app=await readFile(new URL('app.js',root),'utf8');
assert.ok(!app.includes('project-card__symbol')&&!app.includes('/ DEMO'));
const assets=await readdir(new URL('assets/technical/',root));
assert.ok(assets.filter(p=>p.endsWith('.svg')).length>=54);
console.log('PASS: Complete studies; local SVGs; stable public case destinations; source/status boundaries; 8 competency groups; no unsupported historical counts or private address literals.');
