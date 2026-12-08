import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
const root = resolve(process.env.STATIC_ROOT || process.cwd());
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.pdf':'application/pdf'};
const port = Number(process.env.PORT || 4173);
createServer(async (req,res)=>{
 try {
  let pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if(pathname.startsWith('/portfolio/'))pathname=pathname.slice('/portfolio'.length);
  if(pathname.endsWith('/'))pathname+='index.html';
  const full = resolve(root, '.'+ (pathname==='/'?'/index.html':pathname));
  if(full !== root && !full.startsWith(root+sep)){res.writeHead(403);res.end('Forbidden');return;}
  if(!(await stat(full)).isFile()) throw Error('Not file');
  const body=await readFile(full);res.writeHead(200,{'Content-Type': types[extname(full)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(body);
 }catch {try{res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(await readFile(resolve(root,'404.html')));}catch{res.end('Not found');}}
}).listen(port,'127.0.0.1',()=>console.log(`Frank Portfolio Box → http://localhost:${port}`));
