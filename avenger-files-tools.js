/* Avenger Files — Tools workspace. Everything below lives INSIDE Avenger Files (there are no separate apps for it).
   Disk usage   : Filelight-style rings + WizTree-style tree, treemap, largest files, file types
   Duplicates   : same-size groups, content check, keep newest/oldest, trash
   Sweeper      : KDE Sweeper-style categories, preview, clean up, schedule
   Transfer     : FileZilla-style quickconnect, Site Manager, local/remote panes, queue, message log
   Hashes       : HashOMatic-style multi-file, many algorithms, compare, verify checksum files, export
   Assistant    : KaiChat-style chats with folder / selection / scan context
   Files stay in the browser: nothing is uploaded anywhere. */
(()=>{
const E=(t,a,c)=>el(t,a,c);
const css=`
.ft{position:relative;flex:1;min-width:0;display:flex;color:var(--fg);font:12.5px system-ui;border-top:1px solid var(--line)}
.ft *{box-sizing:border-box}
.ft .rail{width:158px;flex:none;border-right:1px solid var(--line);padding:8px 6px;display:flex;flex-direction:column;gap:2px;background:rgba(var(--ovc),.03)}
.ft .rail h5{margin:2px 8px 8px;font-size:10px;letter-spacing:1px;text-transform:uppercase;color:var(--dim);font-weight:600}
.ft .rail .ri{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:8px;cursor:pointer;white-space:nowrap}
.ft .rail .ri:hover{background:rgba(var(--ovc),.08)}.ft .rail .ri.on{background:var(--accent);color:var(--onacc,#001)}
.ft .rail .ri b{width:18px;text-align:center;font-weight:400}
.ft .rail .sp2{flex:1}
.ft .main{flex:1;min-width:0;display:flex;flex-direction:column}
.ft .bar{display:flex;align-items:center;gap:6px;padding:7px 10px;border-bottom:1px solid var(--line);flex-wrap:wrap;flex:none}
.ft .foot,.ft .log{flex:none}
.ft .body{flex:1;min-height:0;display:flex;flex-direction:column;position:relative}
.ft .foot{padding:6px 10px;border-top:1px solid var(--line);color:var(--dim);display:flex;gap:10px;align-items:center;min-height:30px;flex-wrap:wrap}
.ft button,.ft select,.ft input[type=text],.ft input[type=password],.ft input[type=search],.ft input:not([type]),.ft input[type=number],.ft textarea{background:rgba(var(--ovc),.08);color:var(--fg);border:1px solid var(--line);border-radius:6px;padding:4px 9px;font:inherit;outline:0}
.ft button{cursor:pointer}.ft button:hover{border-color:var(--accent)}.ft button.p{background:var(--accent);color:var(--onacc,#001);border-color:transparent;font-weight:600}
.ft button.on{background:rgba(var(--ovc),.2);border-color:var(--accent)}.ft button[disabled]{opacity:.4;cursor:default}
.ft input:focus,.ft textarea:focus,.ft select:focus{border-color:var(--accent)}
.ft .tbl{flex:1;min-height:0;overflow:auto}
.ft .tr{display:grid;align-items:center;gap:8px;padding:0 10px;height:25px;border-bottom:1px solid rgba(var(--ovc),.05);white-space:nowrap;cursor:default}
.ft .tr:hover{background:rgba(var(--ovc),.07)}.ft .tr.sel{background:color-mix(in srgb,var(--accent) 28%,transparent)}
.ft .th{position:sticky;top:0;background:var(--pop,#0b1620);z-index:2;color:var(--dim);font-size:11px;border-bottom:1px solid var(--line);cursor:pointer;user-select:none}
.ft .tr>span{overflow:hidden;text-overflow:ellipsis}.ft .r{text-align:right}
.ft .pb{position:relative;height:13px;border-radius:3px;background:rgba(var(--ovc),.1);overflow:hidden}.ft .pb i{position:absolute;left:0;top:0;bottom:0;border-radius:3px}
.ft .pb u{position:absolute;inset:0;text-decoration:none;font-size:10px;line-height:13px;text-align:center;color:#fff;text-shadow:0 0 3px #000}
.ft .dot{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.ft canvas{display:block;width:100%;height:100%}
.ft .card{background:rgba(var(--ovc),.06);border:1px solid var(--line);border-radius:9px;padding:8px 10px;margin:5px 0}
.ft .mono{font-family:ui-monospace,Consolas,monospace}
.ft .pad{padding:10px;overflow:auto;flex:1;min-height:0}
.ft .muted{color:var(--dim)}.ft .acc{color:var(--accent)}
.ft .ok{color:#3ddc97}.ft .bad{color:#ff6b6b}.ft .warn{color:#ffb86b}
.ft .seg{display:inline-flex;border:1px solid var(--line);border-radius:7px;overflow:hidden}.ft .seg button{border:0;border-radius:0;border-right:1px solid var(--line)}.ft .seg button:last-child{border-right:0}
.ft .log{height:84px;flex:none;overflow:auto;background:#0f151b;color:#9fb0bf;font:11px/1.45 ui-monospace,Consolas,monospace;padding:4px 8px;border-bottom:1px solid var(--line)}
.ft .log .c{color:#6cb6ff}.ft .log .s{color:#9fb0bf}.ft .log .r{color:#3ddc97}.ft .log .e{color:#ff6b6b}.ft .log .muted{color:#6b7c8a}
.ft .two{flex:1;min-height:0;display:flex}.ft .two>div{flex:1;min-width:0;display:flex;flex-direction:column;border-left:1px solid var(--line)}.ft .two>div:first-child{border-left:0}
.ft .mdl{position:absolute;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:5}.ft .mdl>div{background:var(--pop,#0b1620);border:1px solid var(--line);border-radius:12px;padding:14px;box-shadow:0 10px 40px #000a;max-height:92%;overflow:auto}
.ft .msg{margin:8px 0;padding:9px 12px;border-radius:12px;white-space:pre-wrap;max-width:88%;line-height:1.45;word-break:break-word}
.ft .msg.u{background:var(--accent);color:var(--onacc,#001);margin-left:auto;border-bottom-right-radius:3px}.ft .msg.a{background:rgba(var(--ovc),.09);border-bottom-left-radius:3px}
.ft .msg pre{background:rgba(0,0,0,.4);padding:8px;border-radius:7px;overflow:auto;margin:6px 0;position:relative;white-space:pre}.ft .msg code{font-family:ui-monospace,Consolas,monospace;background:rgba(0,0,0,.25);padding:0 4px;border-radius:4px}.ft .msg pre code{background:none;padding:0}
.ft .chip{display:inline-flex;gap:5px;align-items:center;border:1px solid var(--line);border-radius:14px;padding:2px 9px;cursor:pointer;user-select:none}.ft .chip.on{background:color-mix(in srgb,var(--accent) 30%,transparent);border-color:var(--accent)}
.ft .drop{outline:2px dashed var(--accent);outline-offset:-6px}
`;
/* the workspace renders inside a shadow root so the desktop CSS and this CSS never affect each other */

/* ---------- helpers ---------- */
const GB=1073741824;
const hu=b=>b>=1099511627776?(b/1099511627776).toFixed(2)+' TB':b>=GB?(b/GB).toFixed(2)+' GB':b>=1048576?(b/1048576).toFixed(1)+' MB':b>=1024?(b/1024).toFixed(1)+' KB':Math.round(b)+' B';
const num=n=>n.toLocaleString();
const pad=n=>String(n).padStart(2,'0');
const dstr=ms=>{if(!ms)return'';const d=new Date(ms);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+' '+pad(d.getHours())+':'+pad(d.getMinutes())};
const ST={get:(k,d)=>{try{const v=localStorage.getItem('ft.'+k);return v===null?d:JSON.parse(v)}catch{return d}},set:(k,v)=>{try{localStorage.setItem('ft.'+k,JSON.stringify(v))}catch{}}};
const btn=(t,f,c,x)=>E('button',{class:c||'',onclick:f,title:x||null},t);
const CATS={video:['mp4','mkv','avi','mov','webm','wmv','m4v'],audio:['mp3','flac','wav','ogg','m4a','aac','opus'],image:['jpg','jpeg','png','gif','webp','bmp','svg','cr2','raw','heic','tif','tiff'],archive:['zip','tar','gz','xz','7z','rar','zst','bz2','tgz'],doc:['pdf','doc','docx','xls','xlsx','ppt','pptx','txt','md','odt','csv','epub'],code:['js','ts','py','c','cpp','h','rs','go','java','sh','json','html','css','qml','yml','toml'],app:['exe','dll','so','bin','appimage','msi','deb','a','o'],disc:['iso','img','qcow2','vdi','vmdk'],game:['pak','bsp','vpk','pck','sav','wad','dat']};
const CATCOL={video:'#e5484d',audio:'#f5a524',image:'#46a758',archive:'#8e4ec6',doc:'#3e63dd',code:'#12a594',app:'#e93d82',disc:'#ffb224',game:'#00a2c7',other:'#7d8590',folder:'#4b6a86'};
const CATLOOK={};for(const k in CATS)CATS[k].forEach(x=>CATLOOK[x]=k);
const catOf=x=>CATLOOK[(x||'').toLowerCase()]||'other';
const hue=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%360;return h};
/* the theme's popup colour is translucent; the workspace needs a solid one so Files does not show through */
const solidBg=()=>{const v=getComputedStyle(document.documentElement).getPropertyValue('--pop').trim();const m=v.match(/[\d.]+/g);if(m&&m.length>=3){const l=document.documentElement.classList.contains('light')||(0.299*m[0]+0.587*m[1]+0.114*m[2])>140;return 'rgb('+m[0]+','+m[1]+','+m[2]+')'}return '#0b1620'};
let seed=1234567;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const R=(a,b)=>a+rnd()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1));

/* ---------- scan tree ---------- */
const dir=(n,k)=>({n,k:k||[],s:0});
const file=(n,s,x,m)=>({n,f:1,s:Math.round(s),x:(x||n.split('.').pop()).toLowerCase(),m:m||Date.now()-R(0,5e10)});
function fin(n,p){n.p=p||null;if(n.f){n.c=1;n.d=0;return n}n.s=0;n.c=0;n.d=0;for(const k of n.k){fin(k,n);n.s+=k.s;n.c+=k.c;n.d+=k.f?0:1+k.d}n.k.sort((a,b)=>b.s-a.s);return n}
function pathOf(n,sep='/'){const a=[];for(let x=n;x;x=x.p)a.unshift(x.n);return a.join(sep).replace(/\/\//g,'/')}
function walk(n,fn){if(n.f)fn(n);else n.k.forEach(k=>walk(k,fn))}
function fromVirtual(vn,name,vpath){const n=vn.t==='f'?file(name,vn.s*1024,vn.ext,new Date(vn.m||Date.now()).getTime()):dir(name,Object.entries(vn.c||{}).map(([k,x])=>fromVirtual(x,k,[...vpath,k])));n.v=vpath;return n}
function fromFiles(fs){const root=dir('');const idx=new Map([['',root]]);for(const f of fs){const parts=(f.webkitRelativePath||f.name).split('/');let cur=root,pa='';for(let i=0;i<parts.length-1;i++){pa+='/'+parts[i];let d=idx.get(pa);if(!d){d=dir(parts[i]);idx.set(pa,d);cur.k.push(d)}cur=d}const fl=file(parts[parts.length-1],f.size,null,f.lastModified);fl.file=f;cur.k.push(fl)}
 const top=root.k.length===1&&!root.k[0].f?root.k[0]:root;return fin(top)}
function demoDrive(){seed=20261207;const D=[];
 const games=['Cyber Drift','Hollow Peaks','Starfall Arena','Pixel Quest','Ironclad','Neon Racer','Mushroom Kingdom Online'].map(g=>dir(g,[dir('data',[file('pak0.pak',R(2,16)*GB),file('pak1.pak',R(.5,6)*GB),file('textures.pck',R(1,4)*GB),file('audio.dat',R(.3,1.4)*GB)]),dir('bin',[file('game.exe',R(30,90)*1048576),file('engine.dll',R(8,40)*1048576),file('physics.dll',R(2,9)*1048576)]),file('shaders.cache',R(80,600)*1048576),file('intro.mp4',R(60,240)*1048576)]));
 const dupe=[['Wedding_final.mkv',R(3,5)*GB],['avenger-desktop-2026.iso',R(2.2,2.9)*GB],['IMG_0420.cr2',R(28,36)*1048576],['backup-2026-11.tar.zst',R(5,9)*GB],['holiday-reel.mp4',R(300,700)*1048576]];
 const vids=dir('Videos',[...Array.from({length:7},(_,i)=>file('Recording 2026-'+pad(i+3)+'-'+pad(RI(1,28))+'.mkv',R(1.2,6.4)*GB)),...Array.from({length:12},(_,i)=>file('clip_'+pad(i+1)+'.mp4',R(80,900)*1048576)),file(dupe[0][0],dupe[0][1]),file(dupe[4][0],dupe[4][1])]);
 const pics=dir('Pictures',[dir('2025 Trip',Array.from({length:70},(_,i)=>file('IMG_'+String(4000+i)+'.jpg',R(2.8,9.5)*1048576))),dir('RAW',[...Array.from({length:26},(_,i)=>file('IMG_'+String(410+i).padStart(4,'0')+'.cr2',R(26,38)*1048576)),file(dupe[2][0],dupe[2][1])]),dir('Wallpapers',Array.from({length:18},(_,i)=>file('wall'+(i+1)+'.png',R(1.5,14)*1048576)))]);
 const music=dir('Music',['Neon Skyline','Mountain Songs','Late Arcade','Quiet Garden','Synthwave Vol.2','Road Trip'].map(a=>dir(a,Array.from({length:RI(9,14)},(_,i)=>file(pad(i+1)+' - Track.flac',R(22,48)*1048576)))));
 const docs=dir('Documents',[dir('Work',Array.from({length:40},(_,i)=>file('report_'+(i+1)+'.pdf',R(.1,6)*1048576))),dir('Spreadsheets',Array.from({length:18},(_,i)=>file('budget_'+(i+1)+'.xlsx',R(20,900)*1024))),dir('Notes',Array.from({length:60},(_,i)=>file('note_'+(i+1)+'.md',R(1,40)*1024)))]);
 const dl=dir('Downloads',[file(dupe[1][0],dupe[1][1]),file('archlinux-2026.12.01-x86_64.iso',R(1.1,1.5)*GB),file('ubuntu-26.04.iso',R(5,6)*GB),file('Setup_Installer.exe',R(60,300)*1048576),file('datasets.zip',R(.5,3)*GB),...Array.from({length:30},(_,i)=>file('download ('+(i+1)+').pdf',R(.1,9)*1048576)),file(dupe[3][0],dupe[3][1])]);
 const bak=dir('Backups',[file(dupe[3][0],dupe[3][1]),file(dupe[1][0],dupe[1][1]),file(dupe[2][0],dupe[2][1]),file('weekly-2026-12-01.tar.zst',R(3,8)*GB),file(dupe[0][0],dupe[0][1])]);
 const cache=dir('.cache',[dir('thumbnails',Array.from({length:240},(_,i)=>file('t'+i+'.png',R(8,160)*1024))),dir('mesa_shader_cache',Array.from({length:60},(_,i)=>file('s'+i+'.bin',R(2,30)*1048576))),dir('pip',Array.from({length:30},(_,i)=>file('wheel'+i+'.whl',R(.4,60)*1048576))),dir('npm',Array.from({length:90},(_,i)=>file('pkg'+i+'.tgz',R(.1,22)*1048576)))]);
 const home=dir('spitfire',[vids,pics,music,docs,dl,bak,dir('Games',games),cache,dir('repos',[dir('avenger-desktop',[dir('build',Array.from({length:50},(_,i)=>file('obj'+i+'.o',R(.2,18)*1048576))),dir('src',Array.from({length:60},(_,i)=>file('mod'+i+'.cpp',R(2,90)*1024)))]),dir('node_modules',Array.from({length:300},(_,i)=>file('m'+i+'.js',R(2,900)*1024)))])]);
 const sys=[dir('usr',[dir('lib',Array.from({length:120},(_,i)=>file('lib'+i+'.so',R(.2,60)*1048576))),dir('share',[dir('fonts',Array.from({length:60},(_,i)=>file('font'+i+'.ttf',R(.1,9)*1048576))),dir('icons',Array.from({length:200},(_,i)=>file('i'+i+'.svg',R(1,60)*1024))),dir('locale',Array.from({length:50},(_,i)=>file('l'+i+'.mo',R(40,900)*1024)))]),dir('bin',Array.from({length:150},(_,i)=>file('tool'+i,R(.02,12)*1048576,'bin')))]),
  dir('var',[dir('log',[file('journal.log',R(1,2)*GB),...Array.from({length:12},(_,i)=>file('app'+i+'.log',R(1,200)*1048576))]),dir('cache',[dir('pacman',Array.from({length:110},(_,i)=>file('pkg'+i+'-1.0-x86_64.pkg.tar.zst',R(2,320)*1048576,'zst')))]),dir('lib',[dir('docker',Array.from({length:40},(_,i)=>file('layer'+i+'.tar',R(.1,1.4)*GB)))])]),
  dir('opt',[dir('avenger',Array.from({length:30},(_,i)=>file('mod'+i+'.so',R(1,80)*1048576)))]),dir('etc',Array.from({length:120},(_,i)=>file('conf'+i+'.conf',R(1,40)*1024)))];
 return fin(dir('/',[dir('home',[home]),...sys]))}

/* ---------- squarified treemap ---------- */
function squarify(nodes,x,y,w,h,cb){const items=nodes.filter(n=>n.s>0);const total=items.reduce((a,n)=>a+n.s,0);if(!total||w<1||h<1)return;let rest=items.slice(),scale=w*h/total;
 while(rest.length){const short=Math.min(w,h);let row=[],sum=0,worst=Infinity;const worstOf=(r,sm)=>{const a=sm*scale;let mx=0,mn=Infinity;r.forEach(n=>{const v=n.s*scale;mx=Math.max(mx,v);mn=Math.min(mn,v)});return Math.max(short*short*mx/(a*a),a*a/(short*short*mn))};
  while(rest.length){const n=rest[0],nw=worstOf([...row,n],sum+n.s);if(row.length&&nw>worst)break;row.push(n);sum+=n.s;worst=nw;rest.shift()}
  const th=sum*scale/short;let off=0;
  if(w>=h){row.forEach(n=>{const hh=n.s*scale/th;cb(n,x,y+off,th,hh);off+=hh});x+=th;w-=th}else{row.forEach(n=>{const ww=n.s*scale/th;cb(n,x+off,y,ww,th);off+=ww});y+=th;h-=th}
  const rem=rest.reduce((a,n)=>a+n.s,0);scale=rem&&w>0&&h>0?w*h/rem:0}}

/* ================= BUILD ================= */
const SECTIONS=[['disk','◔','Disk usage'],['dupes','⧉','Duplicates'],['sweep','🧹','Sweeper'],['xfer','⇅','Transfer'],['hash','#','Hashes'],['ai','✦','Assistant']];
const ALIAS={Usage:'disk','Disk usage':'disk',Duplicates:'dupes',Sweeper:'sweep',Remote:'xfer',Transfer:'xfer',Checksums:'hash',Hashes:'hash',Assistant:'ai'};
const SESSION={disk:null,chat:null};   // survives closing/reopening the workspace within this page

function build(ctx,initial){
 const root=E('div',{class:'ft',style:'background:'+solidBg()}),main=E('div',{class:'main'}),rail=E('div',{class:'rail'});
 root.addEventListener('keydown',e=>e.stopPropagation());
 const host=document.createElement('div');host.style.cssText='position:absolute;left:0;right:0;top:86px;bottom:28px;display:flex;z-index:30';const sh=host.attachShadow({mode:'open'});const sty=document.createElement('style');sty.textContent=css;sh.append(sty,root);
 let cur=ALIAS[initial]||ALIAS[(ctx.O&&ctx.O.toolsTab)||'']||'disk';
 const show=id=>{cur=id;if(ctx.O)ctx.O.toolsTab=SECTIONS.find(s=>s[0]===id)[2];[...rail.querySelectorAll('.ri')].forEach(r=>r.classList.toggle('on',r.dataset.id===id));main.innerHTML='';main.append(({disk:secDisk,dupes:secDupes,sweep:secSweep,xfer:secXfer,hash:secHash,ai:secAI})[id](ctx,show))};
 rail.append(E('h5',{},'Avenger Files tools'),...SECTIONS.map(([id,g,n])=>E('div',{class:'ri','data-id':id,onclick:()=>show(id)},[E('b',{},g),n])),E('div',{class:'sp2'}),btn('✕ Close',ctx.close));
 root.append(rail,main);show(cur);host.__show=show;return host}

/* ================= DISK ================= */
function getDisk(ctx){if(!SESSION.disk)SESSION.disk={src:'demo',root:null,cur:null,view:'rings',sel:null,exp:new Set(),q:'',cat:'',real:null,t:0};return SESSION.disk}
function secDisk(ctx){
 const D=getDisk(ctx);const w=E('div',{style:'display:flex;flex-direction:column;flex:1;min-height:0'}),bar=E('div',{class:'bar'}),body=E('div',{class:'body'}),foot=E('div',{class:'foot'});
 const setRoot=r=>{D.root=r;D.cur=r;D.sel=null;D.exp=new Set([r]);D.t=Date.now()};
 const load=src=>{D.src=src;const t0=performance.now();
  if(src==='demo')setRoot(demoDrive());
  else if(src==='home'){setRoot(demoDrive());const h=(D.root.k||[]).find(c=>!c.f&&/home|user/i.test(c.n||''));if(h)D.cur=h}
  else if(src==='here'){const pane=ctx.pane(),dn=ctx.dirNode(pane);if(!dn){ctx.toast('Open a folder first');return}setRoot(fin(fromVirtual(dn,pane.path[pane.path.length-1]||'Folder',[...pane.path])))}
  D.ms=Math.round(performance.now()-t0)};
 const pickReal=()=>{const i=E('input',{type:'file',webkitdirectory:true,multiple:true,style:'display:none'});i.onchange=()=>{const fs=[...i.files];if(!fs.length)return;D.src='real';D.real=fs;const t0=performance.now();setRoot(fromFiles(fs));D.ms=Math.round(performance.now()-t0);draw()};document.body.append(i);i.click();setTimeout(()=>i.remove(),60000)};
 if(!D.root)load('demo');
 const sel=n=>{D.sel=n;info();body.querySelectorAll('.tr.sel').forEach(r=>r.classList.remove('sel'));const r=body.querySelector('[data-id="'+(n&&n.__id)+'"]');r&&r.classList.add('sel')};
 let uid=0;const idOf=n=>n.__id||(n.__id=++uid);
 const info=()=>{foot.innerHTML='';const n=D.sel||D.cur;if(!n)return;const per=D.root&&D.root.s?n.s/D.root.s*100:0;
  foot.append(E('b',{class:'acc'},pathOf(n)||'/'),E('span',{},hu(n.s)+' ('+per.toFixed(1)+'% of scan)'),n.f?E('span',{class:'muted'},(CATS[catOf(n.x)]?catOf(n.x):'file')+' · '+dstr(n.m)):E('span',{class:'muted'},num(n.c)+' files · '+num(n.d)+' folders'),E('span',{style:'flex:1'}),
   ...(n.v?[btn('Open in Files',()=>{const pa=n.f?n.v.slice(0,-1):n.v;ctx.go(pa);ctx.close()}),btn('Move to Trash',()=>trashNode(n))]:[]),btn('Copy path',()=>{navigator.clipboard&&navigator.clipboard.writeText(pathOf(n));ctx.toast('Path copied')}),...(D.src==='demo'&&!n.v&&n!==D.root?[btn('Delete (demo)',()=>trashNode(n))]:[]),...(!n.f&&n!==D.cur?[btn('Focus here',()=>{D.cur=n;draw()},'p')]:[]))};
 const trashNode=n=>{if(n===D.root)return;if(n.v)ctx.trashPath(n.v);const p=n.p;p.k=p.k.filter(x=>x!==n);fin(D.root);D.sel=null;if(!D.cur||!inTree(D.cur))D.cur=D.root;ctx.toast((n.v?'Moved to Trash: ':'Removed from the demo drive: ')+n.n);draw()};
 const inTree=n=>{for(let x=n;x;x=x.p)if(x===D.root)return true;return false};
 const crumbs=()=>{const a=[];for(let x=D.cur;x;x=x.p)a.unshift(x);return E('div',{style:'display:flex;gap:2px;align-items:center;flex-wrap:wrap'},a.flatMap((n,i)=>[i?E('span',{class:'muted'},'›'):'',E('span',{style:'cursor:pointer;padding:1px 5px;border-radius:5px;'+(n===D.cur?'font-weight:700':''),onclick:()=>{D.cur=n;draw()}},n.n||(D.src==='demo'?'Demo drive /':'/'))]))};
 /* --- Filelight rings --- */
 const rings=()=>{const wrap=E('div',{style:'flex:1;min-height:0;position:relative'}),cv=E('canvas'),tip=E('div',{style:'position:absolute;pointer-events:none;background:rgba(0,0,0,.82);color:#fff;border-radius:7px;padding:5px 9px;font-size:12px;display:none;z-index:3;white-space:nowrap'});wrap.append(cv,tip);let segs=[],geo={};
  const MAXD=6;
  const calc=()=>{segs=[];const r=D.cur;if(!r||!r.s)return;const rec=(n,a0,a1,d,h0)=>{if(d>MAXD)return;let a=a0;n.k.forEach((c,i)=>{const sw=(c.s/n.s)*(a1-a0);if(sw<.012)return;const hh=((a+sw/2+Math.PI/2)/(Math.PI*2)*340+8)%360;segs.push({n:c,a0:a,a1:a+sw,d,h:hh});if(!c.f&&c.k.length)rec(c,a,a+sw,d+1,hh);a+=sw})};rec(r,-Math.PI/2,Math.PI*1.5,1,0)};
  const paint=()=>{const dpr=devicePixelRatio||1,W=cv.width=wrap.clientWidth*dpr,H=cv.height=wrap.clientHeight*dpr,g=cv.getContext('2d');g.scale(dpr,dpr);const w2=W/dpr,h2=H/dpr;if(w2<120||h2<120)return;const cx=w2/2,cy=h2/2,Rm=Math.min(w2,h2)/2-6,r0=Rm*.2,rw=(Rm-r0)/MAXD;geo={cx,cy,r0,rw,Rm};calc();
   segs.forEach(s=>{const ri=r0+(s.d-1)*rw,ro=ri+rw-1.5;g.beginPath();g.arc(cx,cy,ro,s.a0,s.a1);g.arc(cx,cy,ri,s.a1,s.a0,true);g.closePath();const light=s.n.f?66-s.d*3:56-s.d*2.5;g.fillStyle=`hsl(${s.h},${s.n.f?48:68}%,${light}%)`;g.fill();g.lineWidth=.8;g.strokeStyle='rgba(0,0,0,.35)';g.stroke();if(D.sel===s.n){g.lineWidth=3;g.strokeStyle='#fff';g.stroke()}
    if(ro-ri>14&&(s.a1-s.a0)*(ri+rw/2)>34){g.save();g.beginPath();g.arc(cx,cy,ro,s.a0,s.a1);g.arc(cx,cy,ri,s.a1,s.a0,true);g.clip();const am=(s.a0+s.a1)/2;g.translate(cx+Math.cos(am)*(ri+rw/2),cy+Math.sin(am)*(ri+rw/2));let rot=am;if(Math.cos(am)<0)rot+=Math.PI;g.rotate(s.d===1&&false?0:rot);g.fillStyle='#fff';g.shadowColor='#000';g.shadowBlur=3;g.font='11px system-ui';g.textAlign='center';g.textBaseline='middle';const lab=s.n.n,mx=Math.min(rw*(s.d===1?1.5:1.1)*2.4,(s.a1-s.a0)*(ri+rw/2)*1.1);g.fillText(lab.length*5.6>mx?lab.slice(0,Math.max(2,Math.floor(mx/5.6)-1))+'…':lab,0,0);g.restore()}});
   g.beginPath();g.arc(cx,cy,r0-3,0,Math.PI*2);g.fillStyle=solidBg();g.fill();g.lineWidth=2;g.strokeStyle='rgba(255,255,255,.25)';g.stroke();
   g.fillStyle=getComputedStyle(wrap).color;g.textAlign='center';g.textBaseline='middle';g.font='600 13px system-ui';const nm=D.cur.n||'/';g.fillText(nm.length>14?nm.slice(0,13)+'…':nm,cx,cy-9);g.font='12px system-ui';g.fillText(hu(D.cur.s),cx,cy+8);g.font='10px system-ui';g.globalAlpha=.6;g.fillText(D.cur.p?'click to go up':'',cx,cy+24);g.globalAlpha=1};
  const hit=e=>{const x=e.offsetX-geo.cx,y=e.offsetY-geo.cy,r=Math.hypot(x,y);if(r<geo.r0)return{c:1};if(r>geo.Rm)return null;const d=Math.floor((r-geo.r0)/geo.rw)+1;let a=Math.atan2(y,x);if(a<-Math.PI/2)a+=Math.PI*2;return{s:segs.find(s=>s.d===d&&a>=s.a0&&a<s.a1)}};
  cv.onmousemove=e=>{const h=hit(e);if(h&&h.s){const n=h.s.n;tip.style.display='block';tip.textContent=n.n+' — '+hu(n.s)+' ('+(n.s/D.cur.s*100).toFixed(1)+'%)'+(n.f?'':' · '+num(n.c)+' files');tip.style.left=Math.min(e.offsetX+14,wrap.clientWidth-tip.offsetWidth-4)+'px';tip.style.top=(e.offsetY+14)+'px';cv.style.cursor='pointer'}else{tip.style.display='none';cv.style.cursor=h&&h.c&&D.cur.p?'pointer':'default'}};
  cv.onmouseleave=()=>tip.style.display='none';
  cv.onclick=e=>{const h=hit(e);if(!h)return;if(h.c){if(D.cur.p){D.cur=D.cur.p;draw()}return}if(h.s){const n=h.s.n;if(n.f||!n.k.length){D.sel=n;paint();info()}else{D.cur=n;D.sel=null;draw()}}};
  cv.oncontextmenu=e=>{e.preventDefault();const h=hit(e);if(h&&h.s){D.sel=h.s.n;paint();info()}};
  new ResizeObserver(paint).observe(wrap);setTimeout(paint,0);return wrap};
 /* --- WizTree-style tree --- */
 const COLS='minmax(180px,1fr) 150px 90px 74px 74px 124px';
 const tree=()=>{const t=E('div',{class:'tbl'});t.append(E('div',{class:'tr th',style:'grid-template-columns:'+COLS},['Name','% of parent','Size','Files','Folders','Modified'].map((h,i)=>E('span',{class:i>1&&i<5?'r':''},h))));
  const rows=[];const add=(n,dp)=>{rows.push([n,dp]);if(!n.f&&D.exp.has(n))n.k.slice(0,400).forEach(c=>add(c,dp+1))};add(D.cur,0);
  rows.forEach(([n,dp])=>{const per=n.p?n.s/(n.p.s||1)*100:100;const catc=n.f?CATCOL[catOf(n.x)]:CATCOL.folder;
   t.append(E('div',{class:'tr'+(D.sel===n?' sel':''),'data-id':idOf(n),style:'grid-template-columns:'+COLS,onclick:()=>{sel(n)},ondblclick:()=>{if(!n.f){D.exp.has(n)?D.exp.delete(n):D.exp.add(n);draw()}}},[
    E('span',{style:'padding-left:'+(dp*16)+'px'},[E('span',{style:'display:inline-block;width:14px;cursor:pointer;color:var(--dim)',onclick:ev=>{ev.stopPropagation();if(!n.f){D.exp.has(n)?D.exp.delete(n):D.exp.add(n);draw()}}},n.f?'':(D.exp.has(n)?'▾':'▸')),E('span',{class:'dot',style:'background:'+catc}),n.n||'/']),
    E('span',{},E('div',{class:'pb'},[E('i',{style:'width:'+per+'%;background:'+catc+'aa'}),E('u',{},per.toFixed(per<10?1:0)+'%')])),E('span',{class:'r'},hu(n.s)),E('span',{class:'r'},n.f?'':num(n.c)),E('span',{class:'r'},n.f?'':num(n.d)),E('span',{class:'muted'},dstr(n.m))]))});
  if(D.cur.k.length>400&&!rows.length)t.append(E('div',{class:'pad muted'},'Large folder'));return t};
 /* --- treemap --- */
 const map=()=>{const wrap=E('div',{style:'flex:1;min-height:0;position:relative'}),cv=E('canvas'),tip=E('div',{style:'position:absolute;pointer-events:none;background:rgba(0,0,0,.85);color:#fff;border-radius:7px;padding:5px 9px;font-size:12px;display:none;z-index:3;white-space:nowrap'});wrap.append(cv,tip);let rects=[];
  const paint=()=>{const dpr=devicePixelRatio||1,W=cv.width=wrap.clientWidth*dpr,H=cv.height=wrap.clientHeight*dpr,g=cv.getContext('2d');g.scale(dpr,dpr);const w2=W/dpr,h2=H/dpr;rects=[];if(w2<60||h2<60)return;
   const lay=(n,x,y,ww,hh,dep)=>{squarify(n.k,x,y,ww,hh,(c,cx,cy,cw,ch)=>{rects.push({n:c,x:cx,y:cy,w:cw,h:ch,d:dep});if(!c.f&&dep<2&&cw>46&&ch>40)lay(c,cx+2,cy+16,cw-4,ch-18,dep+1)})};lay(D.cur,0,0,w2,h2,0);
   rects.forEach(r=>{const c=r.n;g.fillStyle=c.f?CATCOL[catOf(c.x)]:'rgba(60,90,120,.35)';g.globalAlpha=c.f?.92:1;g.fillRect(r.x,r.y,Math.max(0,r.w-1),Math.max(0,r.h-1));g.globalAlpha=1;
    if(c.f&&r.w>6&&r.h>6){const gr=g.createLinearGradient(r.x,r.y,r.x+r.w,r.y+r.h);gr.addColorStop(0,'rgba(255,255,255,.28)');gr.addColorStop(1,'rgba(0,0,0,.28)');g.fillStyle=gr;g.fillRect(r.x,r.y,r.w-1,r.h-1)}
    g.strokeStyle='rgba(0,0,0,.5)';g.strokeRect(r.x+.5,r.y+.5,Math.max(0,r.w-2),Math.max(0,r.h-2));if(D.sel===c){g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(r.x+1,r.y+1,r.w-3,r.h-3);g.lineWidth=1}
    if(r.w>44&&r.h>13){g.save();g.beginPath();g.rect(r.x,r.y,r.w-2,r.h-2);g.clip();g.fillStyle='#fff';g.shadowColor='#000';g.shadowBlur=3;g.font=(c.f?'11':'600 11')+'px system-ui';g.fillText(c.n+(r.h>28&&c.f?'  '+hu(c.s):''),r.x+4,r.y+11);g.restore()}})};
  const at=e=>{let h=null;for(const r of rects)if(e.offsetX>=r.x&&e.offsetX<r.x+r.w&&e.offsetY>=r.y&&e.offsetY<r.y+r.h)h=r;return h};
  cv.onmousemove=e=>{const h=at(e);if(h){tip.style.display='block';tip.textContent=pathOf(h.n)+' — '+hu(h.n.s)+' ('+(h.n.s/D.cur.s*100).toFixed(2)+'%)';tip.style.left=Math.min(e.offsetX+14,wrap.clientWidth-tip.offsetWidth-4)+'px';tip.style.top=(e.offsetY+14)+'px'}else tip.style.display='none'};
  cv.onmouseleave=()=>tip.style.display='none';cv.onclick=e=>{const h=at(e);if(h){D.sel=h.n;paint();info()}};cv.ondblclick=e=>{const h=at(e);if(h&&!h.n.f){D.cur=h.n;D.sel=null;draw()}};
  new ResizeObserver(paint).observe(wrap);setTimeout(paint,0);return wrap};
 /* --- largest files --- */
 const files=()=>{const out=[];walk(D.cur,f=>{if(D.cat&&catOf(f.x)!==D.cat&&f.x!==D.cat)return;if(D.q&&!f.n.toLowerCase().includes(D.q.toLowerCase())&&!pathOf(f).toLowerCase().includes(D.q.toLowerCase()))return;out.push(f)});out.sort((a,b)=>b.s-a.s);
  const t=E('div',{class:'tbl'}),C='minmax(160px,1fr) minmax(160px,1.6fr) 90px 80px 124px';t.append(E('div',{class:'tr th',style:'grid-template-columns:'+C},['Name','Folder','Size','Type','Modified'].map((h,i)=>E('span',{class:i===2?'r':''},h))));
  out.slice(0,600).forEach(f=>t.append(E('div',{class:'tr'+(D.sel===f?' sel':''),'data-id':idOf(f),style:'grid-template-columns:'+C,onclick:()=>sel(f),ondblclick:()=>{D.cur=f.p;D.view='tree';D.exp.add(f.p);D.sel=f;draw()}},[E('span',{},[E('span',{class:'dot',style:'background:'+CATCOL[catOf(f.x)]}),f.n]),E('span',{class:'muted'},pathOf(f.p)),E('span',{class:'r'},hu(f.s)),E('span',{class:'muted'},(f.x||'').toUpperCase()),E('span',{class:'muted'},dstr(f.m))])));
  if(out.length>600)t.append(E('div',{class:'pad muted'},'Showing the 600 largest of '+num(out.length)+' files — narrow it with the filter'));if(!out.length)t.append(E('div',{class:'pad muted'},'No files match.'));
  foot.title=out.length+' files';return t};
 /* --- file types --- */
 const types=()=>{const by={};walk(D.cur,f=>{const k=(f.x||'(none)');const o=by[k]=by[k]||{x:k,n:0,s:0};o.n++;o.s+=f.s});const arr=Object.values(by).sort((a,b)=>b.s-a.s),tot=D.cur.s||1;
  const catT={};arr.forEach(a=>{const c=catOf(a.x);catT[c]=(catT[c]||0)+a.s});
  const t=E('div',{class:'tbl'});t.append(E('div',{style:'display:flex;height:26px;margin:10px;border-radius:6px;overflow:hidden'},Object.entries(catT).sort((a,b)=>b[1]-a[1]).map(([c,s])=>E('div',{title:c+' — '+hu(s),style:'width:'+s/tot*100+'%;background:'+CATCOL[c]+';min-width:2px;cursor:pointer',onclick:()=>{D.cat=c;D.view='files';draw()}}))));
  const C='160px 100px 90px 90px minmax(120px,1fr)';t.append(E('div',{class:'tr th',style:'grid-template-columns:'+C},['Type','Category','Files','Size','Share'].map((h,i)=>E('span',{class:i===2||i===3?'r':''},h))));
  arr.slice(0,80).forEach(a=>t.append(E('div',{class:'tr',style:'grid-template-columns:'+C+';cursor:pointer',onclick:()=>{D.cat=a.x;D.view='files';draw()}},[E('span',{},[E('span',{class:'dot',style:'background:'+CATCOL[catOf(a.x)]}),'.'+a.x]),E('span',{class:'muted'},catOf(a.x)),E('span',{class:'r'},num(a.n)),E('span',{class:'r'},hu(a.s)),E('div',{class:'pb'},[E('i',{style:'width:'+a.s/tot*100+'%;background:'+CATCOL[catOf(a.x)]}),E('u',{},(a.s/tot*100).toFixed(1)+'%')])])));return t};
 const draw=()=>{bar.innerHTML='';body.innerHTML='';
  const srcSel=E('select',{onchange:e=>{if(e.target.value==='real'){pickReal();e.target.value=D.src}else{load(e.target.value);draw()}}},[['demo','Demo drive (243 GiB sample)'],['here','This folder in Avenger Files (Use this folder)'],['real','A real folder from this device… (Folder to scan)'],['home','My home']].map(([v,l])=>E('option',{value:v,selected:D.src===v||(v==='real'&&D.src==='real')},l)));
  const views=[['rings','◎ Sunburst'],['tree','☰ Tree'],['map','▦ Map'],['files','▤ Largest files'],['types','◧ File types']];
  bar.append(srcSel,btn('⟳ Rescan',()=>{if(D.src==='real')pickReal();else{load(D.src);draw()}}),btn('Re-check sizes',()=>{load(D.src==='real'?'demo':D.src);draw()}),...(D.view==='tree'?[btn('Expand all',()=>{const go=n=>{if(!n.f){D.exp.add(n);n.k.forEach(go)}};go(D.cur);draw()}),btn('Collapse all',()=>{D.exp.clear();draw()})]:[]),E('div',{class:'seg'},views.map(([v,l])=>btn(l,()=>{D.view=v;if(v!=='files')D.cat=D.cat;draw()},D.view===v?'on':''))),E('span',{style:'flex:1'}),
   ...(D.view==='files'?[E('input',{type:'search',placeholder:'Filter name or folder',value:D.q,style:'width:170px',oninput:e=>{D.q=e.target.value;const p=e.target.selectionStart;const c=files();const old=body.querySelector('.tbl');old&&old.replaceWith(c)}}),E('select',{onchange:e=>{D.cat=e.target.value;draw()}},[['','All types'],...Object.keys(CATS).concat('other').map(c=>[c,c[0].toUpperCase()+c.slice(1)])].map(([v,l])=>E('option',{value:v,selected:D.cat===v},l)))]:[]),
   btn('Export CSV',()=>{const rows=[['path','size_bytes','type','modified']];walk(D.cur,f=>rows.push([pathOf(f),f.s,f.x,dstr(f.m)]));const blob=new Blob([rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n')],{type:'text/csv'});const a=E('a',{href:URL.createObjectURL(blob),download:'disk-usage.csv'});document.body.append(a);a.click();a.remove()}));
  const sum=E('div',{style:'flex:none;padding:7px 12px;border-bottom:1px solid var(--line);display:flex;gap:16px;flex-wrap:wrap;align-items:center'},[crumbs(),E('span',{class:'muted'},'Total '),E('b',{},hu(D.cur.s)),E('span',{class:'muted'},num(D.cur.c)+' files · '+num(D.cur.d)+' folders'+(D.ms!=null?' · scanned in '+D.ms+' ms':'')),D.cur.p?btn('↑ Up',()=>{D.cur=D.cur.p;draw()}):'']);
  body.append(sum,({rings,tree,map,files,types})[D.view]());info()};
 w.append(bar,body,foot);draw();return w}

/* ================= DUPLICATES ================= */
function secDupes(ctx){
 const D=getDisk(ctx);const w=E('div',{style:'display:flex;flex-direction:column;flex:1;min-height:0'}),bar=E('div',{class:'bar'}),body=E('div',{class:'pad'}),foot=E('div',{class:'foot'});let groups=[],pick=new Set(),verified=false;
 const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
 const find=()=>{groups=[];if(!D.root)return;const by={};walk(D.root,f=>{if(f.s<(+minSel.value))return;const k=f.src_k=(D.src==='real'?f.s:f.s+'|'+f.n);(by[k]=by[k]||[]).push(f)});groups=Object.values(by).filter(g=>g.length>1).sort((a,b)=>b[0].s*(b.length-1)-a[0].s*(a.length-1));verified=false;pick=new Set()};
 const waste=()=>groups.reduce((a,g)=>a+g[0].s*(g.length-1),0);
 const auto=mode=>{pick=new Set();groups.forEach(g=>{const s=[...g].sort((a,b)=>mode==='newest'?b.m-a.m:mode==='oldest'?a.m-b.m:pathOf(a).length-pathOf(b).length);s.slice(1).forEach(f=>pick.add(f))});draw()};
 const verify=async()=>{if(D.src!=='real'){ctx.toast('Demo and virtual files have no content to compare — matched by name and size');return}let done=0;const out=[];const total=groups.reduce((a,g)=>a+g.length,0);for(const g of groups){const h={};for(const f of g){foot.textContent='Comparing contents '+(++done)+' / '+total+' …';try{const k=hex(await crypto.subtle.digest('SHA-256',await f.file.arrayBuffer()));(h[k]=h[k]||[]).push(f)}catch{}}Object.values(h).filter(x=>x.length>1).forEach(x=>out.push(x))}groups=out;verified=true;pick=new Set();draw()};
 const minSel=E('select',{onchange:()=>{find();draw()}},[[0,'Any size'],[1048576,'≥ 1 MB'],[104857600,'≥ 100 MB'],[GB,'≥ 1 GB']].map(([v,l])=>E('option',{value:v},l)));
 const trashPicked=()=>{if(!pick.size)return;let freed=0;pick.forEach(f=>{freed+=f.s;if(f.v)ctx.trashPath(f.v);f.p.k=f.p.k.filter(x=>x!==f)});fin(D.root);D.cur=D.root;ctx.toast((D.src==='real'?'':'Moved '+pick.size+' files to Trash — ')+'freed '+hu(freed));find();draw()};
 const draw=()=>{bar.innerHTML='';body.innerHTML='';foot.innerHTML='';
  bar.append(E('span',{class:'muted'},'Scanning:'),E('b',{},D.root?(D.src==='demo'?'Demo drive':D.src==='real'?'Real folder':'This folder'):'—'),minSel,btn('⟳ Find duplicates',()=>{find();draw()},'p'),btn('Verify contents',verify,'',D.src==='real'?'Compare SHA-256 of every candidate':'Needs a real folder'),E('span',{style:'flex:1'}),btn('Keep newest',()=>auto('newest')),btn('Keep oldest',()=>auto('oldest')),btn('Keep shortest path',()=>auto('short')),btn('Clear',()=>{pick=new Set();draw()}));
  if(!D.root){body.append(E('div',{class:'muted'},'Scan a folder in Disk usage first.'));return}
  if(!groups.length&&!draw.once){find();draw.once=1}
  if(!groups.length){body.append(E('div',{class:'card'},'No duplicate files found'+(D.src!=='real'?' (matched by name and size)':'')+'.'));}
  groups.slice(0,200).forEach(g=>body.append(E('div',{class:'card'},[E('div',{style:'display:flex;justify-content:space-between'},[E('b',{class:'acc'},g[0].n),E('span',{},hu(g[0].s)+' × '+g.length+' → '+hu(g[0].s*(g.length-1))+' wasted')]),...g.map(f=>E('label',{style:'display:flex;gap:8px;align-items:center;padding:3px 0;cursor:pointer'},[E('input',{type:'checkbox',checked:pick.has(f),onchange:e=>{e.target.checked?pick.add(f):pick.delete(f);draw()}}),E('span',{class:'mono',style:'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11.5px'},pathOf(f)),E('span',{class:'muted'},dstr(f.m))]))])));
  foot.append(E('b',{},num(groups.length)+' sets'),E('span',{},hu(waste())+' could be freed'+(verified?' · contents verified':'')),E('span',{style:'flex:1'}),E('span',{class:'muted'},pick.size+' selected ('+hu([...pick].reduce((a,f)=>a+f.s,0))+')'),btn(D.src==='real'?'Export list':'Move selected to Trash',()=>{if(D.src==='real'){const b=new Blob([[...pick].map(pathOf).join('\n')],{type:'text/plain'});const a=E('a',{href:URL.createObjectURL(b),download:'duplicates-to-remove.txt'});document.body.append(a);a.click();a.remove()}else trashPicked()},'p'))};
 w.append(bar,body,foot);find();draw();return w}

/* ================= SWEEPER ================= */
function secSweep(ctx){
 const w=E('div',{style:'display:flex;flex-direction:column;flex:1;min-height:0'}),bar=E('div',{class:'bar'}),body=E('div',{class:'pad'}),foot=E('div',{class:'foot'});
 const SIM=()=>ST.get('sweep',{thumbs:48200*1024,tmp:312400*1024,shader:184*1048576,npm:1.6*GB,logs:402*1048576,history:0,session:0,formdata:0});
 const lsBytes=f=>{let n=0;for(const k of Object.keys(localStorage))if(f(k))n+=(k.length+(localStorage.getItem(k)||'').length)*2;return n};
 const cookies=()=>document.cookie?document.cookie.split(';').length:0;
 let cacheN=0;if(window.caches)caches.keys().then(k=>{cacheN=k.length;draw()});
 const sim=(k,l)=>({size:()=>SIM()[k],clean:()=>{const s=SIM();s[k]=0;ST.set('sweep',s)},note:l});
 const GROUPS=[
  ['General',[
   {id:'recent',n:'Recently used documents',d:'The list of files you opened lately',size:()=>ctx.RECENT.length*4096,clean:()=>{ctx.RECENT.length=0;ctx.redraw()},def:1},
   {id:'clip',n:'Clipboard contents',d:'Anything you copied (this empties the system clipboard)',size:()=>0,clean:()=>{try{navigator.clipboard&&navigator.clipboard.writeText('').catch(()=>{})}catch{}},def:1},
   {id:'thumbs',n:'Thumbnails',d:'Preview pictures — rebuilt when needed',...sim('thumbs'),def:1},
   {id:'tmp',n:'Temporary files',d:'/tmp and application scratch data',...sim('tmp'),def:1},
   {id:'trash',n:'Trash',d:'Files you already deleted',size:()=>ctx.trashBytes(),clean:()=>ctx.emptyTrash(),def:1}]],
  ['Applications',[
   {id:'shader',n:'Shader caches',d:'Compiled graphics shaders (games rebuild them)',...sim('shader'),def:1},
   {id:'npm',n:'Package caches',d:'pacman, pip and npm download caches',...sim('npm'),def:1},
   {id:'logs',n:'Session logs',d:'Old logs from the journal and apps',...sim('logs'),def:1}]],
  ['Web browsing',[
   {id:'cookies',n:'Cookies',d:'Sites that remember you ('+cookies()+' found here)',size:()=>cookies()*512,clean:()=>{document.cookie.split(';').forEach(c=>{const n=c.split('=')[0].trim();document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'})},def:1},
   {id:'wcache',n:'Browser cache storage',d:cacheN+' cache stores',size:()=>cacheN*65536,clean:async()=>{if(window.caches)for(const k of await caches.keys())await caches.delete(k);cacheN=0},def:1},
   {id:'sess',n:'Session storage',d:'Temporary page data for this tab',size:()=>{let n=0;for(const k of Object.keys(sessionStorage))n+=(k.length+sessionStorage.getItem(k).length)*2;return n},clean:()=>sessionStorage.clear(),def:1},
   {id:'termhist',n:'Terminal history',d:'Commands typed in Avenger Terminal',size:()=>lsBytes(k=>/hist/i.test(k)),clean:()=>Object.keys(localStorage).filter(k=>/hist/i.test(k)&&!k.startsWith('ft.')).forEach(k=>localStorage.removeItem(k)),def:1}]],
  ['Desktop settings (be careful)',[
   {id:'layout',n:'Saved desktop layout, themes and wallpaper',d:'Resets Avenger Desktop to its defaults on next load',size:()=>lsBytes(k=>k==='avenger-desktop'||k==='hyprasma'),clean:()=>{localStorage.removeItem('avenger-desktop');localStorage.removeItem('hyprasma')},def:0},
   {id:'appdata',n:'Alarms, keys and world clocks',d:'Data saved by Avenger Clock and Keys',size:()=>lsBytes(k=>k.startsWith('cs.')||k.startsWith('cm.')),clean:()=>Object.keys(localStorage).filter(k=>k.startsWith('cs.')||k.startsWith('cm.')).forEach(k=>localStorage.removeItem(k)),def:0}]]];
 const pick=new Set(ST.get('sweeppick',GROUPS.flatMap(g=>g[1]).filter(i=>i.def).map(i=>i.id)));let busy=0,report=null;
 const all=GROUPS.flatMap(g=>g[1]),total=()=>all.filter(i=>pick.has(i.id)).reduce((a,i)=>a+(i.size()||0),0);
 const clean=async()=>{if(busy)return;const sel=all.filter(i=>pick.has(i.id));if(!sel.length)return;if(sel.some(i=>i.def===0)&&!confirm('This also resets desktop settings or saved data. Continue?'))return;busy=1;let freed=0;for(const [i,it] of sel.entries()){foot.textContent='Cleaning '+it.n+' ('+(i+1)+'/'+sel.length+')…';freed+=it.size()||0;await it.clean();await new Promise(r=>setTimeout(r,160))}busy=0;report={freed,n:sel.length,t:new Date()};ST.set('sweepdate',Date.now());ctx.toast('Sweeper freed '+hu(freed));draw()};
 const draw=()=>{bar.innerHTML='';body.innerHTML='';foot.innerHTML='';
  bar.append(btn('Select all',()=>{all.forEach(i=>pick.add(i.id));ST.set('sweeppick',[...pick]);draw()}),btn('Select none',()=>{pick.clear();ST.set('sweeppick',[]);draw()}),btn('Defaults',()=>{pick.clear();all.filter(i=>i.def).forEach(i=>pick.add(i.id));draw()}),E('span',{style:'flex:1'}),
   E('label',{style:'display:flex;gap:6px;align-items:center'},[E('input',{type:'checkbox',checked:ST.get('sweepauto',false),onchange:e=>ST.set('sweepauto',e.target.checked)}),'Remind me weekly']),btn('Refill sample caches',()=>{ST.set('sweep',{thumbs:48200*1024,tmp:312400*1024,shader:184*1048576,npm:1.6*GB,logs:402*1048576});draw()},'','Puts the sample caches back so you can try cleaning again'));
  GROUPS.forEach(([g,items])=>{body.append(E('h4',{style:'margin:12px 2px 4px;color:var(--accent)'},g),...items.map(it=>E('label',{class:'card',style:'display:flex;gap:10px;align-items:center;cursor:pointer;margin:3px 0'},[E('input',{type:'checkbox',checked:pick.has(it.id),onchange:e=>{e.target.checked?pick.add(it.id):pick.delete(it.id);ST.set('sweeppick',[...pick]);draw()}}),E('span',{style:'flex:1'},[E('b',{},it.n),E('div',{class:'muted',style:'font-size:11.5px'},it.d)]),E('span',{class:'acc mono'},hu(it.size()||0))])))});
  if(report)body.prepend(E('div',{class:'card ok'},'✔ Cleaned '+report.n+' items — freed '+hu(report.freed)+' at '+report.t.toLocaleTimeString()));
  const due=ST.get('sweepauto',false)&&Date.now()-ST.get('sweepdate',0)>6048e5;if(due)body.prepend(E('div',{class:'card warn'},'It has been over a week since you last swept — time for a clean up?'));
  foot.append(E('b',{},pick.size+' selected'),E('span',{},hu(total())+' can be freed'),E('span',{style:'flex:1'}),btn('Preview',()=>{const l=all.filter(i=>pick.has(i.id)).map(i=>'• '+i.n+' — '+hu(i.size()||0)).join('\n');alert(l||'Nothing selected')}),btn('Clean selected',clean,'p'))};
 w.append(bar,body,foot);draw();return w}

/* ================= TRANSFER (FileZilla-style) ================= */
const SITE0=[{id:'demo-sftp',name:'Demo web server',proto:'SFTP',host:'sftp.demo.avenger.lan',port:22,user:'spitfire',logon:'ask',rdir:'/public_html',ldir:''},{id:'demo-nas',name:'Backup NAS',proto:'FTP',host:'nas.home.lan',port:21,user:'backup',logon:'ask',rdir:'/backups',ldir:''},{id:'demo-anon',name:'Arch mirror (anonymous)',proto:'FTPS',host:'mirror.demo.avenger.lan',port:21,user:'anonymous',logon:'anon',rdir:'/pub',ldir:''}];
const sites=()=>ST.get('sites',SITE0);
const R_NOW=()=>Date.now();
const rf=(s,x)=>({t:'f',s,m:R_NOW()-R(0,2e10),x:x||''}),rd=c=>({t:'d',m:R_NOW()-R(0,2e10),c:c||{}});
function seedRemote(id){return id==='demo-nas'?rd({backups:rd({'weekly-2026-11-24.tar.zst':rf(4.2*GB),'weekly-2026-12-01.tar.zst':rf(4.4*GB),'photos-2025.zip':rf(1.1*GB)}),media:rd({'film.mkv':rf(3.2*GB)}),'readme.txt':rf(812)}):id==='demo-anon'?rd({pub:rd({iso:rd({'archlinux-x86_64.iso':rf(1.3*GB),'sha256sums.txt':rf(412)}),'README':rf(2200)})}):rd({public_html:rd({'index.html':rf(4210),'about.html':rf(3120),css:rd({'style.css':rf(18420)}),img:rd({'logo.png':rf(20480),'hero.jpg':rf(1.9*1048576)})}),logs:rd({'access.log':rf(12.4*1048576),'error.log':rf(88*1024)}),backups:rd({'site-2026-11.tar.gz':rf(84*1048576)}),'.htaccess':rf(312)})}
const remoteTree=id=>{let t=ST.get('remote.'+id,null);if(!t){t=seedRemote(id);ST.set('remote.'+id,t)}return t};
const remoteSave=(id,t)=>ST.set('remote.'+id,t);
const XF={conn:null,log:[],q:[],ok:[],bad:[],rp:['/'],lp:null,timer:null,paused:false,type:'auto'};
function xlog(k,m){XF.log.push([k,m,new Date()]);if(XF.log.length>300)XF.log.shift()}
function secXfer(ctx){
 const w=E('div',{style:'display:flex;flex-direction:column;flex:1;min-height:0;position:relative'});const quick=E('div',{class:'bar'}),log=E('div',{class:'log'}),panes=E('div',{class:'two'}),qb=E('div',{style:'height:150px;flex:none;border-top:1px solid var(--line);display:flex;flex-direction:column'});
 let lsel=new Set(),rsel=new Set(),qtab='q',dlg=null;
 if(!XF.lp||!ctx.node(XF.lp)||!ctx.node(XF.lp).c)XF.lp=ctx.pane().path[0]==='Recent'||!ctx.node(ctx.pane().path)?['Home']:[...ctx.pane().path];
 const rnode=()=>{if(!XF.conn)return null;let n=remoteTree(XF.conn.id);for(const p of XF.rp.slice(1)){n=n&&n.c&&n.c[p]}return n&&n.t==='d'?n:null};
 const rpath=()=>XF.rp.length>1?'/'+XF.rp.slice(1).join('/'):'/';
 const connect=async(site,pw)=>{XF.log.length=0;const s=site;xlog('s','Resolving address of '+s.host);xlog('s','Connecting to '+s.host+':'+s.port+'…');draw();await dl(250);
  if(s.proto==='SFTP'){xlog('r','SSH-2.0-OpenSSH_9.9');xlog('s','Using username "'+s.user+'".');xlog('s','Server fingerprint: ssh-ed25519 256 '+['3b','a1','9c','f0','0e','71','d4','88'].join(':')+' (demo)')}
  else{xlog('r','220 '+(s.proto==='FTPS'?'(vsFTPd 3.0.5) ':'')+'Welcome to '+s.host);if(s.proto==='FTPS'){xlog('c','AUTH TLS');xlog('r','234 Proceed with negotiation.');xlog('s','TLS connection established.')}xlog('c','USER '+(s.logon==='anon'?'anonymous':s.user));xlog('r','331 Please specify the password.');xlog('c','PASS '+'*'.repeat(Math.max(6,(pw||'').length)));xlog('r','230 Login successful.');xlog('c','TYPE I');xlog('r','200 Switching to Binary mode.')}
  if(s.logon==='ask'&&!pw&&s.proto!=='FTPS'&&false){}
  XF.conn=s;XF.rp=['/',...String(s.rdir||'/').split('/').filter(Boolean)];if(!rnode())XF.rp=['/'];xlog('s','Connected to '+s.host);xlog('c','PWD');xlog('r','257 "'+rpath()+'" is the current directory');xlog('c',(s.proto==='SFTP'?'ls':'LIST'));xlog('s','Directory listing of "'+rpath()+'" successful');rsel.clear();draw()};
 const dl=ms=>new Promise(r=>setTimeout(r,ms));
 const disconnect=()=>{if(XF.conn){xlog('s','Disconnected from server');XF.conn=null;XF.rp=['/']}draw()};
 const lnode=()=>ctx.node(XF.lp);const lentries=()=>{const n=lnode();return n&&n.c?Object.entries(n.c).filter(([k])=>!k.startsWith('.')).sort((a,b)=>(a[1].t!==b[1].t?(a[1].t==='d'?-1:1):a[0].localeCompare(b[0]))):[]};
 const rentries=()=>{const n=rnode();return n?Object.entries(n.c).sort((a,b)=>(a[1].t!==b[1].t?(a[1].t==='d'?-1:1):a[0].localeCompare(b[0]))):[]};
 const enqueue=(dir,names)=>{if(!XF.conn){ctx.toast('Connect to a server first');return}names.forEach(nm=>{const src=dir==='up'?lnode().c[nm]:rnode().c[nm];if(!src)return;const sz=src.t==='f'?(dir==='up'?src.s*1024:src.s):0;
   const add=(n,s,l,r)=>XF.q.push({id:Math.random().toString(36).slice(2),dir,name:n,size:s,l,r,p:0,sp:R(1.2,6.5)*1048576,st:'queued'});
   if(src.t==='f')add(nm,sz,[...XF.lp],[...XF.rp]);else{const rec=(node,pa,rp)=>{Object.entries(node.c||{}).forEach(([k,v])=>{if(v.t==='f')add(k,dir==='up'?v.s*1024:v.s,[...pa],[...rp]);else rec(v,[...pa,k],[...rp,k])})};rec(src,[...XF.lp,nm],[...XF.rp,nm])}
   xlog('s','Queued '+(dir==='up'?'upload':'download')+' of '+nm)});pump();draw()};
 const pump=()=>{if(XF.timer)return;XF.timer=setInterval(()=>{if(XF.paused)return;const j=XF.q.find(x=>x.st==='queued'||x.st==='run');if(!j){clearInterval(XF.timer);XF.timer=null;draw();return}
   if(j.st==='queued'){j.st='run';xlog('c',(j.dir==='up'?'STOR ':'RETR ')+j.name);xlog('r','150 Opening BINARY mode data connection')}
   j.p+=Math.max(.02,j.sp*.12/Math.max(j.size,1))*Math.max(1,Math.min(25,j.size/4e6+3));if(j.p>=1){j.p=1;const bad=j.dir==='up'&&XF.conn&&XF.conn.id==='demo-anon';XF.q=XF.q.filter(x=>x!==j);
    if(bad){j.st='failed';j.err='550 Permission denied (anonymous users cannot upload)';XF.bad.push(j);xlog('e','Error: '+j.err)}else{j.st='ok';XF.ok.push(j);xlog('r','226 Transfer complete');xlog('s','File transfer successful, transferred '+hu(j.size)+' in '+Math.max(1,Math.round(j.size/j.sp))+' second'+(j.size/j.sp>1.5?'s':''));finish(j)}}
   draw()},120)};
 const finish=j=>{if(!XF.conn)return;if(j.dir==='up'){let n=remoteTree(XF.conn.id);for(const p of j.r.slice(1)){n.c[p]=n.c[p]||rd();n=n.c[p]}n.c[j.name]=rf(j.size);remoteSave(XF.conn.id,remoteTree(XF.conn.id))}else{const n=ctx.node(j.l);if(n&&n.c)n.c[ctx.uniq(n.c,j.name)]=ctx.ff((j.name.split('.').pop()||'txt'),Math.max(1,Math.round(j.size/1024)))}ctx.redraw(true)};
 const rmod=fn=>{const t=remoteTree(XF.conn.id);let n=t;for(const p of XF.rp.slice(1))n=n.c[p];fn(n);remoteSave(XF.conn.id,t)};
 const siteMgr=()=>{let L=sites(),selId=L[0]&&L[0].id;const m=E('div',{class:'mdl'}),box=E('div',{style:'width:min(640px,94%)'});m.append(box);
  const dr=()=>{box.innerHTML='';const s=L.find(x=>x.id===selId);const fld=(k,l,t,wd)=>E('label',{style:'display:flex;flex-direction:column;gap:2px;'+(wd?'width:'+wd:'flex:1')},[E('span',{class:'muted',style:'font-size:11px'},l),E('input',{type:t||'text',value:s?s[k]:'',oninput:e=>{s[k]=t==='number'?+e.target.value:e.target.value}})]);
   box.append(E('h3',{style:'margin:0 0 10px'},'Site Manager'),E('div',{style:'display:flex;gap:12px'},[E('div',{style:'width:190px'},[...L.map(x=>E('div',{class:'card',style:'cursor:pointer;margin:3px 0;padding:6px 9px;'+(x.id===selId?'outline:2px solid var(--accent)':''),onclick:()=>{selId=x.id;dr()}},[E('b',{},x.name),E('div',{class:'muted',style:'font-size:11px'},x.proto+' · '+x.host)])),E('div',{style:'display:flex;gap:6px;margin-top:6px'},[btn('New site',()=>{const n={id:'s'+Date.now(),name:'New site',proto:'SFTP',host:'',port:22,user:'',logon:'ask',rdir:'/',ldir:''};L.push(n);selId=n.id;dr()}),btn('Delete',()=>{L=L.filter(x=>x.id!==selId);selId=L[0]&&L[0].id;dr()})])]),
    E('div',{style:'flex:1;display:flex;flex-direction:column;gap:8px'},s?[fld('name','Name'),E('div',{style:'display:flex;gap:8px'},[E('label',{style:'display:flex;flex-direction:column;gap:2px;width:110px'},[E('span',{class:'muted',style:'font-size:11px'},'Protocol'),E('select',{onchange:e=>{s.proto=e.target.value;s.port=s.proto==='SFTP'?22:21;dr()}},['SFTP','FTP','FTPS'].map(p=>E('option',{selected:s.proto===p},p)))]),fld('host','Host'),fld('port','Port','number','80px')]),E('div',{style:'display:flex;gap:8px'},[E('label',{style:'display:flex;flex-direction:column;gap:2px;width:130px'},[E('span',{class:'muted',style:'font-size:11px'},'Logon type'),E('select',{onchange:e=>{s.logon=e.target.value;dr()}},[['normal','Normal'],['ask','Ask for password'],['anon','Anonymous']].map(([v,l])=>E('option',{value:v,selected:s.logon===v},l)))]),fld('user','User')]),fld('rdir','Default remote directory'),E('div',{class:'muted',style:'font-size:11px'},'Passwords are never saved. Demo servers keep their files in this browser; the desktop version talks to real servers with lftp.')]:[E('div',{class:'muted'},'No sites yet.')])]),
    E('div',{style:'display:flex;gap:8px;justify-content:flex-end;margin-top:12px'},[btn('Close',()=>{ST.set('sites',L);m.remove()}),btn('Connect',async()=>{ST.set('sites',L);m.remove();if(s)prompt2(s)},'p')]))};dr();w.append(m)};
 const prompt2=async s=>{let pw='';if(s.logon==='ask'){pw=prompt('Password for '+s.user+'@'+s.host+' (demo: anything works)')||'';if(pw===''&&!confirm('Connect without a password?'))return}await connect(s,pw)};
 const draw=()=>{quick.innerHTML='';log.innerHTML='';panes.innerHTML='';qb.innerHTML='';
  const h=E('input',{placeholder:'Host',style:'width:170px',value:XF.conn?XF.conn.host:(XF.qh||''),oninput:e=>XF.qh=e.target.value}),u=E('input',{placeholder:'Username',style:'width:110px',value:XF.conn?XF.conn.user:(XF.qu||''),oninput:e=>XF.qu=e.target.value}),p=E('input',{type:'password',placeholder:'Password',style:'width:110px'}),pt=E('input',{placeholder:'Port',style:'width:60px',value:XF.qp||''}),pr=E('select',{onchange:e=>XF.qpr=e.target.value},['SFTP','FTP','FTPS'].map(x=>E('option',{selected:(XF.conn?XF.conn.proto:XF.qpr||'SFTP')===x},x)));
  quick.append(btn('Site Manager',siteMgr),E('span',{class:'muted'},'Host:'),h,u,p,pt,pr,XF.conn?btn('Disconnect',disconnect):btn('Quickconnect',()=>{const host=h.value.trim();if(!host)return ctx.toast('Enter a host');const known=sites().find(s=>s.host===host)||{id:'q-'+host,name:host,proto:pr.value,host,port:+pt.value||(pr.value==='SFTP'?22:21),user:u.value||'anonymous',logon:'normal',rdir:'/'};connect(known,p.value)},'p'),E('span',{style:'flex:1'}),E('span',{class:'muted'},'Transfer type'),E('select',{onchange:e=>XF.type=e.target.value},['auto','binary','ascii'].map(t=>E('option',{selected:XF.type===t},t[0].toUpperCase()+t.slice(1)))));
  if(!XF.log.length)xlog('s','Not connected. Pick a site in the Site Manager or use Quickconnect. Demo servers are kept in this browser.');
  XF.log.forEach(([k,m,t])=>log.append(E('div',{},[E('span',{class:'muted'},pad(t.getHours())+':'+pad(t.getMinutes())+':'+pad(t.getSeconds())+'  '),E('span',{class:k},({c:'Command: ',r:'Response: ',s:'Status: ',e:''})[k]+m)])));log.scrollTop=1e9;
  /* local pane */
  const mkPane=(title,pathEl,toolbar,list)=>E('div',{},[E('div',{class:'bar',style:'gap:4px'},[E('b',{},title),pathEl,...toolbar]),list]);
  const C='minmax(120px,1fr) 80px 110px';const row=(nm,n,isSel,dirx,onsel,ondbl,dragFrom)=>E('div',{class:'tr'+(isSel?' sel':''),draggable:'true',style:'grid-template-columns:'+C,onclick:onsel,ondblclick:ondbl,ondragstart:e=>{e.dataTransfer.setData('text/plain',JSON.stringify({from:dragFrom,name:nm}))}},[E('span',{},(n.t==='d'?'📁 ':'📄 ')+nm),E('span',{class:'r muted'},n.t==='f'?hu(dirx):''),E('span',{class:'muted'},dstr(n.m instanceof Date?n.m.getTime():new Date(n.m||0).getTime()))]);
  const head=E('div',{class:'tr th',style:'grid-template-columns:'+C},[E('span',{},'Filename'),E('span',{class:'r'},'Size'),E('span',{},'Modified')]);
  const llist=E('div',{class:'tbl'},[head.cloneNode(true),...(XF.lp.length>1?[E('div',{class:'tr',style:'grid-template-columns:'+C,ondblclick:()=>{XF.lp=XF.lp.slice(0,-1);lsel.clear();draw()}},'📁 ..')]:[]),...lentries().map(([k,n])=>row(k,n,lsel.has(k),n.s*1024,e=>{e.ctrlKey||e.metaKey?(lsel.has(k)?lsel.delete(k):lsel.add(k)):(lsel=new Set([k]));draw()},()=>{if(n.t==='d'){XF.lp=[...XF.lp,k];lsel.clear();draw()}else enqueue('up',[k])},'L'))]);
  const rlist=E('div',{class:'tbl'},XF.conn?[head.cloneNode(true),...(XF.rp.length>1?[E('div',{class:'tr',style:'grid-template-columns:'+C,ondblclick:()=>{XF.rp=XF.rp.slice(0,-1);rsel.clear();draw()}},'📁 ..')]:[]),...rentries().map(([k,n])=>row(k,n,rsel.has(k),n.s,e=>{e.ctrlKey||e.metaKey?(rsel.has(k)?rsel.delete(k):rsel.add(k)):(rsel=new Set([k]));draw()},()=>{if(n.t==='d'){XF.rp=[...XF.rp,k];rsel.clear();xlog('c','CWD '+rpath());xlog('s','Directory listing of "'+rpath()+'" successful');draw()}else enqueue('down',[k])},'R'))]:[E('div',{class:'pad muted'},'Not connected to any server.')]);
  llist.ondragover=e=>{e.preventDefault();llist.classList.add('drop')};llist.ondragleave=()=>llist.classList.remove('drop');llist.ondrop=e=>{e.preventDefault();llist.classList.remove('drop');try{const d=JSON.parse(e.dataTransfer.getData('text/plain'));if(d.from==='R')enqueue('down',[...new Set([d.name,...rsel])])}catch{}};
  rlist.ondragover=e=>{e.preventDefault();rlist.classList.add('drop')};rlist.ondragleave=()=>rlist.classList.remove('drop');rlist.ondrop=e=>{e.preventDefault();rlist.classList.remove('drop');try{const d=JSON.parse(e.dataTransfer.getData('text/plain'));if(d.from==='L')enqueue('up',[...new Set([d.name,...lsel])])}catch{}};
  const lp=E('span',{class:'mono muted',style:'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'},ctx.pstr(XF.lp)),rp=E('span',{class:'mono muted',style:'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'},XF.conn?rpath():'—');
  panes.append(mkPane('Local site:',lp,[btn('⬆ Upload',()=>enqueue('up',[...lsel]),'p','Upload selected'),btn('New folder',()=>{const nm=prompt('Folder name');if(nm){const n=lnode();n.c[ctx.uniq(n.c,nm)]=ctx.mkdir();ctx.redraw(true);draw()}})],llist),
   mkPane('Remote site:',rp,[btn('⬇ Download',()=>enqueue('down',[...rsel]),'p','Download selected'),btn('New folder',()=>{if(!XF.conn)return;const nm=prompt('Folder name');if(nm){rmod(n=>{n.c[nm]=rd()});xlog('c','MKD '+nm);xlog('r','257 "'+nm+'" created');draw()}}),btn('Rename',()=>{if(!XF.conn||rsel.size!==1)return;const o=[...rsel][0],nm=prompt('Rename to',o);if(nm&&nm!==o){rmod(n=>{n.c[nm]=n.c[o];delete n.c[o]});xlog('c','RNFR '+o+' / RNTO '+nm);xlog('r','250 Rename successful');rsel=new Set([nm]);draw()}}),btn('Delete',()=>{if(!XF.conn||!rsel.size)return;if(XF.conn.id==='demo-sftp'&&XF.rp[1]==='logs'){xlog('c','DELE '+[...rsel][0]);xlog('e','Error: 550 Permission denied');draw();return}if(!confirm('Delete '+rsel.size+' item(s) on the server?'))return;rmod(n=>rsel.forEach(k=>delete n.c[k]));xlog('c','DELE '+[...rsel].join(', '));xlog('r','250 Delete operation successful');rsel.clear();draw()}),btn('⟳',()=>{xlog('s','Directory listing of "'+rpath()+'" successful');draw()})],rlist));
  /* queue */
  const list=qtab==='q'?XF.q:qtab==='f'?XF.bad:XF.ok;
  qb.append(E('div',{class:'bar',style:'padding:3px 8px'},[btn('Queued files ('+XF.q.length+')',()=>{qtab='q';draw()},qtab==='q'?'on':''),btn('Failed transfers ('+XF.bad.length+')',()=>{qtab='f';draw()},qtab==='f'?'on':''),btn('Successful transfers ('+XF.ok.length+')',()=>{qtab='s';draw()},qtab==='s'?'on':''),E('span',{style:'flex:1'}),btn(XF.paused?'▶ Resume':'⏸ Pause',()=>{XF.paused=!XF.paused;draw()}),btn('Clear',()=>{if(qtab==='q')XF.q=[];else if(qtab==='f')XF.bad=[];else XF.ok=[];draw()}),E('span',{class:'muted'},XF.q.length?'Queue: '+hu(XF.q.reduce((a,j)=>a+j.size*(1-j.p),0))+' left':'')]),
   E('div',{class:'tbl'},list.length?list.map(j=>E('div',{class:'tr',style:'grid-template-columns:20px minmax(120px,1fr) 90px 160px 100px'},[E('span',{},j.dir==='up'?'⬆':'⬇'),E('span',{},j.name+(j.err?'  — '+j.err:'')),E('span',{class:'r muted'},hu(j.size)),E('div',{class:'pb'},[E('i',{style:'width:'+(j.p*100)+'%;background:'+(j.st==='failed'?'#ff6b6b':'var(--accent)')}),E('u',{},Math.round(j.p*100)+'%')]),E('span',{class:'muted'},j.st==='run'?hu(j.sp)+'/s':j.st)])):E('div',{class:'pad muted'},'Nothing here. Double-click a file or drag it to the other side to transfer it.')));
  };
 w.append(quick,log,panes,qb);draw();if(XF.q.length)pump();return w}

/* ================= HASHES (HashOMatic-style) ================= */
const crcT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=u8=>{let c=0xFFFFFFFF;for(let i=0;i<u8.length;i++)c=crcT[(c^u8[i])&255]^(c>>>8);return((c^0xFFFFFFFF)>>>0).toString(16).padStart(8,'0')};
const hx=b=>[...new Uint8Array(b)].map(v=>v.toString(16).padStart(2,'0')).join('');
const ALGO={'CRC32':async b=>crc32(new Uint8Array(b)),'MD5':async b=>window.AvengerHash?AvengerHash.md5(b):'n/a','SHA-1':async b=>hx(await crypto.subtle.digest('SHA-1',b)),'SHA-256':async b=>hx(await crypto.subtle.digest('SHA-256',b)),'SHA-384':async b=>hx(await crypto.subtle.digest('SHA-384',b)),'SHA-512':async b=>hx(await crypto.subtle.digest('SHA-512',b))};
const LEN={8:'CRC32',32:'MD5',40:'SHA-1',64:'SHA-256',96:'SHA-384',128:'SHA-512'};
const HS={items:[],algos:ST.get('algos',['MD5','SHA-1','SHA-256']),upper:false};
function secHash(ctx){
 const w=E('div',{style:'display:flex;flex-direction:column;flex:1;min-height:0'}),bar=E('div',{class:'bar'}),body=E('div',{class:'pad'}),foot=E('div',{class:'foot'});let expect='',vres=null,busy=false;
 const norm=s=>s.trim().toLowerCase().replace(/[\s:-]/g,'');
 const compute=async()=>{busy=true;for(const it of HS.items){for(const a of HS.algos){if(it.h[a])continue;if(it.f.size>1.5*GB){it.h[a]='(file too large for the browser)';continue}it.busy=a;draw();const t0=performance.now();try{const b=await it.f.arrayBuffer();it.h[a]=await ALGO[a](b);it.ms=(it.ms||0)+performance.now()-t0}catch(e){it.h[a]='(could not read: '+e.message+')'}}it.busy=null}busy=false;draw()};
 const add=fs=>{[...fs].forEach(f=>HS.items.push({f,h:{}}));compute()};
 const verifyFile=async f=>{const txt=await f.text();const res=[];const by=new Map(HS.items.map(i=>[i.f.name,i]));for(const line of txt.split(/\r?\n/)){let m=line.match(/^([0-9a-fA-F]{8,128})\s+[* ]?(.+)$/)||(()=>{const b=line.match(/^(MD5|SHA1|SHA256|SHA384|SHA512)\s*\((.+)\)\s*=\s*([0-9a-fA-F]+)$/i);return b?[0,b[3],b[2]]:null})();if(!m)continue;const hash=norm(m[1]),name=m[2].trim().split(/[\\/]/).pop(),it=by.get(name),alg=LEN[hash.length];if(!it){res.push([name,'MISSING','file not added']);continue}if(!alg){res.push([name,'UNKNOWN','unsupported hash length']);continue}if(!it.h[alg]){it.h[alg]=await ALGO[alg](await it.f.arrayBuffer())}res.push([name,it.h[alg]===hash?'OK':'FAILED',alg])}vres={name:f.name,res};draw()};
 const draw=()=>{bar.innerHTML='';body.innerHTML='';foot.innerHTML='';
  bar.append(btn('+ Add files…',()=>{const i=E('input',{type:'file',multiple:true,style:'display:none'});i.onchange=()=>add(i.files);document.body.append(i);i.click();setTimeout(()=>i.remove(),6e4)},'p'),btn('Verify checksum file…',()=>{const i=E('input',{type:'file',accept:'.txt,.md5,.sha1,.sha256,.sha512,.sum,.sums,*/*',style:'display:none'});i.onchange=()=>i.files[0]&&verifyFile(i.files[0]);document.body.append(i);i.click();setTimeout(()=>i.remove(),6e4)}),E('span',{class:'muted'},'Algorithms:'),...Object.keys(ALGO).map(a=>E('span',{class:'chip'+(HS.algos.includes(a)?' on':''),onclick:()=>{HS.algos=HS.algos.includes(a)?HS.algos.filter(x=>x!==a):[...HS.algos,a];ST.set('algos',HS.algos);if(!busy&&HS.items.length)compute();else draw()}},a)),E('span',{style:'flex:1'}),E('label',{style:'display:flex;gap:5px;align-items:center'},[E('input',{type:'checkbox',checked:HS.upper,onchange:e=>{HS.upper=e.target.checked;draw()}}),'UPPERCASE']),btn('Export…',()=>{const alg=HS.algos[HS.algos.length-1]||'SHA-256';const t=HS.items.filter(i=>i.h[alg]).map(i=>i.h[alg]+' *'+i.f.name).join('\n')+'\n';const a=E('a',{href:URL.createObjectURL(new Blob([t],{type:'text/plain'})),download:alg.replace('-','').toLowerCase()+'sums.txt'});document.body.append(a);a.click();a.remove()}),btn('Clear',()=>{HS.items=[];vres=null;draw()}));
  const cmp=E('div',{style:'display:flex;gap:8px;align-items:center;margin-bottom:8px'},[E('input',{placeholder:'Paste a checksum here to compare (MD5, SHA-1, SHA-256, SHA-384, SHA-512 or CRC32 — detected from its length)',style:'flex:1',value:expect,oninput:e=>{expect=e.target.value;const p=e.target.selectionStart;draw();const i=body.querySelector('input');i&&(i.focus(),i.setSelectionRange(p,p))}})]);
  const e=norm(expect),ealg=LEN[e.length];let hit=null;if(e){HS.items.forEach(it=>Object.entries(it.h).forEach(([a,v])=>{if(v===e)hit={it,a}}))}
  body.append(cmp,E('div',{class:'card',style:'font-weight:600;'+(!e?'display:none':'')+';color:'+(hit?'#3ddc97':(ealg&&HS.items.length&&!busy?'#ff6b6b':'var(--dim)'))},!e?'':hit?'✔ Match — '+hit.it.f.name+' ('+hit.a+')':ealg?(HS.items.length?(HS.items.some(i=>i.h[ealg])?'✘ No file matches this '+ealg+' checksum':'Add '+ealg+' to the algorithms to compare'):'Add a file to compare it with'):'That does not look like a known checksum length ('+e.length+' characters)'));
  if(vres)body.append(E('div',{class:'card'},[E('b',{},'Checksum file: '+vres.name+'  '),E('span',{class:vres.res.every(r=>r[1]==='OK')?'ok':'bad'},vres.res.every(r=>r[1]==='OK')?'all '+vres.res.length+' files OK':vres.res.filter(r=>r[1]!=='OK').length+' problem(s)'),...vres.res.map(r=>E('div',{style:'font-size:12px'},[E('span',{class:r[1]==='OK'?'ok':'bad',style:'display:inline-block;width:70px'},r[1]),r[0]+'  ',E('span',{class:'muted'},r[2])]))]));
  if(!HS.items.length)body.append(E('div',{class:'card',style:'text-align:center;padding:28px;border-style:dashed'},[E('div',{style:'font-size:34px'},'#'),E('div',{style:'font-weight:600;margin:6px 0'},'Drop files here to hash them'),E('div',{class:'muted'},'Hashes are computed on this device. Files in the demo folders have no content, so choose real files.')]));
  HS.items.forEach((it,idx)=>body.append(E('div',{class:'card',style:hit&&hit.it===it?'outline:2px solid #3ddc97':''},[E('div',{style:'display:flex;justify-content:space-between;gap:10px'},[E('b',{},it.f.name),E('span',{class:'muted'},hu(it.f.size)+(it.ms?' · '+Math.round(it.ms)+' ms':'')),E('span',{style:'flex:1'}),btn('✕',()=>{HS.items.splice(idx,1);draw()})]),...HS.algos.map(a=>{const v=it.h[a];const sh=v&&HS.upper?v.toUpperCase():v;return E('div',{style:'display:flex;gap:8px;align-items:center;margin:2px 0'},[E('span',{class:'muted',style:'width:62px;flex:none'},a),E('span',{class:'mono',style:'flex:1;word-break:break-all;font-size:11.5px;padding:1px 4px;border-radius:4px;'+(v&&v===e?'background:#1d7a4a;color:#fff':'')},v?sh:(it.busy===a?'calculating…':'…')),v&&v[0]!=='('?btn('Copy',()=>{navigator.clipboard&&navigator.clipboard.writeText(sh);ctx.toast(a+' copied')}):''])})])));
  /* text hash */
  const ti=E('input',{placeholder:'…or type text to hash',style:'flex:1'}),to=E('div',{class:'mono muted',style:'font-size:11px;word-break:break-all;margin-top:4px'});ti.oninput=async()=>{const b=new TextEncoder().encode(ti.value).buffer;const a=HS.algos[HS.algos.length-1]||'SHA-256';to.textContent=a+': '+await ALGO[a](b)};
  body.append(E('div',{class:'card'},[E('div',{style:'display:flex;gap:8px'},ti),to]));
  const fd=HS.items.length,done=HS.items.filter(i=>HS.algos.every(a=>i.h[a])).length;foot.append(E('b',{},fd+' file'+(fd===1?'':'s')),E('span',{},busy?'Hashing…':done+' done'),E('span',{class:'muted'},'Drag files onto this panel too'))};
 w.ondragover=e=>{e.preventDefault();body.classList.add('drop')};w.ondragleave=()=>body.classList.remove('drop');w.ondrop=e=>{e.preventDefault();body.classList.remove('drop');add(e.dataTransfer.files)};
 w.append(bar,body,foot);draw();if(HS.items.some(i=>HS.algos.some(a=>!i.h[a]))&&!busy)compute();return w}

/* ================= ASSISTANT (KaiChat-style) ================= */
const AI={cfg:()=>ST.get('ai',{prov:'builtin',url:'',model:'',key:'',temp:.7,sys:'You are Avenger, the assistant inside the Avenger Files file manager. Be brief and practical.'}),
 chats:()=>ST.get('chats',[]),save:c=>ST.set('chats',c)};
let aiAbort=null;
function builtinAnswer(q,ctx,ctxOn){const D=SESSION.disk,t=q.toLowerCase();const root=D&&D.root;
 const top=(n,k=5)=>n.k.slice(0,k).map(c=>'• '+c.n+(c.f?'':'/')+' — '+hu(c.s)).join('\n');
 if(/biggest|largest|most space|taking|using.*space|space/.test(t)&&root){const files=[];walk(root,f=>files.push(f));files.sort((a,b)=>b.s-a.s);return 'Scan of '+(root.n||'/')+' — '+hu(root.s)+' in '+num(root.c)+' files.\n\nLargest folders:\n'+top(D.cur||root)+'\n\nLargest files:\n'+files.slice(0,5).map(f=>'• '+pathOf(f)+' — '+hu(f.s)).join('\n')+'\n\nOpen Disk usage → Rings to explore it, or Largest files to sort and filter.'}
 if(/duplicat|same file|copies/.test(t)&&root){const by={};walk(root,f=>{(by[f.s+'|'+f.n]=by[f.s+'|'+f.n]||[]).push(f)});const g=Object.values(by).filter(x=>x.length>1).sort((a,b)=>b[0].s*(b.length-1)-a[0].s*(a.length-1));return g.length?g.length+' sets of duplicates, '+hu(g.reduce((a,x)=>a+x[0].s*(x.length-1),0))+' wasted. Biggest:\n'+g.slice(0,4).map(x=>'• '+x[0].n+' × '+x.length+' ('+hu(x[0].s)+' each)').join('\n')+'\n\nUse Duplicates to keep the newest copy and trash the rest.':'No duplicates in the current scan.'}
 if(/type|kind|video|music|picture|photo/.test(t)&&root){const by={};walk(root,f=>{const c=catOf(f.x);by[c]=(by[c]||0)+f.s});return 'By type:\n'+Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([c,s])=>'• '+c+' — '+hu(s)+' ('+(s/root.s*100).toFixed(0)+'%)').join('\n')}
 if(/free|clean|tidy|sweep|clear|cache/.test(t))return 'Quick wins:\n1. Sweeper — empty Trash, thumbnails, package and shader caches.\n2. Duplicates — keep the newest copy of repeated files.\n3. Disk usage → Largest files — look for old ISOs, recordings and installers.\n\nAsk me "what is biggest?" after a scan and I will point at the exact folders.';
 if(/hash|checksum|verify|sha|md5/.test(t))return 'Use the Hashes tool: add the file, paste the checksum the download page gives you and it tells you if it matches. A checksum file (SHA256SUMS) can be verified in one go with “Verify checksum file…”.';
 if(/upload|ftp|sftp|server|transfer/.test(t))return 'Open Transfer: pick a saved site in the Site Manager (or Quickconnect), then drag files between the Local and Remote panes. SFTP, FTP and FTPS are supported on the desktop; the demo servers live in this browser.';
 if(ctxOn&&ctxOn.listing&&ctxOn.listing.length)return 'This folder ('+ctxOn.folder+') has '+ctxOn.listing.length+' items. '+ctxOn.listing.slice(0,12).join(', ')+(ctxOn.listing.length>12?'…':'')+'.\n\nI am the built-in helper (no AI service connected): I can answer questions about disk usage, duplicates, file types, sweeping and hashes. Connect Avenger, an OpenAI-compatible service or a local Ollama model with ⚙ for open-ended questions.';
 return 'I am the built-in helper (no AI service connected). Try “what is taking the most space?”, “find duplicates”, “how do I free space?” or connect Avenger, an OpenAI-compatible service or a local model with ⚙ for open-ended chat.'}
async function aiAsk(msgs,sys,onTok,ctxOn,q){const c=AI.cfg();aiAbort=new AbortController();const sig=aiAbort.signal;
 try{
  if(c.prov==='builtin'){await new Promise(r=>setTimeout(r,350));return builtinAnswer(q,null,ctxOn)}
  if(c.prov==='avenger'){if(!c.key)return'Add your API key with ⚙ first.';const r=await fetch((c.url||'https://api.anthropic.com')+'/v1/messages',{method:'POST',signal:sig,headers:{'content-type':'application/json','x-api-key':c.key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:c.model||'claude-sonnet-5-5',max_tokens:1500,temperature:c.temp,system:sys,messages:msgs})});const j=await r.json();return j.content?j.content.map(x=>x.text).join(''):JSON.stringify(j.error||j)}
  if(c.prov==='openai'){const r=await fetch((c.url||'https://api.openai.com')+'/v1/chat/completions',{method:'POST',signal:sig,headers:{'content-type':'application/json',authorization:'Bearer '+c.key},body:JSON.stringify({model:c.model,temperature:c.temp,messages:[{role:'system',content:sys},...msgs]})});const j=await r.json();return j.choices?j.choices[0].message.content:JSON.stringify(j.error||j)}
  const r=await fetch((c.url||'http://localhost:11434')+'/api/chat',{method:'POST',signal:sig,body:JSON.stringify({model:c.model||'llama3.2',stream:true,options:{temperature:c.temp},messages:[{role:'system',content:sys},...msgs]})});const rd=r.body.getReader(),dec=new TextDecoder();let out='',buf='';
  for(;;){const {done,value}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});const lines=buf.split('\n');buf=lines.pop();for(const l of lines){if(!l.trim())continue;try{const j=JSON.parse(l);if(j.message&&j.message.content){out+=j.message.content;onTok&&onTok(out)}}catch{}}}return out||'(no answer)'
 }catch(e){if(e.name==='AbortError')return null;return'Could not reach the assistant ('+e.message+'). Check the address and key with ⚙. A browser needs the service to allow it; the desktop version has no such limit.'}}
function md(txt){const root=E('div');const parts=txt.split(/```/);parts.forEach((p,i)=>{if(i%2){const nl=p.indexOf('\n'),code=nl>=0?p.slice(nl+1):p;const pre=E('pre',{},E('code',{},code.replace(/\n$/,'')));const cp=E('button',{style:'position:absolute;right:6px;top:6px;font-size:11px',onclick:()=>{navigator.clipboard&&navigator.clipboard.writeText(code)}},'Copy');pre.append(cp);root.append(pre)}else{const span=E('div');span.innerHTML=p.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/`([^`\n]+)`/g,'<code>$1</code>').replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>');root.append(span)}});return root}
function secAI(ctx){
 const w=E('div',{style:'display:flex;flex:1;min-height:0;position:relative'}),side=E('div',{style:'width:180px;flex:none;border-right:1px solid var(--line);display:flex;flex-direction:column;padding:6px;gap:4px'}),col=E('div',{style:'flex:1;min-width:0;display:flex;flex-direction:column'});
 let chats=AI.chats();if(!chats.length)chats=[{id:'c'+Date.now(),title:'New chat',msgs:[]}];let cid=SESSION.chat&&chats.find(c=>c.id===SESSION.chat)?SESSION.chat:chats[0].id;SESSION.chat=cid;
 const ctxOpt=ST.get('aictx',{folder:true,sel:true,scan:true});const cur=()=>chats.find(c=>c.id===cid);let busy=false,att=null;
 const context=()=>{const pane=ctx.pane(),ent=Object.keys((ctx.node(pane.path)||{}).c||{});const parts=[];const o={folder:pstr(pane),listing:ent.slice(0,200),selected:[...pane.sel]};
  if(ctxOpt.folder)parts.push('Folder: '+o.folder+'\nItems ('+ent.length+'):\n'+ent.slice(0,200).join('\n'));if(ctxOpt.sel&&o.selected.length)parts.push('Selected: '+o.selected.join(', '));
  const D=SESSION.disk;if(ctxOpt.scan&&D&&D.root){const files=[];walk(D.root,f=>files.push(f));files.sort((a,b)=>b.s-a.s);parts.push('Disk scan of '+(D.root.n||'/')+': '+hu(D.root.s)+', '+D.root.c+' files.\nLargest folders: '+D.root.k.slice(0,6).map(c=>c.n+' '+hu(c.s)).join('; ')+'\nLargest files: '+files.slice(0,6).map(f=>f.n+' '+hu(f.s)).join('; '))}
  if(att)parts.push('Attached file '+att.name+':\n'+att.text.slice(0,12000));return {text:parts.join('\n\n'),obj:o}};
 const pstr=pane=>ctx.pstr(pane.path);
 const save=()=>AI.save(chats);
 const send=async(q,regen)=>{if(busy||!q)return;const ch=cur();if(!regen)ch.msgs.push({r:'user',c:q});const a={r:'assistant',c:''};ch.msgs.push(a);if(ch.title==='New chat'&&!regen)ch.title=q.slice(0,28);busy=true;draw();
  const cx=context(),sys=AI.cfg().sys+'\n\n'+cx.text;const hist=ch.msgs.slice(0,-1).map(m=>({role:m.r,content:m.c}));
  const res=await aiAsk(hist,sys,t=>{a.c=t;const el_=col.querySelector('.msg.a:last-child');el_&&(el_.replaceWith(msgEl(a)));scroll()},cx.obj,q);busy=false;if(res===null){a.c=a.c||'(stopped)'}else a.c=res;save();draw()};
 const scroll=()=>{const l=col.querySelector('.pad');l&&(l.scrollTop=1e9)};
 const msgEl=m=>{const d=E('div',{class:'msg '+(m.r==='user'?'u':'a')});d.append(m.r==='user'?document.createTextNode(m.c):md(m.c||'…'));return d};
 const settings=()=>{const c=AI.cfg(),mo=E('div',{class:'mdl'}),bx=E('div',{style:'width:min(420px,92%);display:flex;flex-direction:column;gap:7px'});mo.append(bx);const f=(k,l,t,ph)=>E('label',{style:'display:flex;flex-direction:column;gap:2px'},[E('span',{class:'muted',style:'font-size:11px'},l),E(k==='sys'?'textarea':'input',{type:t||'text',placeholder:ph||'',rows:k==='sys'?4:null,value:k==='sys'?null:(c[k]??''),oninput:e=>{const n=AI.cfg();n[k]=t==='number'?+e.target.value:e.target.value;ST.set('ai',n)}},k==='sys'?c[k]:[])]);
  bx.append(E('h3',{style:'margin:0'},'Assistant settings'),E('label',{style:'display:flex;flex-direction:column;gap:2px'},[E('span',{class:'muted',style:'font-size:11px'},'Service'),E('select',{onchange:e=>{const n=AI.cfg();n.prov=e.target.value;ST.set('ai',n)}},[['builtin','Built-in helper (offline)'],['ollama','Local model (Ollama)'],['openai','OpenAI-compatible'],['avenger','Avenger']].map(([v,l])=>E('option',{value:v,selected:c.prov===v},l)))]),f('url','Address (blank = default)','text','https://…'),f('model','Model','text','claude-sonnet-5-5 / llama3.2 / gpt-…'),f('key','API key (kept in this browser only)','password'),f('temp','Creativity (0–1)','number'),f('sys','Persona / instructions'),E('div',{style:'display:flex;justify-content:flex-end'},btn('Done',()=>mo.remove(),'p')));w.append(mo)};
 const draw=()=>{side.innerHTML='';col.innerHTML='';const ch=cur();
  side.append(btn('＋ New chat',()=>{const n={id:'c'+Date.now(),title:'New chat',msgs:[]};chats.unshift(n);cid=n.id;SESSION.chat=cid;save();draw()},'p'),E('div',{style:'flex:1;overflow:auto'},chats.map(c=>E('div',{class:'card',style:'cursor:pointer;margin:3px 0;padding:6px 8px;display:flex;justify-content:space-between;gap:4px;'+(c.id===cid?'outline:2px solid var(--accent)':''),onclick:()=>{cid=c.id;SESSION.chat=cid;draw()}},[E('span',{style:'overflow:hidden;text-overflow:ellipsis;white-space:nowrap'},c.title),E('span',{class:'muted',title:'Delete chat',onclick:e=>{e.stopPropagation();chats=chats.filter(x=>x!==c);if(!chats.length)chats=[{id:'c'+Date.now(),title:'New chat',msgs:[]}];if(cid===c.id)cid=chats[0].id;SESSION.chat=cid;save();draw()}},'✕')]))));
  const prov={builtin:'Built-in helper',ollama:'Local model',openai:'OpenAI-compatible',avenger:'Avenger'}[AI.cfg().prov];
  col.append(E('div',{class:'bar'},[E('b',{class:'acc'},'✦ '+ch.title),E('span',{class:'muted'},'· '+prov),E('span',{style:'flex:1'}),btn('Export',()=>{const t=ch.msgs.map(m=>'**'+(m.r==='user'?'You':'Avenger')+'**\n\n'+m.c).join('\n\n---\n\n');const a=E('a',{href:URL.createObjectURL(new Blob([t],{type:'text/markdown'})),download:ch.title.replace(/\W+/g,'-')+'.md'});document.body.append(a);a.click();a.remove()}),btn('⚙ Settings',settings)]));
  const list=E('div',{class:'pad'});if(!ch.msgs.length)list.append(E('div',{class:'muted',style:'margin:6px 0 10px'},'Ask about this folder, your disk usage, duplicates, hashes or transfers. The context chips below decide what I can see.'),E('div',{style:'display:flex;flex-wrap:wrap;gap:6px'},['What is taking the most space?','Find duplicates','How do I free up space?','What is in this folder?','Suggest how to organise this folder'].map(q=>btn(q,()=>send(q)))));
  ch.msgs.forEach((m,i)=>{const d=msgEl(m);if(m.r==='assistant'&&m.c&&!busy){d.append(E('div',{style:'margin-top:6px;display:flex;gap:6px'},[btn('Copy answer',()=>navigator.clipboard&&navigator.clipboard.writeText(m.c)),i===ch.msgs.length-1?btn('↻ Regenerate',()=>{ch.msgs.pop();send(ch.msgs[ch.msgs.length-1].c,true)}):'']))}list.append(d)});col.append(list);
  const chip=(k,l)=>E('span',{class:'chip'+(ctxOpt[k]?' on':''),onclick:()=>{ctxOpt[k]=!ctxOpt[k];ST.set('aictx',ctxOpt);draw()}},l);
  const inp=E('textarea',{rows:2,placeholder:'Message Avenger…  (Enter to send, Shift+Enter for a new line)',style:'flex:1;resize:none',onkeydown:e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();const v=inp.value.trim();inp.value='';send(v)}}});
  col.append(E('div',{style:'padding:6px 10px;border-top:1px solid var(--line)'},[E('div',{style:'display:flex;gap:6px;margin-bottom:6px;flex-wrap:wrap;align-items:center'},[E('span',{class:'muted'},'Context:'),chip('folder','📁 This folder'),chip('sel','☑ Selected files (Let it read the selected text file)'),chip('scan','◔ Disk scan (Let it see my last disk scan)'),att?E('span',{class:'chip on',onclick:()=>{att=null;draw()}},'📎 '+att.name+' ✕'):btn('📎 Attach text file',()=>{const i=E('input',{type:'file',style:'display:none'});i.onchange=async()=>{const f=i.files[0];if(f){att={name:f.name,text:await f.text()};draw()}};document.body.append(i);i.click()})]),E('div',{style:'display:flex;gap:6px;align-items:flex-end'},[inp,busy?btn('■ Stop',()=>aiAbort&&aiAbort.abort(),'p'):btn('Send',()=>{const v=inp.value.trim();inp.value='';send(v)},'p')])]));scroll();if(!busy)setTimeout(()=>inp.focus(),0)};
 w.append(side,col);draw();return w}

window.FilesTools={build,hu};
})();
