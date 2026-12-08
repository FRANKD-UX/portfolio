import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { PROFILE, PROJECTS, CATEGORIES } from '../portfolio-data.js';
import { LIVE_PAGES } from '../github-pages-data.js';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const html=await readFile(resolve(root,'index.html'),'utf8');
const css=await readFile(resolve(root,'styles.css'),'utf8');
const conceptCss=await readFile(resolve(root,'concept.css'),'utf8');
const phase2Css=await readFile(resolve(root,'phase2.css'),'utf8');
const phase3Css=await readFile(resolve(root,'phase3a.css'),'utf8');
const phase3cCss=await readFile(resolve(root,'phase3c.css'),'utf8');
const technicalCss=await readFile(resolve(root,'technical-content.css'),'utf8');
const js=await readFile(resolve(root,'app.js'),'utf8');
const errors=[];
const files=[...html.matchAll(/(?:src|href)="(assets\/[^"?#]+)"/g)].map(x=>x[1]);
for(const sheet of [css,conceptCss,phase2Css,phase3Css,phase3cCss,technicalCss])for(const match of sheet.matchAll(/url\(['"]?(assets\/[^'"\)]+)['"]?\)/g))files.push(match[1]);
const layers=JSON.parse(await readFile(resolve(root,'assets/scenes/phase3a/layers.json'),'utf8'));
for(const name of ['phone','camera','id','folder','swatch','idea']) {
 if(!layers[name]?.clip.startsWith('polygon(') || layers[name].bounds.length!==4) errors.push(`Invalid object mask: ${name}`);
 files.push(`assets/scenes/phase3a/${name}.webp`);
}
files.push('assets/scenes/phase3a/id-raised.webp','assets/scenes/phase3a/folder-raised.webp');
const peripherals=JSON.parse(await readFile(resolve(root,'assets/scenes/phase3b/layers.json'),'utf8'));
for(const name of ['pencil','pen','usb','clip-left','clip-right']) {
 const layer=peripherals[name];
 if(layer?.bounds.length!==4 || layer?.axis.length!==2 || !(layer.radius>0))errors.push(`Invalid peripheral layer: ${name}`);
 files.push(`assets/scenes/phase3b/${name}.webp`,`assets/scenes/phase3b/${name}-bed.webp`);
}
for(const file of ['phase3b.css','peripheral-interactions.js','phase3c.css','assets/certifications/comptia-security-plus.png','assets/certifications/microsoft-fundamentals.svg','assets/certifications/github-foundations.png','assets/certifications/google-cybersecurity.png','assets/certifications/microsoft-cybersecurity.png','assets/certifications/Oracle .png','assets/certifications/FNB.png','assets/certifications/ALX.png','assets/certifications/Rita africa .png','assets/fonts/OFL.txt','assets/fonts/Inter-OFL.txt'])files.push(file);
for(const file of new Set(files)){
 try {await access(resolve(root,file));}catch{errors.push(`Missing asset: ${file}`)}
}
for(const id of ['stage','box','lid','objects','rebox','overlay','modalHost','scrim','projectsToggle','homeBtn']){
 if(!html.includes(`id="${id}"`))errors.push(`Missing DOM landmark: #${id}`);
}
for(const key of Object.keys(CATEGORIES))if(!html.includes(`data-open="${key}"`))errors.push(`Missing navigation/category: ${key}`);
for(const project of PROJECTS){
 if(!CATEGORIES[project.category])errors.push(`Bad category for ${project.id}`);
 if(!project.id||!project.name||!project.description||!project.challenge||!project.solution)errors.push(`Incomplete project: ${project.id}`);
}
if(PROJECTS.some(p=>p.id==='northbound'||p.id==='frankweb'))errors.push('Duplicate or obsolete project card still present');
const academy=PROJECTS.find(p=>p.id==='frankacademy');
if(!academy||academy.link||academy.source)errors.push('Private FrankAcademy must have no public source or live URL');
for(const page of LIVE_PAGES){
 if(!page.id||!page.repo||!page.url||!page.source)errors.push(`Incomplete public page: ${page.id}`);
 if(page.verified && !page.checkedAt)errors.push(`Verified page missing check timestamp: ${page.id}`);
 if(!page.url.startsWith('https://'))errors.push(`Non-HTTPS page: ${page.id}`);
 if(!PROJECTS.some(project=>project.id===page.caseId))errors.push(`Missing case study for ${page.id}`);
 if(!page.preview)errors.push(`Missing conceptual preview entry: ${page.id}`);
 if(page.id==='nomanova' && (page.platform!=='Vercel' || page.caseId!=='nomanova')) errors.push('Nomanova Vercel integration incomplete');
 else try {await access(resolve(root,page.preview));}catch{errors.push(`Missing preview file: ${page.preview}`)}
}
if(!html.includes('assets/profile/frank-portrait.jpg'))errors.push('Missing supplied portrait from HTML');
if(!PROJECTS.find(p=>p.id==='nomanova' && p.source==='https://github.com/FRANKD-UX/Nomanova'))errors.push('Nomanova source-backed case study missing');
if(PROJECTS.length<10)errors.push('Expected at least ten case studies');
if(!js.includes('function showModal')||!(await readFile(resolve(root,'modules/scene.js'),'utf8')).includes('function closeBox'))errors.push('Missing application controllers');
if(PROFILE.certifications.completed.length!==9)errors.push('Expected the nine completed CV-listed qualifications');
if(PROFILE.certifications.studying.length!==4)errors.push('Expected four in-progress certification goals');
for(const key of ['about','experience','credentials','skills','education'])if(!(await readFile(resolve(root,'modules/profile.js'),'utf8')).includes(key))errors.push(`Missing profile view: ${key}`);
for(const file of ['assets/scenes/open-concept.webp','assets/scenes/closed-concept.webp','assets/docs/Frank-Ndlovu-CV.pdf'])try{await access(resolve(root,file))}catch{errors.push(`Missing bundled file ${file}`)}
if(html.includes('data-nudge')||js.includes("querySelectorAll('[data-nudge]')"))errors.push('Unexpected invisible desk prop hover handler');
if(!conceptCss.includes('clip-path:polygon'))errors.push('Missing precise visible-object click regions');
if(errors.length){console.error('Validation failed:\n'+errors.map(x=>' - '+x).join('\n'));process.exitCode=1;}
else console.log(`Validated ${files.length} asset references, ${Object.keys(CATEGORIES).length} categories, ${PROJECTS.length} case studies, ${LIVE_PAGES.length} public websites, nine completed certifications, four certification targets, CV, scene artwork, and no ghost desk hitboxes.`);
