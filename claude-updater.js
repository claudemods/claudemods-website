/* Avenger Update Checker — the claudemods Kde-SystemTray-Updater built into the taskbar: three state icons, tray-style right-click menu, check on start and on a timer,
   "N updates are available" prompt, package list, Configuration, About, the 5-second install countdown and "Update complete — reboot now?". Same as the desktop widget. */
(()=>{
const CFGK='cm.updcfg',cfg=Object.assign({auto:true,interval:60,nUpd:true,nNone:false},(()=>{try{return JSON.parse(localStorage.getItem(CFGK))||{}}catch{return{}}})());
const saveCfg=()=>localStorage.setItem(CFGK,JSON.stringify(cfg));
const IC={uptodate:'updater/no-updates.svg',updates:'updater/updates.svg',done:'updater/updated.svg'};
const state=()=>updBusy?'done':updDone||!UPD.length?'uptodate':'updates';
const img=s=>`<img src="${IC[s]}" width="22" height="22" style="display:block">`;
const tip=()=>updBusy?'Update Checker - Installing updates...':updDone||!UPD.length?'Update Checker - System up to date':`Update Checker - ${UPD.length} updates available`;
let timer=null;const arm=()=>{clearInterval(timer);if(cfg.auto)timer=setInterval(()=>check(false),cfg.interval*60000)};
const css=document.createElement('style');css.textContent='body:has(.lg) .upo,body:has(#precover) .upo,body:has(#lock[style*="flex"]) .upo{display:none!important}.upo{position:fixed;inset:0;z-index:99999;background:#0007;display:flex;align-items:center;justify-content:center}.upc{background:var(--pop,#1c2733);color:var(--fg,#e8eef3);border:1px solid var(--line,#fff3);border-radius:16px;padding:20px 22px;min-width:300px;max-width:min(560px,92vw);box-shadow:0 20px 60px #000a}.upc h3{margin:0 0 10px;font-size:16px}.upc .cy{color:#00ffff}.upc .row{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap;justify-content:center}.upc .btn{width:auto;display:inline-block;padding:7px 16px}.upc pre{margin:10px 0 0;max-height:300px;overflow:auto;background:#0004;border-radius:8px;padding:8px;font-size:11px}.upc label{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:8px 0}.upm{position:fixed;z-index:99998;background:var(--pop,#1c2733);color:var(--fg,#e8eef3);border:1px solid var(--line,#fff3);border-radius:12px;padding:6px;min-width:210px;box-shadow:0 12px 40px #0009}.upm div{padding:7px 10px;border-radius:8px;cursor:pointer;font-size:12px}.upm div:hover{background:var(--hover,#fff2)}.upm div.off{opacity:.4;pointer-events:none}.upm hr{border:0;border-top:1px solid var(--line,#fff3);margin:4px 0}';document.head.append(css);
const btn=(t,fn,p)=>{const b=el('button',{class:'btn'+(p?'':' s'),onclick:fn},t);return b};
let ov=null;const close=()=>{ov&&ov.remove();ov=null};
const dlg=(kids,wide,noClose)=>{close();ov=el('div',{class:'upo',onclick:e=>{if(e.target===ov&&!noClose)close()}},el('div',{class:'upc',style:wide?'width:min(560px,92vw)':''},kids));document.body.append(ov)};
const install=()=>{if(updBusy||!UPD.length)return;close();updBusy=true;renderPanel();
  let n=5;const num=el('div',{class:'cy',style:'font:700 44px monospace;text-align:center'},n);close();ov=el('div',{class:'upo',style:'background:#0005'},el('div',{style:'text-align:center'},[el('img',{src:IC.done,width:100,height:100}),num]));document.body.append(ov);
  toast('Installing updates (demo — nothing is installed)…');
  const iv=setInterval(()=>{n--;num.textContent=Math.max(n,0);if(n<=0){clearInterval(iv);close();updBusy=false;updDone=true;renderPanel();
    dlg([el('h3',{class:'cy',style:'text-align:center'},'System updates were installed successfully!'),el('div',{style:'text-align:center'},'Would you like to reboot now?'),el('div',{class:'row'},[btn('Yes',()=>{close();toast('Rebooting… (demo — nothing happens)')},1),btn('No',close)])]);setTimeout(()=>check(false),500)}},1000)};
const list=()=>{dlg([el('h3',{},`Available Updates (${UPD.length} packages)`),el('div',{style:'opacity:.7;font-size:12px'},'The following updates are available:'),el('pre',{},UPD.map(u=>`${u[0]} ${u[1]} -> ${u[2]}`).join('\n')),el('div',{class:'row'},[btn('Install Updates',install,1),btn('Close',close)])],1)};
const prompt_=()=>{if(!UPD.length||updDone)return;const lk=document.getElementById('lock');if(document.querySelector('.lg,#precover,#ov.show')||(lk&&lk.style.display==='flex')){setTimeout(prompt_,3000);return}/* a third notification in the same stack as the others: same width, buttons inside, stays until answered */
  const stack=document.getElementById('toasts');if(!stack||stack.querySelector('.upt'))return;
  const sib=stack.querySelector('.toast'),gone=()=>{t.style.opacity=0;t.style.transition='opacity .3s';setTimeout(()=>t.remove(),300)};
  const t=el('div',{class:'toast upt',style:'pointer-events:auto;box-sizing:border-box;width:'+(sib?sib.offsetWidth:190)+'px'},[
    el('b',{},UPD.length+' updates are available'),
    el('div',{style:'display:flex;gap:6px;margin-top:8px;flex-wrap:wrap'},[
      el('button',{class:'btn s',onclick:()=>{gone();install()}},'Install Now'),
      el('button',{class:'btn s',onclick:()=>{gone();list()}},'View List'),
      el('button',{class:'btn s',onclick:gone},'Later')])]);
  if(typeof placeToasts==='function')placeToasts();stack.append(t)};
const config=()=>{const mk=(l,k)=>{const c=el('input',{type:'checkbox',checked:cfg[k],onchange:e=>{cfg[k]=e.target.checked;saveCfg();if(k==='auto')arm()}});return el('label',{},[l,c])};
  const iv=el('input',{type:'number',min:15,max:1440,step:15,value:cfg.interval,style:'width:80px',onchange:e=>{cfg.interval=Math.max(15,Math.min(1440,+e.target.value||60));e.target.value=cfg.interval;saveCfg();arm()}});
  dlg([el('h3',{},'Update Checker Configuration'),mk('Enable automatic update checking','auto'),el('label',{},['Check interval (minutes)',iv]),mk('Notify when updates are available','nUpd'),mk('Notify when no updates are available','nNone'),el('div',{class:'row'},[btn('Save',close,1)])])};
const about=()=>dlg([el('h3',{},'About Update Checker'),el('div',{class:'cy',style:'white-space:pre-line;font-size:12px;line-height:1.4'},'System Update Checker\n\nSupported distributions:\n- Arch Linux (pacman)\n- CachyOS (pacman)\n\nclaudemods Kde System Tray Updater v1.03.2'),el('div',{class:'row'},[btn('OK',close,1)])]);
function check(first){toast('Checking for updates…');setTimeout(()=>{renderPanel();if(updDone||!UPD.length){if(cfg.nNone||!first)toast('System is up to date')}else if(cfg.nUpd)prompt_()},600)}
const menu=(x,y)=>{document.querySelectorAll('.upm').forEach(m=>m.remove());const has=UPD.length&&!updDone;const it=(t,fn,off)=>el('div',{class:off?'off':'',onclick:()=>{m.remove();fn()}},t);
  const m=el('div',{class:'upm',style:`left:${Math.min(x,innerWidth-230)}px;top:${Math.max(8,y-190)}px`},[it('Check for updates',()=>check(false)),it('List available updates',list,!has),it('Install updates',install,!has||updBusy),el('hr'),it('Configuration',config),el('hr'),it('About',about)]);document.body.append(m);setTimeout(()=>addEventListener('click',()=>m.remove(),{once:true}),0)};
// tooltip + right-click on the panel button, every time the panel is drawn
const rp=window.renderPanel;window.renderPanel=function(){const r=rp.apply(this,arguments);document.querySelectorAll('#panel .pb').forEach(b=>{if(b.title==='System Updates'||b.title.startsWith('Update Checker')){b.title=tip();if(!updBusy&&(updDone||!UPD.length)&&!b.querySelector('.mk'))b.append(el('span',{class:'mk ok'},'✓'));b.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();menu(e.clientX,e.clientY)}}});return r};
try{renderPanel()}catch{}
POP.upd=function(pp){const s=state();pp.append(el('h4',{},['System Updates',el('button',{class:'btn s',onclick:()=>check(false)},'Refresh')]),
  el('div',{style:'display:flex;gap:10px;align-items:center;margin:4px 0 8px'},[el('img',{src:IC[s],width:36,height:36}),el('div',{style:'color:var(--dim);font-size:12px'},updBusy?'Installing updates…':updDone||!UPD.length?'System up to date':UPD.length+' updates available')]));
  if(updDone||!UPD.length){pp.append(el('div',{style:'text-align:center;padding:12px;color:var(--dim)'},'✔ Your system is up to date'),btn('Configuration',config));return}
  UPD.forEach(u=>pp.append(el('div',{class:'li'},[el('span',{},'📦 '+u[0]),el('small',{},u[1]+' → '+u[2])])));
  pp.append(el('button',{class:'btn',style:'margin-top:8px',onclick:()=>{install()}},'Update all ('+UPD.length+')'),el('div',{class:'row',style:'display:flex;gap:8px;margin-top:8px'},[btn('View list',list),btn('Configuration',config)]),el('div',{style:'color:var(--dim);font-size:11px;margin-top:8px'},'Demo only — nothing is installed. Right-click the icon for the tray menu.'))};
arm();setTimeout(()=>check(true),1000);
})();
