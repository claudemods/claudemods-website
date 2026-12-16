/* Avenger demo: catch-up with the desktop. Mic level bar (OBS style), clipboard with real pictures, a voice-typing microphone beside text fields,
   Start menu keyboard selection, charger plugged in / pulled out sounds. */
(()=>{
const $$=(s,r=document)=>[...r.querySelectorAll(s)];

/* ---- charger sounds: the demo battery changes state (or the real one does) ---- */
let lastChg=null;
setInterval(()=>{const b=window.AvBAT;if(!b)return;if(lastChg!==null&&b.charging!==lastChg&&window.Sounds)Sounds.play(b.charging?'chargerin':'chargerout');lastChg=b.charging},1500);
if(navigator.getBattery)navigator.getBattery().then(b=>{b.addEventListener('chargingchange',()=>{if(window.Sounds)Sounds.play(b.charging?'chargerin':'chargerout')})}).catch(()=>{});

/* ---- microphone level bar: -60..0 dB, green / yellow / red, falling peak marker ---- */
const MM={ac:null,an:null,st:null,sim:false,level:0,peak:0,hold:0,db:-60,users:0,starting:false};
async function micStart(){if(MM.st||MM.sim||MM.starting)return;MM.starting=true;try{const st=await navigator.mediaDevices.getUserMedia({audio:true});MM.st=st;MM.ac=new (window.AudioContext||window.webkitAudioContext)();const s=MM.ac.createMediaStreamSource(st);MM.an=MM.ac.createAnalyser();MM.an.fftSize=1024;s.connect(MM.an)}catch(e){MM.sim=true}MM.starting=false}
function micStop(){if(MM.st){MM.st.getTracks().forEach(t=>t.stop());MM.st=null}if(MM.ac){MM.ac.close();MM.ac=null}MM.an=null;MM.sim=false;MM.level=MM.peak=0;MM.db=-60}
const sc=db=>Math.max(0,Math.min(1,(db+60)/60));
function sample(){let db=-60,pk=-60;
  if(MM.an){const d=new Float32Array(MM.an.fftSize);MM.an.getFloatTimeDomainData(d);let e=0,m=0;d.forEach(v=>{e+=v*v;m=Math.max(m,Math.abs(v))});const r=Math.sqrt(e/d.length);db=r>1e-6?20*Math.log10(r):-60;pk=m>1e-6?20*Math.log10(m):-60}
  else if(MM.sim||(window.voice&&voice.on)){const t=performance.now()/1000;db=-46+18*Math.abs(Math.sin(t*3.1)*Math.sin(t*1.3))+Math.random()*4;pk=db+6}
  const target=sc(db);MM.level=target>MM.level?target:Math.max(target,MM.level-.06);MM.db=Math.max(-60,db);const ps=sc(pk);if(ps>=MM.peak){MM.peak=ps;MM.hold=24}else if(MM.hold>0)MM.hold--;else MM.peak=Math.max(MM.level,MM.peak-.012)}
function drawMeter(cv){const g=cv.getContext('2d'),w=cv.width;g.clearRect(0,0,w,cv.height);g.fillStyle='#10141c';g.fillRect(0,0,w,16);
  const L=MM.level,P=MM.peak,gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#2fbf71');gr.addColorStop(.66,'#4ddc8a');gr.addColorStop(.72,'#f0c63c');gr.addColorStop(.87,'#f0c63c');gr.addColorStop(.93,'#e5484d');gr.addColorStop(1,'#ff3b3b');
  g.fillStyle=gr;g.fillRect(0,0,Math.round(w*L),16);g.fillStyle='rgba(255,255,255,.14)';for(let i=1;i<6;i++)g.fillRect(Math.round(w*i/6),0,1,16);
  if(P>.01){g.fillStyle=P>.93?'#ff3b3b':'#fff';g.fillRect(Math.min(w-2,Math.round(w*P)),0,2,16)}
  g.fillStyle='#9aa7b8';g.font='9px sans-serif';['-60','-50','-40','-30','-20','-10','0'].forEach((t,i)=>{g.textAlign=i===6?'right':i===0?'left':'center';g.fillText(t,w*i/6,28)})}
function meterBox(){const box=document.createElement('div');box.className='avmeter';box.style.cssText='margin:6px 0 4px';const cv=document.createElement('canvas');cv.width=334;cv.height=32;cv.style.cssText='width:100%;height:32px;display:block;border-radius:3px';
  const t=document.createElement('div');t.style.cssText='text-align:right;font:10px monospace;opacity:.8;margin-top:-2px';box.append(cv,t);
  const loop=()=>{if(!box.isConnected){if(--MM.users<=0){MM.users=0;micStop()}return}requestAnimationFrame(loop);sample();drawMeter(cv);t.textContent=MM.db<=-59?'-∞ dB':MM.db.toFixed(1)+' dB'+(MM.sim?'  (demo signal: no microphone access)':'')};
  MM.users++;micStart().then(loop);return box}
new MutationObserver(()=>{const pp=document.getElementById('pp');if(!pp||!pp.classList.contains('show'))return;
  const mics=$$('div',pp).filter(d=>/Listening now/.test(d.textContent)&&d.querySelector('input[type=range]')&&d.querySelector('.li')&&!d.querySelector('.avmeter')&&d.style.display!=='none');
  const m=mics[mics.length-1];if(m){const rg=m.querySelector('.row');if(rg)m.insertBefore(meterBox(),rg);else m.append(meterBox())}}).observe(document.body,{subtree:true,childList:true});

/* ---- clipboard: copy or paste a picture and it shows up as a real image ---- */
window.CLIPIMG=window.CLIPIMG||[];
const addImg=blob=>{const r=new FileReader();r.onload=()=>{CLIPIMG.unshift({url:r.result,t:Date.now(),n:Math.max(1,Math.round(blob.size/1024))});CLIPIMG.length=Math.min(CLIPIMG.length,12);if(window.toast)toast('Picture copied')};r.readAsDataURL(blob)};
document.addEventListener('paste',e=>{for(const it of (e.clipboardData&&e.clipboardData.items)||[])if(it.type.startsWith('image/')){const f=it.getAsFile();if(f)addImg(f)}},true);
document.addEventListener('copy',()=>{const s=getSelection();let img=null;try{if(s&&s.rangeCount)img=s.getRangeAt(0).cloneContents().querySelector('img')}catch(e){}if(!img&&s&&s.anchorNode){const el=s.anchorNode.nodeType===1?s.anchorNode:s.anchorNode.parentElement;if(el&&el.closest)img=el.closest('img')}
  if(img&&img.src)fetch(img.src).then(r=>r.blob()).then(addImg).catch(()=>{})},true);
const _clip=POP.clip;
POP.clip=pp=>{_clip(pp);if(!CLIPIMG.length)return;const first=pp.querySelector('.li');
  CLIPIMG.forEach(c=>{const row=document.createElement('div');row.className='li';row.style.cssText='display:block;padding:6px';
    const im=new Image();im.src=c.url;im.style.cssText='display:block;width:100%;max-height:170px;object-fit:contain;background:#0b0f17;border-radius:8px';
    const cap=document.createElement('small');cap.textContent='🖼 Picture · '+c.n+' KB';cap.style.cssText='display:block;margin-top:4px;opacity:.75';
    row.append(im,cap);row.onclick=()=>{fetch(c.url).then(r=>r.blob()).then(b=>navigator.clipboard.write([new ClipboardItem({[b.type]:b})])).then(()=>toast('Copied'),()=>toast('Copy blocked here'))};
    pp.insertBefore(row,first||pp.lastChild)})};

/* ---- voice typing: a microphone beside every text field ---- */
const MIC='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg>';
function decorate(inp){const bad=['password','range','checkbox','radio','file','color','number','hidden','button','submit'];if(inp.dataset.mic||bad.includes(inp.type)||inp.offsetWidth<90)return;
  const par=inp.parentElement;if(!par)return;inp.dataset.mic='1';if(getComputedStyle(par).position==='static')par.style.position='relative';
  const b=document.createElement('button');b.className='avmic';b.type='button';b.title='Voice typing (Super+H)';b.innerHTML=MIC;
  b.onmousedown=e=>e.preventDefault();b.onclick=()=>{inp.focus();if(window.voice)voice.toggle()};
  const place=()=>{b.style.top=(inp.offsetTop+inp.offsetHeight/2-12)+'px';b.style.left=(inp.offsetLeft+inp.offsetWidth-30)+'px'};place();par.append(b);
  inp.style.paddingRight='34px';const iv=setInterval(()=>{if(!inp.isConnected){b.remove();clearInterval(iv);return}place();b.classList.toggle('on',!!(window.voice&&voice.on))},600)}
const st=document.createElement('style');st.textContent='.avmic{position:absolute;width:24px;height:24px;border-radius:12px;border:0;background:transparent;color:inherit;opacity:.65;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;z-index:3}.avmic:hover{opacity:1;background:rgba(255,255,255,.2)}.avmic.on{background:#e55f5f;color:#fff;opacity:1}#grid .app.sel{outline:2px solid var(--accent);background:rgba(var(--ovc),.12)}';document.head.append(st);
let pend=0;const scan=()=>{pend=0;$$('input[type=text],input[type=search],input:not([type]),textarea').forEach(decorate)};
new MutationObserver(()=>{if(!pend)pend=setTimeout(scan,200)}).observe(document.body,{subtree:true,childList:true});setTimeout(scan,500);

/* ---- Start menu: arrows move the highlight, Enter opens it ---- */
let sel=0;const apps=()=>$$('#grid .app');
const mark=()=>{const a=apps();a.forEach((d,i)=>d.classList.toggle('sel',i===sel));if(a[sel])a[sel].scrollIntoView({block:'nearest'})};
const q=document.getElementById('q');
if(q){q.addEventListener('input',()=>{sel=0;setTimeout(mark,0)});
  q.addEventListener('keydown',e=>{const a=apps();if(!a.length)return;const cols=Math.max(1,Math.floor(document.getElementById('grid').clientWidth/(a[0].offsetWidth||110)));
    const mv={ArrowRight:1,ArrowLeft:-1,ArrowDown:cols,ArrowUp:-cols}[e.key];
    if(mv!==undefined){e.preventDefault();sel=Math.max(0,Math.min(a.length-1,sel+mv));mark()}
    else if(e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();const d=a[sel]||a[0];if(d){const id=d.dataset.id;if(typeof closeAll==='function')closeAll();if(typeof openApp==='function')openApp(id)}}},true);
  new MutationObserver(()=>{sel=Math.min(sel,Math.max(0,apps().length-1));mark()}).observe(document.getElementById('grid'),{childList:true})}

/* ---- window chrome and terminal colours as on the desktop: the Avenger gradient frame and title bar, navy surfaces ---- */
const G='linear-gradient(90deg,#2a5fe0,#00ffff 25%,#ae30b7 50%,#f22d70 75%,#fd7e21)';
const chrome=document.createElement('style');chrome.textContent=`.win{background:${G}}.win>.tb{background:${G};border-bottom:0;color:#fff}.win>.tb .t{color:#fff;text-shadow:0 1px 2px #0006}.win>.tb::after{content:"";position:absolute;left:0;right:0;bottom:-3px;height:3px;background:${G}}
.tm .tmtool{background:#09132d}.tm .tmtabs,.tm .tmfind{background:#0c1a3a}.tm .tmfind input{background:#050b19;border-color:#1f3b78}.tmmenu{background:#0a1530;border-color:#2a5fe0}
.tm .tbtn svg{color:#e0467f}.tm .tbtn.bg svg{color:#e0467f}.tm .tbtn.acc svg rect[fill]{fill:#e0467f}.tm .tbtn.dis,.tm .tbtn.dis svg{color:#6a7390}.tm .scr{background:#050b19}.tm .tmstage{background:#050b19}`;document.head.append(chrome);
})();
