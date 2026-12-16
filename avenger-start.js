/* Start menu = the desktop's Start menu: the same apps, names and order as data/start-order.md (loaded last, so it can rename and reorder what the other scripts registered). */
(()=>{
const E=(t,a,c)=>el(t,a,c),B=(t,f,cls)=>E('button',{class:cls||'',onclick:f},t);
const reg=(id,name,ic,c1,c2,w,h,fn)=>{const a=A(id,name,ic,c1,c2,id,w,h);APPS.push(a);byId[id]=a;BUILD[id]=(b,win)=>{b.append(fn(win)||'')}};
/* three apps the desktop has that the demo was missing */
reg('musicweb','Avenger Music','🎵','#8b5cf6','#4c1d95',460,560,()=>{const d=E('div',{style:'padding:12px'});try{POP.music(d,()=>{})}catch(e){d.textContent='Avenger Music'}return d});
reg('reader','Avenger Reader','📖','#2dd4a7','#0d8f6c',760,560,()=>{
  const t=E('div',{style:'flex:1;overflow:auto;padding:22px 34px;line-height:1.7;font:16px/1.7 Georgia,serif;white-space:pre-wrap;user-select:text'},'Open a text file to read it here.\n\nAvenger Reader shows books and documents with large type and no distractions.');
  const f=E('input',{type:'file',accept:'.txt,.md,.html',style:'display:none',onchange:e=>{const x=e.target.files[0];if(x)x.text().then(s=>t.textContent=s)}});
  let sz=16;const bar=E('div',{style:'display:flex;gap:8px;padding:8px 12px;align-items:center'},[B('Open…',()=>f.click()),B('A−',()=>t.style.fontSize=(--sz)+'px'),B('A+',()=>t.style.fontSize=(++sz)+'px')]);
  const w=E('div',{style:'display:flex;flex-direction:column;height:100%'});w.append(bar,t,f);return w});
reg('winapps','Avenger Emulator','🪟','#4db8ff','#1d6fd8',560,420,()=>{const w=E('div',{style:'padding:14px'});w.append(E('h3',{style:'margin:0 0 10px'},'Windows apps'));
  ['Notepad++','7-Zip','Paint.NET'].forEach(n=>w.append(E('div',{class:'li',onclick:()=>toast(n+' would start in the Windows layer')},[E('span',{},'▶ '+n)])));
  w.append(E('div',{style:'color:var(--dim);font-size:11px;margin-top:10px'},'Runs Windows programs next to your Linux apps (Wine/Proton). Demo only: nothing starts here.'));return w});
/* the names the desktop shows */
const N={welcome:'Welcome to Avenger Desktop',shot:'Avenger Screenshot',archive:'Avenger Archiver',sticky:'Avenger Sticky Notes',syslog:'Avenger Logs',torrent:'Avenger Downloads',reader:'Avenger Reader'};
for(const id in N){const a=byId[id];if(a)a.name=N[id]}
/* the desktop has no separate "getter": Downloads is the torrent app */
const gi=APPS.findIndex(a=>a.id==='getter');if(gi>=0)APPS.splice(gi,1);
/* default order = start-order.md */
DEFPINS.splice(0,DEFPINS.length,...['welcome','browser','files','store','mail','chat','musicweb','player','tube','torrent','camera','recorder','shot','paint','write','edit','reader','view','calc','clock','alarm','stopwatch','sticky','notes','archive','iso','scan','magnify','ruler','mixer','mouse','keys','link','android','winapps','wiki','hub','keyring','firewall','dns','syslog','kernels','mirrors','parts','recovery','boot','debug','source','vnc','remote','machines','burn','term','mon','set']);
if(Array.isArray(S.pins)){S.pins=null;save()}
if(window.renderGrid)renderGrid();
})();
