/* Avenger Desktop demo: (1) the key handler for the generated key map (avenger-keymap.js = the Hyprland binds),
   (2) the lock screen (Meta+L), (3) the performance overlay (the demo's copy of qml/PerfOsd.qml, MSI Afterburner style).
   A browser cannot read CPU/GPU/RAM, so the overlay's numbers are simulated: they rise and fall with the windows that are open. */
(()=>{
const css=`#osd{position:fixed;z-index:2147483000;pointer-events:none;user-select:none;font-family:Arial,"Liberation Sans",Helvetica,sans-serif;font-weight:700;line-height:1.18;white-space:nowrap;display:none}
#osd .r{display:flex}#osd .l{display:inline-block}#osd .v{display:inline-block;text-align:right}#osd .u{display:inline-block;padding-left:.35em}
#osd span{text-shadow:-1px -1px 0 #000,1px -1px 0 #000,-1px 1px 0 #000,1px 1px 0 #000,0 0 3px #000}
#lock{position:fixed;inset:0;z-index:2147483500;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(6,12,20,.62);backdrop-filter:blur(26px) saturate(1.2);-webkit-backdrop-filter:blur(26px) saturate(1.2);color:#fff;font-family:"Segoe UI",system-ui,sans-serif;text-align:center}
#lock b{font-size:84px;font-weight:200;letter-spacing:-2px}#lock .d{font-size:20px;opacity:.85;margin-top:2px}#lock .h{margin-top:46px;font-size:13px;opacity:.7}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);

/* ---------- lock screen ---------- */
const lock=document.createElement('div');lock.id='lock';lock.innerHTML='<b></b><div class="d"></div><div class="h">Locked · click or press any key to unlock</div>';document.body.append(lock);
const tick=()=>{const n=new Date();lock.querySelector('b').textContent=n.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});lock.querySelector('.d').textContent=n.toLocaleDateString([],{weekday:'long',day:'numeric',month:'long'})};
let lockIv=0;
let lockAt=0;
window.lockScreen=()=>{lockAt=Date.now();closeAll();tick();lock.style.display='flex';clearInterval(lockIv);lockIv=setInterval(tick,5000)};
const unlock=()=>{if(lock.style.display==='none'||Date.now()-lockAt<400)return;lock.style.display='none';clearInterval(lockIv)};
lock.addEventListener('pointerdown',unlock);addEventListener('keydown',e=>{if(lock.style.display==='flex'&&Date.now()-lockAt>=400){e.preventDefault();e.stopPropagation();unlock()}},true);

/* ---------- key handler ---------- */
const NAMES={space:' ',Return:'Enter',Left:'ArrowLeft',Right:'ArrowRight',Up:'ArrowUp',Down:'ArrowDown',Print:'PrintScreen',equal:'=',minus:'-',XF86AudioRaiseVolume:'AudioVolumeUp',XF86AudioLowerVolume:'AudioVolumeDown',XF86AudioMute:'AudioVolumeMute',XF86AudioPlay:'MediaPlayPause',XF86AudioNext:'MediaTrackNext',XF86AudioPrev:'MediaTrackPrevious'};
const matchKey=(k,e)=>{
  if(/^[A-Za-z]$/.test(k))return e.code==='Key'+k.toUpperCase();
  if(/^[0-9]$/.test(k))return e.code==='Digit'+k||e.code==='Numpad'+k;
  const n=NAMES[k]||k;return e.key===n||(n==='='&&e.key==='+')||(n==='-'&&e.key==='_');
};
const dirs={left:-1,up:-1,right:1,down:1};
const vis=()=>wins.filter(x=>x.ws===S.ws&&!x.min);
const ACT={
  start:()=>toggleLauncher(),overview:()=>toggleOverview(),desktop:()=>showDesktop(),lock:()=>lockScreen(),osd:()=>window.osdToggle(),osdmove:()=>{const P=['top-left','top-center','top-right','middle-right','bottom-right','bottom-center','bottom-left','middle-left'];S.cfg=S.cfg||{};S.cfg['qs:osd/corner']=P[(P.indexOf(String(cfgv('qs:osd/corner')))+1)%P.length];save();toast('Overlay: '+S.cfg['qs:osd/corner'].replace('-',' '));draw()},
  close:()=>{const w=curWin();w&&closeWin(w)},full:()=>{const w=curWin();if(w){w.max=!w.max;layout()}},float:()=>{const w=curWin();w&&toggleFloat(w)},
  layout:()=>{S.layout=S.layout==='dwindle'?'master':'dwindle';layout();toast('Layout: '+(S.layout==='dwindle'?'Dwindle':'Master'));save()},
  cycle:()=>{const c=vis();if(c.length){const i=Math.max(0,c.findIndex(x=>x.id===focusId));focusWin(c[(i+1)%c.length].id)}},
  mute:()=>{S.mute=!S.mute;save();renderPanel();toast(S.mute?'Muted':'Unmuted')},
};
function act(a){
  const [t,v]=a.split(':');
  if(ACT[a]){ACT[a]();return true}
  if(t==='app'){if(byId[v]){openApp(v);return true}return false}
  if(t==='ws'){setWs(+v);return true}
  if(t==='mvws'){setWs(+v,true);return true}
  if(t==='pop'){popup(v,document.querySelector('.pb')||document.body);return true}
  if(t==='vol'){S.vol=Math.max(0,Math.min(100,(S.vol||0)+ +v));S.mute=false;save();renderPanel();toast('Volume '+S.vol+'%');return true}
  if(t==='focus'){const c=vis();if(c.length){const i=Math.max(0,c.findIndex(x=>x.id===focusId));focusWin(c[(i+dirs[v]+c.length)%c.length].id)}return true}
  if(t==='move'){const w=curWin();if(!w)return true;const c=vis().filter(x=>!x.float&&!x.max);const i=c.indexOf(w);const j=i+dirs[v];if(i<0||j<0||j>=c.length){toast('Nothing there to swap with');return true}
    const a1=wins.indexOf(w),a2=wins.indexOf(c[j]);[wins[a1],wins[a2]]=[wins[a2],wins[a1]];layout();return true}
  if(t==='size'){const w=curWin();if(!w)return true;if(!w.float){toast('Resizing by keyboard works on floating windows (Meta+W)');return true}
    const [dx,dy]=v.split(',').map(Number);w.w=Math.max(260,w.w+dx);w.h=Math.max(180,w.h+dy);layout();return true}
  return false;
}
window.keymapHandle=e=>{
  if(!window.KEYMAP)return false;
  for(const r of KEYMAP){
    if(r.k==='Super_L')continue;                       /* tapping Meta is handled on key-up */
    const needSuper=r.m.includes('super'),needAlt=r.m.includes('alt');
    const supOk=needSuper?(e.metaKey||e.altKey):(needAlt?(e.altKey&&!e.metaKey):!(e.metaKey||e.altKey));
    if(!supOk||e.shiftKey!==r.m.includes('shift')||e.ctrlKey!==r.m.includes('ctrl'))continue;
    if(!matchKey(r.k,e))continue;
    if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName)&&!needSuper&&!needAlt&&!/Print|Audio|Media/.test(e.key))continue;   /* typing */
    if(act(r.a))return true;
  }
  return false;
};

/* ---------- performance overlay ---------- */
const el_=document.createElement('div');el_.id='osd';document.body.append(el_);
const cfgv=k=>{const c=(S.cfg||{});return k in c?c[k]:SETDEF[k]};
const on_=k=>Number(cfgv(k))!==0;
window.osdToggle=()=>{S.cfg=S.cfg||{};S.cfg['qs:osd/enabled']=on_('qs:osd/enabled')?0:1;save();toast('Performance overlay '+(S.cfg['qs:osd/enabled']?'on':'off'));draw()};
const M={cpu:8,gpu:5,ram:4200,ct:44,gt:40,cc:2200,gc:600,vr:900,gp:18};let hue=0;
const noise=(v,t,k)=>v+(t-v)*.35+(Math.random()-.5)*k;
function sim(){const n=wins.filter(w=>!w.min).length;
  M.cpu=Math.max(1,Math.min(99,noise(M.cpu,6+n*9,5)));M.gpu=Math.max(1,Math.min(99,noise(M.gpu,3+n*8,5)));
  M.ram=noise(M.ram,3900+n*230,40);M.ct=noise(M.ct,38+M.cpu*.45,.8);M.gt=noise(M.gt,36+M.gpu*.5,.8);
  M.cc=noise(M.cc,1800+M.cpu*28,40);M.gc=noise(M.gc,400+M.gpu*19,30);M.vr=noise(M.vr,700+M.gpu*40,12);M.gp=noise(M.gp,14+M.gpu*1.9,.6)}
const heat=f=>`hsl(${Math.round(Math.max(0,Math.min(1,1-f))*.33*360)} 90% 55%)`;
const FIX={red:'#ff3b30',orange:'#ff9500',yellow:'#ffd60a',green:'#30d158',cyan:'#32d4f5',blue:'#0a84ff',purple:'#bf5af2',pink:'#ff5fa2',white:'#f2f2f2'};
function draw(){
  const gm=window.gameInFront&&gameInFront(),gameOn=!!(gm&&gm.counter);
  if(!(on_('qs:osd/enabled')||(on_('qs:osd/ingame')&&gameOn))){el_.style.display='none';return}
  const mode=String(cfgv('qs:osd/color')),px=Math.min(Number(cfgv('qs:osd/size'))||15,innerWidth<760?13:99),corner=String(cfgv('qs:osd/corner'));
  const g=on_('qs:osd/gpu'),c=on_('qs:osd/cpu'),r=on_('qs:osd/ram'),t=on_('qs:osd/temps'),k=on_('qs:osd/clocks'),v=on_('qs:osd/vram');
  const R=[];
  if(gameOn&&on_('qs:osd/fps')){R.push(['Framerate',gm.fps.toFixed(0),'FPS',1-Math.min(1,gm.fps/90)]);R.push(['Frametime',gm.ms.toFixed(1),'ms',Math.min(1,gm.ms/40)])}
  if(g){R.push(['GPU usage',M.gpu.toFixed(0),'%',M.gpu/100]);if(t)R.push(['GPU temperature',M.gt.toFixed(0),'°C',(M.gt-40)/50]);if(k)R.push(['GPU core clock',M.gc.toFixed(0),'MHz',.2]);if(v)R.push(['GPU memory usage',M.vr.toFixed(0),'MB',M.vr/8192]);if(k)R.push(['GPU power',M.gp.toFixed(0),'W',.25])}
  if(c){R.push(['CPU usage',M.cpu.toFixed(0),'%',M.cpu/100]);if(t)R.push(['CPU temperature',M.ct.toFixed(0),'°C',(M.ct-40)/50]);if(k)R.push(['CPU clock',M.cc.toFixed(0),'MHz',.2])}
  if(r)R.push(['RAM usage',M.ram.toFixed(0),'MB',M.ram/16384]);
  const col=(f,i)=>mode==='auto'?heat(f):mode==='rainbow'?`hsl(${Math.round(((hue+i*.07)%1)*360)} 90% 58%)`:(FIX[mode]||'#f2f2f2');
  const mx=Number(cfgv('qs:osd/mx')),my=Number(cfgv('qs:osd/my')),top=corner.startsWith('top'),bot=corner.startsWith('bottom'),lft=corner.endsWith('left'),rgt=corner.endsWith('right');
  const nav=innerWidth<760&&bot?78:0;   /* keep clear of the phone dock */
  el_.style.cssText=`display:${R.length?'block':'none'};font-size:${px}px;opacity:${Number(cfgv('qs:osd/opacity'))/100};`+(top?`top:${my}px;`:bot?`bottom:${my+nav}px;`:'top:50%;transform:translateY(-50%);')+(lft?`left:${mx}px`:rgt?`right:${mx}px`:'left:50%;'+(top||bot?'transform:translateX(-50%)':'transform:translate(-50%,-50%)'));
  el_.innerHTML=R.map(([l,val,u,f],i)=>{const cc=col(f,i),lc=mode==='auto'?'#f2f2f2':cc;return `<div class="r"><span class="l" style="width:${px*10.5}px;color:${lc}">${l}</span><span class="v" style="width:${px*3.6}px;color:${cc}">${val}</span><span class="u" style="color:${cc}">${u}</span></div>`}).join('');
}
setInterval(()=>{hue=(hue+1/7)%1;sim();draw()},1000);
setInterval(()=>{if(String(cfgv('qs:osd/color'))==='rainbow')hue=(hue+.02)%1},120);
setTimeout(draw,400);
/* once per sign-in: boot time from Avenger Boot, as a notification (Settings -> Notifications -> Show boot time when I sign in) */
setTimeout(()=>{if(Number(cfgv('qs:boot/notify'))===0||!window.BOOT_CUR||window.__bootNoted)return;window.__bootNoted=1;const c=BOOT_CUR,f=v=>(+v).toFixed(1)+' s';
  notify('Avenger Boot \u00b7 Started in '+f(c.totalSec),`Firmware ${f(c.firmwareSec)} \u00b7 Loader ${f(c.loaderSec)} \u00b7 Kernel ${f(c.kernelSec)} \u00b7 Initrd ${f(c.initrdSec)} \u00b7 Userspace ${f(c.userspaceSec)}<br>Open Avenger Boot for the history.`)},6000);

/* ---------- Settings -> Hardware Support (the demo reads what THIS browser/device can really do) ---------- */
window.hwReport=()=>{
  const box=el('div',{style:'display:flex;flex-direction:column;gap:2px'});const R=[];
  const add=(g,n,st,d)=>R.push([g,n,st,d]);
  const draw=()=>{box.innerHTML='';let last='';R.forEach(([g,n,st,d],i)=>{if(g!==last){last=g;box.append(el('div',{style:'color:#00ffff;font-size:12px;font-weight:700;text-transform:uppercase;margin:12px 0 2px'},g))}
    box.append(el('div',{style:`display:flex;gap:10px;align-items:center;padding:7px 12px;border-radius:5px;font-size:12px;${i%2?'':'background:#0c2438'}`},[el('span',{style:`width:16px;color:${st==='ok'?'#3ddc97':st==='fallback'?'#fbbf24':'#8fb0c4'}`},st==='ok'?'✔':st==='fallback'?'◐':'✕'),el('b',{style:'width:190px;flex:none;color:#e4f1f8'},n),el('span',{style:'color:#8fb0c4;flex:1'},d)]))});
    box.append(el('div',{style:'color:#8fb0c4;font-size:11px;padding-top:8px'},'✔ works   ◐ works through a fallback   ✕ not available here. This demo reports your own browser and device; the installed desktop reports the computer it runs on (backlight, DDC/CI, UPower, profiles, sleep, lid, sensors).'))};
  const D='Display and light',P='Power',I='Input',C='Connections',G='Graphics and sensors';
  add(D,'Screen brightness','fallback','The browser cannot reach a backlight, so the brightness slider dims the page in software (the installed desktop uses logind, brightnessctl, sysfs, DDC/CI, then software).');
  add(D,'Ambient light sensor',('AmbientLightSensor' in window)?'ok':'missing',('AmbientLightSensor' in window)?'Generic Sensor API':'not exposed by this browser');
  add(D,'Auto-rotate',(screen.orientation)?'ok':'missing',screen.orientation?('Screen orientation: '+screen.orientation.type):'no orientation API');
  add(P,'Battery','missing','checking…');
  add(P,'Wake lock (block sleep)',('wakeLock' in navigator)?'ok':'missing',('wakeLock' in navigator)?'Screen Wake Lock API':'not available');
  add(I,'Touch screen',navigator.maxTouchPoints>0?'ok':'missing',navigator.maxTouchPoints>0?navigator.maxTouchPoints+' touch points':'mouse and keyboard only');
  add(I,'Game controllers',(navigator.getGamepads&&[...navigator.getGamepads()].some(Boolean))?'ok':'missing',(navigator.getGamepads&&[...navigator.getGamepads()].some(Boolean))?'Gamepad API':'none connected (press a button on a controller to detect it)');
  add(C,'Network',navigator.onLine?'ok':'missing',navigator.connection?((navigator.connection.effectiveType||'')+' '+(navigator.connection.downlink?navigator.connection.downlink+' Mbit/s':'')).trim():(navigator.onLine?'online':'offline'));
  add(C,'Bluetooth',('bluetooth' in navigator)?'ok':'missing',('bluetooth' in navigator)?'Web Bluetooth':'not exposed by this browser');
  add(C,'Camera and microphone','missing','checking…');
  let gl='unknown';try{const c=document.createElement('canvas').getContext('webgl'),x=c&&c.getExtension('WEBGL_debug_renderer_info');gl=x?c.getParameter(x.UNMASKED_RENDERER_WEBGL):(c?'WebGL available':'none')}catch(e){}
  add(G,'Graphics',gl==='none'?'missing':'ok',gl);
  add(G,'CPU threads',navigator.hardwareConcurrency?'ok':'missing',navigator.hardwareConcurrency?navigator.hardwareConcurrency+' logical processors':'unknown');
  add(G,'Memory',navigator.deviceMemory?'ok':'missing',navigator.deviceMemory?'about '+navigator.deviceMemory+' GB (rounded by the browser)':'not reported');
  draw();
  const setRow=(n,st,d)=>{const r=R.find(x=>x[1]===n);if(r){r[2]=st;r[3]=d;draw()}};
  if(navigator.getBattery)navigator.getBattery().then(b=>setRow('Battery',b.level<1||!b.charging?'ok':'ok',Math.round(b.level*100)+' %'+(b.charging?' (charging)':''))).catch(()=>setRow('Battery','missing','not reported (desktop computer?)'));else setRow('Battery','missing','not reported by this browser');
  if(navigator.mediaDevices&&navigator.mediaDevices.enumerateDevices)navigator.mediaDevices.enumerateDevices().then(l=>{const v=l.filter(x=>x.kind==='videoinput').length,a=l.filter(x=>x.kind==='audioinput').length;setRow('Camera and microphone',v||a?'ok':'missing',v+' camera(s), '+a+' microphone(s)')}).catch(()=>setRow('Camera and microphone','missing','blocked'));else setRow('Camera and microphone','missing','not available');
  return box;
};
})();
