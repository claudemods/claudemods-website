/* Avenger Desktop demo: a big mouse pointer you can see, with its size and colour in Settings → Pointers
   (the same Windows-style arrow src/cursortheme.cpp draws on the real desktop). */
(()=>{
const GRAD=['#2a5fe0','#00ffff','#ae30b7','#f22d70','#fd7e21'];
const COLOURS=['#ffffff','#000000','#2a5fe0','#00ffff','#ae30b7','#f22d70','#fd7e21','#2cc08a','#e6b422'];
const SIZES=[[24,'Small'],[32,'Normal'],[48,'Large'],[64,'Extra large'],[96,'Huge']];
const size=()=>Math.max(16,Math.min(128,S.ptrSize||48)),colour=()=>S.ptrColour||'taskbar';
const fill=()=>colour()==='taskbar'?'url(#g)':colour();
const edge=()=>['#000000','#2a5fe0'].includes(colour())?'#fff':'#080814';
const defs=()=>`<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">${GRAD.map((c,i)=>`<stop offset="${i/4}" stop-color="${c}"/>`).join('')}</linearGradient></defs>`;
const svg=(body,n)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}" viewBox="0 0 24 24">${defs()}${body}</svg>`)}")`;
const arrow=ring=>`<path d="M.8 .8V17.6L4.9 13.7 7.8 20.2 10.4 19 7.6 12.6H13.2Z" fill="${fill()}" stroke="${edge()}" stroke-width="1.5" stroke-linejoin="round"/>`+(ring?`<circle cx="18" cy="18" r="3.6" fill="${fill()}" stroke="${edge()}" stroke-width="1.5"/>`:'');
const beam=()=>`<path d="M8 3h3l1 1 1-1h3M12 4v16M8 21h3l1-1 1 1h3" fill="none" stroke="${edge()}" stroke-width="4" stroke-linecap="round"/><path d="M8 3h3l1 1 1-1h3M12 4v16M8 21h3l1-1 1 1h3" fill="none" stroke="${colour()==='taskbar'?'#00ffff':colour()}" stroke-width="1.8" stroke-linecap="round"/>`;
const st=document.createElement('style');st.id='ptrcss';
function apply(){const n=size(),hot=Math.round(n/30),mid=Math.round(n/2);
  st.textContent=`html,body,body *{cursor:${svg(arrow(false),n)} ${hot} ${hot},default!important}
button,a,select,label,summary,[onclick],.pdot,.pb,.li,.chip,.ni,.cell,.tile,.wt,.wt2,.scs,.sw,.sd,.clock,.micb,.lnk,input[type=range],input[type=checkbox],input[type=radio],input[type=color]{cursor:${svg(arrow(true),n)} ${hot} ${hot},pointer!important}
input:not([type]),input[type=text],input[type=password],input[type=search],input[type=url],input[type=email],input[type=number],textarea,[contenteditable]:not([contenteditable=false]){cursor:${svg(beam(),Math.min(n,48))} ${Math.round(Math.min(n,48)/2)} ${Math.round(Math.min(n,48)/2)},text!important}
.win .rs{cursor:nwse-resize!important}`}
document.head.append(st);apply();
/* the block shown on the Settings → Pointers page */
window.pointerSettings=redraw=>{
  const set=(k,v)=>{S[k]=v;save();apply();redraw()};
  const chip=(label,on,go)=>el('span',{class:'chip'+(on?' on':''),style:'font-size:13px;padding:7px 14px',onclick:go},label);
  const dot=(c,bg,title)=>el('span',{title,style:`width:36px;height:36px;border-radius:50%;background:${bg};border:${colour()===c?'4px solid #00ffff':'1px solid #8ab'};cursor:pointer;display:inline-block`,class:'pdot',onclick:()=>set('ptrColour',c)});
  const row=x=>el('div',{style:'display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0 14px'},x);
  return el('div',{},[el('b',{},'Mouse pointer size'),row(SIZES.map(([n,l])=>chip(l+' ('+n+')',size()===n,()=>set('ptrSize',n)))),
    el('b',{},'Mouse pointer colour'),row([dot('taskbar',`linear-gradient(90deg,${GRAD.join()})`,'Taskbar colours'),...COLOURS.map(c=>dot(c,c,c)),
      el('input',{type:'color',title:'Your own colour',value:colour().startsWith('#')?colour():'#00ffff',onchange:e=>set('ptrColour',e.target.value)})])])};
const m=SETMAP.modules.find(x=>x.id==='pointers');if(m)m.controls=[{t:'sec',l:'Pointer'},{t:'pointer'}];
})();
