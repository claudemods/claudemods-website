/* Avenger Files — file manager with Places, tabs, split view, Info/Folders/Terminal panels, icon / compact / details views,
   editable breadcrumb, filter bar, hidden files, trash + restore, compress, properties, open-with, keyboard shortcuts.
   Uses the existing Claude explorer look (title bar, command bar, navigation pane). */
(()=>{
const css=`
.ex .sp{flex:1;display:flex;min-width:0;min-height:0}.ex .pane{flex:1;display:flex;flex-direction:column;min-width:0;border-left:1px solid var(--line)}.ex .pane:first-child{border-left:0}.ex .pane.act .pbar{box-shadow:inset 0 -2px var(--accent)}
.ex .pbar{display:flex;align-items:center;gap:2px;padding:5px 8px;background:rgba(var(--ovc),.04)}
.ex .pbar .addr{flex:1;display:flex;align-items:center;height:28px;border:1px solid var(--line);border-radius:6px;background:rgba(0,0,0,.25);padding:0 6px;overflow:hidden;min-width:0}
.ex .pbar .addr input{flex:1;background:none;border:0;outline:0;color:var(--fg);font:inherit}
.ex .cp{columns:3 190px;padding:6px 10px;overflow:auto;flex:1}.ex .cp .rw{display:flex;padding:2px 6px;break-inside:avoid}
.ex .fbar{display:flex;gap:8px;align-items:center;padding:5px 10px;border-top:1px solid var(--line);background:rgba(var(--ovc),.04)}.ex .fbar input{flex:1;background:rgba(0,0,0,.25);border:1px solid var(--line);border-radius:5px;color:var(--fg);padding:4px 8px;outline:0}
.ex .tmp{height:150px;flex:none;border-top:1px solid var(--line);background:#000;color:#5fd3c6;font:12px/1.4 'JetBrains Mono',monospace;padding:6px 10px;overflow:auto}.ex .tmp input{background:none;border:0;outline:0;color:#e4f1f8;font:inherit;width:70%}
.ex .inf{width:210px;flex:none;border-left:1px solid var(--line);padding:14px;text-align:center;overflow:auto}.ex .inf dl{text-align:left;margin-top:12px;color:var(--dim)}.ex .inf dd{color:var(--fg);margin-bottom:6px}
.ex .fold{width:170px;flex:none;border-right:1px solid var(--line);overflow:auto;padding:6px}.ex .fold div{padding:3px 6px;border-radius:5px;cursor:pointer;white-space:nowrap}.ex .fold div:hover{background:rgba(var(--ovc),.08)}
.ex .nh2{padding:8px 8px 3px;color:var(--dim);font-size:10px;letter-spacing:1px;text-transform:uppercase}
.ex .zm{width:90px;accent-color:var(--accent)}.ex .free{width:90px;height:6px;border-radius:3px;background:rgba(var(--ovc),.15);overflow:hidden}.ex .free i{display:block;height:100%;background:var(--accent)}
.ex .dlg{position:absolute;left:50%;top:80px;transform:translateX(-50%);width:340px;background:var(--pop);border:1px solid var(--line);border-radius:12px;padding:16px;z-index:30;box-shadow:0 10px 40px #000a}.ex .dlg dl{color:var(--dim);margin:10px 0}.ex .dlg dd{color:var(--fg);margin-bottom:6px}
.ex .gr .rw.hid,.ex .rw.hid{opacity:.55}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const H=(m,ch)=>D(m,ch||{}),ff=(ext,kb,m)=>F(ext,kb,m||NOW);
const mkHome=()=>{const p=JSON.parse(JSON.stringify(FS['This PC'].c));delete p['OS (C:)'];p['.config']=H(NOW,{claude:H(NOW,{'settings.conf':ff('txt',1)}),hypr:H(NOW,{'hyprland.conf':ff('conf',3),'claude-settings.conf':ff('conf',1)})});p['.local']=H(NOW);p['.cache']=H(NOW);p['.bashrc']=ff('sh',1);p['.profile']=ff('sh',1);p['repos']=H('2025-12-04T11:00',{'claude-desktop':H(NOW,{'README.md':ff('md',9),'CMakeLists.txt':ff('txt',4)})});return p};
const FSX={Home:H(NOW,mkHome()),'/':H(NOW,{bin:H(NOW),boot:H(NOW),dev:H(NOW),etc:H(NOW,{'fstab':ff('txt',1),'hostname':ff('txt',1),'pacman.conf':ff('conf',5)}),home:H(NOW,{spitfire:H(NOW)}),opt:H(NOW),usr:H(NOW,{bin:H(NOW),lib:H(NOW),share:H(NOW)}),var:H(NOW),tmp:H(NOW)}),Trash:H(NOW),Network:H(NOW)};
const T2={...TYPES,conf:'Configuration file',sh:'Shell script',zip:'ZIP archive',json:'JSON document',lnk:'Link'};
const kindName=(n)=>n.t==='d'?'Folder':(T2[n.ext]||n.ext.toUpperCase()+' file');
const RECENT=[['notes.md',['Home','Documents']],['sunset.png',['Home','Pictures']],['todo.txt',['Home','Documents']],['claude-desktop.iso',['Home','Downloads']]];
const OPENWITH={txt:['Avenger Editor','Avenger Terminal (vim)'],md:['Avenger Editor'],png:['Image Viewer'],jpg:['Image Viewer'],mp3:['Media Player'],mp4:['Media Player'],iso:['Disk Image Mounter'],sh:['Avenger Terminal','Avenger Editor'],zip:['Archive Manager'],conf:['Avenger Editor']};
BUILD.files=(b,w)=>{
  const mkPane=p=>({path:p,hist:[p],hi:0,sel:new Set(),q:'',edit:false});
  const T=[{panes:[mkPane(['Home'])],act:0,view:'details',split:false}];let cur=0,clip=null,flt=false,termHist=[];
  const P={places:true,info:false,folders:false,term:false};const O=S.fo=Object.assign({hidden:false,first:true,zoom:48,sortk:'name',sortd:1,previews:true},S.fo||{});
  const tab=()=>T[cur],pn=()=>tab().panes[tab().act];
  const node=pa=>{if(pa[0]==='Recent')return null;return pa.slice(1).reduce((o,k)=>o&&o.c&&o.c[k],FSX[pa[0]]);};
  const isDir=pa=>{const n=node(pa);return n&&n.t==='d'};
  const entries=p=>{if(p.path[0]==='Recent')return RECENT.map(([n,pa])=>[n,node([...pa,n])||ff('txt',1),pa]);const n=node(p.path);if(!n||!n.c)return[];let e=Object.entries(n.c);if(!O.hidden)e=e.filter(([k])=>!k.startsWith('.'));if(p.q)e=e.filter(([k])=>k.toLowerCase().includes(p.q.toLowerCase()));
    const k=O.sortk,d=O.sortd;e.sort((a,c)=>{if(O.first&&a[1].t!==c[1].t)return a[1].t==='d'?-1:1;const r=k==='name'?a[0].localeCompare(c[0]):k==='size'?(a[1].s||0)-(c[1].s||0):k==='date'?(a[1].m<c[1].m?-1:1):kindName(a[1]).localeCompare(kindName(c[1]));return r*d});return e};
  const pstr=pa=>pa[0]==='Home'?['~',...pa.slice(1)].join('/'):pa[0]==='/'?'/'+pa.slice(1).join('/'):pa.join('/');
  const go=(pa,pane)=>{pane=pane||pn();pane.hist=pane.hist.slice(0,pane.hi+1);pane.hist.push(pa);pane.hi=pane.hist.length-1;pane.path=pa;pane.sel=new Set();pane.q='';pane.edit=false;draw()};
  const toast2=t=>toast(t);
  const uniq=(c,n)=>{if(!c[n])return n;const m=n.match(/^(.*?)(\.[^.]*)?$/);let i=2,x;do{x=m[1]+' ('+i++ +')'+(m[2]||'')}while(c[x]);return x};
  const dirNode=pane=>{const n=node(pane.path);return n&&n.t==='d'&&pane.path[0]!=='Network'?n:null};
  const mk=(kind)=>{const pane=pn(),d=dirNode(pane);if(!d)return toast2('Open a folder first');const nm=uniq(d.c,kind==='folder'?'New Folder':kind==='text'?'New File.txt':'New Link.lnk');d.c[nm]=kind==='folder'?H(new Date().toISOString().slice(0,16)):ff(kind==='text'?'txt':'lnk',0,new Date().toISOString().slice(0,16));pane.sel=new Set([nm]);pane.ren=nm;draw()};
  const trash=(perm)=>{const pane=pn(),d=dirNode(pane);if(!d||!pane.sel.size)return;pane.sel.forEach(n=>{const x=d.c[n];delete d.c[n];if(pane.path[0]!=='Trash'&&!perm){x._from=pane.path;FSX.Trash.c[uniq(FSX.Trash.c,n)]=x}});toast2((pane.path[0]==='Trash'||perm?'Deleted ':'Moved to Trash: ')+pane.sel.size+' item(s)');pane.sel=new Set();draw()};
  const restore=()=>{const pane=pn();if(pane.path[0]!=='Trash')return;pane.sel.forEach(n=>{const x=FSX.Trash.c[n];const to=x._from||['Home'];const d=node(to);if(d){delete x._from;d.c[uniq(d.c,n)]=x;delete FSX.Trash.c[n]}});pane.sel=new Set();toast2('Restored');draw()};
  const emptyTrash=()=>{FSX.Trash.c={};toast2('Trash emptied');draw()};
  const copy=cut=>{const pane=pn();if(!pane.sel.size)return;clip={cut,path:[...pane.path],names:[...pane.sel]};toast2((cut?'Cut ':'Copied ')+pane.sel.size+' item(s)');draw()};
  const paste=()=>{const pane=pn(),d=dirNode(pane);if(!clip||!d)return;const src=node(clip.path);clip.names.forEach(n=>{if(!src||!src.c[n])return;const nn=uniq(d.c,n);d.c[nn]=clip.cut?src.c[n]:JSON.parse(JSON.stringify(src.c[n]));if(clip.cut)delete src.c[n]});if(clip.cut)clip=null;toast2('Pasted');draw()};
  const dup=()=>{const pane=pn(),d=dirNode(pane);if(!d)return;pane.sel.forEach(n=>{d.c[uniq(d.c,n)]=JSON.parse(JSON.stringify(d.c[n]))});draw()};
  const compress=()=>{const pane=pn(),d=dirNode(pane);if(!d||!pane.sel.size)return;const n=[...pane.sel][0];d.c[uniq(d.c,(pane.sel.size>1?'Archive':n)+'.zip')]=ff('zip',pane.sel.size*120,new Date().toISOString().slice(0,16));toast2('Compressed to .zip');draw()};
  const extract=()=>{const pane=pn(),d=dirNode(pane);pane.sel.forEach(n=>{if(/\.zip$/.test(n)){const f=uniq(d.c,n.replace(/\.zip$/,''));d.c[f]=H(NOW,{'extracted.txt':ff('txt',1)});toast2('Extracted to '+f)}});draw()};
  const rename=()=>{const pane=pn();if(pane.sel.size===1){pane.ren=[...pane.sel][0];draw()}};
  const commitRename=(old,nv)=>{const pane=pn(),d=dirNode(pane);pane.ren=null;nv=nv.trim();if(d&&nv&&nv!==old&&!d.c[nv]&&!/\//.test(nv)){d.c[nv]=d.c[old];delete d.c[old];pane.sel=new Set([nv])}draw()};
  const open=(name,pane,extra)=>{pane=pane||pn();const pa=extra||pane.path;const n=node([...pa,name]);if(!n)return;if(n.t==='d')go([...pa,name],pane);else{const x=OPENWITH[n.ext];if(n.ext==='txt'||n.ext==='md'||n.ext==='conf'||n.ext==='sh'){openApp('edit');toast2('Opened '+name+' in Avenger Editor')}else toast2('Opening '+name+(x?' with '+x[0]:'')+' (demo)')}};
  const props=()=>{const pane=pn(),d=dirNode(pane);const names=pane.sel.size?[...pane.sel]:[];const n=names.length===1?d.c[names[0]]:null;const dlg=el('div',{class:'dlg'},[el('b',{},names.length===1?names[0]:names.length?names.length+' items':pstr(pane.path)),el('dl',{},n?[el('dt',{},'Type'),el('dd',{},kindName(n)),el('dt',{},'Location'),el('dd',{},pstr(pane.path)),...(n.t==='f'?[el('dt',{},'Size'),el('dd',{},fsize(n))]:[el('dt',{},'Contains'),el('dd',{},Object.keys(n.c).length+' items')]),el('dt',{},'Modified'),el('dd',{},fdate(n.m)),el('dt',{},'Permissions'),el('dd',{},'rw-r--r--  spitfire:spitfire')]:[el('dt',{},'Location'),el('dd',{},pstr(pane.path)),el('dt',{},'Items'),el('dd',{},entries(pane).length+'')]),el('button',{class:'cb',style:'margin-left:auto',onclick:()=>dlg.remove()},'Close')]);ex.append(dlg)};
  const ex=el('div',{class:'ex',tabindex:'0'});
  const menu=(x,y,items)=>{[...ex.querySelectorAll('.exm')].forEach(m=>m.remove());const o=ex.getBoundingClientRect(),m=el('div',{class:'exm',style:`left:${Math.min(x-o.left,o.width-230)}px;top:${Math.min(y-o.top,o.height-items.length*28-10)}px;z-index:40`});
    items.forEach(it=>{if(it==='-')return m.append(el('div',{style:'height:1px;background:var(--line);padding:0;margin:3px 0'}));const [l,f,on,off]=it;const d=el('div',{style:off?'opacity:.4;pointer-events:none':'',onclick:()=>{m.remove();f()}},[el('span',{},l),el('span',{class:'ck'},on?'✓':'')]);m.append(d)});ex.append(m);
    const offf=e=>{if(!m.contains(e.target)){m.remove();document.removeEventListener('pointerdown',offf,true)}};setTimeout(()=>document.addEventListener('pointerdown',offf,true),0)};
  const anchorMenu=(el0,items)=>{const r=el0.getBoundingClientRect();menu(r.left,r.bottom+2,items)};
  /* Open with: the usual apps, or "Select app…" to search everything installed */
  const openWithDlg=(file,ext)=>{ex.querySelectorAll('.owd').forEach(x=>x.remove());
    const shade=el('div',{class:'owd',style:'position:absolute;inset:0;z-index:50;background:#000a;display:flex;align-items:center;justify-content:center',onpointerdown:e=>{if(e.target===shade)shade.remove()}});
    const box=el('div',{style:'width:min(560px,94%);max-height:92%;display:flex;flex-direction:column;gap:10px;padding:16px;border-radius:12px;background:#0b1630;border:1px solid #00ffff;color:#fff'});shade.append(box);
    const run=a=>{shade.remove();openApp(a.id);toast2('Opened '+file+' with '+a.name)};
    const head=t=>el('div',{},[el('b',{style:'color:#00ffff;font-size:15px'},t),el('div',{style:'font-size:12px;opacity:.75'},file)]);
    const btn=(t,f)=>el('button',{style:'padding:7px 16px;border-radius:16px;border:1px solid #00ffff;background:transparent;color:#fff;cursor:pointer',onclick:f},t);
    const apps=Object.values(byId).filter((a,i,l)=>a.name&&a.id!=='welcome'&&l.findIndex(x=>x.name===a.name)===i).sort((a,b)=>a.name.localeCompare(b.name));
    const first=()=>{box.innerHTML='';const usual=(OPENWITH[ext]||['Avenger Editor']).map(nm=>apps.find(a=>a.name===nm.replace(/ \(.*/,''))).filter(Boolean);
      box.append(head('Open with'),...usual.map(a=>el('div',{class:'ni',style:'display:flex;gap:10px;align-items:center;padding:8px',onclick:()=>run(a)},[icon(a,22),a.name])),el('div',{style:'display:flex;justify-content:space-between'},[btn('Select app…',pick),btn('Cancel',()=>shade.remove())]))};
    const pick=()=>{box.innerHTML='';const grid=el('div',{style:'display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:6px;overflow:auto;height:300px;align-content:start'});
      const found=()=>{const t=q.value.trim().toLowerCase();return apps.filter(a=>a.name.toLowerCase().includes(t))};
      const fill=()=>{grid.innerHTML='';found().forEach(a=>grid.append(el('div',{class:'cell',style:'display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 4px;text-align:center;font-size:11px;border-radius:8px;cursor:pointer',onclick:()=>run(a)},[icon(a,34),a.name])))};
      const q=el('input',{type:'search',placeholder:'Search apps…',style:'width:100%;box-sizing:border-box;padding:9px 14px;border-radius:18px;border:1px solid #00ffff;background:#06102a;color:#fff;outline:0',oninput:fill,onkeydown:e=>{e.stopPropagation();if(e.key==='Enter'&&found()[0])run(found()[0])}});
      box.append(head('Select an app'),el('div',{style:'font-size:11px;opacity:.6'},'/usr/share/applications'),q,grid,el('div',{style:'display:flex;justify-content:space-between'},[btn('← Back',first),btn('Cancel',()=>shade.remove())]));fill();q.focus()};
    first();ex.append(shade)};
  const ctxItems0=(pane,name)=>{const hasSel=pane.sel.size>0,isTr=pane.path[0]==='Trash',n=name&&node([...pane.path,name]);return hasSel?[['Open',()=>open(name,pane)],...(n&&n.t==='d'?[['Open in new tab',()=>{T.push({panes:[mkPane([...pane.path,name])],act:0,view:tab().view,split:false});cur=T.length-1;draw()}],['Open Terminal Here',()=>{P.term=true;termHist=[];draw()}]]:[['Open With…',()=>openWithDlg(name,n&&n.ext)]]),'-',['Cut',()=>copy(true)],['Copy',()=>copy(false)],['Rename…',rename,0,pane.sel.size!==1],['Duplicate Here',dup],'-',['Compress to .zip',compress],['Extract here',extract,0,!/\.zip$/.test(name||'')],['Copy Location',()=>{navigator.clipboard&&navigator.clipboard.writeText(pstr(pane.path)+'/'+(name||''));toast2('Location copied')}],'-',...(isTr?[['Restore',restore]]:[]),[isTr?'Delete Permanently':'Move to Trash',()=>trash(isTr)],['Properties',props]]:
    [['Create New ▸ Folder…',()=>mk('folder')],['Create New ▸ Text File',()=>mk('text')],['Paste',paste,0,!clip],'-',['Open Terminal Here',()=>{P.term=true;draw()}],['Select All',()=>{pane.sel=new Set(entries(pane).map(e=>e[0]));draw()}],['Invert Selection',()=>{const all=entries(pane).map(e=>e[0]);pane.sel=new Set(all.filter(x=>!pane.sel.has(x)));draw()}],'-',['Show Hidden Files',()=>{O.hidden=!O.hidden;save();draw()},O.hidden],['Properties',props],...(isTr?[['Empty Trash',emptyTrash]]:[])]};
  const ctxItems=(pane,name)=>{const base=ctxItems0(pane,name),n=name&&node([...pane.path,name]),isD=!name||(n&&n.t==='d'),isIso=/\.(iso|img)$/i.test(name||''),isImg=/\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(name||''),isArc=/\.(zip|tar|gz|7z|rar|xz)$/i.test(name||'');
    const A_=(l,f)=>['✦ '+l,f];const tools=[];
    if(name&&!isD)tools.push(A_('Check hash…',()=>openTools('Hashes')));
    if(isImg)tools.push(A_('View with Avenger Viewer',()=>openApp('view')));
    if(isArc)tools.push(A_('Open with Avenger Archive',()=>openApp('archive')));
    if(name&&!isArc)tools.push(A_('Compress with Avenger Archive',()=>openApp('archive')));
    if(isIso)tools.push(A_('Write to USB drive…',()=>openApp('iso')),A_('Burn to disc…',()=>openApp('burn')));
    if(isD)tools.push(A_('Analyse disk usage…',()=>openTools('Disk usage',true)),A_('Find duplicate files…',()=>openTools('Duplicates')),A_('Sweep caches…',()=>openTools('Sweeper')));
    if(name)tools.push(A_('Upload to server…',()=>openTools('Transfer')),A_('Send to phone…',()=>openApp('link')),A_('Ask Claude about this…',()=>openTools('Assistant')));
    return [...base,'-',...tools]};
  // ---- Tools workspace (disk usage, duplicates, sweeper, transfer, hashes, assistant) lives only inside Avenger Files
  const sizeKB=n=>n.t==='f'?n.s:Object.values(n.c||{}).reduce((a,x)=>a+sizeKB(x),0);
  const toolsCtx={O,node,dirNode,pstr,uniq,ff,FSX,RECENT,toast:toast2,
    pane:()=>pn(),go:pa=>go(pa,pn()),mkdir:()=>H(new Date().toISOString().slice(0,16)),
    trashPath:pa=>{const par=node(pa.slice(0,-1)),nm=pa[pa.length-1];if(!par||!par.c||!par.c[nm])return;const x=par.c[nm];delete par.c[nm];x._from=pa.slice(0,-1);FSX.Trash.c[uniq(FSX.Trash.c,nm)]=x;draw()},
    trashBytes:()=>sizeKB(FSX.Trash)*1024,emptyTrash:()=>{FSX.Trash.c={};draw()},
    redraw:()=>draw(),close:()=>{P.tools=false;draw()}};
  const openTools=(tabName,rescan)=>{if(tabName)O.toolsTab=tabName;P.tools=true;P.ft=null;draw()};
  const store_={get:(k,d)=>{try{return JSON.parse(localStorage.getItem('cm.'+k))??d}catch{return d}},set:(k,v)=>localStorage.setItem('cm.'+k,JSON.stringify(v))};
  const iconOf=(name,n,s)=>n.t==='f'?SVG.file(n.ext,s):(pstr([]),SVG.folder(SPECIAL[name]||'plain',s));
  const drawPane=(pane,idx)=>{const t=tab(),isAct=t.act===idx;const root=el('div',{class:'pane'+(isAct?' act':''),onpointerdown:()=>{if(t.act!==idx){t.act=idx;draw()}}});
    // breadcrumb bar
    const addr=el('div',{class:'addr',onclick:e=>{if(e.target===addr){pane.edit=true;draw()}}});
    if(pane.edit){const i=el('input',{value:pstr(pane.path),onkeydown:e=>{e.stopPropagation();if(e.key==='Enter'){let v=i.value.trim();let pa=v.startsWith('~')?['Home',...v.slice(1).split('/').filter(Boolean)]:v.startsWith('/')?['/',...v.split('/').filter(Boolean)]:null;if(pa&&isDir(pa))go(pa,pane);else{toast2('Folder not found');pane.edit=false;draw()}}if(e.key==='Escape'){pane.edit=false;draw()}},onblur:()=>{pane.edit=false;draw()}});addr.append(i);setTimeout(()=>{i.focus();i.select()},10)}
    else{pane.path.forEach((p,i)=>{addr.append(el('span',{class:'ch'},i?'›':''),el('span',{class:'sg',onclick:()=>go(pane.path.slice(0,i+1),pane)},i===0&&p==='Home'?'🏠 Home':p))})}
    root.append(el('div',{class:'pbar'},[addr]));
    // list
    const e=entries(pane);const view=t.view;const list=el('div',{class:'ls'+(view==='icons'?' gr':view==='compact'?' cp':'')});
    if(view==='icons')list.style.gridTemplateColumns=`repeat(auto-fill,minmax(${O.zoom+44}px,1fr))`;
    if(view==='details'){const hd=el('div',{class:'hd'});[['name','Name'],['date','Date modified'],['type','Type'],['size','Size']].forEach(([k,l])=>hd.append(el('div',{onclick:()=>{O.sortk===k?O.sortd*=-1:(O.sortk=k,O.sortd=1);save();draw()}},l+(O.sortk===k?(O.sortd>0?' ˄':' ˅'):''))));root.append(hd)}
    if(!e.length)list.append(el('div',{style:'grid-column:1/-1;text-align:center;color:var(--dim);padding:40px'},pane.q?'No items match.':pane.path[0]==='Trash'?'Trash is empty.':pane.path[0]==='Network'?'No network locations configured.':'This folder is empty.'));
    e.forEach(([name,n,from])=>{const s=view==='icons'?O.zoom:16,r=el('div',{class:'rw'+(pane.sel.has(name)?' sel':'')+(name.startsWith('.')?' hid':'')});
      const nm=el('div',{class:'nm'},[el('span',{html:iconOf(name,n,s),style:'display:flex'})]);
      if(pane.ren===name){const i=el('input',{value:name,onclick:ev=>ev.stopPropagation(),onkeydown:ev=>{ev.stopPropagation();if(ev.key==='Enter')commitRename(name,i.value);if(ev.key==='Escape'){pane.ren=null;draw()}},onblur:()=>{if(pane.ren===name)commitRename(name,i.value)}});nm.append(i);setTimeout(()=>{i.focus();i.select()},10)}else nm.append(el('span',{},name));
      r.append(nm);if(view==='details')r.append(el('div',{},fdate(n.m)),el('div',{},kindName(n)),el('div',{style:'text-align:right'},n.t==='f'?fsize(n):Object.keys(n.c||{}).length+' items'));
      r.addEventListener('click',ev=>{ev.stopPropagation();t.act=idx;if(ev.ctrlKey||ev.metaKey){pane.sel.has(name)?pane.sel.delete(name):pane.sel.add(name)}else if(ev.shiftKey&&pane.sel.size){const names=e.map(x=>x[0]),a=names.indexOf([...pane.sel].pop()),c=names.indexOf(name);names.slice(Math.min(a,c),Math.max(a,c)+1).forEach(x=>pane.sel.add(x))}else pane.sel=new Set([name]);draw()});
      r.addEventListener('dblclick',()=>open(name,pane,from));
      r.addEventListener('contextmenu',ev=>{ev.preventDefault();ev.stopPropagation();t.act=idx;if(!pane.sel.has(name))pane.sel=new Set([name]);draw();menu(ev.clientX,ev.clientY,ctxItems(pane,name))});list.append(r)});
    list.addEventListener('click',()=>{t.act=idx;if(pane.sel.size){pane.sel=new Set();draw()}});list.addEventListener('contextmenu',ev=>{ev.preventDefault();t.act=idx;menu(ev.clientX,ev.clientY,ctxItems(pane,null))});
    root.append(list);return root};
  const draw=()=>{ex.innerHTML='';const t=tab(),pane=pn();
    const tabs=el('div',{class:'tabs'},[...T.map((x,i)=>el('div',{class:'tab',style:i===cur?'':'opacity:.6',onclick:()=>{cur=i;draw()}},[el('span',{html:SVG.folder('plain',16)}),el('span',{},x.panes[x.act].path.slice(-1)[0]),el('span',{class:'x',onclick:ev=>{ev.stopPropagation();if(T.length===1)return closeWin(w);T.splice(i,1);cur=Math.min(cur,T.length-1);draw()}},'✕')])),el('div',{class:'plus',onclick:()=>{T.push({panes:[mkPane(['Home'])],act:0,view:t.view,split:false});cur=T.length-1;draw()}},'+')]);
    const nav=el('div',{class:'nav'});const ib=(g,tt,f,off)=>el('div',{class:'ib'+(off?' off':''),title:tt,onclick:f},g);
    nav.append(ib('←','Back (Alt+←)',()=>{if(pane.hi>0){pane.hi--;pane.path=pane.hist[pane.hi];pane.sel=new Set();draw()}},pane.hi<=0),ib('→','Forward (Alt+→)',()=>{if(pane.hi<pane.hist.length-1){pane.hi++;pane.path=pane.hist[pane.hi];pane.sel=new Set();draw()}},pane.hi>=pane.hist.length-1),ib('↑','Up (Alt+↑)',()=>{if(pane.path.length>1)go(pane.path.slice(0,-1))},pane.path.length<2),ib('⟳','Reload (F5)',draw),
      el('div',{style:'flex:1'}),el('input',{class:'srch',placeholder:'Search '+pane.path.slice(-1)[0]+' (Ctrl+F)',value:pane.q,oninput:ev=>{pane.q=ev.target.value;const p=ev.target.selectionStart;draw();const i=ex.querySelector('.srch');i.focus();i.setSelectionRange(p,p)}}));
    const cb=(l,f,tt,off)=>el('div',{class:'cb'+(off?' off':''),title:tt||l,onclick:f},l);
    const cmd=el('div',{class:'cmd'});let cNew,cSort,cView,cPanels,cMore;
    cNew=cb('＋ New ▾',()=>anchorMenu(cNew,[['📁 Folder…',()=>mk('folder')],['📄 Text File',()=>mk('text')],['🔗 Link to Location',()=>mk('link')]]));
    cSort=cb('⇅ Sort ▾',()=>anchorMenu(cSort,[['Name',()=>{O.sortk='name';save();draw()},O.sortk==='name'],['Size',()=>{O.sortk='size';save();draw()},O.sortk==='size'],['Modified',()=>{O.sortk='date';save();draw()},O.sortk==='date'],['Type',()=>{O.sortk='type';save();draw()},O.sortk==='type'],'-',['Descending',()=>{O.sortd*=-1;save();draw()},O.sortd<0],['Folders First',()=>{O.first=!O.first;save();draw()},O.first],['Show Hidden Files',()=>{O.hidden=!O.hidden;save();draw()},O.hidden]]));
    cView=cb('▦ View ▾',()=>anchorMenu(cView,[['Icons (Ctrl+1)',()=>{t.view='icons';draw()},t.view==='icons'],['Compact (Ctrl+2)',()=>{t.view='compact';draw()},t.view==='compact'],['Details (Ctrl+3)',()=>{t.view='details';draw()},t.view==='details'],'-',['Show Previews',()=>{O.previews=!O.previews;save();draw()},O.previews]]));
    cPanels=cb('☰ Panels ▾',()=>anchorMenu(cPanels,[['Places (F9)',()=>{P.places=!P.places;draw()},P.places],['Information (F11)',()=>{P.info=!P.info;draw()},P.info],['Folders (F7)',()=>{P.folders=!P.folders;draw()},P.folders],['Terminal (F4)',()=>{P.term=!P.term;draw()},P.term],'-',['Filter Bar (Ctrl+I)',()=>{flt=!flt;draw()},flt]]));
    cMore=cb('⋯',()=>anchorMenu(cMore,[['Select All (Ctrl+A)',()=>{pane.sel=new Set(entries(pane).map(e=>e[0]));draw()}],['Invert Selection (Ctrl+Shift+A)',()=>{const all=entries(pane).map(e=>e[0]);pane.sel=new Set(all.filter(x=>!pane.sel.has(x)));draw()}],'-',['Open Terminal Here (Shift+F4)',()=>{P.term=true;draw()}],['Properties (Alt+Enter)',props]]));
    const sp=cb('◫ Split',()=>{t.split=!t.split;if(t.split&&t.panes.length<2)t.panes.push(mkPane([...pane.path]));draw()},'Split view (F3)');if(t.split)sp.style.background='rgba(var(--ovc),.14)';
    const vb=(l,v)=>{const x=cb(l,()=>{t.view=v;draw()},v+' view');if(t.view===v)x.classList.add('act');return x};
    const cInfo=cb('ⓘ Info',()=>{P.info=!P.info;draw()},'Information (F11)');if(P.info)cInfo.classList.add('act');
    const cSet=cb('Settings',()=>anchorMenu(cSet,[['Sort by name',()=>{O.sortk='name';save();draw()},O.sortk==='name'],['Sort by size',()=>{O.sortk='size';save();draw()},O.sortk==='size'],['Sort by modified',()=>{O.sortk='date';save();draw()},O.sortk==='date'],['Sort by type',()=>{O.sortk='type';save();draw()},O.sortk==='type'],'-',['Descending',()=>{O.sortd*=-1;save();draw()},O.sortd<0],['Folders First',()=>{O.first=!O.first;save();draw()},O.first],['Show Hidden Files',()=>{O.hidden=!O.hidden;save();draw()},O.hidden],'-',['Folders panel (F7)',()=>{P.folders=!P.folders;draw()},P.folders],['Terminal (F4)',()=>{P.term=!P.term;draw()},P.term],['Select All (Ctrl+A)',()=>{pane.sel=new Set(entries(pane).map(e=>e[0]));draw()}],['Properties (Alt+Enter)',props]]));
    cmd.append(cNew,cb('✂',()=>copy(true),'Cut',!pane.sel.size),cb('⧉',()=>copy(false),'Copy',!pane.sel.size),cb('Paste',paste,'Paste',!clip),cb('🗑',()=>trash(pane.path[0]==='Trash'),pane.path[0]==='Trash'?'Delete':'Move to Trash (Del)',!pane.sel.size),...(pane.path[0]==='Trash'?[cb('↩ Restore',restore,'',!pane.sel.size),cb('Empty Trash',emptyTrash)]:[]),el('div',{class:'vs'}),vb('☰ Details','details'),vb('▦ Icons','icons'),vb('≣ Compact','compact'),el('div',{class:'vs'}),sp,cInfo,cb('✦ Assistant',()=>openTools('Assistant'),'Ask about this folder'),cb('⚙ Tools',()=>{if(P.tools){P.tools=false;draw()}else openTools()},'Disk usage, duplicates, sweeper, transfer, hashes and the assistant'),cSet);
    cmd.prepend(...nav.querySelectorAll('.ib'),el('div',{class:'vs'}));{const sr=nav.querySelector('.srch');sr.placeholder='Filter (Enter = search subfolders)';cmd.append(sr)}
    // places
    const np=el('div',{class:'np'});const item=(k,l,f,on)=>np.append(el('div',{class:'ni'+(on?' on':''),onclick:f},[el('span',{html:k,style:'display:flex'}),l]));const at=(p0,p1)=>pane.path[0]===p0&&(p1===undefined?pane.path.length===1:pane.path[1]===p1);
    np.append(el('div',{class:'nh2'},'Places'));item(SVG.nav('home',16),'Home',()=>go(['Home']),at('Home'));['Desktop','Downloads','Documents','Pictures','Music','Videos'].forEach(n=>item(SVG.folder(SPECIAL[n],16),n,()=>go(['Home',n]),at('Home',n)));item(SVG.nav('bin',16),'Trash',()=>go(['Trash']),at('Trash'));
    np.append(el('div',{class:'nh2'},'Devices'));item(SVG.nav('drive',16),'Root',()=>go(['/']),at('/'));item(SVG.nav('drive',16),'nvme0n1p4 (173 GiB)',()=>toast2('Mounted at /mnt/data (demo)'));
    // folders tree panel
    const fold=el('div',{class:'fold'});const tree=(pa,d,depth)=>{Object.entries(node(pa).c).filter(([k,v])=>v.t==='d'&&(O.hidden||!k.startsWith('.'))).forEach(([k,v])=>{fold.append(el('div',{style:`padding-left:${6+depth*12}px`,onclick:()=>go([...pa,k])},'▸ '+k));if(depth<1&&pane.path.join('/').startsWith([...pa,k].join('/')))tree([...pa,k],v,depth+1)})};fold.append(el('div',{style:'font-weight:700',onclick:()=>go(['Home'])},'🏠 Home'));tree(['Home'],FSX.Home,0);
    // panes
    const sps=el('div',{class:'sp'},t.split?t.panes.slice(0,2).map((p,i)=>drawPane(p,i)):[drawPane(t.panes[0],0)]);
    // info panel
    const inf=el('div',{class:'inf'});{const d=dirNode(pane),n=d&&pane.sel.size===1?d.c[[...pane.sel][0]]:null,nm=n?[...pane.sel][0]:pane.path.slice(-1)[0];inf.append(el('div',{html:n?iconOf(nm,n,80):SVG.folder('plain',80),style:'margin:6px auto;width:80px'}),el('b',{},nm),el('dl',{},[el('dt',{},'Type'),el('dd',{},n?kindName(n):'Folder'),...(n?[el('dt',{},'Modified'),el('dd',{},fdate(n.m)),...(n.t==='f'?[el('dt',{},'Size'),el('dd',{},fsize(n))]:[el('dt',{},'Items'),el('dd',{},Object.keys(n.c).length+'')])]:[el('dt',{},'Items'),el('dd',{},entries(pane).length+'')])]))}
    const mid=el('div',{class:'mid'},[P.places?np:'',P.folders?fold:'',sps,P.info?inf:''].filter(Boolean));
    // terminal panel
    let term='';if(P.term){const cwd=pstr(pane.path);const out=el('div',{class:'tmp'},[...termHist.map(l=>el('div',{},l)),el('div',{},[el('span',{},cwd+' ❯ '),el('input',{onkeydown:ev=>{ev.stopPropagation();if(ev.key==='Enter'){const v=ev.target.value.trim();termHist.push(cwd+' ❯ '+v);if(v==='ls')termHist.push(entries(pane).map(e=>e[0]).join('  ')||'(empty)');else if(v.startsWith('cd ')){const d=v.slice(3);const pa=[...pane.path,d];if(d==='..')go(pane.path.slice(0,-1));else if(isDir(pa))go(pa);else termHist.push('cd: no such directory')}else if(v==='pwd')termHist.push(cwd);else if(v)termHist.push('claude-terminal: demo shell understands ls, cd, pwd');draw()}}})])]);term=out;setTimeout(()=>{const i=out.querySelector('input');i&&i.focus();out.scrollTop=out.scrollHeight},10)}
    const fb=flt?el('div',{class:'fbar'},['Filter:',el('input',{placeholder:'Filter by name',value:pane.q,oninput:ev=>{pane.q=ev.target.value;const p=ev.target.selectionStart;draw();const i=ex.querySelector('.fbar input');i.focus();i.setSelectionRange(p,p)}}),el('span',{style:'cursor:pointer',onclick:()=>{flt=false;pane.q='';draw()}},'✕')]):'';
    const n=entries(pane).length,tot=entries(pane).reduce((a,[,x])=>a+(x.t==='f'?x.s:0),0);
    const status=el('div',{class:'fst'},[el('span',{},n+' items'+(pane.sel.size?' · '+pane.sel.size+' selected':'')),el('span',{style:'margin-left:auto;cursor:pointer',onclick:()=>{P.places=!P.places;draw()}},P.places?'Hide places':'Show places')]);
    ex.append(tabs,cmd,mid,term,fb,status);if(P.tools&&window.FilesTools){if(!P.ft)P.ft=FilesTools.build(toolsCtx,O.toolsTab);ex.append(P.ft);requestAnimationFrame(()=>{if(P.ft)P.ft.style.top=(cmd.offsetTop+cmd.offsetHeight)+'px'})}};
  ex.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k=e.key,pane=pn(),t=tab();
    if(k==='Delete'){trash(e.shiftKey||pane.path[0]==='Trash');e.preventDefault()}else if(k==='F2'){rename();e.preventDefault()}else if(k==='F3'){t.split=!t.split;if(t.split&&t.panes.length<2)t.panes.push(mkPane([...pane.path]));draw();e.preventDefault()}else if(k==='F4'){P.term=!P.term;draw();e.preventDefault()}else if(k==='F5'){draw()}else if(k==='F7'){P.folders=!P.folders;draw()}else if(k==='F9'){P.places=!P.places;draw();e.preventDefault()}else if(k==='F11'){P.info=!P.info;draw();e.preventDefault()}else if(k==='F10'){mk('folder')}
    else if(k==='Enter'&&e.altKey){props()}else if(k==='Enter'&&pane.sel.size===1)open([...pane.sel][0]);else if(k==='Backspace'||(e.altKey&&k==='ArrowUp')){if(pane.path.length>1)go(pane.path.slice(0,-1));e.preventDefault()}else if(e.altKey&&k==='ArrowLeft'){if(pane.hi>0){pane.hi--;pane.path=pane.hist[pane.hi];draw()}}else if(e.altKey&&k==='ArrowRight'){if(pane.hi<pane.hist.length-1){pane.hi++;pane.path=pane.hist[pane.hi];draw()}}else if(e.altKey&&k==='.'){O.hidden=!O.hidden;save();draw()}
    else if(e.ctrlKey||e.metaKey){const c=k.toLowerCase();if(c==='c')copy(false);else if(c==='x')copy(true);else if(c==='v')paste();else if(c==='a'){const all=entries(pane).map(x=>x[0]);pane.sel=e.shiftKey?new Set(all.filter(x=>!pane.sel.has(x))):new Set(all);draw()}else if(c==='l'){pane.edit=true;draw()}else if(c==='f'||c==='i'){flt=true;draw();setTimeout(()=>{const i=ex.querySelector('.fbar input,.srch');i&&i.focus()},10)}else if(c==='t'){T.push({panes:[mkPane([...pane.path])],act:0,view:t.view,split:false});cur=T.length-1;draw()}else if(c==='w'){if(T.length>1){T.splice(cur,1);cur=Math.min(cur,T.length-1);draw()}else closeWin(w)}else if(c==='n'&&e.shiftKey)mk('folder');else if(c==='1'){t.view='icons';draw()}else if(c==='2'){t.view='compact';draw()}else if(c==='3'){t.view='details';draw()}else return;e.preventDefault()}});
  b.append(ex);draw();
};
})();
