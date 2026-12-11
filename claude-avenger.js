/* Avenger look and features, the same as the real desktop:
   - the taskbar gradient (blue, cyan, purple, pink, orange) as the fill of the taskbar, pop-ups, menus, notifications and hints, with white text;
     every window shows the gradient through translucent panels, and it follows the colour scheme
   - sound icon with a microphone, green tick (listening) or red cross (muted); Speakers / Microphone tabs; right-click menus for sound and notifications
   - voice typing (Super+H / Alt+H), live Caps / Num / Scroll Lock notices, sound switches for them
   - clean Settings with common-settings buttons, Microphone, Voice typing and notification sound pages */
(()=>{
const G=['#2a5fe0','#00ffff','#ae30b7','#f22d70','#fd7e21'];
const css=`
:root{--g0:${G[0]};--g1:${G[1]};--g2:${G[2]};--g3:${G[3]};--g4:${G[4]};--grad:linear-gradient(90deg,var(--g0),var(--g1),var(--g2),var(--g3),var(--g4));--cy:#00ffff;--veil:linear-gradient(rgba(0,0,0,.3),rgba(0,0,0,.3))}
#panel{background:var(--grad)!important;color:#fff!important;border:2px solid #00ffff!important;backdrop-filter:none!important}
#panel .pb,#panel .clock,#panel .clock *{color:#00ffff!important}#panel .pb svg{color:#00ffff}#panel .pb,#panel .clock,#panel .clock *{text-shadow:none!important;opacity:1}#panel .pb>span:first-child,#panel .mi{filter:none}
#panel .pb:hover{background:rgba(0,255,255,.3)!important}#panel .pb.act{background:rgba(0,255,255,.3)!important}#panel .sep{background:rgba(0,255,255,.55)!important}
#panel .sd{border-color:#00ffff!important}
.pop,#pp,#ctx,.toast,#launcher>div,#ov .oq,.tipbox,#tt{background:var(--veil),var(--grad)!important;color:#fff!important;border:1px solid rgba(255,255,255,.28)!important}
/* the app menu has no outlines */
#launcher,#launcher *,#pwask{outline:0!important}
#launcher.pop,#launcher #qwrap,#launcher #q,#launcher #q:focus,#launcher .lh,#launcher #lall,#launcher #grid,#launcher .lf,#pwask{border:0!important}
#pp *,#ctx *,.toast *{color:inherit}#pp .btn.s{background:rgba(255,255,255,.18)!important;color:#fff!important}#pp small,#pp .li small{color:rgba(255,255,255,.8)!important}
/* notifications wear the taskbar's look: #00ffff edge and writing, no shadow on the letters */
.toast,#pp[data-id="notif"],.upc{background:var(--veil),var(--grad)!important;border:2px solid #00ffff!important}
.toast,.toast *,#pp[data-id="notif"],#pp[data-id="notif"] *,.upc,.upc *{color:#00ffff!important;text-shadow:none!important}
#pp[data-id="notif"] .btn,.upc button,.toast button{background:transparent!important;border:1px solid #00ffff!important}
#pp[data-id="notif"] .tiles .tile:not(.on){color:#00ffff!important;border:1px solid #00ffff!important}
#pp[data-id="notif"] .tile.on,#pp[data-id="notif"] .tile.on *{background:#00ffff!important;color:#06102a!important}
#pp .li:hover,#ctx div:hover{background:rgba(0,255,255,.35)!important;color:#fff!important}#pp .tile{background:rgba(255,255,255,.16)!important;color:#fff!important}#pp .tile.on{background:rgba(0,255,255,.6)!important}
#pp input[type=range]{accent-color:var(--cy)}
.win{background:linear-gradient(rgba(0,0,0,.08),rgba(0,0,0,.08)),var(--grad)!important;border-color:var(--cy)!important}
.win>.tb{background:var(--grad)!important;color:#fff!important}
.win .body{background:rgba(8,10,34,.22)!important;color:#fff}
.win .body .scr{background:rgba(0,0,0,.55)!important}
.win.focus{border-color:var(--cy)!important;box-shadow:0 10px 40px rgba(0,0,0,.55),0 0 22px rgba(242,45,112,.35)!important}
.cs,.cs .nv{background:transparent!important}.cs .nv{background:rgba(8,10,34,.45)!important;border-bottom:1px solid rgba(0,255,255,.5)!important}
.cs .rb{background:rgba(255,255,255,.14)!important}.cs .rb:hover{background:rgba(0,255,255,.4)!important}
.cs .sb{background:rgba(8,10,34,.5)!important;border-color:var(--cy)!important}
.cs .rw{background:rgba(8,10,34,.45)!important}.cs .chip{background:rgba(255,255,255,.14)!important;border-color:rgba(0,255,255,.7)!important}.cs .chip.on{background:var(--cy)!important;border-color:var(--cy)!important}
.cs .sw.on{background:var(--cy)!important;border-color:var(--cy)!important}.cs .sh2{color:#ff6fa3!important}.cs .btn{background:var(--grad)!important}
.cs input[type=range]{accent-color:var(--g3)!important}
/* Files: toolbar, tabs, side panel like the desktop */
.ex .cb.act{background:rgba(0,255,255,.38)!important}.ex .cb:hover{background:rgba(0,255,255,.22)!important}
.ex .tabs{background:transparent!important}.ex .tab{background:rgba(8,10,34,.35)!important;border-radius:8px!important;min-width:140px}.ex .tab:not([style*=opacity]){outline:1.5px solid #f22d70}
.ex .cmd{background:rgba(8,10,34,.25);flex-wrap:nowrap;overflow:hidden}.ex .cmd .srch{margin-left:auto;width:140px;flex:none;border-radius:16px;background:rgba(8,10,34,.45);border:1px solid rgba(0,255,255,.6);color:#fff;padding:6px 12px}
.ex .ni.on{background:rgba(0,255,255,.35)!important}.ex .np{background:rgba(8,10,34,.2)}.ex .fst{background:rgba(8,10,34,.2)}
/* apps show the gradient through, like the desktop */
.win .cc,.win .ccds,.win .st,.win .ced,.win .ad,.win .wa,.win .cw,.win .w-hero{background:transparent!important}
.win .sside{background:rgba(8,10,34,.28)!important}.win .mono{background:rgba(6,10,30,.5)!important}.win .cbx,.win .pgv{background:rgba(8,10,34,.3)!important}
.win .mtabs{display:flex;align-items:center;gap:6px;padding:8px 10px;background:rgba(8,10,34,.25)}.win .mtabs>div:not(.mb){padding:6px 14px;border-radius:16px;cursor:pointer}.win .mtabs>div.on{background:var(--cy)}
.win .mtabs .mq{width:230px;border-radius:16px;background:rgba(8,10,34,.45);border:1px solid rgba(0,255,255,.6);color:#fff;padding:6px 12px}.win .mtabs .mb{padding:6px 12px;border-radius:6px;cursor:pointer;background:rgba(8,10,34,.35)}.win .mtabs .mb.off{opacity:.45}
.win .ptab{width:100%;border-collapse:collapse}.win .ptab th{text-align:left;padding:8px 12px;background:rgba(8,10,34,.3);font-weight:600}.win .ptab td{padding:5px 12px;background:rgba(8,10,34,.12)}.win .ptab tbody tr:nth-child(odd) td{background:rgba(8,10,34,.26)}.win .ptab tr.sel td{background:rgba(0,255,255,.45)!important}
/* primary buttons: the taskbar gradient, like Burn disc / Install */
.win button.p,.win .btn.p,.win .btn:not(.s){background:var(--grad)!important;color:#fff!important;border:0!important}
.win button{border-color:rgba(0,255,255,.6)}
.win .dz:empty:before{content:"Drop files and folders here, or type a path below";display:flex;align-items:center;justify-content:center;height:150px;opacity:.9}
.win .tool.on{background:var(--cy)!important;color:#fff!important}
/* Android: the teal and blue range of the desktop instead of green */
.win .ad{color:#fff}.win .ad .tabs{background:rgba(8,10,34,.3)!important}.win .ad .tab{color:rgba(255,255,255,.85)!important}.win .ad .tab.on:after{background:var(--cy)!important}
.win .ad .hero{background:linear-gradient(90deg,#0a8fb0,#1d3f9e)!important}.win .ad .hero p{color:#e6f6ff!important}.win .ad .tile:hover{background:rgba(0,255,255,.3)!important}.win .ad .tile.run{border-color:var(--cy)!important}.win .ad .dev:before{border-color:var(--cy)!important;background:rgba(8,10,34,.5)!important}.win .ad code,.win .ad pre{color:#bfeaff!important}.win .ad .note{background:rgba(8,10,34,.4)!important;color:#fff!important}.win .ad .cnt{color:#fff!important}
.win .ad .tile,.win .ad .card,.win .ad .dev,.win .ad .stat div{background:rgba(8,10,34,.35)!important;border-color:rgba(0,255,255,.5)!important}
.win .sp h4{color:#ff6fa3;font-size:11px;letter-spacing:1px;text-transform:uppercase;margin:12px 0 6px}
/* clean settings cards instead of picture tiles */
.cs .gr{grid-template-columns:repeat(auto-fill,minmax(300px,1fr))!important}
.cs .tile,.cs .tile.m{aspect-ratio:auto!important;height:64px!important;border-radius:12px!important;background:rgba(255,255,255,.07)!important;border:1px solid rgba(0,255,255,.55)!important;overflow:hidden}
.cs .tile:hover{background:rgba(0,255,255,.22)!important;border:1px solid var(--cy)!important}
.cs .tile .ph,.cs .tile .sc{display:none!important}
.cs .tile .gl{position:absolute!important;left:12px!important;top:12px!important;transform:none!important;height:40px!important;width:40px!important;max-height:none!important;padding:9px;box-sizing:border-box;border-radius:11px;background:var(--grad);opacity:1!important}
.cs .tile .tx{left:66px!important;right:44px!important;top:0!important;bottom:0!important;display:flex;flex-direction:column;justify-content:center}
.cs .tile b{font-size:14px!important}.cs .tile span.c{color:rgba(255,255,255,.75)!important;white-space:nowrap;text-overflow:ellipsis}
.cs .tile:after{content:"›";position:absolute;right:16px;top:50%;transform:translateY(-52%);color:rgba(255,255,255,.7);font-size:18px}
.cs .tile i{top:auto!important;bottom:6px;right:34px!important;background:rgba(0,0,0,.35)!important}
.cs .gr.cat .tile{height:84px!important}.cs .gr.cat .tile .gl{height:52px!important;width:52px!important;top:16px!important;border-radius:14px}.cs .gr.cat .tile .tx{left:80px!important}
.cs .pg .tile{height:84px!important;margin-bottom:10px;cursor:default}.cs .pg .tile:after{content:none}
.cs .common{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 6px}.cs .common span{padding:8px 16px;border-radius:17px;background:rgba(255,255,255,.1);border:1px solid rgba(0,255,255,.7);cursor:pointer;font-size:13px}.cs .common span:hover{background:var(--cy)}
.cs h3.hd{margin:2px 0 8px;font-size:15px}
/* scroll bars everywhere: visible, thick enough to grab, draggable */
*{scrollbar-width:thin;scrollbar-color:#00ffff rgba(255,255,255,.08)}
::-webkit-scrollbar{width:11px;height:11px}::-webkit-scrollbar-thumb{background:linear-gradient(var(--g1),var(--g3));border-radius:6px;border:2px solid rgba(0,0,0,.25)}::-webkit-scrollbar-track{background:rgba(255,255,255,.07);border-radius:6px}
/* taskbar mic marks */
.pb .mk{position:absolute;right:1px;top:1px;width:14px;height:14px;border-radius:7px;color:#fff;font-size:9px;font-weight:700;display:grid;place-items:center}
.pb .mk.ok{background:#2fbf71}.pb .mk.no{background:#e5484d}.pb .mi{position:absolute;right:3px;bottom:3px;width:13px;height:13px;opacity:.95}
/* voice pill */
#vpill{position:fixed;left:50%;bottom:74px;transform:translateX(-50%);z-index:9000;display:none;align-items:center;gap:14px;padding:10px 22px 10px 12px;border-radius:30px;background:var(--veil),var(--grad);border:1px solid #00ffff;box-shadow:0 8px 30px #0008;color:#fff;font-size:14px;font-weight:500;cursor:pointer}
#vpill.on{display:flex}#vpill .m{width:34px;height:34px;border-radius:50%;background:#fff;display:grid;place-items:center;animation:vp 1.4s ease-in-out infinite}#vpill .m svg{width:20px;height:20px;stroke:#10162e}
#vpill .b{display:flex;gap:3px;align-items:center;height:32px}#vpill .b i{width:4px;border-radius:2px;background:#fff;height:6px;transition:height .08s}
@keyframes vp{50%{transform:scale(1.08)}}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);

/* ---- the Avenger colour scheme, default; other schemes get a gradient from their own colours ---- */
SCHEMES.unshift({id:'Avenger',name:'Avenger',bg:[22,28,70],fg:[255,255,255],sel:[0,255,255],selfg:[255,255,255],btn:[22,28,70]});
const _av=applyVars;
applyVars=function(){_av();const r=document.documentElement.style,sc=scheme();
  let g=G;if(sc.id!=='Avenger'){const a=h2rgb(S.accent||'#00ffff'),a2=mix(sc.bg,a,.35);g=[0,1,2,3,4].map(i=>rgb2h(mix(a2,a,i/4)))}
  g.forEach((c,i)=>r.setProperty('--g'+i,c));
  if(sc.id==='Avenger'){r.setProperty('--fg','#ffffff');r.setProperty('--dim','rgba(255,255,255,.78)');r.setProperty('--onacc','#ffffff');r.setProperty('--accent','#00ffff');r.setProperty('--line','rgba(0,255,255,.45)');r.setProperty('--pborder','#00ffff')}};
try{if(!localStorage.getItem('avenger-theme-1')){S.scheme='Avenger';localStorage.setItem('avenger-theme-1','1');save()}}catch(e){}

/* ---- microphone state ---- */
const cfg=()=>(S.cfg=S.cfg||{});
const flag=(k,d=true)=>cfg()['qs:'+k]===undefined?d:!!cfg()['qs:'+k];
const micMuted=()=>!!cfg()['qs:mic/muted'];
const setMic=m=>{cfg()['qs:mic/muted']=!!m;save();renderPanel();toast(m?'Microphone muted: not listening':'Microphone on: listening')};
const MIC_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/></svg>';
const MICS=[['Built-in microphone','Built-in'],['USB headset microphone','USB / wired'],['Bluetooth headset (hands-free)','Bluetooth']];
S.micDev=S.micDev||0;
const _rp=renderPanel;
renderPanel=function(){_rp();const p=$('#panel');const b=[...p.querySelectorAll('.pb')].find(x=>/^Volume/.test(x.title||''));
  if(b){b.title+='  ·  Microphone: '+(micMuted()?'muted (not listening)':'listening')+'  ·  right-click for options';
    b.append(el('span',{class:'mi',html:MIC_SVG}),el('span',{class:'mk '+(micMuted()?'no':'ok')},micMuted()?'✕':'✓'));
    b.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();popup('soundmenu',b)}}
  const bell=[...p.querySelectorAll('.pb')].find(x=>x.title==='Notifications');if(bell)bell.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();popup('notifmenu',bell)}};
setInterval(()=>{if(window._lastMic!==micMuted()){window._lastMic=micMuted();renderPanel()}},400);

/* ---- pop-ups: right-click menus and the Microphone tab ---- */
const item=(t,small,fn)=>el('div',{class:'li',onclick:()=>{closeAll();fn()}},[el('span',{},t),small?el('small',{},small):''].filter(Boolean));
POP.soundmenu=pp=>{pp.style.width='290px';pp.append(el('h4',{},'Sound'),
  item(S.mute?'🔊  Unmute speakers':'🔇  Mute speakers',S.vol+'%',()=>{S.mute=!S.mute;save();renderPanel()}),
  item(micMuted()?'🎙  Turn microphone on':'🚫  Mute microphone',micMuted()?'muted':'listening',()=>setMic(!micMuted())),
  item(voice.on?'⏹  Stop voice typing':'🗣  Start voice typing','Super+H',()=>voice.toggle()),
  el('div',{style:'height:1px;background:rgba(255,255,255,.25);margin:6px 0'}),
  item('Open volume and microphone…','',()=>setTimeout(()=>popup('sound',[...$('#panel').querySelectorAll('.pb')].find(x=>/^Volume/.test(x.title))),30)),
  item('Sound Studio (equaliser, per-app volume)','',()=>{try{openApp("studio")}catch(e){toast("Avenger Sound Studio")}}),
  item('Sound settings','',()=>openSettings('audio')),item('Microphone settings','',()=>openSettings('microphone')))};
POP.notifmenu=pp=>{pp.style.width='300px';pp.append(el('h4',{},'Notifications'),
  item('🙈  Hide notifications on screen','',()=>{$('#toasts').innerHTML=''}),
  item(S.dnd?'🔔  Turn Do Not Disturb off':'🔕  Turn Do Not Disturb on','',()=>{S.dnd=!S.dnd;save();renderPanel()}),
  item(flag('notif/sounds')?'🔇  Turn notification sounds off':'🔊  Turn notification sounds on','',()=>{cfg()['qs:notif/sounds']=!flag('notif/sounds');save()}),
  item(flag('notif/lock_sounds')?'⇪  Silence Caps / Num / Scroll Lock':'⇪  Sound for Caps / Num / Scroll Lock','',()=>{cfg()['qs:notif/lock_sounds']=!flag('notif/lock_sounds');save()}),
  item(flag('notif/screenlock_sounds')?'🔒  Silence screen lock':'🔒  Sound for screen lock','',()=>{cfg()['qs:notif/screenlock_sounds']=!flag('notif/screenlock_sounds');save()}),
  el('div',{style:'height:1px;background:rgba(255,255,255,.25);margin:6px 0'}),
  item('Clear all notifications','',()=>{NOTIFS.length=0;renderPanel()}),item('Notification settings','',()=>openSettings('notifications')))};
const _snd=POP.sound;
POP.sound=pp=>{const spk=el('div'),mic=el('div',{style:'display:none'});let tab=0;
  const tabs=el('div',{style:'display:flex;gap:6px;margin:4px 0 8px'});
  const paint=()=>{tabs.innerHTML='';['Speakers','Microphone'].forEach((n,i)=>tabs.append(el('button',{class:'btn s',style:`flex:1;position:relative;${tab===i?'outline:2px solid #fff':''}`,onclick:()=>{tab=i;spk.style.display=i?'none':'';mic.style.display=i?'':'none';paint()}},[n,i===1?el('span',{class:'mk '+(micMuted()?'no':'ok'),style:'position:absolute;right:6px;top:5px'},micMuted()?'✕':'✓'):''].filter(Boolean)))) };paint();
  _snd(spk);spk.style.width='';pp.style.width=Math.min(390,innerWidth-16)+'px';pp.prepend(tabs);pp.append(spk,mic);   /* the box is as wide as what is in it */
  const draw=()=>{mic.innerHTML='';const m=micMuted();
    mic.append(el('div',{style:`display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;background:${m?'rgba(229,72,77,.35)':'rgba(47,191,113,.35)'};border:1px solid ${m?'#e5484d':'#2fbf71'};cursor:pointer;margin-bottom:8px`,onclick:()=>{setMic(!micMuted());draw();paint()}},[el('b',{style:'font-size:18px'},m?'✕':'✓'),el('b',{},m?'Muted: not listening':'Listening')]),
      el('div',{class:'row'},[el('label',{},'🎙'),el('input',{type:'range',min:0,max:100,value:S.micVol??80,oninput:e=>{S.micVol=+e.target.value;save()}})]),
      el('div',{style:'margin:10px 0 4px;opacity:.85'},'Input device'),...MICS.map((d,i)=>el('div',{class:'li',onclick:()=>{S.micDev=i;save();draw();toast('Input: '+d[0])}},[el('span',{},(S.micDev===i?'● ':'○ ')+d[0]),el('small',{},d[1])])),
      el('div',{style:'margin:10px 0 4px;opacity:.85'},'Listening now'),el('div',{style:'font-size:12px'},voice.on?'🎙 Voice typing':'No app is using the microphone'),
      el('div',{style:'height:1px;background:rgba(255,255,255,.25);margin:10px 0 6px'}),
      item(voice.on?'⏹  Stop voice typing':'🗣  Start voice typing  (Super+H)','',()=>voice.toggle()),
      item('Voice typing settings…','',()=>openSettings('voice-typing')),item('Microphone settings…','',()=>openSettings('microphone')))};draw()};

/* ---- voice typing: Super+H / Alt+H, a pill with live bars, the words go into the focused field ---- */
const pill=el('div',{id:'vpill',onclick:()=>voice.toggle()},[el('div',{class:'m',html:MIC_SVG}),el('div',{class:'b'},Array.from({length:14},()=>el('i'))),el('span',{id:'vtxt'},'Listening… just talk')]);document.body.append(pill);
const PHRASES=['Hello, this is Avenger voice typing.','Send the notes to Anna, thanks!','Open the quarterly report and check the totals.'];
const voice={on:false,t:null,rec:null,n:0,
 type(txt){const a=this.target&&this.target.isConnected?this.target:document.activeElement;if(a&&a!==document.body)a.focus();if(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA')&&a.type!=='range'){a.value+=(a.value&&!/\s$/.test(a.value)?' ':'')+txt;a.dispatchEvent(new Event('input',{bubbles:true}))}else if(a&&a.isContentEditable){document.execCommand('insertText',false,txt+' ')}else toast('Voice typing: '+txt)},
 toggle(){if(this.on){this.stop();return}if(micMuted()){toast('The microphone is muted: turn it on first');return}
  this.on=true;pill.classList.add('on');$('#vtxt').textContent='Listening… just talk';const bars=[...pill.querySelectorAll('.b i')];
  this.t=setInterval(()=>bars.forEach((b,i)=>b.style.height=(6+Math.random()*26*(0.4+0.6*Math.abs(Math.sin(Date.now()/230+i))))+'px'),90);
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(SR){try{const r=new SR();r.continuous=true;r.interimResults=false;r.onresult=e=>{const t=e.results[e.results.length-1][0].transcript.trim();$('#vtxt').textContent='“'+t+'”';this.type(t)};r.onend=()=>{if(this.on&&this.rec===r)try{r.start()}catch(_){}};
   r.onerror=v=>{if(v.error==='no-speech'||v.error==='aborted')return;this.stop();toast({'not-allowed':'Voice typing: allow the microphone for this page, then press the mic again','service-not-allowed':'Voice typing: this browser does not allow speech recognition here','audio-capture':'Voice typing: no microphone found',network:'Voice typing: speech recognition could not connect (try Chrome or Edge, online)'}[v.error]||'Voice typing stopped: '+v.error)};
   r.start();this.rec=r;marks();return}catch(_){}}
  toast('This browser has no speech recognition, so sample text is typed. Chrome or Edge hear your voice.');marks();
  this.demo=setInterval(()=>{const t=PHRASES[this.n++%PHRASES.length];$('#vtxt').textContent='“'+t+'”';this.type(t)},3500);renderPanel()},
 stop(){this.on=false;this.target=null;pill.classList.remove('on');clearInterval(this.t);clearInterval(this.demo);if(this.rec){const r=this.rec;this.rec=null;try{r.stop()}catch(_){}}marks()}};
window.voice=voice;
/* ---- the mic button: in every window's title bar and on the right of the Start menu search box ---- */
{const st2=document.createElement('style');st2.textContent=`.micb{display:grid;place-items:center;width:28px;height:24px;flex:none;padding:0;border-radius:7px;border:1px solid transparent;background:transparent;color:#fff;cursor:pointer}
.micb svg{width:16px;height:16px;filter:drop-shadow(0 1px 1px #000a)}.micb:hover{background:rgba(255,255,255,.18);border-color:#00ffff}.micb.live{background:#00ffff;color:#06223b;border-color:#00ffff}.micb.live svg{filter:none}
.win .tb .micb{margin:0 8px 0 auto;align-self:center}
#qwrap{position:relative}#qwrap #q{padding-right:44px}#qwrap .micb{position:absolute;right:6px;top:50%;transform:translateY(-50%);color:#00ffff;width:32px;height:28px}#qwrap .micb.live{color:#06223b}`;document.head.append(st2)}
const isField=x=>x&&!x.disabled&&!x.readOnly&&(x.tagName==='TEXTAREA'||x.isContentEditable||(x.tagName==='INPUT'&&['text','search','url','email',''].includes(x.getAttribute('type')||'')));
addEventListener('focusin',e=>{const w=e.target.closest&&e.target.closest('.win');if(w&&isField(e.target))w._field=e.target});
function marks(){document.querySelectorAll('.micb').forEach(b=>b.classList.toggle('live',voice.on&&voice.owner===b))}
function micButton(findField){const b=el('button',{class:'micb',title:'Voice typing: press, then talk',html:MIC_SVG});
  ['pointerdown','mousedown','dblclick'].forEach(t=>b.addEventListener(t,e=>{e.preventDefault();e.stopPropagation()}));
  b.addEventListener('click',e=>{e.stopPropagation();const again=voice.on&&voice.owner===b;if(voice.on)voice.stop();if(again)return;
    const f=findField();if(!f){toast('Voice typing: this window has no text box to type into');return}
    f.focus();voice.target=f;voice.owner=b;voice.toggle();marks()});return b}
function addWinMic(w){const tb=w.querySelector(':scope>.tb');if(!tb||tb.querySelector('.micb'))return;
  const shown=x=>isField(x)&&x.getClientRects().length;
  tb.insertBefore(micButton(()=>w._field&&w._field.isConnected&&shown(w._field)?w._field:[...w.querySelectorAll('.body input,.body textarea,.body [contenteditable]')].find(shown)),tb.querySelector('.bt'))}
document.querySelectorAll('#wins .win').forEach(addWinMic);
new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(n=>{if(n.classList&&n.classList.contains('win'))addWinMic(n)}))).observe($('#wins'),{childList:true});
{const q=$('#q'),wrap=el('div',{id:'qwrap'});q.before(wrap);wrap.append(q,micButton(()=>q))}
addEventListener('keydown',e=>{if((e.key==='h'||e.key==='H')&&(e.metaKey||e.altKey)){e.preventDefault();voice.owner=null;voice.toggle()}},true);

/* ---- Caps / Num / Scroll Lock: the notice shows the moment the key is pressed ---- */
const LK={CapsLock:'Caps Lock',NumLock:'Num Lock',ScrollLock:'Scroll Lock'};
addEventListener('keydown',e=>{const n=LK[e.key];if(!n)return;const on=e.getModifierState?e.getModifierState(e.key):null;
  const msg=on===null?n:n+': '+(on?'On':'Off');toast(msg,'');if(window.Sounds&&flag('notif/sounds')&&flag('notif/lock_sounds'))Sounds.play('notify',true)},true);
if(window.Sounds){const _p=Sounds.play;Sounds.play=function(ev,f){if(ev==='notify'&&!flag('notif/sounds'))return;return _p.apply(this,arguments)}}

/* ---- Settings: modules, common-settings buttons, jump-to-page ---- */
const addMods=()=>{if(typeof SETMAP==="undefined"||SETMAP._avenger)return;SETMAP._avenger=1;
  const io=SETMAP.categories.find(c=>c.id==='input-devices');
  SETMAP.modules.push(
   {id:'microphone',name:'Microphone',desc:'Input device, level, mute and what is listening',cat:'input-devices',sub:'audio-and-video',status:'ready',icon:'mic',note:'',controls:[
     {t:'sec',l:'Input'},{t:'toggle',k:'qs:mic/muted',l:'Microphone muted',d:'The taskbar sound icon shows a green tick while the microphone is listening and a red cross while it is muted.'},
     {t:'slider',k:'qs:mic/volume',l:'Input level',min:0,max:100,step:1,unit:'%',d:''},
     {t:'choice',k:'qs:mic/device',l:'Input device',o:MICS.map((m,i)=>[String(i),m[0]]),d:'Built-in, wired, USB and Bluetooth microphones that are connected'},
     {t:'sec',l:'Voice typing'},{t:'action',l:'Voice typing settings',cmd:'voice',d:'Speech model, language and spoken punctuation',b:'Open'}]},
   {id:'voice-typing',name:'Voice typing',desc:'Talk instead of typing, in every app',cat:'input-devices',sub:'keyboard',status:'ready',icon:'mic',note:'',controls:[
     {t:'sec',l:'Dictation'},{t:'info',l:'How to use it',k:'cmd:Press Super+H or use the sound icon menu, then talk. Your words are typed into the window that has the focus.'},
     {t:'choice',k:'qs:voice/model',l:'Speech model',o:[['small.en','Small, English (recommended, 190 MB)'],['base.en','Base, English (60 MB)'],['tiny.en','Tiny, English (32 MB)'],['small','Small, any language'],['large-v3-turbo','Large v3 Turbo, any language (best)']],d:''},
     {t:'choice',k:'qs:voice/language',l:'Language you speak',o:[['auto','Detect it by itself'],['en','English'],['es','Spanish'],['fr','French'],['de','German']],d:''},
     {t:'toggle',k:'qs:voice/commands',l:'Spoken punctuation and commands',d:'Say "full stop", "comma", "question mark", "new line" and it types them'},
     {t:'toggle',k:'qs:voice/sounds',l:'Sound when listening starts',d:''}]});
  const n=SETMAP.modules.find(m=>m.id==='notifications');if(n)n.controls.push({t:'sec',l:'Sounds'},
     {t:'toggle',k:'qs:notif/sounds',l:'Notification sounds',d:'Off = every notice is silent'},
     {t:'toggle',k:'qs:notif/lock_sounds',l:'Sound for Caps Lock, Num Lock and Scroll Lock',d:'The on/off notice still shows'},
     {t:'toggle',k:'qs:notif/screenlock_sounds',l:'Sound for screen lock',d:''});
  ['qs:notif/sounds','qs:notif/lock_sounds','qs:notif/screenlock_sounds','qs:voice/commands','qs:voice/sounds'].forEach(k=>{if(!(k in SETDEF))SETDEF[k]=true});
  SETDEF['qs:voice/model']='small.en';SETDEF['qs:voice/language']='auto';SETDEF['qs:mic/volume']=80;SETDEF['qs:mic/device']='0'};
window.openSettings=id=>{addMods();openApp('set');setTimeout(()=>{const w=document.querySelector('.cs');if(w&&window.csOpen)csOpen(id);else toast('Settings › '+id)},250)};
/* common-settings buttons on the Settings home, added whenever the home view is drawn */
const COMMON=[['colors','Colour scheme'],['audio','Sound'],['microphone','Microphone'],['voice-typing','Voice typing'],['wi-fi-networking','Wi-Fi'],['bluetooth','Bluetooth'],['display-configuration','Display'],['notifications','Notifications'],['wallpaper','Wallpaper'],['keyboard','Keyboard'],['energy-saving','Power'],['software-update','Updates']];
new MutationObserver(()=>{addMods();document.querySelectorAll('.cs .ct').forEach(ct=>{const bc=ct.parentElement&&ct.parentElement.querySelector('.bc');const gr=ct.querySelector(':scope > .gr');
  if(gr&&!gr.classList.contains('cat')&&bc&&bc.textContent.trim()==='Settings'){gr.classList.add('cat');if(!ct.querySelector('.common')){const c=el('div',{class:'common'},COMMON.map(([id,n])=>el('span',{onclick:()=>window.csOpen?csOpen(id):toast(n)},n)));ct.prepend(el('h3',{class:'hd'},'Common settings'),c,el('h3',{class:'hd',style:'margin-top:14px'},'All settings'))}}})}).observe(document.body,{childList:true,subtree:true});
addMods();
applyVars();renderPanel();

/* windows never slide under the demo banner */
{const fix=w=>{if(w.nodeType!==1||!w.classList.contains('win'))return;const t=parseFloat(w.style.top);if(!isNaN(t)&&t<26&&!w.classList.contains('max'))w.style.top='26px'};
 new MutationObserver(ms=>ms.forEach(m=>{m.addedNodes.forEach(fix);if(m.type==='attributes')fix(m.target)})).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style']})}
})();

/* ---- every widget shows all of itself: use the height the screen has, and shrink it a little if it is still too tall ---- */
{const pp=document.querySelector('#pp');let waiting=0;
const fit=()=>{waiting=0;if(!pp.classList.contains('show'))return;
  const side=document.body.dataset.tb||'bottom',p=document.querySelector('#panel').getBoundingClientRect();
  const room=side==='bottom'?innerHeight-76-30:side==='top'?innerHeight-p.bottom-16:innerHeight-38;
  const tall=pp.scrollHeight+pp.offsetHeight-pp.clientHeight,z=Math.max(.7,Math.min(1,room/tall));
  pp.style.maxHeight=Math.floor(room/z)+'px';pp.style.scale=z<1?z:'';pp.style.transformOrigin=side==='top'?'top center':side==='left'?'center left':side==='right'?'center right':'bottom center';
  if(side==='left'||side==='right')pp.style.top=Math.max(30,Math.min(parseFloat(pp.style.top)||30,innerHeight-pp.offsetHeight-8))+'px'};
const soon=()=>{if(!waiting)waiting=requestAnimationFrame(fit)};
new MutationObserver(soon).observe(pp,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class']});
addEventListener('resize',soon)}
