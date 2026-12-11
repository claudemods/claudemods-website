/* Right-click menus on the taskbar, the same ones the desktop has (Start, network, date and time, music, the show-desktop
   strip), "Edit taskbar" and "Edit Start menu"; and the music widget's picture: artwork (default) or visualiser.
   Volume, notifications, updates and the desktop itself already have their menus elsewhere. */
(()=>{
const css=document.createElement('style');css.textContent=`
#pp .mline{height:1px;background:rgba(255,255,255,.25);margin:6px 0}
#pp .mstep{display:flex;align-items:center;gap:10px;padding:4px 2px}#pp .mstep span{flex:1}#pp .mstep b{min-width:34px;text-align:center}
#pp .mart{width:288px;max-width:100%;height:162px;margin:0 auto 8px;border-radius:10px;background:#05060d center/cover no-repeat;display:block;cursor:context-menu}
#pp canvas.mart{background:#05060d}
body.cols-set #grid{grid-template-columns:repeat(var(--scols),104px)!important;justify-content:center}
body.cols-set #launcher{width:min(calc(var(--scols) * 108px + 48px),96vw)!important;height:min(calc(var(--srows) * 112px + 134px),86vh)!important;min-width:0!important}`;
document.head.append(css);

const cfg=()=>S.cfg||(S.cfg={});
const item=(t,small,fn,keep)=>el('div',{class:'li',onclick:e=>{e.stopPropagation();if(!keep)closeAll();fn()}},[el('span',{},t),small?el('small',{},small):''].filter(Boolean));
const line=()=>el('div',{class:'mline'});
const btnBy=re=>[...document.querySelectorAll('#panel .pb')].find(x=>re.test(x.title));
const reopen=(id,anchor)=>{closeAll();setTimeout(()=>popup(id,anchor()),30)};
const startBtn=()=>btnBy(/^Application Launcher/),stripBtn=()=>document.querySelector('#panel .sd'),musicBtn=()=>btnBy(/Music/);
const clockEl=()=>document.querySelector('#panel .clock');
const settings=id=>{closeAll();openSettings(id)};
const app=id=>{closeAll();openApp(id)};

/* ---------- the "show desktop" strip, and empty space on the taskbar ---------- */
POP.panelmenu=pp=>{pp.style.width='240px';pp.append(
  item('Show desktop','',()=>showDesktop()),
  item('✎  Edit taskbar…','',()=>reopen('paneledit',stripBtn),true),
  item('Taskbar settings','',()=>settings('panel-style')))};

const applySize=()=>{const z=+(cfg()['qs:shell/panel_size']||1),p=document.querySelector('#panel');p.style.zoom=z===1?'':z};
POP.paneledit=pp=>{pp.style.width='300px';const draw=()=>{pp.innerHTML='';const pos=cfg()['qs:shell/panel_pos']||'bottom',z=+(cfg()['qs:shell/panel_size']||1);
  const set=(k,v)=>{cfg()[k]=v;save();applySize();if(k==='qs:shell/panel_pos'){setTaskbar(v);setTimeout(()=>popup('paneledit',stripBtn()),60)}else draw()};
  pp.append(el('h4',{},'Edit taskbar'),el('small',{},'POSITION'),
    el('div',{class:'tiles'},[['bottom','Bottom'],['top','Top'],['left','Left'],['right','Right']].map(([v,n])=>el('div',{class:'tile'+(pos===v?' on':''),onclick:e=>{e.stopPropagation();set('qs:shell/panel_pos',v)}},n))),
    line(),el('div',{class:'mstep'},[el('span',{},'SIZE  '+Math.round(z*100)+'%'),
      el('input',{type:'range',min:.8,max:1.6,step:.05,value:z,onclick:e=>e.stopPropagation(),onchange:e=>set('qs:shell/panel_size',+e.target.value)})]),
    item('Reset','',()=>{set('qs:shell/panel_size',1);if(pos!=='bottom')set('qs:shell/panel_pos','bottom')},true))};draw()};

/* ---------- Start button ---------- */
const applyStart=()=>{const c=+cfg().startCols||0,r=+cfg().startRows||0;document.body.classList.toggle('cols-set',!!(c||r));document.body.style.setProperty('--scols',c||8);document.body.style.setProperty('--srows',r||5)};
POP.startedit=pp=>{pp.style.width='290px';const draw=()=>{pp.innerHTML='';const c=+cfg().startCols||8,r=+cfg().startRows||5;
  const set=(nc,nr)=>{cfg().startCols=nc;cfg().startRows=nr;save();applyStart();draw()};
  const step=(name,v,min,max,f)=>el('div',{class:'mstep'},[el('span',{},name),el('button',{class:'btn s',onclick:e=>{e.stopPropagation();f(Math.max(min,v-1))}},'−'),el('b',{},String(v)),el('button',{class:'btn s',onclick:e=>{e.stopPropagation();f(Math.min(max,v+1))}},'+')]);
  pp.append(el('h4',{},'Edit Start menu'),item('Change the menu icon…','',()=>settings('panel-style')),line(),
    step('Columns',c,4,12,v=>set(v,r)),step('Rows',r,2,8,v=>set(c,v)),line(),
    item('Use recommended','',()=>set(0,0),true),item('Small (6 × 3)','',()=>set(6,3),true),item('Medium (8 × 5)','',()=>set(8,5),true),item('Large (11 × 7)','',()=>set(11,7),true),
    line(),item('Open Start menu','',()=>setTimeout(toggleLauncher,30)))};draw()};

/* ---------- network ---------- */
POP.netmenu=pp=>{pp.style.width='340px';const draw=()=>{pp.innerHTML='';const wired=S.net==='wired',on=wired||S.wifi;
  const dns=cfg().menuDns||'Automatic',fw=(()=>{try{return JSON.parse(localStorage.getItem('cn.fw'))||{on:true,rules:[]}}catch(e){return{on:true,rules:[]}}})();
  pp.append(el('h4',{},on?(wired?'Wired: Ethernet':'Wi-Fi: Home network'):'Not connected'),el('small',{},on?'192.168.1.24/24  ·  192.168.1.1':'No network'),line(),
    el('small',{},'DNS'),el('div',{class:'tiles'},['Automatic','Cloudflare','Quad9','Google'].map(n=>el('div',{class:'tile'+(dns===n?' on':''),onclick:e=>{e.stopPropagation();cfg().menuDns=n;save();draw()}},n))),line(),
    item(fw.on?'🛡  Firewall is on':'🛡  Firewall is off',fw.on?'Turn off':'Turn on',()=>{fw.on=!fw.on;localStorage.setItem('cn.fw',JSON.stringify(Object.assign({in:'Block',out:'Allow all',rules:[]},fw)));draw()},true),line(),
    item('Wi-Fi and Bluetooth…','',()=>setTimeout(()=>popup('net',btnBy(/^Wi-Fi|^Ethernet/)),30)),
    item('Avenger DNS','',()=>app('dns')),item('Avenger Firewall','',()=>app('firewall')))};draw()};

/* ---------- date and time ---------- */
POP.clockmenu=pp=>{pp.style.width='250px';pp.append(
  item('Calendar','',()=>setTimeout(()=>popup('cal',clockEl()),30)),
  item('Alarms and timers','',()=>app('alarm')),item('Stopwatch','',()=>app('stopwatch')),item('World clock app','',()=>app('clock')),line(),
  item('Adjust date and time','',()=>settings('date-time')))};

/* ---------- music: right-click for what the widget shows ---------- */
const view=()=>cfg()['qs:music/view']==='viz'?'viz':'art';
POP.musicmenu=pp=>{pp.style.width='270px';
  const pick=v=>{cfg()['qs:music/view']=v;save();setTimeout(()=>popup('music',musicBtn()),30)};
  pp.append(el('h4',{},'Music widget'),
    item((view()==='art'?'●':'○')+'  Show album artwork','',()=>pick('art')),
    item((view()==='viz'?'●':'○')+'  Show music visualiser','',()=>pick('viz')),line(),
    item('Music settings','',()=>settings('audio')))};

/* the widget's picture: the player keeps playing off screen, and its space shows the cover or the visualiser */
const baseMusic=POP.music;
POP.music=(pp,re)=>{baseMusic(pp,re);const slot=pp.querySelector('.lmv');if(!slot)return;
  const song=window.DemoMusic&&DemoMusic.song?DemoMusic.song():null;let pic;
  if(view()==='viz'){pic=el('canvas',{class:'mart',title:'Right-click for options'});setTimeout(()=>window.ClaudeViz&&ClaudeViz.attach(pic,{sim:()=>!window.DemoMusic||!DemoMusic.playing||DemoMusic.playing(),idle:'Press play'}),0)}
  else pic=el('div',{class:'mart',title:'Right-click for options',style:song?`background-image:url(https://i.ytimg.com/vi/${song.id}/hqdefault.jpg)`:''});
  pic.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();reopen('musicmenu',musicBtn)};
  slot.replaceWith(pic)};

/* ---------- open them ---------- */
document.querySelector('#panel').addEventListener('contextmenu',e=>{
  const t=e.target.closest('.pb,.clock,.sd'),p=document.querySelector('#panel');let id='',a=t;
  if(!t){id='panelmenu';a=stripBtn()}
  else if(t.classList.contains('sd'))id='panelmenu';
  else if(t.classList.contains('clock'))id='clockmenu';
  else if(/^Application Launcher/.test(t.title))id='startedit';
  else if(/^Wi-Fi|^Ethernet/.test(t.title))id='netmenu';
  else if(/Music/.test(t.title))id='musicmenu';
  e.preventDefault();e.stopPropagation();
  if(id){closeAll();popup(id,a)}});
applySize();applyStart();
})();
