/* Avenger Desktop — taskbar position (bottom centre by default; top, left or right from Settings > Panel Style).
   Everything that opens from the bar (pop-ups, Start menu, notifications) follows it, as does the desktop work area. */
(()=>{
const css=`
body[data-tb=top] #panel{bottom:auto;top:12px}
body[data-tb=left] #panel,body[data-tb=right] #panel{bottom:auto;top:50%;height:auto;width:58px;flex-direction:column;padding:10px 0;max-height:calc(100vh - 24px);overflow-y:auto;scrollbar-width:none;max-width:none;justify-content:flex-start}
body[data-tb=left] #panel{left:12px;transform:translateY(-50%)}
body[data-tb=right] #panel{left:auto;right:12px;transform:translateY(-50%)}
body[data-tb=left] #panel .pb:hover,body[data-tb=right] #panel .pb:hover{transform:none}
body[data-tb=top] #panel .pb:hover{transform:translateY(2px)}
body[data-tb=left] #panel .sep,body[data-tb=right] #panel .sep{width:26px;height:1px;margin:4px 0}
body[data-tb=left] #panel .pb,body[data-tb=right] #panel .pb{flex:none}
body[data-tb=left] #panel .clock,body[data-tb=right] #panel .clock{padding:2px 0;text-align:center;font-size:11px}
body[data-tb=left] #panel .pb.run::after,body[data-tb=right] #panel .pb.run::after{bottom:auto;left:auto;top:30%;bottom:30%;width:2px;height:auto}
body[data-tb=left] #panel .pb.run::after{left:1px}body[data-tb=right] #panel .pb.run::after{right:1px}
body[data-tb=top] #panel .pb.run::after{bottom:auto;top:1px}
body:not([data-tb=bottom]) #launcher.show{animation:none}
body[data-tb=left] #icons{--icx:78px}body[data-tb=top] #icons{--icy:74px}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const valid=v=>['top','left','right'].includes(v)?v:'bottom';
const panelRect=()=>$('#panel').getBoundingClientRect();
/* put a box (popup / launcher) against the bar, lined up with `along` (a rect of the button, or null = centred) */
function place(e,along){
  e.style.transform='none';e.style.right='auto';
  const w=e.offsetWidth,h=e.offsetHeight,p=panelRect();
  const cx=along?along.left+along.width/2:innerWidth/2,cy=along?along.top+along.height/2:innerHeight/2;
  if(TB==='top'){e.style.bottom='auto';e.style.top=(p.bottom+8)+'px';e.style.left=Math.max(8,Math.min(innerWidth-w-8,cx-w/2))+'px'}
  else if(TB==='left'||TB==='right'){e.style.bottom='auto';e.style.top=Math.max(8,Math.min(innerHeight-h-8,cy-h/2))+'px';e.style.left=(TB==='left'?p.right+8:Math.max(8,p.left-8-w))+'px'}
}
const _popup=popup;
popup=function(id,anchor){
  const r=anchor.getBoundingClientRect(),pp=$('#pp');
  _popup(id,anchor);
  if(TB==='bottom'){pp.style.top='';pp.style.right='';pp.style.transform='';pp.style.bottom='';return}
  if(pp.classList.contains('show'))place(pp,r);
};
const _tl=toggleLauncher;
toggleLauncher=function(){
  _tl();const l=$('#launcher');
  if(TB==='bottom'){l.style.top='';l.style.right='';l.style.transform='';l.style.bottom='';return}
  if(l.classList.contains('show')){l.style.left='0';place(l,null);if(TB==='top')l.style.left=(innerWidth-l.offsetWidth)/2+'px'}
};
/* toasts open right beside the notification button */
placeToasts=function(){
  const b=$('#panel .pb[title="Notifications"]'),t=$('#toasts');if(!b||!t)return;
  const r=b.getBoundingClientRect(),cx=Math.max(160,Math.min(innerWidth-160,r.left+r.width/2));
  t.style.top='auto';t.style.right='auto';t.style.bottom='auto';t.style.left='auto';
  if(TB==='bottom'){t.style.left=cx+'px';t.style.bottom=(innerHeight-r.top+10)+'px'}
  else if(TB==='top'){t.style.left=cx+'px';t.style.top=(r.bottom+10)+'px'}
  else{t.style.top=Math.max(8,Math.min(innerHeight-120,r.top))+'px';if(TB==='left')t.style.left=(r.right+10+150)+'px';else t.style.left=(r.left-10-150)+'px'}
};
/* apply the Settings choice (the page polls it, like the real shell does once a second) */
window.setTaskbar=v=>{
  v=valid(v);if(v===TB&&document.body.dataset.tb===v)return;
  TB=v;document.body.dataset.tb=v;
  try{closeAll()}catch(e){}
  if(typeof layout==='function')layout();
  window.dispatchEvent(new Event('resize'));
};
setInterval(()=>setTaskbar(((S.cfg||{})['qs:shell/panel_pos'])),500);
setTaskbar(((S.cfg||{})['qs:shell/panel_pos']));
})();
