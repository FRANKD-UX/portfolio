import {writeFile} from 'node:fs/promises';
import {EVOLUTION_PROJECTS} from '../evolution-data.js';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const maps={
 'azure-foundry-lab':[['Developer','Local Ubuntu client','Local specialists','Azure model inference','Governance / spend'],['Authorized repository','OpenCode orchestration','Architecture · Security · QA','HTTPS / managed model','Rate limits · review · budgets']],
 'ai-cloud-automation':[['Read-only discovery','Review desired state','Controlled changes','Build and delivery','Verify / rollback'],['Provider APIs / DNS / CI','Human review boundary','Scoped operations','Static export / Pages','HTTP / asset evidence']],
 'light-house':[['React Custom UI','Forge Bridge','Status resolver','Monitoring intake','Incidents / SLA'],['Implemented shell','Implemented invocation','Implemented metadata / logs','PLANNED: Zabbix / tenant checks','PLANNED: SQL/KVS / JSM']],
 'sheai-global-academy':[['Typed content','React frontend','Local interactions','Static prerender','Public deployment'],['Books / paths / availability','Routes / responsive UI','Search / deterministic guide','Build / asset checks','Pages / browser']],
};
for(const p of EVOLUTION_PROJECTS){
 const [names,sub]=maps[p.id];
 const title=esc(p.name);let nodes='';
 for(let i=0;i<5;i++){
 const x=i<3?50+i*315:205+(i-3)*400,y=i<3?160:370,planned=p.id==='light-house'&&i>2;
 nodes+=`<rect x="${x}" y="${y}" width="270" height="100" rx="9" fill="#242329" stroke="${planned?'#ada5a0':'#ee9864'}" ${planned?'stroke-dasharray="8 6"':''}/><text x="${x+16}" y="${y+35}" fill="#fff" font-size="20">${esc(names[i])}</text><text x="${x+16}" y="${y+67}" fill="#c6c0bb" font-size="13">${esc(sub[i])}</text>`;
 }
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="600" viewBox="0 0 1000 600" role="img" aria-labelledby="title desc"><title id="title">${title} architecture</title><desc id="desc">${esc(p.diagramCaption)} ${esc(names.join(' to '))}</desc><rect width="1000" height="600" fill="#17161c"/><g font-family="Arial,sans-serif"><text x="50" y="64" fill="#fff" font-size="30">${title}</text><text x="50" y="100" fill="#c6c0bb" font-size="16">${esc(p.lifecycle)} · logical boundaries / evidence limits apply</text><g stroke="#ee9864" stroke-width="2" fill="none"><path d="M320 210H365M635 210H680M815 260V310H340V370" ${p.id==='light-house'?'stroke-dasharray="8 6"':''}/><path d="M475 420H605" ${p.id==='light-house'?'stroke-dasharray="8 6"':''}/></g>${nodes}<text x="50" y="540" fill="#c6c0bb" font-size="16">Solid: implemented boundary / documented experiment. Dashed: planned functionality.</text><text x="50" y="570" fill="#c6c0bb" font-size="14">${p.id==='azure-foundry-lab'?'Agents execute locally; inference executes on Azure. Configured capacity is not throughput.':p.id==='light-house'?'Status-only foundation. No operational incident engine or connected monitoring is represented.':'Source evidence and current deployed behaviour are separate validation scopes.'}</text></g></svg>`;
 await writeFile(p.diagram,svg);
 await writeFile(p.thumbnail,`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="230" viewBox="0 0 600 230" role="img" aria-labelledby="title desc"><title id="title">${title}</title><desc id="desc">${esc(p.description)}</desc><rect width="600" height="230" fill="#242329"/><path d="M30 40H570" stroke="#ee9864" stroke-width="3"/><text x="30" y="90" fill="#fff" font-family="Arial,sans-serif" font-size="26">${title}</text><text x="30" y="130" fill="#ee9864" font-family="Arial,sans-serif" font-size="18">${esc(p.lifecycle)}</text><text x="30" y="180" fill="#ccc" font-family="Arial,sans-serif" font-size="16">${esc(names.slice(0,3).join(' → '))}</text></svg>`);
}
