const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto');
const root=__dirname,port=Number(process.env.PORT||3280),host='127.0.0.1';
const dir=process.env.VICTOR_NOTES_DIR||path.join(os.homedir(),'Victor-Guestbook');
fs.mkdirSync(dir,{recursive:true});
const db=path.join(dir,'notes.json');
let notes=fs.existsSync(db)?JSON.parse(fs.readFileSync(db,'utf8')):[];
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',svg:'image/svg+xml',mp4:'video/mp4',mp3:'audio/mpeg',pdf:'application/pdf',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',woff2:'font/woff2',json:'application/json',ico:'image/x-icon',wav:'audio/wav',glb:'model/gltf-binary',txt:'text/plain; charset=utf-8'};
const main=fs.existsSync(path.join(root,'study.html'));
function store(list){
 fs.writeFileSync(db+'.new',JSON.stringify(list),'utf8');fs.renameSync(db+'.new',db);notes=list
}
async function api(req,res){
 const send=(status,body)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(body))};
 const match=(req.headers.cookie||'').match(/(?:^|; *)victor54=([a-f0-9]{48})(?:;|$)/);
 const who=match?match[1]:crypto.randomBytes(24).toString('hex');
 if(!match)res.setHeader('Set-Cookie','victor54='+who+'; Path=/api/notes; Max-Age=31536000; HttpOnly; SameSite=Strict');
 const owner=crypto.createHash('sha256').update(who).digest('hex');
 if(req.method!=='GET'){
  if(!['POST','DELETE'].includes(req.method)||req.headers.origin!=='http://'+req.headers.host||req.headers['content-type']!=='application/json')return send(403,{});
  let body='',o;req.setEncoding('utf8');
  for await(const chunk of req){body+=chunk;if(body.length>4096)return send(413,{})}
  try{o=JSON.parse(body)}catch{return send(400,{})}
  if(req.method==='DELETE'){
   if(!notes.some(n=>n.owner===owner&&n.id===o?.id))return send(403,{});
   store(notes.filter(n=>n.id!==o.id))
  }else{
   if(typeof o?.text!=='string'||!o.text.trim()||o.text.length>160||typeof o.name!=='string'||o.name.length>16||![0,1,2,3].includes(o.color))return send(400,{});
   const at=Date.now();
   if(notes.some(n=>n.owner===owner&&at-n.at<1000))return send(429,{});
   store([{owner,id:crypto.randomUUID(),at,text:o.text.trim(),name:o.name.trim()||'匿名访客',color:o.color},...notes])
  }
 }
 send(200,notes.map(({owner:author,...n})=>({...n,mine:author===owner})))
}
async function serve(req,res){
 const fail=status=>{res.writeHead(status);res.end()};
 if(![host+':'+port,'localhost:'+port].includes(req.headers.host))return fail(403);
 const url=new URL(req.url,'http://'+host);
 if(url.pathname==='/api/notes')return api(req,res);
 if(!['GET','HEAD'].includes(req.method))return fail(405);
 let rel;try{rel=decodeURIComponent(url.pathname.slice(1))||'index.html'}catch{return fail(400)}
 if(rel.split(/[\\/]/).some(s=>s.startsWith('.'))||/[:\\\x00]/.test(rel))return fail(403);
 const file=path.resolve(root,rel),ext=path.extname(file).slice(1).toLowerCase();
 if(!file.startsWith(root+path.sep)||!Object.hasOwn(types,ext)||!fs.existsSync(file)||!fs.statSync(file).isFile())return fail(404);
 res.setHeader('Content-Type',types[ext]);res.setHeader('X-Content-Type-Options','nosniff');
 if(rel==='study.html'||rel==='index.html'&&!main){
  res.setHeader('Cache-Control','no-store');
  return res.end(fs.readFileSync(file,'utf8').replace('</head>','<meta name="victor-board" content="shared"></head>'))
 }
 const size=fs.statSync(file).size;
 let start=0,end=size-1;
 const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'');
 if(range){
  start=Number(range[1]);if(range[2])end=Math.min(end,Number(range[2]));
  if(start>end||start>=size)return fail(416);
  res.statusCode=206;res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size)
 }
 res.setHeader('Content-Length',end-start+1);res.setHeader('Accept-Ranges','bytes');
 if(req.method==='HEAD'||!size)return res.end();
 const stream=fs.createReadStream(file,{start,end});res.on('close',()=>stream.destroy());stream.on('error',()=>res.destroy());stream.pipe(res)
}
const server=http.createServer((req,res)=>serve(req,res).catch(()=>{if(!res.headersSent)res.writeHead(500);res.end()}));
server.listen(port,host,()=>console.log('http://'+host+':'+port+'/'+(main?'#works':'')));

