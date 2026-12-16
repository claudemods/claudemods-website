/* Avenger Notes, Sticky, Write, Source, Mirrors, Kernels, Avenger Apps — the demo versions. All of them really work in the browser (data stays in localStorage);
   what needs a real machine (installing a kernel, writing /etc/pacman.d) is shown as a preview and says so. */
(function(){
const css=document.createElement('style');css.textContent=`
.cn{padding:12px;color:var(--fg);font:13px system-ui,sans-serif;height:100%;box-sizing:border-box;overflow:auto;display:flex;flex-direction:column;gap:8px}
.cn button{background:#14354f;color:#fff;border:1px solid #2a5a7c;border-radius:7px;padding:5px 11px;cursor:pointer;font:inherit}.cn button:hover{background:#1d4d70}
.cn button.p{background:#1fa8d8;color:#00131f;border-color:#00ffff;font-weight:600}.cn .cn-tile button{background:#0007;color:#fff;border-color:#fff3}.cn .cn-tile button.p{background:#fff;color:#12304a}.cn button.on{background:#1d4d70;border-color:var(--accent)}
.cn input,.cn select,.cn textarea{background:#06141f;color:#e4f1f8;border:1px solid #2a4a63;border-radius:7px;padding:6px 9px;font:inherit}
.cn .cn-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.cn .cn-mono,.cn textarea.code{font-family:ui-monospace,Consolas,monospace;font-size:13px}
.cn .cn-grow{flex:1;min-height:0}.cn h4{margin:6px 0 2px;color:var(--accent);font-size:11px;letter-spacing:.08em;text-transform:uppercase}
.cn .cn-tabs{display:flex;gap:2px;overflow:auto}.cn .cn-tabs span{color:var(--fg);padding:5px 12px;border-radius:7px 7px 0 0;background:#0a2234;cursor:pointer;white-space:nowrap}.cn .cn-tabs span.on{background:#14354f;color:#fff}.cn .cn-tabs button{padding:3px 10px}
.cn .cn-ed{display:flex;flex:1;min-height:120px;border:1px solid #2a4a63;border-radius:7px;overflow:hidden;background:#06141f}
.cn .cn-gut{padding:6px 8px;text-align:right;color:#5d8197;background:#081a28;user-select:none;overflow:hidden;line-height:1.5;min-width:34px;white-space:pre}
.cn .cn-gut b{color:#ffb347;cursor:pointer}.cn .cn-ed textarea{flex:1;border:0;border-radius:0;resize:none;line-height:1.5;outline:none;white-space:pre;overflow:auto}
.cn .cn-status{color:var(--dim);font-size:12px}.cn pre.cn-out{margin:0;padding:8px;background:#030b12;border-radius:7px;max-height:140px;overflow:auto;font-size:12px;white-space:pre-wrap;color:#cfe6f2}
.cn .cn-notes{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px}
.cn .cn-note{border-radius:6px;padding:8px;display:flex;flex-direction:column;gap:4px;min-height:150px;color:#2b2200;box-shadow:0 3px 10px #0006}
.cn .cn-note textarea{flex:1;background:transparent;border:0;color:inherit;resize:none;outline:none;padding:0;font:14px/1.35 "Segoe Print","Comic Sans MS",system-ui,sans-serif}
.cn .cn-note .cn-bar{display:flex;gap:4px;justify-content:space-between}.cn .cn-note .cn-bar button{background:#0003;border:0;color:inherit;padding:2px 7px}
.cn .cn-sw{width:16px;height:16px;border-radius:50%;border:1px solid #0005;cursor:pointer;display:inline-block}
.cn .cn-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
.cn .cn-tile{border-radius:12px;padding:12px;color:#fff;display:flex;flex-direction:column;gap:6px;min-height:140px;position:relative}
.cn .cn-tile small{opacity:.85}.cn .cn-tile .cn-tg{display:flex;gap:4px;flex-wrap:wrap}.cn .cn-tile .cn-tg i{font-style:normal;background:#0004;border-radius:10px;padding:1px 8px;font-size:11px}
.cn table{width:100%;border-collapse:collapse}.cn td,.cn th{padding:4px 8px;text-align:left;border-bottom:1px solid #ffffff14}
.cn .cn-bar2{height:6px;border-radius:3px;background:#1c3447;overflow:hidden}.cn .cn-bar2 i{display:block;height:100%;background:var(--accent)}
`;document.head.append(css);
const reg=(id,name,ic,c1,c2,w,h,fn)=>{const a=A(id,name,ic,c1,c2,id,w,h);APPS.push(a);byId[id]=a;BUILD[id]=(b,win)=>{b.append(fn(win)||'')}};
const E=(t,a,c)=>el(t,a,c),B=(t,f,cls)=>E('button',{class:cls||'',onclick:f},t);
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem('cn.'+k))??d}catch{return d}},set:(k,v)=>localStorage.setItem('cn.'+k,JSON.stringify(v))};
const dl=(text,name,type='text/plain')=>{const a=E('a',{href:URL.createObjectURL(new Blob([text],{type})),download:name});a.click()};
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));

/* ---------- Notes + Sticky ---------- */
const NOTE_COLORS=['#ffe066','#ffb3c7','#9be7ff','#b9f3a0','#d9b8ff','#ffc58a'];
const noteList=()=>store.get('notes',[{id:1,t:'Welcome to Avenger Notes.\nNotes are saved as you type.',c:NOTE_COLORS[0]}]);
function noteEl(n,all,redraw,solo){
 const card=E('div',{class:'cn-note',style:'background:'+n.c}),ta=E('textarea',{placeholder:'Write a note…'});ta.value=n.t;
 ta.oninput=()=>{n.t=ta.value;store.set('notes',all())};
 const sw=E('div',{class:'cn-row',style:'gap:3px'},NOTE_COLORS.map(c=>E('span',{class:'cn-sw',style:'background:'+c,onclick:()=>{n.c=c;card.style.background=c;store.set('notes',all())}})));
 const bar=E('div',{class:'cn-bar'},[sw,solo?'':B('✕',()=>{const l=all().filter(x=>x.id!==n.id);store.set('notes',l);redraw()})]);
 card.append(bar,ta);return card}
reg('notes','Avenger Notes','🗒','#ffe066','#e09a00',760,560,()=>{
 const w=E('div',{class:'cn'}),grid=E('div',{class:'cn-notes'}),q=E('input',{placeholder:'Search notes…',style:'flex:1'});
 let list=noteList();const all=()=>list;
 const draw=()=>{grid.innerHTML='';const f=q.value.toLowerCase();list.filter(n=>!f||n.t.toLowerCase().includes(f)).forEach(n=>grid.append(noteEl(n,all,()=>{list=noteList();draw()})))};
 w.append(E('div',{class:'cn-row'},[B('+ New note',()=>{list.unshift({id:Date.now(),t:'',c:NOTE_COLORS[list.length%NOTE_COLORS.length]});store.set('notes',list);draw()},'p'),B('Pop out as sticky',()=>openApp('sticky')),q]),grid,
  E('div',{class:'cn-status'},'Same note store as Avenger Sticky. On the real desktop a sticky stays on the desktop layer under your windows.'));
 q.oninput=draw;draw();return w});
reg('sticky','Avenger Sticky','📌','#ffe066','#e09a00',260,280,()=>{
 const w=E('div',{class:'cn',style:'padding:0'});let list=noteList();const n={id:Date.now(),t:'',c:NOTE_COLORS[list.length%NOTE_COLORS.length]};list.unshift(n);store.set('notes',list);
 const c=noteEl(n,()=>list,()=>{},true);c.style.height='100%';c.style.borderRadius='0';w.append(c);return w});

/* ---------- Editor core (Write and Source share it) ---------- */
function editor(opts){
 const w=E('div',{class:'cn'}),tabs=E('div',{class:'cn-tabs'}),gut=E('div',{class:'cn-gut'}),ta=E('textarea',{class:'code cn-mono',spellcheck:opts.spell?'true':'false'}),ed=E('div',{class:'cn-ed'},[gut,ta]),
  status=E('div',{class:'cn-status'}),find=E('input',{placeholder:'Find'}),rep=E('input',{placeholder:'Replace'});
 let docs=store.get(opts.key,[{name:'untitled.'+opts.ext,text:opts.sample||'',marks:[]}]),cur=0;
 const save=()=>store.set(opts.key,docs),d=()=>docs[cur];
 const lines=()=>ta.value.split('\n');
 const drawGut=()=>{const n=lines().length,m=d().marks||[];let s='';for(let i=1;i<=n;i++)s+=(m.includes(i)?'<b>●</b> ':'  ')+i+'\n';gut.innerHTML=s;gut.scrollTop=ta.scrollTop};
 const stat=()=>{const v=ta.value,p=ta.selectionStart,before=v.slice(0,p).split('\n');status.textContent=`${d().name} — line ${before.length}, column ${before.at(-1).length+1} — ${lines().length} lines, ${(v.match(/\S+/g)||[]).length} words, ${v.length} characters`};
 const drawTabs=()=>{tabs.innerHTML='';docs.forEach((x,i)=>tabs.append(E('span',{class:i===cur?'on':'',onclick:()=>{d().text=ta.value;cur=i;load()}},[x.name+'  ',E('b',{onclick:e=>{e.stopPropagation();if(docs.length>1){docs.splice(i,1);cur=Math.max(0,Math.min(cur,docs.length-1));save();load()}}},'×')])));tabs.append(B('+',()=>{d().text=ta.value;docs.push({name:'untitled'+(docs.length+1)+'.'+opts.ext,text:'',marks:[]});cur=docs.length-1;save();load()}))};
 const load=()=>{ta.value=d().text;drawTabs();drawGut();stat()};
 ta.oninput=()=>{d().text=ta.value;save();drawGut();stat();opts.onchange&&opts.onchange(ta)};ta.onscroll=()=>gut.scrollTop=ta.scrollTop;ta.onkeyup=ta.onclick=stat;
 ta.onkeydown=e=>{if(e.key==='Tab'){e.preventDefault();document.execCommand('insertText',false,'    ')}
  if(e.ctrlKey&&e.key==='b'&&opts.marks){e.preventDefault();const ln=ta.value.slice(0,ta.selectionStart).split('\n').length,m=d().marks=d().marks||[];const i=m.indexOf(ln);i<0?m.push(ln):m.splice(i,1);save();drawGut()}
  if(e.ctrlKey&&e.key==='s'){e.preventDefault();dl(ta.value,d().name)}};
 const jump=dir=>{const m=(d().marks||[]).slice().sort((a,b)=>a-b);if(!m.length)return;const ln=ta.value.slice(0,ta.selectionStart).split('\n').length;const t=dir>0?(m.find(x=>x>ln)||m[0]):([...m].reverse().find(x=>x<ln)||m.at(-1));let p=0;ta.value.split('\n').slice(0,t-1).forEach(l=>p+=l.length+1);ta.focus();ta.setSelectionRange(p,p);ta.scrollTop=(t-3)*19.5;stat()};
 const doFind=()=>{const i=ta.value.indexOf(find.value,ta.selectionEnd);const j=i<0?ta.value.indexOf(find.value):i;if(j>=0&&find.value){ta.focus();ta.setSelectionRange(j,j+find.value.length)}};
 const open=E('input',{type:'file',style:'display:none',accept:opts.accept||'',onchange:async e=>{const f=e.target.files[0];if(!f)return;if(f.type==='application/pdf'&&opts.pdf){opts.pdf(URL.createObjectURL(f),f.name,w);return}d().text=ta.value;docs.push({name:f.name,text:await f.text(),marks:[]});cur=docs.length-1;save();load()}});
 const bar=E('div',{class:'cn-row'},[B('Open…',()=>open.click()),B('Save',()=>dl(ta.value,d().name)),find,B('Find next',doFind),rep,B('Replace all',()=>{if(find.value){ta.value=ta.value.split(find.value).join(rep.value);ta.oninput()}}),...(opts.bar?opts.bar(ta,w,drawGut,save,d,jump):[])]);
 w.append(tabs,bar,ed);if(opts.extra)w.append(opts.extra(ta));w.append(status,open);w.__ta=ta;load();return w}

/* ---------- Write (Kate-style, with PDF tabs) ---------- */
reg('write','Avenger Write','📝','#6fe3b0','#157a55',900,640,()=>editor({key:'write',ext:'txt',spell:true,accept:'.txt,.md,.html,.css,.js,.json,.pdf',marks:true,
 sample:'Avenger Write\n\nTabs, find and replace, line numbers and bookmarks (Ctrl+B).\nOpen a PDF with Open… and it appears in its own pane.\n',
 pdf:(url,name,w)=>{const o=E('object',{data:url,type:'application/pdf',style:'width:100%;flex:1;min-height:300px;border-radius:7px;background:#fff'},E('div',{},'This browser cannot show PDF files inline: '+name));w.insertBefore(o,w.querySelector('.cn-ed'));},
 bar:(ta,w,gut,save,d,jump)=>[B('◀ Mark',()=>jump(-1)),B('Mark ▶',()=>jump(1))]}));

/* ---------- Source (Kate-style: bookmarks, filter through command, output panel) ---------- */
const FILTERS={'sort lines':t=>t.split('\n').sort().join('\n'),'sort numerically':t=>t.split('\n').sort((a,b)=>parseFloat(a)-parseFloat(b)).join('\n'),'unique lines':t=>[...new Set(t.split('\n'))].join('\n'),
 'reverse lines':t=>t.split('\n').reverse().join('\n'),'UPPER CASE':t=>t.toUpperCase(),'lower case':t=>t.toLowerCase(),'trim lines':t=>t.split('\n').map(l=>l.trim()).join('\n'),'number lines':t=>t.split('\n').map((l,i)=>(i+1)+'  '+l).join('\n'),
 'JSON pretty':t=>JSON.stringify(JSON.parse(t),null,2),'JSON compact':t=>JSON.stringify(JSON.parse(t)),'base64 encode':t=>btoa(unescape(encodeURIComponent(t))),'base64 decode':t=>decodeURIComponent(escape(atob(t)))};
reg('source','Avenger Source','⌨','#4ad0ff','#2149c9',980,680,()=>{
 let outEl;
 return editor({key:'source',ext:'js',marks:true,accept:'*/*',sample:'// Avenger Source: bookmarks (Ctrl+B), filter through a command, run JavaScript into the output panel.\nconst items = [3, 1, 2];\nconsole.log(items.sort());\n',
  bar:(ta,w,gut,save,d,jump)=>{const sel=E('select',{},Object.keys(FILTERS).map(k=>E('option',{},k)));
   const sub=()=>{const a=ta.selectionStart,b=ta.selectionEnd;return a===b?[0,ta.value.length]:[a,b]};
   /* the editor commands of the desktop app's command palette (Ctrl+Shift+P there) */
   const lines=()=>{const v=ta.value,a=v.lastIndexOf('\n',ta.selectionStart-1)+1;let b=v.indexOf('\n',ta.selectionEnd);if(b<0)b=v.length;return [a,b]};
   const edit=f=>{const [a,b]=lines();const r=f(ta.value.slice(a,b).split('\n'));ta.setRangeText(r.join('\n'),a,b,'select');ta.oninput&&ta.oninput()};
   const CMD={'Toggle comment':()=>edit(L=>{const all=L.every(x=>/^\s*\/\//.test(x));return L.map(x=>all?x.replace(/^(\s*)\/\/ ?/,'$1'):'// '+x)}),
    'Duplicate line':()=>{const [a,b]=lines();const t=ta.value.slice(a,b);ta.setRangeText('\n'+t,b,b,'end');ta.oninput&&ta.oninput()},
    'Delete line':()=>{const [a,b]=lines();ta.setRangeText('',a,Math.min(b+1,ta.value.length),'end');ta.oninput&&ta.oninput()},
    'Sort selected lines':()=>edit(L=>L.slice().sort((x,y)=>x.localeCompare(y))),
    'Uppercase selection':()=>{const a=ta.selectionStart,b=ta.selectionEnd;ta.setRangeText(ta.value.slice(a,b).toUpperCase(),a,b,'select');ta.oninput&&ta.oninput()},
    'Lowercase selection':()=>{const a=ta.selectionStart,b=ta.selectionEnd;ta.setRangeText(ta.value.slice(a,b).toLowerCase(),a,b,'select');ta.oninput&&ta.oninput()},
    'Word wrap on / off':()=>{ta.style.whiteSpace=ta.style.whiteSpace==='pre'?'pre-wrap':'pre';ta.wrap=ta.style.whiteSpace==='pre'?'off':'soft'},
    'Find in this document':()=>{const q=prompt('Find in this document');if(!q)return;const i=ta.value.indexOf(q,ta.selectionEnd);const j=i<0?ta.value.indexOf(q):i;if(j<0)outEl.textContent='Not found: '+q;else{ta.focus();ta.setSelectionRange(j,j+q.length)}},
    'Find in files':()=>{const q=prompt('Find in files');if(!q)return;const hits=[];(Object.keys(localStorage).filter(k=>/cn:|cnd|doc/i.test(k))).forEach(k=>{try{String(localStorage[k]).split('\n').forEach((l,n)=>{if(l.includes(q))hits.push(k+':'+(n+1)+': '+l.trim().slice(0,80))})}catch(e){}});ta.value.split('\n').forEach((l,n)=>{if(l.includes(q))hits.push('this document:'+(n+1)+': '+l.trim())});outEl.textContent=hits.length?hits.slice(0,40).join('\n'):'No matches for '+q},
    'Quick Open':()=>{const n=prompt('Quick Open: type a file name','main.js');if(n)toast('Opening '+n+' (the demo has one scratch document)')},
    'New document':()=>{if(ta.value&&!confirm('Start a new empty document?'))return;ta.value='';ta.oninput&&ta.oninput()},
    'Save all':()=>{save&&save();toast('Saved all documents')},'Save session':()=>toast('Session saved: open documents and cursor positions'),
    'Toggle output panel':()=>{outEl.style.display=outEl.style.display==='none'?'':'none'},'Toggle sidebar':()=>toast('Project sidebar toggled (the demo has no project folder)'),
    'Toggle Markdown preview':()=>{const o=outEl;if(o.dataset.md){o.textContent=o.dataset.old;delete o.dataset.md;return}o.dataset.old=o.textContent;o.dataset.md=1;o.innerHTML=ta.value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/^### (.*)$/gm,'<h3>$1</h3>').replace(/^## (.*)$/gm,'<h2>$1</h2>').replace(/^# (.*)$/gm,'<h1>$1</h1>').replace(/\*\*(.*?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>')},
    'Show Git status':()=>{outEl.textContent='On branch main\nChanges not staged for commit:\n  modified:   '+(ta.value?'scratch.js':'(nothing)')},'Stage all':()=>{outEl.textContent='Staged all changes (demo repository)'},
    'Convert PDF to text document':()=>toast('Pick a PDF: its text opens as a new document'),'Render all pages':()=>toast('Renders every page of the PDF to the preview')};
   const cmdSel=E('select',{title:'Commands'},[E('option',{value:''},'Commands…'),...Object.keys(CMD).map(k=>E('option',{value:k},k))]);cmdSel.onchange=()=>{const k=cmdSel.value;cmdSel.value='';if(k)CMD[k]()};
   return [B('◀ Mark',()=>jump(-1)),B('Mark ▶',()=>jump(1)),B('Toggle bookmark',()=>{ta.focus();ta.dispatchEvent(new KeyboardEvent('keydown',{key:'b',ctrlKey:true,bubbles:true}))}),cmdSel,sel,B('Filter selection',()=>{const [a,b]=sub();try{const r=FILTERS[sel.value](ta.value.slice(a,b));ta.setRangeText(r,a,b,'select');ta.oninput();outEl.textContent='Filtered through “'+sel.value+'”.'}catch(e){outEl.textContent='Filter failed: '+e.message}}),
    B('Run ▶',()=>{const [a,b]=sub(),log=[];const c={log:(...x)=>log.push(x.map(v=>typeof v==='object'?JSON.stringify(v):String(v)).join(' '))};try{const r=new Function('console',ta.value.slice(a,b))(c);if(r!==undefined)log.push('→ '+r)}catch(e){log.push('Error: '+e.message)}outEl.textContent=log.join('\n')||'(no output)'},'p')]},
  extra:()=>{outEl=E('pre',{class:'cn-out cn-mono'},'Output panel: Run executes the selection (or the whole file) as JavaScript in a sandboxed function.');return outEl}})});

/* ---------- Mirrors (real latency test from your browser) ---------- */
const MIRRORS=[['Germany','https://geo.mirror.pkgbuild.com'],['Germany','https://mirror.23m.com/archlinux'],['Netherlands','https://mirror.nl.leaseweb.net/archlinux'],['France','https://mirror.cyberbits.eu/archlinux'],['UK','https://london.mirror.pkgbuild.com'],
 ['USA','https://mirrors.kernel.org/archlinux'],['USA','https://mirror.rackspace.com/archlinux'],['Canada','https://mirror.csclub.uwaterloo.ca/archlinux'],['Japan','https://ftp.jaist.ac.jp/pub/Linux/ArchLinux'],['Australia','https://mirror.aarnet.edu.au/pub/archlinux'],['Sweden','https://ftp.lysator.liu.se/pub/archlinux'],['Poland','https://mirror.sunred.org/archlinux']];
reg('mirrors','Avenger Mirrors','🌐','#3ddc97','#0b7f73',860,620,()=>{
 const w=E('div',{class:'cn'}),tb=E('tbody'),out=E('textarea',{class:'code cn-mono',rows:6,readonly:true,style:'width:100%'}),st=E('div',{class:'cn-status'},'Press Test to time every mirror from this browser.');
 const rows=MIRRORS.map(([c,u])=>({c,u,ms:null,sel:true}));
 const draw=()=>{tb.innerHTML='';rows.forEach(r=>tb.append(E('tr',{},[E('td',{},E('input',{type:'checkbox',checked:r.sel,onchange:e=>{r.sel=e.target.checked;gen()}})),E('td',{},r.c),E('td',{class:'cn-mono'},r.u.replace('https://','')),E('td',{},r.ms==null?'—':r.ms<0?'failed':r.ms+' ms'),E('td',{style:'width:90px'},E('div',{class:'cn-bar2'},E('i',{style:'width:'+(r.ms>0?Math.max(5,100-r.ms/6):0)+'%'})))])))};
 const gen=()=>{const s=rows.filter(r=>r.sel&&r.ms!==-1).sort((a,b)=>(a.ms??1e9)-(b.ms??1e9));out.value='## Ranked by Avenger Mirrors — fastest first\n'+s.map(r=>'Server = '+r.u+'/$repo/os/$arch').join('\n')+'\n'};
 const test=async()=>{st.textContent='Testing…';await Promise.all(rows.map(async r=>{const t=performance.now();try{await fetch(r.u+'/lastsync?'+Date.now(),{mode:'no-cors',cache:'no-store',signal:AbortSignal.timeout(6000)});r.ms=Math.round(performance.now()-t)}catch{r.ms=-1}draw()}));rows.sort((a,b)=>(a.ms<0)-(b.ms<0)||a.ms-b.ms);draw();gen();st.textContent='Done. Failed mirrors are left out of the list.'};
 w.append(E('div',{class:'cn-row'},[B('Test mirrors',test,'p'),B('Copy list',()=>navigator.clipboard.writeText(out.value)),B('Download mirrorlist',()=>dl(out.value,'mirrorlist'))]),st,E('table',{},[E('tbody',{},[]),tb]),E('h4',{},'mirrorlist'),out,
  E('div',{class:'cn-status'},'Demo: this page cannot write /etc/pacman.d. The desktop app saves it with a small root helper and keeps a dated backup.'));
 draw();gen();return w});

/* ---------- Kernels ---------- */
const KS=[['linux-cachyos','CachyOS','BORE + EEVDF','cachyos','#27c4b5','#0b6f8f','The default CachyOS kernel: tuned scheduler, v3 build. Best all-round choice.'],['linux-cachyos-bore','CachyOS BORE','Low latency','cachyos','#6c8cff','#3a3fc4','Lowest input latency while the CPU is busy.'],
 ['linux-cachyos-lts','CachyOS LTS','Long-term','cachyos','#8fd68f','#2f8f56','Slow-moving; a good second kernel.'],['linux-cachyos-rt-bore','CachyOS RT','Real-time','cachyos','#ff7aa8','#b3226a','Fully preemptible, for audio.'],
 ['linux','Linux','Arch default','arch','#4aa8ff','#1b5fb8','Close to upstream.'],['linux-lts','Linux LTS','Arch long-term','arch','#7ed6a0','#2b8a5c','Keep one as a safety net.'],['linux-zen','Linux Zen','Desktop','arch','#ffd45e','#d28a00','Responsiveness patches.'],['linux-hardened','Linux Hardened','Security','arch','#a6b4d0','#4a5878','Extra protections.']];
reg('kernels','Avenger Kernels','🧬','#ff8f5a','#b3224a',980,680,()=>{
 const w=E('div',{class:'cn'}),grid=E('div',{class:'cn-tiles'}),log=E('pre',{class:'cn-out cn-mono',style:'display:none'});let cat='all';const inst=new Set(store.get('kinst',['linux-cachyos']));const running='linux-cachyos';
 const scheds=['scx_bpfland','scx_lavd','scx_rusty','scx_flash','scx_p2dq','scx_rustland'];let sch=store.get('ksch','');
 const draw=()=>{grid.innerHTML='';
  if(cat==='sched'){scheds.forEach(s=>grid.append(E('div',{class:'cn-tile',style:'background:linear-gradient(135deg,#3a4a8f,#1d2a5e)'},[E('b',{},s),E('small',{},'sched-ext CPU scheduler, loaded live with no reboot.'),B(sch===s?'Stop':'Use',()=>{sch=sch===s?'':s;store.set('ksch',sch);draw()},sch===s?'p':'')])));return}
  KS.filter(k=>cat==='all'||k[3]===cat||(cat==='installed'&&inst.has(k[0]))).forEach(k=>{const has=inst.has(k[0]);grid.append(E('div',{class:'cn-tile',style:`background:linear-gradient(135deg,${k[4]},${k[5]})`},[E('b',{style:'font-size:16px'},k[1]),E('small',{},k[2]),E('div',{style:'font-size:12px;flex:1'},k[6]),
   E('div',{class:'cn-tg'},[has?E('i',{},k[0]===running?'running':'installed'):'']),B(has?'Remove':'Install',()=>{if(k[0]===running){log.style.display='';log.textContent='The running kernel cannot be removed from here.';return}
    log.style.display='';log.textContent=(has?'removing ':'installing ')+k[0]+' and '+k[0]+'-headers …\n(demo: nothing is changed on a real system; the desktop app runs pacman through one password prompt)\n';has?inst.delete(k[0]):inst.add(k[0]);store.set('kinst',[...inst]);draw()},has?'':'p')]))})};
 const tabs=E('div',{class:'cn-tabs'});[['all','All kernels'],['installed','Installed'],['cachyos','CachyOS'],['arch','Arch Linux'],['sched','CPU schedulers']].forEach(([id,n])=>tabs.append(E('span',{class:id===cat?'on':'',onclick:e=>{cat=id;[...tabs.children].forEach(x=>x.classList.toggle('on',x===e.target));draw()}},n)));
 w.append(E('div',{class:'cn-status'},'Running: 6.12.x-1-cachyos (demo values) · CPU level x86-64-v3 · Boot: GRUB'),tabs,grid,log);draw();return w});

/* ---------- Avenger Apps (packager) ---------- */
reg('apps','Avenger Apps','📦','#a78bfa','#4527b8',900,660,()=>{
 const w=E('div',{class:'cn'}),box=E('div',{class:'cn-row',style:'gap:6px'}),out=E('textarea',{class:'code cn-mono',style:'flex:1;min-height:200px;width:100%'}),ver='0.1.0',sel=new Set(['terminal','files','settings']);
 const gen=()=>{const ids=[...sel].sort(),src=ids.map(i=>`  install -Dm644 "$srcdir/avenger-$i.desktop" "$pkgdir/usr/share/applications/avenger-$i.desktop"\n  ln -s avenger-desktop "$pkgdir/usr/bin/avenger-$i"`).join('\n');
  out.value=`# Maintainer: claudemods\n# Rolling release · Version ${ver} · Build ${new Date().toISOString().slice(0,10).replace(/-/g,'.')}\npkgname=avenger-apps-custom\npkgver=${ver}\npkgrel=1\npkgdesc='Avenger Desktop apps: ${ids.join(', ')}'\narch=('x86_64')\nlicense=('custom')\ndepends=('avenger-desktop=${ver}')\n\npackage() {\n  install -d "$pkgdir/usr/bin" "$pkgdir/usr/share/applications"\n${src}\n}\n`};
 ['terminal','files','settings','calc','store','archive','notes','write','source','sticky','mirrors','kernels','monitor','mixer','torrent','link','scan','wiki','paint','clock'].forEach(id=>box.append(E('label',{style:'display:flex;gap:4px;align-items:center;background:#0a2234;padding:4px 9px;border-radius:7px'},[E('input',{type:'checkbox',checked:sel.has(id),onchange:e=>{e.target.checked?sel.add(id):sel.delete(id);gen()}}),'avenger-'+id])));
 w.append(E('div',{class:'cn-status'},`Rolling release · Version ${ver} · Maintainer claudemods — pick apps, get the PKGBUILD that makepkg builds into one .pkg.tar.zst.`),box,out,E('div',{class:'cn-row'},[B('Copy PKGBUILD',()=>navigator.clipboard.writeText(out.value),'p'),B('Download PKGBUILD',()=>dl(out.value,'PKGBUILD'))]),E('div',{class:'cn-status'},'Demo: building needs makepkg on a real Arch/CachyOS system, so this page only writes the PKGBUILD.'));
 gen();return w});
})();
