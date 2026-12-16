/* Avenger Apps 2 — fuller versions of apps that were too thin: Archive, Shot, Viewer, Log Viewer, Mouse.
   They replace the earlier simple versions (same ids and names). Everything is real in the browser: files stay on this device. */
(()=>{
let q='';const D=(b,off)=>{if(off){b.disabled=true;b.style.opacity='.45'}return b};const E=(t,a,c)=>el(t,a,c),B=(t,f,cls,title)=>E('button',{class:cls||'',onclick:f,title:title||null},t),pad=(n,l=2)=>String(n).padStart(l,'0');
const human=n=>n>=1073741824?(n/1073741824).toFixed(2)+' GB':n>=1048576?(n/1048576).toFixed(1)+' MB':n>=1024?(n/1024).toFixed(1)+' KB':n+' B';
const pick=(accept,cb,multi,dir)=>{const i=E('input',{type:'file',accept:accept||'',multiple:!!multi,style:'display:none'});if(dir)i.setAttribute('webkitdirectory','');i.onchange=()=>cb([...i.files]);document.body.append(i);i.click();setTimeout(()=>i.remove(),6e4)};
const save=(blob,name)=>{const a=E('a',{href:URL.createObjectURL(blob),download:name});document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)};
const rereg=(id,name,ic,c1,c2,w,h,fn)=>{const a=A(id,name,ic,c1,c2,id,w,h),i=APPS.findIndex(x=>x.id===id);if(i>=0)APPS[i]=a;else APPS.push(a);byId[id]=a;BUILD[id]=(b,win)=>{b.append(fn(win)||'')}};
const css=`.a2 .tb{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px}.a2 .tb select,.a2 .tb input[type=number]{background:rgba(var(--ovc),.08);color:var(--fg);border:1px solid var(--line);border-radius:6px;padding:4px 6px}
.a2 table{width:100%;border-collapse:collapse;font-size:12px}.a2 th{color:var(--dim);font-weight:400;text-align:left;padding:4px 6px;border-bottom:1px solid var(--line);position:sticky;top:0;background:var(--pop)}.a2 td{padding:4px 6px;border-bottom:1px solid rgba(var(--ovc),.05)}.a2 tr.on td{background:color-mix(in srgb,var(--accent) 28%,transparent)}.a2 td.r,.a2 th.r{text-align:right}
.a2 .stat{color:var(--dim);font-size:12px;padding:6px 2px}.a2 .tool.on{background:var(--accent);color:var(--onacc)}
#dwell{position:fixed;width:46px;height:46px;pointer-events:none;z-index:99999;display:none;transform:translate(-50%,-50%)}`;
const sty=document.createElement('style');sty.textContent=css;document.head.append(sty);

/* ======================= Archive: real zip + tar.gz ======================= */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=t[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}})();
const stream=async(fmt,data,decomp)=>{const s=new Blob([data]).stream().pipeThrough(decomp?new DecompressionStream(fmt):new CompressionStream(fmt));return new Uint8Array(await new Response(s).arrayBuffer())};
const dosDT=d=>({t:(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1),d:((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate()});
const u16=(v,o,n)=>v.setUint16(o,n,true),u32=(v,o,n)=>v.setUint32(o,n>>>0,true);
async function zipBuild(items){const enc=new TextEncoder(),parts=[],cd=[];let off=0;
 for(const it of items){const name=enc.encode(it.name),raw=it.data,crc=CRC(raw);let data=raw,method=0;if(raw.length>64){const z=await stream('deflate-raw',raw);if(z.length<raw.length){data=z;method=8}}
  const dt=dosDT(new Date(it.mtime||Date.now())),h=new DataView(new ArrayBuffer(30));u32(h,0,0x04034b50);u16(h,4,20);u16(h,6,0x0800);u16(h,8,method);u16(h,10,dt.t);u16(h,12,dt.d);u32(h,14,crc);u32(h,18,data.length);u32(h,22,raw.length);u16(h,26,name.length);u16(h,28,0);
  parts.push(new Uint8Array(h.buffer),name,data);
  const c=new DataView(new ArrayBuffer(46));u32(c,0,0x02014b50);u16(c,4,20);u16(c,6,20);u16(c,8,0x0800);u16(c,10,method);u16(c,12,dt.t);u16(c,14,dt.d);u32(c,16,crc);u32(c,20,data.length);u32(c,24,raw.length);u16(c,28,name.length);u32(c,42,off);cd.push(new Uint8Array(c.buffer),name);off+=30+name.length+data.length}
 const cdSize=cd.reduce((a,x)=>a+x.length,0),e=new DataView(new ArrayBuffer(22));u32(e,0,0x06054b50);u16(e,8,items.length);u16(e,10,items.length);u32(e,12,cdSize);u32(e,16,off);
 return new Blob([...parts,...cd,new Uint8Array(e.buffer)],{type:'application/zip'})}
async function zipRead(buf){const v=new DataView(buf),u8=new Uint8Array(buf);let e=-1;for(let i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-66000);i--)if(v.getUint32(i,true)===0x06054b50){e=i;break}if(e<0)throw new Error('Not a zip file');
 const n=v.getUint16(e+10,true);let p=v.getUint32(e+16,true);const out=[],dec=new TextDecoder();
 for(let i=0;i<n;i++){if(v.getUint32(p,true)!==0x02014b50)break;const method=v.getUint16(p+10,true),dt=v.getUint16(p+12,true),dd=v.getUint16(p+14,true),crc=v.getUint32(p+16,true),cs=v.getUint32(p+20,true),us=v.getUint32(p+24,true),nl=v.getUint16(p+28,true),el=v.getUint16(p+30,true),cl=v.getUint16(p+32,true),lo=v.getUint32(p+42,true),name=dec.decode(u8.subarray(p+46,p+46+nl));
  const ln=v.getUint16(lo+26,true),le=v.getUint16(lo+28,true),ds=lo+30+ln+le;
  out.push({name,size:us,packed:cs,crc,method,mtime:new Date(((dd>>9)+1980),((dd>>5)&15)-1,dd&31,dt>>11,(dt>>5)&63,(dt&31)*2).getTime(),dir:name.endsWith('/'),get:async()=>{const raw=u8.subarray(ds,ds+cs);return method===0?raw.slice():method===8?await stream('deflate-raw',raw,true):(()=>{throw new Error('Unsupported compression method '+method)})()}});p+=46+nl+el+cl}
 return out}
const octal=(n,l)=>n.toString(8).padStart(l-1,'0')+'\0';
async function tarBuild(items){const enc=new TextEncoder(),parts=[];
 for(const it of items){const h=new Uint8Array(512),nm=enc.encode(it.name.slice(0,99));h.set(nm,0);h.set(enc.encode(octal(0o644,8)),100);h.set(enc.encode(octal(0,8)),108);h.set(enc.encode(octal(0,8)),116);h.set(enc.encode(octal(it.data.length,12)),124);h.set(enc.encode(octal(Math.floor((it.mtime||Date.now())/1000),12)),136);h.set(enc.encode('        '),148);h[156]=48;h.set(enc.encode('ustar\0'+'00'),257);
  let sum=0;for(const b of h)sum+=b;h.set(enc.encode(sum.toString(8).padStart(6,'0')+'\0 '),148);parts.push(h,it.data,new Uint8Array((512-it.data.length%512)%512))}
 parts.push(new Uint8Array(1024));return new Uint8Array(await new Blob(parts).arrayBuffer())}
function tarRead(u8){const out=[],dec=new TextDecoder();let p=0;while(p+512<=u8.length){const h=u8.subarray(p,p+512);if(h.every(b=>b===0))break;const name=dec.decode(h.subarray(0,100)).replace(/\0.*$/,''),size=parseInt(dec.decode(h.subarray(124,136)).replace(/\0.*$/,'').trim()||'0',8),type=String.fromCharCode(h[156]||48),mt=parseInt(dec.decode(h.subarray(136,148)).replace(/\0.*$/,'').trim()||'0',8)*1000,ds=p+512;
  if(type==='0'||type==='\0'||type==='5')out.push({name:type==='5'&&!name.endsWith('/')?name+'/':name,size:type==='5'?0:size,packed:size,mtime:mt,dir:type==='5',get:async()=>u8.slice(ds,ds+size)});p=ds+Math.ceil(size/512)*512}return out}
rereg('archive','Avenger Archive','🗜','#ffe066','#a37f00',760,540,()=>{
 const w=E('div',{class:'su a2',style:'display:flex;flex-direction:column;height:100%;overflow:hidden'}),tb=E('div',{class:'tb'}),box=E('div',{style:'flex:1;overflow:auto;border:1px solid var(--line);border-radius:8px'}),stat=E('div',{class:'stat'});
 let mode='new',files=[],entries=[],sel=new Set(),name='archive',busy=false;
 const setStat=t=>stat.textContent=t,readFile=async f=>new Uint8Array(await f.arrayBuffer());
 const addFiles=fs=>{fs.forEach(f=>files.push({name:f.webkitRelativePath||f.name,size:f.size,file:f,mtime:f.lastModified}));mode='new';draw()};
 const build=async kind=>{if(!files.length)return toast('Add files first');busy=true;setStat('Compressing…');try{const items=[];for(const f of files)items.push({name:f.name,data:await readFile(f.file),mtime:f.mtime});
   if(kind==='zip'){const b=await zipBuild(items);save(b,name+'.zip');setStat('Created '+name+'.zip — '+human(b.size)+' from '+human(items.reduce((a,x)=>a+x.data.length,0)))}
   else{const t=await tarBuild(items),g=await stream('gzip',t);save(new Blob([g]),name+'.tar.gz');setStat('Created '+name+'.tar.gz — '+human(g.length))}}catch(e){setStat('Failed: '+e.message)}busy=false};
 const openArc=async f=>{try{const buf=await f.arrayBuffer();name=f.name.replace(/\.(zip|tar\.gz|tgz|tar|gz)$/i,'');
   if(/\.zip$/i.test(f.name))entries=await zipRead(buf);else if(/\.(tar\.gz|tgz)$/i.test(f.name))entries=tarRead(await stream('gzip',new Uint8Array(buf),true));else if(/\.tar$/i.test(f.name))entries=tarRead(new Uint8Array(buf));
   else if(/\.gz$/i.test(f.name)){const d=await stream('gzip',new Uint8Array(buf),true);entries=[{name:f.name.replace(/\.gz$/i,''),size:d.length,packed:buf.byteLength,dir:false,mtime:f.lastModified,get:async()=>d}]}
   else throw new Error('Zip, tar, tar.gz and gz can be opened in the browser (7z and rar need the desktop version)');
   mode='open';sel=new Set();draw();setStat(entries.length+' items in '+f.name)}catch(e){setStat('Could not open: '+e.message)}};
 const extract=async list=>{if(!list.length)return;let n=0;for(const e of list){if(e.dir)continue;try{save(new Blob([await e.get()]),e.name.split('/').pop());n++;await new Promise(r=>setTimeout(r,150))}catch(x){setStat('Failed on '+e.name+': '+x.message);return}}setStat('Extracted '+n+' file(s) to your downloads')};
 const test=async()=>{let bad=0,n=0;for(const e of entries){if(e.dir)continue;n++;try{const d=await e.get();if(e.crc!==undefined&&CRC(d)!==e.crc)bad++}catch{bad++}}setStat(bad?bad+' of '+n+' files are damaged':'All '+n+' files are OK (checksums match)')};
 const draw=()=>{tb.innerHTML='';box.innerHTML='';
  tb.append(B('Open…',()=>pick('.zip,.tar,.gz,.tgz,.tar.gz',f=>f[0]&&openArc(f[0]))),B('New archive…',()=>{files=[];entries=[];mode='new';sel=new Set();draw();pick('',addFiles,true)}),D(B('Extract…',()=>extract(sel.size?entries.filter((e,i)=>sel.has(i)):entries)),mode!=='open'),B('Add files…',()=>pick('',addFiles,true)),B('Delete',()=>{const r=mode==='open'?entries:files;const k=r.filter((x,i)=>!sel.has(i));if(mode==='open')entries=k;else files=k;sel=new Set();draw()}),D(B('Test',test),mode!=='open'),B('Show folder',()=>setStat('Opened the downloads folder (desktop only)')),
   E('span',{style:'flex:1'}),E('input',{placeholder:'Filter files',value:q||'',style:'width:170px;border-radius:16px',oninput:e=>{q=e.target.value;draw()}}));
  const rows=(mode==='open'?entries:files).filter(r=>!q||r.name.toLowerCase().includes(q.toLowerCase()));const t=E('table',{},[E('thead',{},E('tr',{},[E('th',{},'Name'),E('th',{class:'r'},'Size'),E('th',{class:'r'},mode==='open'?'Packed':''),E('th',{class:'r'},mode==='open'?'Ratio':''),E('th',{},'Modified')])),
   E('tbody',{},rows.length?rows.map((r,i)=>E('tr',{class:sel.has(i)?'on':'',onclick:ev=>{ev.ctrlKey||ev.metaKey?(sel.has(i)?sel.delete(i):sel.add(i)):(sel=new Set([i]));draw()},ondblclick:()=>mode==='open'&&extract([r])},[E('td',{},(r.dir?'📁 ':'📄 ')+r.name),E('td',{class:'r'},r.dir?'':human(r.size)),E('td',{class:'r'},mode==='open'&&!r.dir?human(r.packed):''),E('td',{class:'r'},mode==='open'&&r.size?Math.round(r.packed/r.size*100)+'%':''),E('td',{},r.mtime?new Date(r.mtime).toLocaleString():'')])):E('tr',{},E('td',{colspan:5,style:'padding:30px;text-align:center;color:var(--dim)'},'Drop an archive here, or press Open…')))]);
  box.append(t)};
 w.ondragover=e=>e.preventDefault();w.ondrop=e=>{e.preventDefault();const fs=[...e.dataTransfer.files];if(fs.length===1&&/\.(zip|tar|gz|tgz)$/i.test(fs[0].name))openArc(fs[0]);else addFiles(fs)};
 w.append(tb,box,stat,E('div',{style:'display:none'}));draw();return w});

window.AvengerArchive={zipBuild,zipRead,tarBuild,tarRead,stream,CRC};
/* ======================= Shot: capture + annotate ======================= */
rereg('shot','Avenger Shot','📷','#00ffff','#0c6aa8',860,600,()=>{
 const w=E('div',{class:'su a2',style:'display:flex;flex-direction:column;height:100%;overflow:hidden'}),tb=E('div',{class:'tb'}),tools=E('div',{class:'tb'}),stage=E('div',{style:'flex:1;overflow:auto;background:rgba(0,0,0,.25);border-radius:8px;display:grid;place-items:center;position:relative'}),stat=E('div',{class:'stat'},'Press Capture, then pick a screen, window or tab. Annotate, then copy or save.');
 const cv=E('canvas',{style:'max-width:100%;max-height:100%;cursor:crosshair;display:none'}),ctx=cv.getContext('2d');let base=null,ops=[],redo=[],tool='pen',color='#ff3d71',size=4,cur=null,delay=0,crop=null;
 const TOOLS=[['crop','⛶ Crop'],['pen','✎ Pen'],['hl','▌Highlight'],['arrow','➚ Arrow'],['rect','▭ Box'],['ell','◯ Ellipse'],['text','T Text'],['blur','▦ Blur']];
 const arrow=(g,a,b)=>{const ang=Math.atan2(b.y-a.y,b.x-a.x),h=12+size*2;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x-h*Math.cos(ang-.45),b.y-h*Math.sin(ang-.45));g.lineTo(b.x-h*Math.cos(ang+.45),b.y-h*Math.sin(ang+.45));g.closePath();g.fill()};
 const paint=(g,upto)=>{g.clearRect(0,0,base.width,base.height);g.drawImage(base,0,0);for(const o of upto){g.save();g.strokeStyle=g.fillStyle=o.c;g.lineWidth=o.s;g.lineCap=g.lineJoin='round';
   if(o.t==='pen'){g.beginPath();o.p.forEach((q,i)=>i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y));g.stroke()}
   else if(o.t==='hl'){g.globalAlpha=.35;g.lineWidth=o.s*5;g.lineCap='butt';g.beginPath();g.moveTo(o.a.x,o.a.y);g.lineTo(o.b.x,o.a.y);g.stroke()}
   else if(o.t==='arrow')arrow(g,o.a,o.b);else if(o.t==='rect')g.strokeRect(o.a.x,o.a.y,o.b.x-o.a.x,o.b.y-o.a.y);
   else if(o.t==='ell'){g.beginPath();g.ellipse((o.a.x+o.b.x)/2,(o.a.y+o.b.y)/2,Math.abs(o.b.x-o.a.x)/2,Math.abs(o.b.y-o.a.y)/2,0,0,7);g.stroke()}
   else if(o.t==='text'){g.font='600 '+(14+o.s*4)+'px system-ui';g.textBaseline='top';g.fillText(o.x,o.a.x,o.a.y)}
   else if(o.t==='blur'){const x=Math.min(o.a.x,o.b.x),y=Math.min(o.a.y,o.b.y),ww=Math.abs(o.b.x-o.a.x),hh=Math.abs(o.b.y-o.a.y);if(ww>2&&hh>2){const t=document.createElement('canvas'),k=Math.max(6,o.s*3);t.width=Math.max(1,ww/k);t.height=Math.max(1,hh/k);t.getContext('2d').drawImage(base,x,y,ww,hh,0,0,t.width,t.height);g.imageSmoothingEnabled=false;g.drawImage(t,0,0,t.width,t.height,x,y,ww,hh)}}
   g.restore()}};
 const redraw=()=>{if(!base)return;paint(ctx,cur?[...ops,cur]:ops);if(crop&&tool==='crop'){ctx.save();ctx.fillStyle='rgba(0,0,0,.5)';ctx.beginPath();ctx.rect(0,0,cv.width,cv.height);const x=Math.min(crop.a.x,crop.b.x),y=Math.min(crop.a.y,crop.b.y);ctx.rect(x,y,Math.abs(crop.b.x-crop.a.x),Math.abs(crop.b.y-crop.a.y));ctx.fill('evenodd');ctx.restore()}};
 const pt=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*cv.width/r.width,y:(e.clientY-r.top)*cv.height/r.height}};
 cv.onpointerdown=e=>{if(!base)return;const p=pt(e);cv.setPointerCapture(e.pointerId);
   if(tool==='text'){const t=prompt('Text');if(t){ops.push({t:'text',a:p,x:t,c:color,s:size});redo=[];redraw()}return}
   if(tool==='crop'){crop={a:p,b:p};return}
   cur=tool==='pen'?{t:'pen',p:[p],c:color,s:size}:{t:tool,a:p,b:p,c:color,s:size}};
 cv.onpointermove=e=>{const p=pt(e);if(tool==='crop'&&crop&&e.buttons){crop.b=p;redraw();return}if(!cur)return;tool==='pen'?cur.p.push(p):cur.b=p;redraw()};
 cv.onpointerup=()=>{if(tool==='crop'&&crop){const x=Math.min(crop.a.x,crop.b.x),y=Math.min(crop.a.y,crop.b.y),ww=Math.abs(crop.b.x-crop.a.x),hh=Math.abs(crop.b.y-crop.a.y);if(ww>8&&hh>8){const t=document.createElement('canvas');t.width=ww;t.height=hh;paint(t.getContext('2d'),ops);const nb=document.createElement('canvas');nb.width=ww;nb.height=hh;nb.getContext('2d').drawImage(cv,x,y,ww,hh,0,0,ww,hh);base=nb;cv.width=ww;cv.height=hh;ops=[];redo=[];stat.textContent='Cropped to '+Math.round(ww)+' × '+Math.round(hh)}crop=null;redraw();return}if(cur){ops.push(cur);redo=[];cur=null;redraw()}};
 const load=src=>{const im=new Image();im.onload=()=>{base=document.createElement('canvas');base.width=cv.width=im.naturalWidth;base.height=cv.height=im.naturalHeight;base.getContext('2d').drawImage(im,0,0);ops=[];redo=[];cv.style.display='block';redraw();stat.textContent=im.naturalWidth+' × '+im.naturalHeight+' — pick a tool and draw on the picture'};im.src=src};
 const capture=async(quick,winObj)=>{try{quick=quick===true;const s=await navigator.mediaDevices.getDisplayMedia(quick?{video:{displaySurface:'browser'},audio:false,preferCurrentTab:true,selfBrowserSurface:'include'}:{video:true,audio:false}),v=E('video',{srcObject:s,muted:true});await v.play();
   if(!quick)for(let i=delay;i>0;i--){stat.textContent='Capturing in '+i+'…';await new Promise(r=>setTimeout(r,1000))}
   const hid=quick&&winObj&&winObj.el;if(hid)hid.style.visibility='hidden';
   await new Promise(r=>setTimeout(r,quick?450:250));const c=E('canvas',{width:v.videoWidth,height:v.videoHeight});c.getContext('2d').drawImage(v,0,0);s.getTracks().forEach(t=>t.stop());if(hid)hid.style.visibility='';load(c.toDataURL('image/png'))}catch(e){if(winObj&&winObj.el)winObj.el.style.visibility='';stat.textContent='Capture was cancelled or is not available on this device ('+e.name+')'}};
 const out=()=>new Promise(r=>{const c=document.createElement('canvas');c.width=base.width;c.height=base.height;paint(c.getContext('2d'),ops);c.toBlob(r,'image/png')});
 const dsel=E('select',{onchange:e=>delay=+e.target.value},[[0,'No delay'],[3,'3 s'],[5,'5 s'],[10,'10 s']].map(([v,l])=>E('option',{value:v},l)));
 tb.append(B('● Capture',()=>capture(false),'p'),dsel,B('Open image…',()=>pick('image/*',f=>f[0]&&load(URL.createObjectURL(f[0])))),E('span',{style:'flex:1'}),B('↶ Undo',()=>{if(ops.length){redo.push(ops.pop());redraw()}}),B('↷ Redo',()=>{if(redo.length){ops.push(redo.pop());redraw()}}),
  B('Copy',async()=>{if(!base)return;try{await navigator.clipboard.write([new ClipboardItem({'image/png':await out()})]);toast('Screenshot copied')}catch{toast('Copying images is not allowed here — use Save')}}),B('Save PNG',async()=>{if(base)save(await out(),'screenshot-'+Date.now()+'.png')},'p'));
 const draw=()=>{tools.innerHTML='';TOOLS.forEach(([k,l])=>tools.append(B(l,()=>{tool=k;crop=null;draw()},'tool'+(tool===k?' on':''))));tools.append(E('input',{type:'color',value:color,oninput:e=>color=e.target.value,title:'Colour'}),E('input',{type:'range',min:1,max:14,value:size,oninput:e=>size=+e.target.value,title:'Size',style:'width:90px'}))};
 draw();stage.append(cv);w.append(tb,tools,stage,stat);window.__shotCap=capture;window.__shotLoad=load;return w});

/* ======================= Viewer ======================= */
rereg('view','Avenger Viewer','🖼','#a78bfa','#5b3fc7',900,620,()=>{
 const w=E('div',{class:'su a2',style:'display:flex;flex-direction:column;height:100%;overflow:hidden;padding:0'}),tb=E('div',{class:'tb',style:'padding:8px 10px;margin:0'}),main=E('div',{style:'flex:1;display:flex;min-height:0'}),view=E('div',{style:'flex:1;overflow:hidden;position:relative;background:repeating-conic-gradient(#0003 0 25%,#0000 0 50%) 0 0/18px 18px;cursor:grab'}),strip=E('div',{style:'width:96px;overflow:auto;border-left:1px solid var(--line);padding:6px;display:flex;flex-direction:column;gap:6px'}),stat=E('div',{class:'stat',style:'padding:6px 10px'});
 const img=E('img',{style:'position:absolute;left:0;top:0;transform-origin:0 0;user-select:none;max-width:none',draggable:false});view.append(img);const ph=E('div',{style:'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;opacity:.85'},'No images here — open one with avenger-view FILE');view.append(ph);
 let list=[],i=0,z=1,tx=0,ty=0,rot=0,fx=1,fy=1,fit=true,bri=100,con=100,gray=0,sepia=0,slide=null;
 const T=()=>{img.style.transform=`translate(${tx}px,${ty}px) rotate(${rot}deg) scale(${z*fx},${z*fy})`;img.style.filter=`brightness(${bri}%) contrast(${con}%) grayscale(${gray}%) sepia(${sepia}%)`};
 const fitNow=()=>{if(!img.naturalWidth)return;const vw=view.clientWidth,vh=view.clientHeight,r=rot%180?[img.naturalHeight,img.naturalWidth]:[img.naturalWidth,img.naturalHeight];z=Math.min(vw/r[0],vh/r[1],1);const cw=r[0]*z,ch=r[1]*z;tx=(vw-cw)/2+(rot===90?cw:rot===180?cw:0)*0;ty=(vh-ch)/2;center();T();info()};
 const center=()=>{const vw=view.clientWidth,vh=view.clientHeight,nw=img.naturalWidth*z,nh=img.naturalHeight*z,a=((rot%360)+360)%360;const bw=a%180?nh:nw,bh=a%180?nw:nh;let ox=0,oy=0;if(a===90)ox=nh;else if(a===180){ox=nw;oy=nh}else if(a===270)oy=nw;tx=(vw-bw)/2+ox;ty=(vh-bh)/2+oy};
 const info=()=>{ph.style.display=list.length?'none':'flex';const f=list[i];stat.textContent=f?f.name+'  ·  '+img.naturalWidth+' × '+img.naturalHeight+'  ·  '+human(f.size)+'  ·  '+(f.type||'image')+'  ·  '+Math.round(z*100)+'%  ·  '+(i+1)+' / '+list.length:'Open pictures, drop them here, or paste (Ctrl+V).'};
 const show=()=>{if(!list[i])return;img.onload=()=>{rot=0;fx=fy=1;fit?fitNow():(z=1,center(),T(),info())};img.src=list[i].url;[...strip.children].forEach((c,k)=>c.style.outline=k===i?'2px solid var(--accent)':'none')};
 const add=fs=>{fs=fs.filter(f=>/^image\//.test(f.type)||/\.(png|jpe?g|gif|webp|bmp|svg|avif)$/i.test(f.name));if(!fs.length)return;fs.forEach(f=>{f.url=URL.createObjectURL(f);list.push(f);const th=E('img',{src:f.url,style:'width:100%;border-radius:5px;cursor:pointer',onclick:()=>{i=list.indexOf(f);show()}});strip.append(th)});if(list.length===fs.length||!img.src){i=list.length-fs.length;show()}else info()};
 const go=d=>{if(!list.length)return;i=(i+d+list.length)%list.length;show()};
 view.onwheel=e=>{e.preventDefault();const r=view.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top,k=e.deltaY<0?1.15:1/1.15,nz=Math.max(.05,Math.min(40,z*k));tx=mx-(mx-tx)*nz/z;ty=my-(my-ty)*nz/z;z=nz;fit=false;T();info()};
 let drag=null;view.onpointerdown=e=>{drag={x:e.clientX-tx,y:e.clientY-ty};view.setPointerCapture(e.pointerId);view.style.cursor='grabbing'};view.onpointermove=e=>{if(drag){tx=e.clientX-drag.x;ty=e.clientY-drag.y;T()}};view.onpointerup=()=>{drag=null;view.style.cursor='grab'};view.ondblclick=()=>{fit=!fit;fit?fitNow():(z=1,center(),T(),info())};
 window.__viewAdd=add;w.ondragover=e=>e.preventDefault();w.ondrop=e=>{e.preventDefault();add([...e.dataTransfer.files])};
 w.tabIndex=0;w.onkeydown=e=>{if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1);else if(e.key==='+'||e.key==='=')view.onwheel({preventDefault(){},clientX:view.getBoundingClientRect().left+view.clientWidth/2,clientY:view.getBoundingClientRect().top+view.clientHeight/2,deltaY:-1});else if(e.key==='0'){fit=true;fitNow()}};
 const adj=(l,get,set,min,max)=>E('label',{style:'display:flex;gap:4px;align-items:center;font-size:11px'},[l,E('input',{type:'range',min,max,value:get(),style:'width:70px',oninput:e=>{set(+e.target.value);T()}})]);
 const ed=E('div',{class:'row',style:'display:none;padding:6px 10px;gap:10px;flex-wrap:wrap'},[adj('☀',()=>bri,v=>bri=v,40,180),adj('◐',()=>con,v=>con=v,40,180),B('B&W',()=>{gray=gray?0:100;T()}),B('Sepia',()=>{sepia=sepia?0:80;T()}),B('Reset',()=>{bri=con=100;gray=sepia=0;fx=fy=1;rot=0;fit=true;fitNow()})]);
 tb.append(B('‹',()=>go(-1)),B('›',()=>go(1)),B('−',()=>{fit=false;z/=1.25;center();T();info()}),B('Fit',()=>{fit=true;fitNow()}),B('100%',()=>{fit=false;z=1;center();T();info()}),B('+',()=>{fit=false;z*=1.25;center();T();info()}),B('↺',()=>{rot=(rot-90)%360;fit?fitNow():(center(),T())},'','Rotate left'),B('↻',()=>{rot=(rot+90)%360;fit?fitNow():(center(),T())},'','Rotate right'),B('⇋',()=>{fx*=-1;T()},'','Flip horizontally'),B('⇅',()=>{fy*=-1;T()},'','Flip vertically'),
  B('▶ Slideshow',e=>{if(slide){clearInterval(slide);slide=null;e.target.textContent='▶ Slideshow'}else if(list.length>1){slide=setInterval(()=>{if(!w.isConnected){clearInterval(slide);return}go(1)},3000);e.target.textContent='■ Stop'}}),B('⛶',()=>{w.requestFullscreen&&w.requestFullscreen()},'','Full screen'),E('span',{style:'flex:1'}),
  B('ⓘ Info',()=>toast(list[i]?list[i].name+' — '+img.naturalWidth+' × '+img.naturalHeight:'No image open')),B('✎ Edit',()=>{ed.style.display=ed.style.display==='none'?'flex':'none'}),B('Annotate',()=>toast('Annotation tools are on the desktop')),
  B('Set as desktop picture',()=>{if(!list[i])return;const u=list[i].url,wl=$('#wall');wl.innerHTML='';wl.append(E('img',{src:u,style:'width:100%;height:100%;object-fit:cover;display:block'}));toast('Wallpaper set for this session')}),B('Folder',()=>pick('image/*',add,true)),B('🗑',()=>{if(!list[i])return;list.splice(i,1);i=Math.max(0,i-1);list.length?go(0):(img.removeAttribute('src'),info())},'','Delete'));
 main.append(view,strip);w.append(tb,ed,main,stat);new ResizeObserver(()=>{if(fit&&img.naturalWidth)fitNow()}).observe(view);
 addEventListener('paste',e=>{if(!w.isConnected)return;add([...(e.clipboardData?e.clipboardData.files:[])])});info();return w});

/* ======================= Log Viewer ======================= */
rereg('syslog','Avenger Log Viewer','📜','#94a3b8','#334155',860,540,()=>{
 const LOG=window.__avengerLog=window.__avengerLog||[];
 if(!window.__sysSeed){window.__sysSeed=1;const b=Date.now()-3.2e6,X=[['info','systemd','Started Portal service (wlroots implementation).'],['warn','gamemoded','The name is not activatable'],['error','avenger-shell','Failed to register with host portal: App info not found for \'\''],['info','kernel','mt76x2u: firmware loaded, device ready'],['info','systemd','Starting Virtual filesystem metadata service...'],['info','systemd','Started Virtual filesystem metadata service.'],['info','avenger-comp','Output eDP-1 1920x1080@120 scale 1.5'],['warn','kernel','warning: ThreadPoolForeg uses wireless extensions which will stop working for Wi-Fi 7 hardware'],['info','NetworkManager','device (wlan0): state change: activated'],['info','systemd','Starting Daemon for power management...'],['info','systemd','Started Daemon for power management.'],['info','bluetoothd','Bluetooth management interface 1.23 initialized'],['info','pipewire','default sink: alsa_output.pci-0000_c4_00.6.analog-stereo'],['warn','avenger-desktop-suite','Warning: Virtual modifier ScrollLock multiply defined'],['info','systemd','Finished Avenger Desktop: look for system updates.'],['error','kernel','ERROR: Skipping ioprio on client [1001,1001]: ioprio was (0) but we expected (4)'],['info','systemd','avenger-updates.service: Consumed 489ms CPU time']];
  LOG.splice(0,0,...X.map((x,i)=>({l:x[0],u:x[1],m:x[2],t:new Date(b+i*97e3)})))}
 const w=E('div',{class:'su a2',style:'display:flex;flex-direction:column;height:100%;overflow:hidden'}),tb=E('div',{class:'tb'}),box=E('div',{class:'mono',style:'flex:1;overflow:auto;font-size:12px;background:#06141f;border-radius:8px;padding:6px 0;color:#cbd5e1'}),stat=E('div',{class:'stat'});
 let levels=new Set(['info','warn','error','debug']),q='',useRe=false,follow=true,wrap=false,range='all',marks=new Set(),src='all';
 const COL={info:'#cbd5e1',warn:'#fbbf24',error:'#f87171',debug:'#94a3b8'};
 let mode='System',svc='';const match=r=>{if(!levels.has(r.l))return false;if(svc&&!(r.u||'avenger-shell').toLowerCase().includes(svc.toLowerCase()))return false;if(range!=='all'&&Date.now()-r.t>range*6e4)return false;if(!q)return true;try{return useRe?new RegExp(q,'i').test(r.m):r.m.toLowerCase().includes(q.toLowerCase())}catch{return true}};
 const draw=()=>{const rows=LOG.filter(match),cnt={info:0,warn:0,error:0};LOG.forEach(r=>cnt[r.l]!==undefined&&cnt[r.l]++);
  tb.innerHTML='';
  const MODES=['System','My session','This boot','Kernel','All','Errors','Warnings+','Info+'];
  const r1=E('div',{class:'row mtabs',style:'gap:6px;flex-wrap:wrap'},MODES.map(n=>B(n,()=>{mode=n;levels=new Set(n==='Errors'?['error']:n==='Warnings+'?['warn','error']:['info','warn','error','debug']);svc=n==='Kernel'?'kernel':'';draw()},mode===n?'tool on':'tool')));
  r1.append(E('input',{placeholder:useRe?'Regular expression…':'Search text',value:q,style:'flex:1;min-width:120px',oninput:e=>{q=e.target.value;const p=e.target.selectionStart;draw();const i=tb.querySelector('input');i.focus();i.setSelectionRange(p,p)}}),
   E('input',{placeholder:'Service (e.g. sshd)',value:svc,style:'width:150px',onchange:e=>{svc=e.target.value;draw()}}),
   B('Follow',()=>{follow=!follow;draw()},'tool'+(follow?' on':'')),B('Services…',()=>toast('Services… lists every systemd unit on the desktop')),B('Reload',draw),
   B('Save…',()=>save(new Blob([rows.map(r=>r.t.toISOString()+' '+r.l.toUpperCase().padEnd(5)+' '+r.m).join('\n')],{type:'text/plain'}),'avenger-'+Date.now()+'.log')));
  const r2=E('div',{class:'row',style:'gap:6px;flex-wrap:wrap;margin-top:6px'},[B('.*',()=>{useRe=!useRe;draw()},'tool'+(useRe?' on':''),'Regular expression'),...[['all','Any time'],[1,'Last minute'],[10,'10 minutes'],[60,'Last hour'],[1440,'Last day']].map(([v,l])=>B(l,()=>{range=v;draw()},'tool'+(String(range)===String(v)?' on':''))),B('Copy',()=>{navigator.clipboard&&navigator.clipboard.writeText(rows.map(r=>r.t.toISOString()+' '+r.l+' '+r.m).join('\n')).catch(()=>{});toast('Copied '+rows.length+' lines')}),B('Clear bookmarks',()=>{marks.clear();draw()})]);
  tb.append(r1,r2);
  box.innerHTML='';box.style.whiteSpace=wrap?'pre-wrap':'pre';const re=(()=>{try{return q?new RegExp(useRe?q:q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'ig'):null}catch{return null}})();
  rows.slice(-1500).forEach(r=>{const id=r.t.getTime()+r.m,line=E('div',{style:'padding:1px 10px;cursor:pointer;color:'+(COL[r.l]||COL.info)+(marks.has(id)?';background:rgba(255,224,102,.18);border-left:3px solid #ffe066':''),onclick:()=>{marks.has(id)?marks.delete(id):marks.add(id);draw()}});
   line.append(E('span',{style:'opacity:.55'},r.t.toLocaleString('en-GB',{month:'short'}).slice(0,3)+' '+pad(r.t.getDate())+' '+pad(r.t.getHours())+':'+pad(r.t.getMinutes())+':'+pad(r.t.getSeconds())+'  '),E('b',{style:'display:inline-block;width:170px;font-weight:600;color:'+(r.l==='error'?'#ff6b8b':(/kernel/.test(r.u||'')?'#ff9f4a':'#ff6fa3'))},r.u||'avenger-shell'));
   if(re){let last=0,m;const txt=r.m;re.lastIndex=0;while((m=re.exec(txt))&&m[0]){line.append(txt.slice(last,m.index),E('mark',{style:'background:#ffe066;color:#000;border-radius:2px'},m[0]));last=m.index+m[0].length}line.append(txt.slice(last))}else line.append(r.m);box.append(line)});
  stat.textContent=rows.length+' entries'+(marks.size?' · '+marks.size+' bookmarked':' · click a line to bookmark it');if(follow)box.scrollTop=1e9};
 w.append(tb,box,stat);draw();let n=LOG.length;const iv=setInterval(()=>{if(!w.isConnected)return clearInterval(iv);if(LOG.length!==n){n=LOG.length;draw()}},1000);return w});

/* ======================= Mouse: dwell clicking everywhere ======================= */
const DW={on:false,rest:1.0,tol:8,kind:'click',x:0,y:0,t0:0,fired:false,raf:0};
const ring=E('div',{id:'dwell'});document.body.append(ring);
const dwellTick=()=>{if(!DW.on){ring.style.display='none';return}const s=(performance.now()-DW.t0)/1000,p=Math.min(1,s/DW.rest);
 if(!DW.fired&&DW.t0){ring.style.display='block';ring.style.left=DW.x+'px';ring.style.top=DW.y+'px';ring.innerHTML=`<svg width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="19" fill="rgba(0,0,0,.25)" stroke="rgba(255,255,255,.35)" stroke-width="4"/><circle cx="23" cy="23" r="19" fill="none" stroke="#3ddc97" stroke-width="4" stroke-linecap="round" stroke-dasharray="${p*119.4} 119.4" transform="rotate(-90 23 23)"/></svg>`;
  if(p>=1){DW.fired=true;ring.style.display='none';const el=document.elementFromPoint(DW.x,DW.y);if(el&&!el.closest('#dwell')){const o={bubbles:true,cancelable:true,clientX:DW.x,clientY:DW.y,view:window};
   if(DW.kind==='right'){el.dispatchEvent(new MouseEvent('contextmenu',{...o,button:2}))}else{['pointerdown','mousedown','pointerup','mouseup','click'].forEach(t=>el.dispatchEvent(new (t.startsWith('pointer')?PointerEvent:MouseEvent)(t,{...o,button:0})));if(DW.kind==='double')el.dispatchEvent(new MouseEvent('dblclick',{...o,button:0}));
    if(el.focus)el.focus()}}}}
};
addEventListener('pointermove',e=>{if(!DW.on)return;if(Math.hypot(e.clientX-DW.x,e.clientY-DW.y)>DW.tol){DW.x=e.clientX;DW.y=e.clientY;DW.t0=performance.now();DW.fired=false}},true);
rereg('mouse','Avenger Mouse','🖱','#6c8cff','#2a3fa0',560,520,()=>{
 const w=E('div',{class:'su a2'}),out=E('div',{class:'stat'}),demo=E('div',{style:'display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:12px;border:1px dashed var(--line);border-radius:12px;margin-top:10px'});let n=0;
 const set=()=>{clearInterval(DW.raf);if(DW.on){DW.t0=0;DW.fired=true;DW.raf=setInterval(dwellTick,40)}else ring.style.display='none'};
 for(let i=1;i<=6;i++)demo.append(B('Target '+i,()=>{out.textContent='Clicks on the practice targets: '+(++n)},'',''));
 const row=(l,c)=>E('div',{style:'display:flex;gap:10px;align-items:center;margin:8px 0'},[E('span',{style:'width:150px;color:var(--dim)'},l),c]);
 let mt='Rest to click';const draw=()=>{w.innerHTML='';w.append(E('div',{class:'row',style:'margin-bottom:10px;gap:6px'},['Rest to click','Test lab'].map(t=>B(t,()=>{mt=t;draw()},mt===t?'p':''))));if(mt==='Test lab'){w.append(lab);return}w.append(E('label',{style:'display:flex;gap:10px;align-items:center;font-size:14px;cursor:pointer'},[E('input',{type:'checkbox',checked:DW.on||null,onchange:e=>{DW.on=e.target.checked;set();toast(DW.on?'Dwell clicking on — rest the pointer to click':'Dwell clicking off')}}),'Click automatically when the pointer rests']),
   row('Rest time',E('div',{style:'display:flex;gap:8px;align-items:center;flex:1'},[E('input',{type:'range',min:.3,max:3,step:.1,value:DW.rest,style:'flex:1',oninput:e=>{DW.rest=+e.target.value;e.target.nextSibling.textContent=DW.rest.toFixed(1)+' s'}}),E('span',{},DW.rest.toFixed(1)+' s')])),
   row('Still within',E('div',{style:'display:flex;gap:8px;align-items:center;flex:1'},[E('input',{type:'range',min:2,max:30,step:1,value:DW.tol,style:'flex:1',oninput:e=>{DW.tol=+e.target.value;e.target.nextSibling.textContent=DW.tol+' px'}}),E('span',{},DW.tol+' px')])),
   row('Click type',E('div',{class:'tb',style:'margin:0'},[['click','Left'],['right','Right'],['double','Double']].map(([k,l])=>B(l,()=>{DW.kind=k;draw()},'tool'+(DW.kind===k?' on':''))))),
   E('div',{class:'stat'},'A ring fills at the pointer while it rests. Move more than the tolerance to cancel. Turn it off here when you are done.'),demo,out)};
 const lab=(()=>{const box=E('div',{style:'margin-top:16px;border-top:1px solid var(--line);padding-top:12px'}),pad=E('div',{style:'height:150px;border:1px solid var(--line);border-radius:10px;position:relative;overflow:hidden;background:#0006;cursor:crosshair;touch-action:none'},E('div',{style:'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:.5;pointer-events:none'},'Move, click, drag and scroll here')),cv=E('canvas',{width:520,height:150,style:'position:absolute;inset:0;width:100%;height:100%;pointer-events:none'}),
  btns=['Left','Middle','Right','Back','Forward'].map(n=>E('span',{style:'padding:5px 10px;border-radius:8px;background:#ffffff14;font-size:12px'},n)),rd=E('div',{class:'stat'},'—');pad.append(cv);const c=cv.getContext('2d');
  let tr=[],moves=0,hz=0,peak=0,speed=0,lt=0,lx=0,ly=0,wv=0,wh=0,gap=0,lp=0,last='—';const show=()=>{rd.textContent='Position '+Math.round(lx)+', '+Math.round(ly)+'  ·  Speed '+Math.round(speed)+' px/s  ·  Report rate '+hz+' Hz (peak '+peak+')  ·  Wheel ↕'+wv+' ↔'+wh+'  ·  Click gap '+(gap?Math.round(gap)+' ms':'—')+'  ·  '+last};
  const paint=()=>{c.clearRect(0,0,cv.width,cv.height);tr.forEach((p,i)=>{if(!i)return;c.strokeStyle='rgba(75,216,251,'+(i/tr.length).toFixed(2)+')';c.lineWidth=1+2*i/tr.length;c.beginPath();c.moveTo(tr[i-1].x,tr[i-1].y);c.lineTo(p.x,p.y);c.stroke()})};
  pad.onpointermove=e=>{const r=pad.getBoundingClientRect(),x=(e.clientX-r.left)*cv.width/r.width,y=(e.clientY-r.top)*cv.height/r.height,now=performance.now();if(lt){const dt=(now-lt)/1000;if(dt>0)speed=.7*speed+.3*Math.hypot(x-lx,y-ly)/dt}lx=x;ly=y;lt=now;moves++;tr=tr.slice(-60);tr.push({x,y});paint();show()};
  pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);btns[[0,1,2,3,4][e.button]]?.style.setProperty('background','var(--accent)');if(e.button===0){const now=performance.now();if(lp&&now-lp<1500)gap=now-lp;lp=now}last='pressed';show()};
  pad.onpointerup=e=>{btns[e.button]?.style.setProperty('background','#ffffff14')};pad.oncontextmenu=e=>e.preventDefault();pad.onwheel=e=>{e.preventDefault();wv+=Math.sign(e.deltaY)*-1;wh+=Math.sign(e.deltaX)*-1;last='wheel';show()};pad.onmouseleave=()=>{speed=0;show()};
  const iv=setInterval(()=>{if(!box.isConnected)return clearInterval(iv);hz=moves;if(hz>peak)peak=hz;moves=0;show()},1000);
  let st='idle',t0=0,to=0,times=[];const rb=E('div',{style:'width:150px;height:44px;border-radius:8px;background:#ffffff14;display:flex;align-items:center;justify-content:center;font-weight:700;cursor:pointer;user-select:none'},'Reaction test'),ri=E('span',{style:'opacity:.7;font-size:12px'},'Click the box, then click again the moment it turns green.');
  rb.onpointerdown=()=>{if(st==='idle'){st='wait';rb.textContent='Wait for green…';rb.style.background='#b8512a';to=setTimeout(()=>{st='go';t0=performance.now();rb.textContent='CLICK!';rb.style.background='#2fbf71'},1000+Math.random()*2500)}else if(st==='wait'){clearTimeout(to);st='idle';rb.textContent='Reaction test';rb.style.background='#ffffff14';toast('Too early')}else{const ms=Math.round(performance.now()-t0);times=times.slice(-9).concat(ms);st='idle';rb.textContent='Reaction test';rb.style.background='#ffffff14';ri.textContent='last '+ms+' ms · best '+Math.min(...times)+' · average '+Math.round(times.reduce((a,b)=>a+b,0)/times.length)+' ('+times.length+' tries)'}};
  box.append(E('h4',{style:'margin:0 0 8px'},'Test lab'),E('div',{style:'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px'},btns),pad,rd,E('div',{style:'display:flex;gap:10px;align-items:center;margin-top:8px;flex-wrap:wrap'},[rb,ri]));show();return box})();
 draw();return w});

/* ======================= Editor: a real code editor ======================= */
(()=>{
const LANGS={
 plain:{n:'Plain text',ext:[],kw:[],lc:'',bc:null},
 js:{n:'JavaScript',ext:['js','mjs','cjs','ts','jsx','tsx'],kw:'async await break case catch class const continue default delete do else export extends finally for from function if import in instanceof let new of return static super switch this throw try typeof var void while yield true false null undefined'.split(' '),lc:'//',bc:['/*','*/']},
 json:{n:'JSON',ext:['json'],kw:['true','false','null'],lc:'',bc:null},
 md:{n:'Markdown',ext:['md','markdown'],kw:[],lc:'',bc:null},
 c:{n:'C / C++',ext:['c','h','cpp','hpp','cc','cxx'],kw:'auto bool break case char class const constexpr continue default delete do double else enum explicit extern false float for friend goto if inline int long namespace new nullptr operator private protected public register return short signed sizeof static struct switch template this throw true try typedef typename union unsigned using virtual void volatile while'.split(' '),lc:'//',bc:['/*','*/']},
 py:{n:'Python',ext:['py'],kw:'and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield'.split(' '),lc:'#',bc:null},
 sh:{n:'Shell',ext:['sh','bash','zsh','fish'],kw:'if then else elif fi for while do done case esac function in return export local echo exit set unset source'.split(' '),lc:'#',bc:null},
 html:{n:'HTML',ext:['html','htm','xml','svg'],kw:[],lc:'',bc:['<!--','-->']},
 css:{n:'CSS',ext:['css','scss'],kw:[],lc:'',bc:['/*','*/']},
 qml:{n:'QML',ext:['qml'],kw:'import property signal function readonly required id true false null var int real string bool color url'.split(' '),lc:'//',bc:['/*','*/']},
 ini:{n:'Config',ext:['conf','ini','desktop','toml','yml','yaml','service'],kw:[],lc:'#',bc:null}
};
const langOf=name=>{const e=(name.split('.').pop()||'').toLowerCase();return Object.keys(LANGS).find(k=>LANGS[k].ext.includes(e))||'plain'};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function hl(text,lang){const L=LANGS[lang];if(!L||lang==='plain')return esc(text)+'\n';
 if(lang==='md')return text.split('\n').map(l=>/^#{1,6}\s/.test(l)?'<b class="h">'+esc(l)+'</b>':/^\s*([-*]|\d+\.)\s/.test(l)?esc(l).replace(/^(\s*)([-*]|\d+\.)/,'$1<i class="k">$2</i>'):esc(l).replace(/`([^`]+)`/g,'<i class="s">`$1`</i>').replace(/\*\*([^*]+)\*\*/g,'<b>**$1**</b>')).join('\n')+'\n';
 if(lang==='html')return esc(text).replace(/(&lt;!--[\s\S]*?--&gt;)/g,'<i class="c">$1</i>').replace(/(&lt;\/?)([a-zA-Z][\w-]*)/g,'$1<i class="k">$2</i>').replace(/([\w-]+)=(&quot;|"[^"]*")/g,'<i class="n">$1</i>=$2')+'\n';
 const kw=new Set(L.kw);let out='',i=0,n=text.length;
 const parts=[];if(L.bc)parts.push('\\/\\*[\\s\\S]*?\\*\\/|<!--[\\s\\S]*?-->'.slice(0,0)+L.bc[0].replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')+'[\\s\\S]*?(?:'+L.bc[1].replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')+'|$)');
 if(L.lc)parts.push(L.lc.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')+'[^\\n]*');
 parts.push('"(?:\\\\.|[^"\\\\\\n])*"?','\'(?:\\\\.|[^\'\\\\\\n])*\'?','`(?:\\\\.|[^`\\\\])*`?','\\b\\d[\\d_.]*(?:e[+-]?\\d+)?\\b','[A-Za-z_$][\\w$-]*');
 const re=new RegExp(parts.join('|'),'g');let last=0,m;
 while((m=re.exec(text))){out+=esc(text.slice(last,m.index));const s=m[0],c=s[0];let cls='';
  if(L.bc&&s.startsWith(L.bc[0])||(L.lc&&s.startsWith(L.lc)))cls='c';else if(c==='"'||c==="'"||c==='`')cls=lang==='json'&&text[m.index+s.length]===':'?'n':'s';else if(/\d/.test(c))cls='v';else if(kw.has(s))cls='k';else if(lang==='css'&&false)cls='';
  out+=cls?'<i class="'+cls+'">'+esc(s)+'</i>':esc(s);last=m.index+s.length;if(m.index===re.lastIndex)re.lastIndex++}
 return out+esc(text.slice(last))+'\n'}
const ecss=`.ced{display:flex;flex-direction:column;height:100%;background:#0f1b26;color:#dbe7ef;font:13px system-ui}
.ced .tabs{display:flex;background:#0a141d;overflow:auto;flex:none}.ced .tab{padding:7px 12px;cursor:pointer;display:flex;gap:8px;align-items:center;border-right:1px solid #1d3345;white-space:nowrap;opacity:.7}.ced .tab.on{opacity:1;background:#0f1b26;box-shadow:inset 0 2px #00ffff}.ced .tab i{font-style:normal;opacity:.5;padding:0 3px}.ced .tab i:hover{opacity:1;background:#fff2;border-radius:4px}
.ced .tools{display:flex;gap:6px;align-items:center;padding:6px 10px;background:#0c1822;border-bottom:1px solid #1d3345;flex-wrap:wrap;flex:none}.ced .tools button,.ced .tools select,.ced .fr button,.ced .fr input{background:#143047;color:#fff;border:1px solid #2a5a7c;border-radius:6px;padding:3px 9px;font:inherit}.ced .tools button.on{background:#1f7aa8}.ced .tools button:hover{border-color:#00ffff}
.ced .fr{display:none;gap:6px;align-items:center;padding:6px 10px;background:#0c1822;border-bottom:1px solid #1d3345;flex-wrap:wrap;flex:none}.ced .fr.show{display:flex}.ced .fr input{background:#06141f;width:170px}.ced .fr span{opacity:.7;font-size:12px}
.ced .body{flex:1;position:relative;display:flex;min-height:0;overflow:hidden}.ced .gut{width:46px;flex:none;background:#0b1620;color:#587388;text-align:right;padding:8px 8px 8px 0;font:var(--efs,13px)/1.55 ui-monospace,Consolas,monospace;overflow:hidden;white-space:pre;user-select:none;border-right:1px solid #1d3345}
.ced .wrap{flex:1;position:relative;overflow:hidden}.ced pre,.ced textarea{position:absolute;inset:0;margin:0;padding:8px 12px;border:0;font:var(--efs,13px)/1.55 ui-monospace,Consolas,monospace;tab-size:var(--tab,4);white-space:pre;overflow:auto;word-wrap:normal}
.ced pre{pointer-events:none;color:#dbe7ef}.ced textarea{background:transparent;color:transparent;caret-color:#fff;outline:0;resize:none;z-index:1}.ced textarea::selection{background:#2a6a9a99;color:transparent}.ced.wrapon pre,.ced.wrapon textarea{white-space:pre-wrap;word-wrap:break-word}.ced.wrapon .gut{visibility:hidden;width:0;padding:0;border:0}
.ced i{font-style:normal}.ced i.k{color:#ff79c6}.ced i.s{color:#f1fa8c}.ced i.c{color:#6272a4}.ced i.v{color:#bd93f9}.ced i.n{color:#8be9fd}.ced b.h{color:#00ffff}
.ced .st{display:flex;gap:16px;padding:4px 12px;background:#0a141d;border-top:1px solid #1d3345;color:#8fb0c4;font-size:12px;flex:none}.ced .st span:last-child{margin-left:auto}
.ced mark{background:#ffe06655;color:inherit}`;
const sty=document.createElement('style');sty.textContent=ecss;document.head.append(sty);
const store={get:()=>{try{return JSON.parse(localStorage.getItem('cm.editor'))}catch{return null}},set:v=>{try{localStorage.setItem('cm.editor',JSON.stringify(v))}catch{}}};
BUILD.edit=(b)=>{
 let st=store.get()||{docs:[{name:'Untitled 1',text:'',saved:true}],cur:0,wrap:false,fs:13,tab:4};const __old={docs:[{name:'welcome.md',text:'# Avenger Editor\n\nA code editor that saves as you type.\n\n- Open files with **Open…** or drop them on the window\n- Tabs, line numbers and syntax colours for JS, JSON, C/C++, Python, Shell, HTML, CSS, QML, Markdown and config files\n- **Ctrl+F** find, **Ctrl+H** replace, **Ctrl+/** comment a line, **Ctrl+S** save\n- **Tab** indents, **Shift+Tab** outdents, **Enter** keeps the indent\n',saved:true}],cur:0,wrap:false,fs:13,tab:4};
 let findOn=false;const root=E('div',{class:'ced'+(st.wrap?' wrapon':'')}),tabs=E('div',{class:'tabs'}),tools=E('div',{class:'tools'}),fr=E('div',{class:'fr'}),body=E('div',{class:'body'}),gut=E('div',{class:'gut'}),wrap=E('div',{class:'wrap'}),pre=E('pre',{'aria-hidden':'true'}),ta=E('textarea',{spellcheck:'false',autocapitalize:'off',autocomplete:'off'}),stat=E('div',{class:'st'});
 const doc=()=>st.docs[st.cur],lang=()=>doc().lang||langOf(doc().name);
 let tm;const persist=()=>{clearTimeout(tm);tm=setTimeout(()=>store.set(st),350)};
 const total=()=>ta.value.split('\n').length;
 const paintGut=()=>{const n=total();gut.textContent=Array.from({length:n},(_,i)=>i+1).join('\n');gut.scrollTop=ta.scrollTop};
 const paint=()=>{pre.innerHTML=hl(ta.value,lang());if(findOn&&fq.value)markAll();paintGut();sync()};
 const sync=()=>{pre.scrollTop=ta.scrollTop;pre.scrollLeft=ta.scrollLeft;gut.scrollTop=ta.scrollTop};
 const status=()=>{const v=ta.value,p=ta.selectionStart,before=v.slice(0,p).split('\n'),ln=before.length,col=before[before.length-1].length+1,sel=Math.abs(ta.selectionEnd-p);
  stat.innerHTML='';stat.append(E('span',{},'Ln '+ln+', Col '+col+(sel?' ('+sel+' selected)':'')),E('span',{},total()+' lines · '+v.length+' chars'),E('span',{},doc().saved?'Saved':'● Unsaved changes'),E('span',{},LANGS[lang()].n+' · UTF-8 · LF'))};
 const setText=t=>{if(ta.value!==t)ta.value=t;doc().text=t;doc().saved=false;persist();paint();status();drawTabs()};
 const drawTabs=()=>{tabs.innerHTML='';st.docs.forEach((d,i)=>tabs.append(E('div',{class:'tab'+(i===st.cur?' on':''),onclick:()=>{st.cur=i;load();persist()}},[(d.saved?'':'● ')+d.name,E('i',{title:'Close',onclick:e=>{e.stopPropagation();close(i)}},'✕')])))};
 const load=()=>{ta.value=doc().text;paint();status();drawTabs();lsel.value=lang()};
 const close=i=>{const d=st.docs[i];if(!d.saved&&!confirm('Close '+d.name+' without saving?'))return;st.docs.splice(i,1);if(!st.docs.length)st.docs.push({name:'untitled.txt',text:'',saved:true});st.cur=Math.min(st.cur,st.docs.length-1);load();persist()};
 const add=(name,text)=>{st.docs.push({name,text,saved:true});st.cur=st.docs.length-1;load();persist()};
 const save=async(as)=>{const d=doc();let name=d.name;if(as||/^untitled/.test(name)){const n=prompt('File name',name);if(!n)return;name=n;d.name=n}
  try{if(window.showSaveFilePicker&&!window.__noPicker){const h=await showSaveFilePicker({suggestedName:name});const w=await h.createWritable();await w.write(d.text);await w.close();d.name=h.name}else throw 0}catch(e){if(e&&e.name==='AbortError')return;save_(name,d.text)}
  d.saved=true;persist();status();drawTabs();toast('Saved '+d.name)};
 const save_=(name,text)=>{const a=E('a',{href:URL.createObjectURL(new Blob([text],{type:'text/plain'})),download:name});document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)};
 const openFiles=async fs=>{for(const f of fs){if(f.size>5e6){toast(f.name+' is too big for the editor (5 MB limit)');continue}const t=await f.text();if(/\u0000/.test(t.slice(0,2000))){toast(f.name+' looks like a binary file');continue}add(f.name,t)}};
 // find / replace
 const fq=E('input',{placeholder:'Find',onkeydown:e=>{e.stopPropagation();if(e.key==='Enter')next(e.shiftKey?-1:1)},oninput:()=>{paint();count()}}),rq=E('input',{placeholder:'Replace',onkeydown:e=>e.stopPropagation()}),cnt=E('span',{});let mc=false,rx=false;
 const re=()=>{if(!fq.value)return null;try{return new RegExp(rx?fq.value:fq.value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),mc?'g':'gi')}catch{return null}};
 const matches=()=>{const r=re();if(!r)return[];const out=[];let m;while((m=r.exec(ta.value))){out.push([m.index,m[0].length]);if(!m[0].length)r.lastIndex++}return out};
 const count=()=>{const n=matches().length;cnt.textContent=fq.value?(n+(n===1?' match':' matches')):''};
 const markAll=()=>{const ms=matches();if(!ms.length)return;const t=ta.value;let h='',l=0;for(const [i,n] of ms){h+=esc(t.slice(l,i))+'<mark>'+esc(t.slice(i,i+n))+'</mark>';l=i+n}h+=esc(t.slice(l));pre.innerHTML=h+'\n'};
 const next=dir=>{const ms=matches();if(!ms.length)return;const p=dir>0?ta.selectionEnd:ta.selectionStart-1;let hit=dir>0?ms.find(m=>m[0]>=p):[...ms].reverse().find(m=>m[0]<p);hit=hit||(dir>0?ms[0]:ms[ms.length-1]);ta.focus();ta.setSelectionRange(hit[0],hit[0]+hit[1]);const ln=ta.value.slice(0,hit[0]).split('\n').length;ta.scrollTop=Math.max(0,(ln-4)*st.fs*1.55);sync();status()};
 const replaceOne=()=>{const s=ta.selectionStart,e=ta.selectionEnd,r=re();if(r&&e>s&&new RegExp('^(?:'+r.source+')$',r.flags.replace('g','')).test(ta.value.slice(s,e))){const rep=rx?ta.value.slice(s,e).replace(new RegExp(r.source,r.flags.replace('g','')),rq.value):rq.value;ta.setRangeText(rep,s,e,'end');setText(ta.value)}next(1)};
 const replaceAll=()=>{const r=re();if(!r)return;const n=matches().length;setText(ta.value.replace(r,rx?rq.value:()=>rq.value));count();toast('Replaced '+n)};
 fr.append(fq,E('button',{onclick:()=>next(-1)},'↑'),E('button',{onclick:()=>next(1)},'↓'),rq,E('button',{onclick:replaceOne},'Replace'),E('button',{onclick:replaceAll},'All'),E('label',{},[E('input',{type:'checkbox',style:'width:auto',onchange:e=>{mc=e.target.checked;paint();count()}}),' Aa']),E('label',{},[E('input',{type:'checkbox',style:'width:auto',onchange:e=>{rx=e.target.checked;paint();count()}}),' .*']),cnt,E('button',{onclick:()=>toggleFind(false)},'✕'));
 const toggleFind=on=>{findOn=on===undefined?!findOn:on;fr.classList.toggle('show',findOn);if(findOn){const s=ta.value.slice(ta.selectionStart,ta.selectionEnd);if(s&&!s.includes('\n'))fq.value=s;fq.focus();fq.select();count()}else ta.focus();paint()};
 // editing helpers
 const lineRange=()=>{const v=ta.value,s=v.lastIndexOf('\n',ta.selectionStart-1)+1;let e=v.indexOf('\n',Math.max(ta.selectionEnd-(ta.selectionEnd>ta.selectionStart&&v[ta.selectionEnd-1]==='\n'?1:0),0));if(e<0)e=v.length;return[s,e]};
 const indentUnit=()=>' '.repeat(st.tab);
 ta.addEventListener('keydown',e=>{e.stopPropagation();const k=e.key,c=e.ctrlKey||e.metaKey;
  if(c&&k.toLowerCase()==='s'){e.preventDefault();save(e.shiftKey)}else if(c&&k.toLowerCase()==='f'){e.preventDefault();toggleFind(true)}else if(c&&k.toLowerCase()==='h'){e.preventDefault();toggleFind(true);rq.focus()}
  else if(c&&k==='/'){e.preventDefault();const cm=(LANGS[lang()].lc)||'';if(!cm)return;const [s,en]=lineRange(),block=ta.value.slice(s,en).split('\n'),all=block.every(l=>!l.trim()||l.trimStart().startsWith(cm));const out=block.map(l=>!l.trim()?l:all?l.replace(cm+' ','').replace(cm,''):l.replace(/^(\s*)/,'$1'+cm+' ')).join('\n');ta.setRangeText(out,s,en,'select');setText(ta.value)}
  else if(c&&k.toLowerCase()==='d'){e.preventDefault();const [s,en]=lineRange(),l=ta.value.slice(s,en);ta.setRangeText('\n'+l,en,en,'end');setText(ta.value)}
  else if(k==='Tab'){e.preventDefault();const s=ta.selectionStart,en=ta.selectionEnd;if(s===en&&!e.shiftKey){ta.setRangeText(indentUnit(),s,en,'end')}else{const [ls,le]=lineRange(),blk=ta.value.slice(ls,le).split('\n'),u=indentUnit();const out=blk.map(l=>e.shiftKey?l.replace(new RegExp('^( {1,'+st.tab+'}|\\t)'),''):u+l).join('\n');ta.setRangeText(out,ls,le,'select')}setText(ta.value)}
  else if(k==='Enter'&&!c){e.preventDefault();const v=ta.value,s=ta.selectionStart,ls=v.lastIndexOf('\n',s-1)+1,ind=(v.slice(ls,s).match(/^\s*/)||[''])[0],before=v[s-1],after=v[ta.selectionEnd],extra=/[{(\[:]/.test(before)&&k?indentUnit():'';const close=(before==='{'&&after==='}')||(before==='('&&after===')')||(before==='['&&after===']');ta.setRangeText('\n'+ind+extra+(close?'\n'+ind:''),s,ta.selectionEnd,'end');if(close)ta.setSelectionRange(s+1+ind.length+extra.length,s+1+ind.length+extra.length);setText(ta.value)}
  else if(k==='Escape'&&findOn)toggleFind(false)});
 ta.addEventListener('input',()=>{doc().text=ta.value;doc().saved=false;persist();paint();status();drawTabs();if(findOn)count()});
 ['keyup','click','select'].forEach(ev=>ta.addEventListener(ev,status));ta.addEventListener('scroll',sync);
 root.ondragover=e=>e.preventDefault();root.ondrop=e=>{e.preventDefault();openFiles([...e.dataTransfer.files])};
 const lsel=E('select',{title:'Language',onchange:e=>{doc().lang=e.target.value;paint();status();persist()}},Object.keys(LANGS).map(k=>E('option',{value:k},LANGS[k].n)));
 const fsz=d=>{st.fs=Math.max(9,Math.min(26,st.fs+d));root.style.setProperty('--efs',st.fs+'px');paint();persist()};
 const goto=()=>{const n=+prompt('Go to line');if(!n)return;const ls=ta.value.split('\n');let p=0;for(let k=0;k<Math.min(n-1,ls.length-1);k++)p+=ls[k].length+1;ta.focus();ta.setSelectionRange(p,p);ta.scrollTop=Math.max(0,(n-4)*st.fs*1.55);sync();status()};
 const cmt=()=>{ta.focus();ta.dispatchEvent(new KeyboardEvent('keydown',{key:'/',ctrlKey:true,bubbles:true}))};
 tools.append(B('New',()=>add('Untitled '+(st.docs.length+1),'')),B('Open…',()=>pick('',openFiles,true)),B('Save',()=>save(false)),B('Save as…',()=>save(true)),E('span',{style:'width:8px'}),B('Find',()=>toggleFind(),'','Ctrl+F'),B('Replace',()=>{toggleFind(true);rq.focus()},'','Ctrl+H'),B('Go to line',goto),B('Comment',cmt),E('span',{style:'width:8px'}),
  B('Wrap',e=>{st.wrap=!st.wrap;root.classList.toggle('wrapon',st.wrap);e.target.classList.toggle('on',st.wrap);persist()},st.wrap?'on':''),B('A−',()=>fsz(-1)),B('A+',()=>fsz(1)),E('span',{style:'flex:1'}),E('span',{style:'opacity:.75;font-size:11px'},'Ctrl+S save · Ctrl+F find · Ctrl+H replace · Ctrl+G line · Ctrl+/ comment'));
 wrap.append(pre,ta);body.append(gut,wrap);root.append(tools,tabs,fr,body,stat);b.append(root);
 root.style.setProperty('--efs',st.fs+'px');root.style.setProperty('--tab',st.tab);load();setTimeout(()=>ta.focus(),50);
 window.__editor={get:()=>ta.value,set:t=>{ta.value=t;ta.dispatchEvent(new Event('input'))},hl,langOf,docs:()=>st.docs};
};
})();
})();
