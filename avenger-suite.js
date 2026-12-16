/* Avenger Suite — self-contained utility apps (all real, run in the browser). */
(function(){
const css=document.createElement('style');css.textContent=`
.su{padding:14px;color:var(--fg);font:13px system-ui,sans-serif;height:100%;box-sizing:border-box;overflow:auto}
.su button{background:#14354f;color:#fff;border:1px solid #2a5a7c;border-radius:7px;padding:6px 12px;cursor:pointer;font:inherit}
.su button:hover{background:#1d4d70}.su button.p{background:var(--accent);color:#001;border-color:var(--accent);font-weight:600}
.su input,.su select{background:#06141f;color:#e4f1f8;border:1px solid #2a4a63;border-radius:7px;padding:6px 9px;font:inherit}
.su .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0}.su h4{margin:12px 0 6px;color:var(--accent);font-size:12px;letter-spacing:.08em;text-transform:uppercase}
.su .big{font:300 54px/1 ui-monospace,monospace;text-align:center;margin:18px 0;letter-spacing:.02em}
.su table{width:100%;border-collapse:collapse}.su td,.su th{padding:5px 8px;text-align:left;border-bottom:1px solid #ffffff14}
.su .card{background:#ffffff0d;border-radius:10px;padding:10px 12px;margin:6px 0}.su .mono{font-family:ui-monospace,monospace}
.su .tabs{display:flex;gap:4px;margin-bottom:10px}.su .tabs button{background:transparent;border-color:transparent}.su .tabs button.on{background:#14354f;border-color:#2a5a7c}
@media(max-width:760px){.su.sp{flex-direction:column!important;overflow:auto!important}.su.sp>div{width:auto!important;max-height:none;flex:none!important}.su.sp canvas,.su.sp video{min-height:240px}.su{padding:10px}.su .big{font-size:40px}}`;document.head.append(css);
const reg=(id,name,ic,c1,c2,w,h,fn)=>{const a=A(id,name,ic,c1,c2,id,w,h);APPS.push(a);byId[id]=a;BUILD[id]=(b,win)=>{b.append(fn(win)||'')}};
const E=(t,a,c)=>el(t,a,c),B=(t,f,cls)=>E('button',{class:cls||'',onclick:f},t);
const pad=(n,l=2)=>String(n).padStart(l,'0');
const tabsOf=(names,build)=>{const w=E('div',{class:'su'}),bar=E('div',{class:'tabs'}),body=E('div');let cur=names[0];
 const show=n=>{cur=n;[...bar.children].forEach(x=>x.classList.toggle('on',x.textContent===n));body.innerHTML='';body.append(build(n))};
 names.forEach(n=>bar.append(B(n,()=>show(n))));w.append(bar,body);show(cur);return w};
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem('cs.'+k))??d}catch{return d}},set:(k,v)=>localStorage.setItem('cs.'+k,JSON.stringify(v))};
const beep=(f=880,ms=200,n=3)=>{try{const c=new (window.AudioContext||webkitAudioContext)();for(let i=0;i<n;i++){const o=c.createOscillator(),g=c.createGain();o.frequency.value=f;o.connect(g);g.connect(c.destination);g.gain.setValueAtTime(.2,c.currentTime+i*ms*2/1000);g.gain.setValueAtTime(0,c.currentTime+(i*2+1)*ms/1000);o.start(c.currentTime+i*ms*2/1000);o.stop(c.currentTime+(i*2+1)*ms/1000)}}catch{}};
const dl=(blob,name)=>{const a=E('a',{href:URL.createObjectURL(blob),download:name});a.click()};

/* ---------- Stopwatch ---------- */
reg('stopwatch','Avenger Stopwatch','⏱','#3ddc97','#0c7a55',380,520,()=>{
 let t0=0,acc=0,run=false,laps=[],raf;const w=E('div',{class:'su'}),d=E('div',{class:'big'},'00:00.00'),tb=E('tbody');
 const now=()=>acc+(run?performance.now()-t0:0);
 const fmt=ms=>{const h=Math.floor(ms/36e5),m=Math.floor(ms/6e4)%60,s=Math.floor(ms/1e3)%60,c=Math.floor(ms/10)%100;return(h?h+':':'')+pad(m)+':'+pad(s)+'.'+pad(c)};
 const tick=()=>{d.textContent=fmt(now());raf=requestAnimationFrame(tick)};
 const draw=()=>{tb.innerHTML='';const sp=laps.map((l,i)=>l-(laps[i-1]||0)),mn=Math.min(...sp),mx=Math.max(...sp);[...laps].reverse().forEach((l,j)=>{const i=laps.length-1-j;tb.append(E('tr',{style:laps.length>1&&sp[i]===mn?'color:#3ddc97':laps.length>1&&sp[i]===mx?'color:#ff6b6b':''},[E('td',{},'Lap '+(i+1)),E('td',{class:'mono'},fmt(sp[i])),E('td',{class:'mono'},fmt(l))]))})};
 const go=B('Start',()=>{if(run){acc=now();run=false;cancelAnimationFrame(raf);d.textContent=fmt(acc);go.textContent='Resume'}else{t0=performance.now();run=true;tick();go.textContent='Pause'}},'p');
 w.append(d,E('div',{class:'row',style:'justify-content:center'},[go,B('Lap',()=>{if(now()>0){laps.push(now());draw()}}),B('Reset',()=>{run=false;cancelAnimationFrame(raf);acc=0;laps=[];d.textContent='00:00.00';go.textContent='Start';draw()}),B('Copy',()=>navigator.clipboard?.writeText(laps.map((l,i)=>'Lap '+(i+1)+'\t'+fmt(l)).join('\n')))]),E('table',{},[E('thead',{},E('tr',{},['Lap','Split','Total'].map(x=>E('th',{},x)))),tb]));
 w.__sw={now,fmt};w.addEventListener('keydown',e=>{if(e.code==='Space')go.click()});return w});

/* ---------- Clock (world / timer) ---------- */
reg('clock','Avenger Clock','🕒','#6c8cff','#2a3fa0',480,540,()=>tabsOf(['World','Timer'],n=>{
 if(n==='World'){const zones=store.get('zones',['local','Europe/London','America/New_York','Asia/Tokyo']),w=E('div'),list=E('div');
  const draw=()=>{list.innerHTML='';zones.forEach((z,i)=>{const o=z==='local'?{}:{timeZone:z},t=new Date();list.append(E('div',{class:'card row',style:'justify-content:space-between'},[E('div',{},[E('div',{style:'font-weight:600'},z==='local'?'This computer':z.split('/').pop().replace('_',' ')),E('div',{style:'opacity:.6;font-size:11px'},t.toLocaleDateString([],{...o,weekday:'long',day:'numeric',month:'short'}))]),E('div',{class:'mono',style:'font-size:26px'},t.toLocaleTimeString([],{...o,hour:'2-digit',minute:'2-digit',second:'2-digit'})),z!=='local'?B('✕',()=>{zones.splice(i,1);store.set('zones',zones);draw()}):''] ))})};
  const sel=E('select',{},Intl.supportedValuesOf('timeZone').map(z=>E('option',{value:z},z)));
  w.append(E('div',{class:'row'},[sel,B('Add',()=>{if(!zones.includes(sel.value)){zones.push(sel.value);store.set('zones',zones);draw()}},'p')]),list);draw();const iv=setInterval(()=>{if(!w.isConnected)return clearInterval(iv);draw()},1000);return w}
 const w=E('div'),d=E('div',{class:'big'},'05:00'),mi=E('input',{type:'number',value:5,min:0,style:'width:70px'}),se=E('input',{type:'number',value:0,min:0,max:59,style:'width:70px'});let end=0,iv,left=0;
 const show=ms=>{ms=Math.max(0,ms);d.textContent=pad(Math.floor(ms/6e4))+':'+pad(Math.ceil(ms/1e3)%60)};
 const stop=()=>{clearInterval(iv);end=0};
 w.append(d,E('div',{class:'row',style:'justify-content:center'},[mi,'min',se,'sec']),E('div',{class:'row',style:'justify-content:center'},[B('Start',()=>{stop();left=(+mi.value*60+ +se.value)*1e3;end=Date.now()+left;iv=setInterval(()=>{const r=end-Date.now();show(r);if(r<=0){stop();show(0);beep(660,250,4);notify('Timer','Time is up')}},100)},'p'),B('Stop',stop),B('1 min',()=>{mi.value=1;se.value=0;show(6e4)}),B('5 min',()=>{mi.value=5;se.value=0;show(3e5)}),B('25 min',()=>{mi.value=25;se.value=0;show(15e5)})]));return w}));

/* ---------- Alarm (kalarm-like) ---------- */
reg('alarm','Avenger Alarm','⏰','#ffb347','#c25a0a',520,520,()=>{
 let al=store.get('alarms',[]);const w=E('div',{class:'su'}),list=E('div'),tm=E('input',{type:'time',value:'07:00'}),msg=E('input',{placeholder:'Message',style:'flex:1;min-width:140px'}),dt=E('input',{type:'date'}),rep=E('select',{},[['once','Once'],['daily','Every day'],['week','Weekdays'],['weekly','Weekly']].map(x=>E('option',{value:x[0]},x[1])));
 const save=()=>store.set('alarms',al),nextOf=a=>{const [h,m]=a.t.split(':').map(Number),n=new Date();let d=a.d?new Date(a.d+'T00:00'):new Date(n.getFullYear(),n.getMonth(),n.getDate());d.setHours(h,m,0,0);while(d<=n&&a.r!=='once'||(a.r==='once'&&!a.d&&d<=n)){d.setDate(d.getDate()+1);if(a.r==='week'&&[0,6].includes(d.getDay()))continue}return d};
 const draw=()=>{list.innerHTML='';if(!al.length)list.append(E('div',{style:'opacity:.6;padding:14px'},'No alarms yet.'));al.forEach((a,i)=>{const nx=nextOf(a);list.append(E('div',{class:'card row',style:'justify-content:space-between;opacity:'+(a.on?1:.5)},[E('div',{},[E('div',{class:'mono',style:'font-size:24px'},a.t),E('div',{style:'opacity:.7'},(a.m||'Alarm')+' · '+a.r+(a.on?' · next '+nx.toLocaleString([],{weekday:'short',hour:'2-digit',minute:'2-digit',day:'numeric',month:'short'}):''))]),E('div',{class:'row'},[B(a.on?'On':'Off',()=>{a.on=!a.on;save();draw()}),B('✕',()=>{al.splice(i,1);save();draw()})])]))})};
 w.append(E('div',{class:'row'},[tm,dt,rep,msg,B('Add alarm',()=>{al.push({t:tm.value,m:msg.value,d:dt.value,r:rep.value,on:true,fired:''});save();draw()},'p')]),list);draw();
 if(!window.__alarmTick)window.__alarmTick=setInterval(()=>{const L=store.get('alarms',[]),n=new Date(),k=n.toDateString()+pad(n.getHours())+pad(n.getMinutes());let ch=0;L.forEach(a=>{if(!a.on||a.fired===k)return;const [h,m]=a.t.split(':').map(Number);if(n.getHours()!==h||n.getMinutes()!==m)return;if(a.d&&a.d!==n.toISOString().slice(0,10))return;if(a.r==='week'&&[0,6].includes(n.getDay()))return;a.fired=k;ch=1;beep(880,200,5);notify('⏰ '+(a.m||'Alarm'),a.t);if(a.r==='once')a.on=false});if(ch)store.set('alarms',L)},5000);
 return w});

/* ---------- Hash checker ---------- */
function md5(buf){const x=new Uint8Array(buf),n=x.length,K=[],S=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21];for(let i=0;i<64;i++)K[i]=Math.floor(Math.abs(Math.sin(i+1))*4294967296)>>>0;
 const len=((n+8>>6)+1)<<6,m=new Uint8Array(len);m.set(x);m[n]=128;const dv=new DataView(m.buffer);dv.setUint32(len-8,n*8>>>0,true);dv.setUint32(len-4,Math.floor(n/536870912),true);
 let a0=0x67452301,b0=0xefcdab89,c0=0x98badcfe,d0=0x10325476;
 for(let o=0;o<len;o+=64){let A=a0,B=b0,C=c0,D=d0;for(let i=0;i<64;i++){let F,g;if(i<16){F=(B&C)|(~B&D);g=i}else if(i<32){F=(D&B)|(~D&C);g=(5*i+1)%16}else if(i<48){F=B^C^D;g=(3*i+5)%16}else{F=C^(B|~D);g=(7*i)%16}
 F=(F+A+K[i]+dv.getUint32(o+g*4,true))>>>0;A=D;D=C;C=B;const s=S[(i>>4)*4+i%4];B=(B+((F<<s)|(F>>>(32-s))))>>>0}a0=(a0+A)>>>0;b0=(b0+B)>>>0;c0=(c0+C)>>>0;d0=(d0+D)>>>0}
 const out=new Uint8Array(16),ov=new DataView(out.buffer);[a0,b0,c0,d0].forEach((v,i)=>ov.setUint32(i*4,v,true));return[...out].map(b=>pad(b.toString(16))).join('')}
const hx=b=>[...new Uint8Array(b)].map(v=>pad(v.toString(16))).join('');
window.AvengerHash={md5:b=>md5(b),sha:async(a,b)=>hx(await crypto.subtle.digest(a,b))};

/* ---------- Keysmith (TOTP) ---------- */
const b32=s=>{const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';let bits='';for(const c of s.toUpperCase().replace(/[^A-Z2-7]/g,''))bits+=A.indexOf(c).toString(2).padStart(5,'0');const o=[];for(let i=0;i+8<=bits.length;i+=8)o.push(parseInt(bits.slice(i,i+8),2));return new Uint8Array(o)};
const totp=async(sec,t=Date.now(),step=30,dig=6,alg='SHA-1')=>{const k=await crypto.subtle.importKey('raw',b32(sec),{name:'HMAC',hash:alg},false,['sign']),c=Math.floor(t/1e3/step),b=new ArrayBuffer(8),v=new DataView(b);v.setUint32(0,Math.floor(c/4294967296));v.setUint32(4,c>>>0);const h=new Uint8Array(await crypto.subtle.sign('HMAC',k,b)),o=h[h.length-1]&15,n=((h[o]&127)<<24|h[o+1]<<16|h[o+2]<<8|h[o+3])%10**dig;return String(n).padStart(dig,'0')};
window.AvengerTotp=totp;
reg('keys','Avenger Keys','🔑','#f472b6','#9d174d',420,520,()=>{
 let L=store.get('totp',[]);const w=E('div',{class:'su'}),list=E('div'),nm=E('input',{placeholder:'Name (e.g. GitHub)'}),sc=E('input',{placeholder:'Secret key (base32)',style:'flex:1'}),er=E('div',{style:'color:#ff6b6b'});
 const draw=async()=>{list.innerHTML='';const rem=30-Math.floor(Date.now()/1e3)%30;for(const [i,a] of L.entries()){let c='------';try{c=await totp(a.s,Date.now(),a.p||30,a.d||6,a.a||'SHA-1')}catch{}list.append(E('div',{class:'card row',style:'justify-content:space-between'},[E('div',{},[E('div',{style:'font-weight:600'},a.n),E('div',{class:'mono',style:'font-size:28px;letter-spacing:.1em;cursor:pointer',title:'Copy',onclick:()=>{navigator.clipboard?.writeText(c);toast('Code copied')}},c.slice(0,3)+' '+c.slice(3))]),E('div',{class:'row'},[E('span',{style:'opacity:.7'},rem+'s'),B('✕',()=>{L.splice(i,1);store.set('totp',L);draw()})])]))}};
 w.append(E('div',{style:'opacity:.7;margin-bottom:6px'},'One-time codes (TOTP, RFC 6238). Secrets stay in this browser only.'),E('div',{class:'row'},[nm,sc,B('Add',()=>{try{b32(sc.value);if(!b32(sc.value).length)throw 0;L.push({n:nm.value||'Account',s:sc.value});store.set('totp',L);nm.value=sc.value='';er.textContent='';draw()}catch{er.textContent='That is not a valid base32 key'}},'p')]),er,list);draw();const iv=setInterval(()=>{if(!w.isConnected)return clearInterval(iv);draw()},1000);return w});

/* ---------- Ruler ---------- */
reg('ruler','Avenger Ruler','📏','#22d3ee','#0e7490',420,200,()=>{
 const w=E('div',{class:'su'}),cv=E('canvas',{style:'width:100%;height:90px;background:#f5e9b8;border-radius:6px;display:block'}),info=E('div',{class:'mono',style:'margin-top:8px'}),dpi=E('input',{type:'number',value:96,style:'width:70px'});
 const draw=()=>{const W=cv.clientWidth,r=devicePixelRatio;cv.width=W*r;cv.height=90*r;const g=cv.getContext('2d');g.scale(r,r);g.fillStyle='#222';g.font='10px sans-serif';for(let x=0;x<W;x+=5){const big=x%100===0,mid=x%50===0;g.fillRect(x,0,1,big?30:mid?20:10);if(big)g.fillText(x,x+3,42)}const pp=+dpi.value/2.54;for(let c=0;c*pp<W;c++){g.fillRect(c*pp,90-(c%10===0?28:16),1,c%10===0?28:16);g.fillText(c+' cm',c*pp+3,76)}};
 cv.onmousemove=e=>{const x=e.offsetX;info.textContent=x+' px  ·  '+(x/ +dpi.value*2.54).toFixed(2)+' cm  ·  '+(x/ +dpi.value).toFixed(2)+' in'};
 w.append(cv,info,E('div',{class:'row'},['Screen density (dpi)',dpi,B('Redraw',draw)]),E('div',{style:'opacity:.7;margin-top:6px'},'Hover to measure. Stretch the window for a longer ruler.'));setTimeout(draw,50);new ResizeObserver(draw).observe(cv);return w});

/* ---------- Recorder / Camera ---------- */
const recorderUI=(kind)=>{const w=E('div',{class:'su'}),pv=E('video',{style:'width:100%;max-height:300px;background:#000;border-radius:8px',muted:true,autoplay:true,playsinline:true}),st=E('div',{style:'opacity:.7;margin:6px 0'},'Ready'),list=E('div');let ms,ch=[],rec,t0,iv;
 const start=async()=>{try{ms=kind==='screen'?await navigator.mediaDevices.getDisplayMedia({video:true,audio:true}):kind==='camera'?await navigator.mediaDevices.getUserMedia({video:true,audio:true}):await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){st.textContent='Not allowed or not available: '+e.name;return}
  if(kind!=='mic'){pv.srcObject=ms}ch=[];rec=new MediaRecorder(ms);rec.ondataavailable=e=>e.data.size&&ch.push(e.data);rec.onstop=()=>{ms.getTracks().forEach(t=>t.stop());pv.srcObject=null;const bl=new Blob(ch,{type:rec.mimeType}),u=URL.createObjectURL(bl),ext=kind==='mic'?'webm':'webm';list.prepend(E('div',{class:'card'},[kind==='mic'?E('audio',{src:u,controls:true,style:'width:100%'}):E('video',{src:u,controls:true,style:'width:100%;max-height:180px'}),E('div',{class:'row'},[B('Save',()=>dl(bl,kind+'-'+Date.now()+'.'+ext))])]));clearInterval(iv);st.textContent='Saved to the list below'};rec.start();t0=Date.now();iv=setInterval(()=>st.textContent='● Recording '+Math.floor((Date.now()-t0)/1e3)+'s',500);sb.disabled=false};
 const sb=B('■ Stop',()=>{rec&&rec.state!=='inactive'&&rec.stop();sb.disabled=true});sb.disabled=true;
 const row=[B('● Record',start,'p'),sb];let extra='';
 if(kind==='camera'){
  let mirror=true,tm=0,burst=1,dev='';const shots=E('div',{style:'display:flex;gap:6px;flex-wrap:wrap;margin-top:8px'}),cd=E('div',{style:'position:absolute;inset:0;display:none;align-items:center;justify-content:center;font-size:96px;font-weight:700;color:#fff;text-shadow:0 2px 12px #000;pointer-events:none'}),wrap=E('div',{style:'position:relative'});
  const camSel=E('select',{onchange:()=>dev=camSel.value},[E('option',{value:''},'Default camera')]);
  navigator.mediaDevices?.enumerateDevices?.().then(ds=>ds.filter(d=>d.kind==='videoinput').forEach((d,i)=>camSel.append(E('option',{value:d.deviceId},d.label||'Camera '+(i+1))))).catch(()=>{});
  const live=async()=>{if(pv.srcObject)return true;try{const s=await navigator.mediaDevices.getUserMedia({video:dev?{deviceId:{exact:dev}}:true});pv.srcObject=s;ms=s;await new Promise(r=>setTimeout(r,500));return true}catch(e){st.textContent='Camera not allowed or not available: '+e.name;return false}};
  const snapOne=()=>{const c=E('canvas');c.width=pv.videoWidth||640;c.height=pv.videoHeight||480;const g=c.getContext('2d');if(mirror){g.translate(c.width,0);g.scale(-1,1)}g.drawImage(pv,0,0);c.toBlob(b=>{const u=URL.createObjectURL(b);shots.prepend(E('div',{style:'position:relative'},[E('img',{src:u,style:'height:70px;border-radius:6px;cursor:pointer',title:'Click to save',onclick:()=>dl(b,'photo-'+Date.now()+'.png')})]))})};
  const take=async()=>{if(!await live())return;if(tm){for(let i=tm;i>0;i--){cd.style.display='flex';cd.textContent=i;await new Promise(r=>setTimeout(r,1000))}cd.style.display='none'}
   for(let i=0;i<burst;i++){snapOne();pv.style.filter='brightness(2)';setTimeout(()=>pv.style.filter='',90);if(i<burst-1)await new Promise(r=>setTimeout(r,350))}st.textContent=burst>1?burst+' photos taken — click one to save':'Photo taken — click it to save'};
  const opt=(label,vals,cur,fn)=>E('label',{style:'display:inline-flex;gap:4px;align-items:center'},[label,E('select',{onchange:e=>fn(+e.target.value)},vals.map(v=>E('option',{value:v[0],selected:v[0]===cur},v[1])))]);
  pv.style.transform='scaleX(-1)';
  row.push(B('📷 Photo',take),B('Preview',live),E('label',{style:'display:inline-flex;gap:4px;align-items:center'},[E('input',{type:'checkbox',checked:true,onchange:e=>{mirror=e.target.checked;pv.style.transform=mirror?'scaleX(-1)':''}}),'Mirror']),opt('Timer',[[0,'Off'],[3,'3 s'],[5,'5 s'],[10,'10 s']],0,v=>tm=v),opt('Burst',[[1,'1'],[3,'3'],[5,'5'],[10,'10']],1,v=>burst=v),camSel);
  wrap.append(pv,cd);extra=shots;
  w.append(wrap,E('div',{class:'row',style:'flex-wrap:wrap'},row),st,extra,list);return w}
 w.append(kind!=='mic'?pv:'',E('div',{class:'row'},row),st,list);return w};
reg('recorder','Avenger Recorder','🎙','#ef4444','#7f1d1d',460,420,()=>tabsOf(['Voice','Screen'],n=>recorderUI(n==='Voice'?'mic':'screen')));
reg('camera','Avenger Camera','📷','#fb7185','#9f1239',520,500,()=>recorderUI('camera'));

/* ---------- Player + sound studio (shared audio chain) ---------- */
const FXDEF={on:true,eq:[0,0,0,0,0,0,0,0,0,0],bass:0,clarity:0,ambience:0,surround:0,boost:0,gain:0,balance:0,fq:1,loud:0,vol:1};
const AU={ctx:null,eq:[],fx:Object.assign({},FXDEF,store.get('fx',{}))};
if(!Array.isArray(AU.fx.eq)||AU.fx.eq.length!==10)AU.fx.eq=FXDEF.eq.slice();
/* the ten band centres FxSound uses, and its dynamic-boost steps */
const FREQ=[62.5,116,214,397,735,1360,2520,4670,8640,16000],BOOSTDB=[0,1.6,3.1,4.7,6.6,10,11.6,11.6,11.6,11.6,11.6];
const PRESETS={Flat:[0,0,0,0,0,0,0,0,0,0],'Bass boost':[8,7,5,2,0,0,0,0,0,0],Treble:[0,0,0,0,0,1,3,5,7,8],Vocal:[-2,-2,-1,1,3,4,3,1,0,-1],Movie:[5,4,2,0,-1,0,2,4,5,4],Gaming:[4,3,1,-1,-1,1,3,5,5,3],Classical:[0,0,0,0,0,0,-2,-2,-2,-4],Jazz:[3,2,1,2,-2,-2,0,1,2,3],Pop:[-1,2,4,5,3,0,-1,-1,-1,-1],Rock:[4,3,2,0,-1,-1,1,3,4,4],Metal:[5,4,1,0,-2,0,2,4,4,3],'R&B':[5,4,1,-1,-2,0,2,2,3,3],Podcast:[-4,-3,-1,1,3,4,3,1,-1,-3]};
/* chain, in FxSound's order: 10 EQ bands > Clarity > Ambience > mid/side Surround with Master Gain and Balance > Bass Boost > Dynamic Boost (gain + clip at -0.3 dBFS) */
function audioChain(){if(AU.ctx)return AU;const c=AU.ctx=new (window.AudioContext||webkitAudioContext)();AU.pre=c.createGain();
 AU.eq=FREQ.map(f=>{const b=c.createBiquadFilter();b.type='peaking';b.frequency.value=f;b.Q.value=1.6;return b});
 AU.clar=c.createBiquadFilter();AU.clar.type='highshelf';AU.clar.frequency.value=2500;AU.clar.Q.value=.7;
 AU.sum=c.createGain();AU.d1=c.createDelay(.2);AU.d2=c.createDelay(.2);AU.d1.delayTime.value=.031;AU.d2.delayTime.value=.047;AU.a1=c.createGain();AU.a2=c.createGain();
 AU.split=c.createChannelSplitter(2);AU.merge=c.createChannelMerger(2);AU.mLL=c.createGain();AU.mRL=c.createGain();AU.mLR=c.createGain();AU.mRR=c.createGain();
 AU.bass=c.createBiquadFilter();AU.bass.type='peaking';AU.bass.frequency.value=90;AU.bass.Q.value=2.5;
 AU.clip=c.createWaveShaper();const cv=new Float32Array(2049);for(let i=0;i<cv.length;i++){const x=i/1024-1;cv[i]=Math.max(-.966,Math.min(.966,x))}AU.clip.curve=cv;
 AU.out=c.createGain();AU.an=c.createAnalyser();AU.an.fftSize=256;
 let n=AU.pre;[...AU.eq,AU.clar].forEach(x=>{n.connect(x);n=x});n.connect(AU.sum);n.connect(AU.d1);n.connect(AU.d2);AU.d1.connect(AU.a1);AU.d2.connect(AU.a2);AU.a1.connect(AU.sum);AU.a2.connect(AU.sum);
 AU.sum.connect(AU.split);AU.split.connect(AU.mLL,0);AU.split.connect(AU.mRL,1);AU.split.connect(AU.mLR,0);AU.split.connect(AU.mRR,1);AU.mLL.connect(AU.merge,0,0);AU.mRL.connect(AU.merge,0,0);AU.mLR.connect(AU.merge,0,1);AU.mRR.connect(AU.merge,0,1);
 AU.merge.connect(AU.bass);AU.bass.connect(AU.clip);AU.clip.connect(AU.out);AU.out.connect(AU.an);AU.an.connect(c.destination);return AU}
const lin=db=>Math.pow(10,db/20);
function bandQ(f,i){const g=Math.abs(f.eq[i]),q=1.6*f.fq;return g>0&&g<6?Math.min(q,3.3*g+.2):q}
function applyFx(){const f=AU.fx;store.set('fx',f);if(!AU.ctx)return;const on=f.on;
 AU.eq.forEach((b,i)=>{b.gain.value=on?f.eq[i]:0;b.Q.value=bandQ(f,i)});AU.bass.gain.value=on?f.bass:0;AU.clar.gain.value=on?Math.min(6,f.clarity*.6):0;
 const amb=on?f.ambience/10*.32:0;AU.a1.gain.value=amb;AU.a2.gain.value=amb*.7;
 const sur=on?f.surround/10:0,mg=1-.21*sur,sg=1+2.1*sur,a=(mg+sg)/2,b=(mg-sg)/2,k=on?lin(f.gain)*lin(BOOSTDB[Math.round(f.boost)]||0):1,bl=on&&f.balance>0?lin(-f.balance):1,br=on&&f.balance<0?lin(f.balance):1;
 AU.mLL.gain.value=a*k*bl;AU.mRL.gain.value=b*k*bl;AU.mLR.gain.value=b*k*br;AU.mRR.gain.value=a*k*br;
 AU.out.gain.value=f.vol*(on&&f.loud?1+f.loud/200:1)}
window.AvengerAudio={chain:audioChain,fx:AU.fx,apply:applyFx,presets:PRESETS,freq:FREQ,defaults:FXDEF,bandQ:bandQ,get an(){return AU.an}};
const mediaEls=new WeakSet();
function hook(m){const a=audioChain();if(a.ctx.state==='suspended')a.ctx.resume();if(!mediaEls.has(m)){mediaEls.add(m);a.ctx.createMediaElementSource(m).connect(a.pre)}applyFx()}
reg('player','Avenger Player','▶','#f59e0b','#92400e',860,560,()=>{
 const w=E('div',{class:'su sp',style:'display:flex;gap:10px;padding:0;overflow:hidden'}),side=E('div',{style:'width:230px;overflow:auto;padding:10px;background:#0006;flex:none'}),main=E('div',{style:'flex:1;display:flex;flex-direction:column;min-width:0;padding:10px'}),
 vid=E('video',{controls:true,style:'width:100%;flex:1;min-height:0;background:#000;border-radius:8px',playsinline:true}),list=E('div');let pl=[],cur=-1;
 const play=i=>{if(i<0||i>=pl.length)return;cur=i;vid.src=pl[i].u;hook(vid);vid.play().catch(()=>{});draw()};
 const draw=()=>{list.innerHTML='';pl.forEach((p,i)=>list.append(E('div',{class:'card',style:'cursor:pointer;margin:3px 0;padding:6px 9px;'+(i===cur?'outline:1px solid var(--accent)':''),onclick:()=>play(i)},p.n)))};
 const add=fs=>{[...fs].forEach(f=>pl.push({n:f.name,u:URL.createObjectURL(f)}));draw();if(cur<0)play(0)};
 const inp=E('input',{type:'file',multiple:true,accept:'audio/*,video/*,.mkv,.flac,.opus,.m4a,.mp3,.ogg,.wav,.webm,.mp4,.mov,.aac'});inp.onchange=()=>add(inp.files);
 vid.onended=()=>play(cur+1);const cv=E('canvas',{style:'width:100%;height:150px;border-radius:10px;background:#05060d;cursor:pointer;margin-top:6px',title:'Click to change the visual'});AvengerViz.attach(cv,{idle:'Add music or video to start the show'});
 side.append(E('h4',{style:'margin-top:0'},'Playlist'),inp,E('div',{class:'row'},[B('⏮',()=>play(cur-1)),B('⏭',()=>play(cur+1))]),list,E('div',{style:'opacity:.6;font-size:11px;margin-top:8px'},'Plays whatever this browser can decode: MP3, AAC/M4A, OGG/Opus, FLAC, WAV, MP4, WebM, MOV. In the real desktop app, mpv-backed playback covers every format (MKV, AVI, etc.).'));
 main.append(vid,cv,E('div',{style:'opacity:.6;font-size:11px;margin-top:4px'},'Sound Studio effects (open “Avenger Sound Studio”) apply to this player.'));w.append(side,main);w.ondragover=e=>e.preventDefault();w.ondrop=e=>{e.preventDefault();add(e.dataTransfer.files)};w.__vid=vid;return w});
/* Avenger Sound Studio, laid out like FxSound's main window (the same layout as the desktop app): preset and output drop-downs, a red visualiser,
   five effect sliders on the left and the ten-band equaliser on the right. The visualiser is a live analysis of what the Avenger Player is playing. */
{const st=document.createElement('style');st.textContent=`
.fxs{background:rgba(10,15,30,.35);border-radius:12px;padding:14px 18px 16px;color:#f2f2f2;font:13px system-ui,sans-serif;display:flex;flex-direction:column;gap:12px;user-select:none}
.fxs .hd{display:flex;align-items:center;justify-content:space-between}.fxs .hd b{color:#f22d70;font-size:14px}.fxs .hd span{display:flex;gap:18px;align-items:center;color:#bdbdbd;font-size:12px}
.fxs .pw{width:30px;height:30px;border-radius:50%;border:2px solid #6b6b6b;background:none;color:#6b6b6b;font-size:16px;cursor:pointer;padding:0}.fxs .pw.on{border-color:#f22d70;color:#f22d70}
.fxs .rs{cursor:pointer}.fxs .sel{display:flex;gap:14px}
.fxs select{flex:1;height:40px;border:0;border-radius:6px;background:rgba(10,15,30,.5) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='10'%3E%3Cpath d='M2 2l6 6 6-6' fill='none' stroke='%23f22d70' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E") no-repeat right 14px center;color:#f2f2f2;font:700 13px system-ui;padding:0 40px 0 14px;appearance:none;cursor:pointer}
.fxs option{background:rgba(10,15,30,.5)}.fxs canvas.vz{width:100%;height:110px;border-radius:8px;background:rgba(10,15,30,.5)}
.fxs .bt{display:grid;grid-template-columns:190px 1fr;gap:12px}.fxs .fp,.fxs .ep{background:rgba(10,15,30,.5);border-radius:8px;position:relative}.fxs .fp{padding:12px 14px}
.fxs .sl{margin-bottom:6px}.fxs .sl label{display:block;font-size:11px;font-weight:700;margin-bottom:2px}.fxs .sl div{display:flex;align-items:center;gap:6px}.fxs .sl em{font-style:normal;font-size:10px;color:#bdbdbd;width:34px;text-align:right}
.fxs input[type=range]{-webkit-appearance:none;appearance:none;background:transparent;margin:0;accent-color:#f22d70}
.fxs .sl input{flex:1;height:18px}.fxs input[type=range]::-webkit-slider-runnable-track{height:3px;background:#3a3a3a;border-radius:2px}
.fxs input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:rgba(10,15,30,.35);border:3px solid #f22d70;margin-top:-5.5px;box-sizing:border-box}
.fxs.off input[type=range]::-webkit-slider-thumb{border-color:#6b6b6b}
.fxs .more{font-size:11px;color:#bdbdbd;cursor:pointer;margin:6px 0}
.fxs .ep{height:260px}.fxs .ep canvas{position:absolute;inset:0;width:100%;height:100%}.fxs .bd{position:absolute;inset:0;display:grid;grid-template-columns:repeat(10,1fr)}
.fxs .bd div{display:flex;flex-direction:column;align-items:center;padding:8px 0}.fxs .bd small{font-size:10px;color:#bdbdbd;height:16px}.fxs .bd small.f{font-size:9px;margin-top:auto}
.fxs .bd input{writing-mode:vertical-lr;direction:rtl;width:16px;flex:1;margin:4px 0;position:relative}
.fxs .bd input::-webkit-slider-runnable-track{width:1px;height:100%;background:repeating-linear-gradient(#3a3a3a 0 2px,transparent 2px 6px)}
.fxs .bd input::-webkit-slider-thumb{margin-top:0;margin-left:-7.5px;width:16px;height:16px}
`;document.head.append(st)}
window.AvStudioUI=function(){const f=AU.fx,w=E('div',{class:'fxs'}),sliders=[];let adv=false;
 const paintOn=()=>{pw.classList.toggle('on',f.on);w.classList.toggle('off',!f.on)};
 const pw=E('button',{class:'pw',title:'Power',onclick:()=>{f.on=!f.on;applyFx();paintOn();glow()}},'⏻');
 const rs=E('span',{class:'rs',onclick:()=>{Object.assign(f,JSON.parse(JSON.stringify(FXDEF)),{vol:f.vol});applyFx();drawEq();sliders.forEach(s=>s.__set&&s.__set());paintOn();glow();pre.value='Flat'}},'Reset');
 const pre=E('select',{onchange:()=>{f.eq=[...PRESETS[pre.value]];f.on=true;applyFx();drawEq();paintOn();glow()}},Object.keys(PRESETS).map(k=>E('option',{value:k},k)));
 const out=E('select',{onchange:async()=>{try{if(AU.ctx&&AU.ctx.setSinkId)await AU.ctx.setSinkId(out.value);toast('Output: '+out.selectedOptions[0].textContent)}catch(e){toast('Could not switch: '+e.name)}}},[E('option',{value:''},'Default output')]);
 navigator.mediaDevices?.enumerateDevices?.().then(ds=>ds.forEach((d,i)=>{if(d.kind==='audiooutput'&&d.deviceId!=='default')out.append(E('option',{value:d.deviceId},d.label||'Speaker '+(i+1)))})).catch(()=>{});
 const vz=E('canvas',{class:'vz',width:900,height:110});
 const sl=(lab,min,max,get,set,fmt,step=1)=>{const o=E('em',{}),i=E('input',{type:'range',min,max,step,value:get(),oninput:()=>{set(+i.value);o.textContent=fmt(+i.value);f.on=true;applyFx();paintOn();glow()}});o.textContent=fmt(get());i.__set=()=>{i.value=get();o.textContent=fmt(+i.value)};sliders.push(i);return E('div',{class:'sl'},[E('label',{},lab),E('div',{},[i,o])])};
 const n=v=>String(v),fp=E('div',{class:'fp'},[sl('Clarity',0,10,()=>f.clarity,v=>f.clarity=v,n),sl('Ambience',0,10,()=>f.ambience,v=>f.ambience=v,n),sl('Surround Sound',0,10,()=>f.surround,v=>f.surround=v,n),sl('Dynamic Boost',0,10,()=>f.boost,v=>f.boost=v,n),sl('Bass Boost',0,12,()=>f.bass,v=>f.bass=v,n)]);
 const adva=E('div',{style:'display:none'},[sl('Master gain',-20,20,()=>f.gain,v=>f.gain=v,v=>(v>0?'+':'')+v,2),sl('Balance',-20,20,()=>f.balance,v=>f.balance=v,v=>v===0?'C':(v>0?'R':'L')+Math.abs(v),2),sl('Filter Q',1,3,()=>f.fq,v=>f.fq=v,v=>'×'+v.toFixed(1),.5)]);
 const more=E('div',{class:'more',onclick:()=>{adv=!adv;adva.style.display=adv?'':'none';more.textContent=adv?'Less ▴':'More ▾'}},'More ▾');fp.append(more,adva);
 const ep=E('div',{class:'ep'}),gc=E('canvas'),bd=E('div',{class:'bd'});ep.append(gc,bd);
 function glow(){const W=ep.clientWidth||600,H=ep.clientHeight||260;gc.width=W;gc.height=H;const g=gc.getContext('2d'),top=30,bot=H-34,mid=(top+bot)/2,k=(bot-top)/24;
  const gr=g.createLinearGradient(0,top,0,bot);gr.addColorStop(0,f.on?'rgba(238,58,87,.38)':'rgba(120,120,120,.22)');gr.addColorStop(1,'rgba(238,58,87,0)');
  g.beginPath();g.moveTo(.5*W/10,bot);FREQ.forEach((_,i)=>g.lineTo((i+.5)*W/10,mid-f.eq[i]*k));g.lineTo(9.5*W/10,bot);g.closePath();g.fillStyle=gr;g.fill()}
 function drawEq(){bd.innerHTML='';FREQ.forEach((fr,i)=>{const o=E('small',{},(f.eq[i]>=0?'+':'')+f.eq[i]),r=E('input',{type:'range',min:-12,max:12,step:1,value:f.eq[i],oninput:()=>{f.eq[i]=+r.value;o.textContent=(f.eq[i]>=0?'+':'')+f.eq[i];f.on=true;applyFx();paintOn();glow()}});bd.append(E('div',{},[o,r,E('small',{class:'f'},fr>=1000?fr/1000+' kHz':fr+' Hz')]))});glow()}
 const draw=()=>{if(!w.isConnected)return;requestAnimationFrame(draw);const g=vz.getContext('2d'),W=vz.width,H=vz.height,N=Math.floor(W/9),an=AU.an,d=an?new Uint8Array(an.frequencyBinCount):null;if(an)an.getByteFrequencyData(d);
  g.clearRect(0,0,W,H);{const gr=g.createLinearGradient(0,0,W,0);['#2a5fe0','#00ffff','#ae30b7','#f22d70','#fd7e21'].forEach((c,i)=>gr.addColorStop(i/4,c));g.fillStyle=f.on?gr:'#6b6b6b'}const t=Date.now()/900;
  for(let i=0;i<N;i++){const idx=d?Math.floor(Math.pow(i/N,1.6)*(d.length-1)):0,v=d?d[idx]/255:0,h=Math.max(6,(.08+.1*Math.abs(Math.sin(t+i*.4)))*H*(d&&!v?1:.3)+v*H*.9);g.fillRect(i*9+2,(H-h)/2,4,h)}};
 w.append(E('div',{class:'hd'},[E('b',{},'Avenger Sound Studio'),E('span',{},[rs,pw])]),E('div',{class:'sel'},[pre,out]),vz,E('div',{class:'bt'},[fp,ep]));
 drawEq();paintOn();requestAnimationFrame(()=>{glow();draw()});return w};

/* ---------- Paint (layers) ---------- */
reg('paint','Avenger Paint','🎨','#a3e635','#3f6212',900,620,()=>{
 const W=1000,H=700,w=E('div',{class:'su sp',style:'display:flex;gap:10px;padding:0;overflow:hidden'}),side=E('div',{style:'width:190px;padding:10px;background:#0006;overflow:auto;flex:none'}),stage=E('div',{style:'flex:1;overflow:auto;background:#222;display:flex;justify-content:center;align-items:flex-start;padding:10px'}),box=E('div',{style:`position:relative;width:${W}px;height:${H}px;background:#fff;flex:none;touch-action:none`});
 let layers=[],cur=0,tool='brush',col='#ff3d71',size=8,op=1,undo=[],drawing=false,lx,ly;
 const mk=n=>{const c=E('canvas',{width:W,height:H,style:'position:absolute;left:0;top:0'});box.append(c);layers.push({c,n,vis:true});cur=layers.length-1;ll()};
 const ctx=()=>layers[cur].c.getContext('2d');
 const snap=()=>{undo.push({i:cur,d:ctx().getImageData(0,0,W,H)});if(undo.length>25)undo.shift()};
 const pt=e=>{const r=box.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
 const fill=(x,y)=>{const g=ctx(),im=g.getImageData(0,0,W,H),d=im.data,i0=(Math.floor(y)*W+Math.floor(x))*4,t=[d[i0],d[i0+1],d[i0+2],d[i0+3]],c=g.canvas.getContext('2d');const h=col.slice(1),n=[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16),255];if(t.every((v,k)=>v===n[k]))return;const st=[[Math.floor(x),Math.floor(y)]];const same=i=>d[i]===t[0]&&d[i+1]===t[1]&&d[i+2]===t[2]&&d[i+3]===t[3];while(st.length){const[a,b]=st.pop();if(a<0||b<0||a>=W||b>=H)continue;const i=(b*W+a)*4;if(!same(i))continue;d[i]=n[0];d[i+1]=n[1];d[i+2]=n[2];d[i+3]=255;st.push([a+1,b],[a-1,b],[a,b+1],[a,b-1])}g.putImageData(im,0,0)};
 /* selection: rectangle select, move, copy, cut, paste, delete, crop */
 let sel=null,clip=null,flt=null,sd=null;const so=E('div',{style:'position:absolute;border:1px dashed #fff;outline:1px dashed #000;pointer-events:none;display:none'});box.append(so);
 const showSel=()=>{if(!sel){so.style.display='none';return}Object.assign(so.style,{display:'block',left:sel.x+'px',top:sel.y+'px',width:sel.w+'px',height:sel.h+'px'})};
 const norm=(a,b,x,y)=>({x:Math.round(Math.max(0,Math.min(a,x))),y:Math.round(Math.max(0,Math.min(b,y))),w:Math.round(Math.min(W,Math.max(a,x))-Math.max(0,Math.min(a,x))),h:Math.round(Math.min(H,Math.max(b,y))-Math.max(0,Math.min(b,y)))});
 const commit=()=>{if(!flt)return;snap();ctx().drawImage(flt.c,flt.x,flt.y);flt.c.remove();flt=null;sel=null;showSel()};
 const lift=()=>{if(!sel||!sel.w||!sel.h||flt)return;snap();const d=ctx().getImageData(sel.x,sel.y,sel.w,sel.h),c=E('canvas',{width:sel.w,height:sel.h,style:`position:absolute;left:${sel.x}px;top:${sel.y}px;pointer-events:none`});c.getContext('2d').putImageData(d,0,0);ctx().clearRect(sel.x,sel.y,sel.w,sel.h);box.append(c);flt={c,x:sel.x,y:sel.y}};
 const selDown=(x,y)=>{if(sel&&x>=sel.x&&x<=sel.x+sel.w&&y>=sel.y&&y<=sel.y+sel.h&&sel.w>2){lift();sd={m:1,ox:x-(flt?flt.x:sel.x),oy:y-(flt?flt.y:sel.y)}}else{commit();sd={r:1,a:x,b:y};sel={x,y,w:0,h:0};showSel()}};
 const selMove=(x,y)=>{if(sd.r){sel=norm(sd.a,sd.b,x,y)}else if(flt){flt.x=Math.round(x-sd.ox);flt.y=Math.round(y-sd.oy);Object.assign(flt.c.style,{left:flt.x+'px',top:flt.y+'px'});sel={x:flt.x,y:flt.y,w:flt.c.width,h:flt.c.height}}showSel()};
 const selCopy=()=>{if(flt){clip=flt.c.getContext('2d').getImageData(0,0,flt.c.width,flt.c.height)}else if(sel&&sel.w>0&&sel.h>0)clip=ctx().getImageData(sel.x,sel.y,sel.w,sel.h);else toast('Select an area first')};
 const selCut=()=>{selCopy();if(flt){flt.c.remove();flt=null}else if(sel&&sel.w>0){snap();ctx().clearRect(sel.x,sel.y,sel.w,sel.h)}sel=null;showSel()};
 const selPaste=()=>{if(!clip)return toast('Nothing copied yet');commit();const c=E('canvas',{width:clip.width,height:clip.height,style:'position:absolute;left:0;top:0;pointer-events:none'});c.getContext('2d').putImageData(clip,0,0);box.append(c);flt={c,x:0,y:0};sel={x:0,y:0,w:clip.width,h:clip.height};showSel();tool='select';tb.forEach(x=>x.classList.toggle('p',x.textContent==='select'))};
 const selCrop=()=>{if(!sel||sel.w<2)return toast('Select an area first');commit();toast('Cropped selection kept on this layer; the rest cleared');const d=ctx().getImageData(sel.x,sel.y,sel.w,sel.h);snap();ctx().clearRect(0,0,W,H);ctx().putImageData(d,sel.x,sel.y)};
 addEventListener('keydown',e=>{if(!w.isConnected||!w.contains(document.activeElement)&&document.activeElement!==document.body)return;if(e.key==='Delete'&&sel&&!flt){snap();ctx().clearRect(sel.x,sel.y,sel.w,sel.h)}else if(e.key==='Delete'&&flt){flt.c.remove();flt=null;sel=null;showSel()}else if(e.key==='Enter')commit();else if(e.key==='Escape'){commit();sel=null;showSel()}else if(e.ctrlKey&&e.key==='c'){selCopy()}else if(e.ctrlKey&&e.key==='x'){selCut()}else if(e.ctrlKey&&e.key==='v'){selPaste()}else if(e.ctrlKey&&e.key==='a'&&w.contains(document.activeElement)){e.preventDefault();sel={x:0,y:0,w:W,h:H};showSel()}});
 box.addEventListener('pointerdown',e=>{if(!layers[cur]?.vis)return;box.setPointerCapture(e.pointerId);const[x,y]=pt(e);if(tool==='select'){selDown(x,y);return}commit();snap();if(tool==='fill'){fill(x,y);return}if(tool==='text'){const t=prompt('Text to place (use a new line with \\n):','');if(t){const g=ctx(),px=Math.round(size*2+10);g.globalAlpha=op;g.fillStyle=col;g.font='bold '+px+'px Inter, sans-serif';g.textBaseline='top';t.split('\\n').forEach((l,i)=>g.fillText(l,x,y+i*px*1.25));g.globalAlpha=1}return}drawing=true;lx=x;ly=y;stroke(x,y,x,y)});
 box.addEventListener('pointermove',e=>{if(!sd)return;const[x,y]=pt(e);selMove(x,y)});
 box.addEventListener('pointerup',()=>{if(sd){if(sd.r&&sel&&(sel.w<2||sel.h<2)){sel=null;showSel()}sd=null}});
 const stroke=(a,b,x,y)=>{const g=ctx();if(tool==='spray'){g.globalAlpha=op;g.globalCompositeOperation='source-over';g.fillStyle=col;for(let k=0;k<Math.max(6,size*1.2);k++){const an=Math.random()*6.2832,rr=size/2*Math.sqrt(Math.random());g.fillRect(Math.round(x+Math.cos(an)*rr),Math.round(y+Math.sin(an)*rr),1,1)}g.globalAlpha=1;return}g.globalAlpha=op;g.globalCompositeOperation=tool==='eraser'?'destination-out':'source-over';g.strokeStyle=g.fillStyle=col;g.lineWidth=size;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(a,b);g.lineTo(x,y);g.stroke();g.globalAlpha=1;g.globalCompositeOperation='source-over'};
 box.addEventListener('pointermove',e=>{if(!drawing)return;const[x,y]=pt(e);if(tool==='line'||tool==='rect'||tool==='oval')return;stroke(lx,ly,x,y);lx=x;ly=y});
 box.addEventListener('pointerup',e=>{if(!drawing)return;drawing=false;const[x,y]=pt(e),g=ctx();if(tool==='line')stroke(lx,ly,x,y);else if(tool==='rect'||tool==='oval'){g.globalAlpha=op;g.strokeStyle=col;g.lineWidth=size;g.beginPath();tool==='rect'?g.rect(lx,ly,x-lx,y-ly):g.ellipse((lx+x)/2,(ly+y)/2,Math.abs(x-lx)/2,Math.abs(y-ly)/2,0,0,7);g.stroke();g.globalAlpha=1}});
 const ls=E('div'),ll=()=>{ls.innerHTML='';[...layers].reverse().forEach((l,j)=>{const i=layers.length-1-j;ls.append(E('div',{class:'row',style:'margin:2px 0;padding:3px 6px;border-radius:6px;background:'+(i===cur?'#14354f':'#ffffff0d')},[E('span',{style:'flex:1;cursor:pointer',onclick:()=>{cur=i;ll()}},l.n),E('span',{style:'cursor:pointer',onclick:()=>{l.vis=!l.vis;l.c.style.display=l.vis?'':'none';ll()}},l.vis?'👁':'—')]))})};
 const tb=['brush','spray','eraser','fill','line','rect','oval','text','select'].map(t=>B(t,()=>{tool=t;tb.forEach(x=>x.classList.toggle('p',x.textContent===t))},t==='brush'?'p':''));
 const cp=E('input',{type:'color',value:col,oninput:()=>col=cp.value}),sz=E('input',{type:'range',min:1,max:80,value:size,oninput:()=>size=+sz.value}),oc=E('input',{type:'range',min:5,max:100,value:100,oninput:()=>op=oc.value/100});
 const sw=['#000000','#ffffff','#ff3d71','#ff9f1c','#ffe066','#3ddc97','#00ffff','#6c8cff','#a78bfa','#8b5a2b'].map(c=>E('span',{style:`display:inline-block;width:20px;height:20px;border-radius:4px;background:${c};margin:2px;cursor:pointer;border:1px solid #fff4`,onclick:()=>{col=c;cp.value=c}}));
 mk('Background');layers[0].c.getContext('2d').fillStyle='#fff';layers[0].c.getContext('2d').fillRect(0,0,W,H);mk('Layer 1');
 side.append(E('h4',{style:'margin-top:0'},'Tools'),E('div',{class:'row'},tb),E('h4',{},'Colour'),cp,E('div',{},sw),E('h4',{},'Brush size'),sz,E('h4',{},'Opacity'),oc,E('h4',{},'Layers'),ls,E('div',{class:'row'},[B('＋ Layer',()=>mk('Layer '+layers.length)),B('Delete',()=>{if(layers.length<2)return;layers[cur].c.remove();layers.splice(cur,1);cur=Math.max(0,cur-1);ll()})]),E('h4',{},'Selection'),E('div',{class:'row'},[B('Copy',selCopy),B('Cut',selCut),B('Paste',selPaste),B('Crop',selCrop),B('Apply',commit)]),E('div',{style:'opacity:.6;font-size:11px'},'Pick “select”, drag a box, drag inside it to move. Ctrl+C/X/V, Delete, Enter.'),E('h4',{},'Image'),E('div',{class:'row'},[B('Undo',()=>{const u=undo.pop();if(u)layers[u.i]&&layers[u.i].c.getContext('2d').putImageData(u.d,0,0)}),B('Clear layer',()=>{snap();ctx().clearRect(0,0,W,H)}),B('Open…',()=>{const i=E('input',{type:'file',accept:'image/*'});i.onchange=()=>{const im=new Image();im.onload=()=>{mk('Image');ctx().drawImage(im,0,0,Math.min(W,im.width),Math.min(H,im.height))};im.src=URL.createObjectURL(i.files[0])};i.click()}),B('Save PNG',()=>{commit();const o=E('canvas',{width:W,height:H}),g=o.getContext('2d');layers.forEach(l=>l.vis&&g.drawImage(l.c,0,0));o.toBlob(b=>dl(b,'painting.png'))},'p')]));
 stage.append(box);w.append(side,stage);return w});


/* ---------- Log viewer ---------- */
const LOG=window.__avengerLog=window.__avengerLog||[];const push=(l,m)=>{LOG.push({t:new Date(),l,m:String(m)});if(LOG.length>500)LOG.shift()};
['log','warn','error'].forEach(k=>{const o=console[k];console[k]=function(...a){push(k==='log'?'info':k,a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' '));o.apply(console,a)}});addEventListener('error',e=>push('error',e.message));
const _n=window.notify;window.notify=function(t,b){push('info','Notification: '+t+' — '+b);return _n.apply(this,arguments)};push('info','Avenger Desktop session started');
reg('syslog','Avenger Log Viewer','📜','#94a3b8','#334155',720,480,()=>{
 const w=E('div',{class:'su',style:'display:flex;flex-direction:column;overflow:hidden'}),lv=E('select',{},['all','info','warn','error'].map(x=>E('option',{},x))),q=E('input',{placeholder:'Filter…'}),box=E('div',{class:'mono',style:'flex:1;overflow:auto;font-size:12px;background:#06141f;border-radius:8px;padding:8px'});
 const draw=()=>{box.innerHTML='';LOG.filter(r=>(lv.value==='all'||r.l===lv.value)&&r.m.toLowerCase().includes(q.value.toLowerCase())).forEach(r=>box.append(E('div',{style:'color:'+({warn:'#fbbf24',error:'#f87171'}[r.l]||'#cbd5e1')},r.t.toLocaleTimeString()+'  '+r.l.padEnd(5)+'  '+r.m)));box.scrollTop=1e9};
 lv.onchange=q.oninput=draw;w.append(E('div',{class:'row'},[lv,q,B('Refresh',draw),B('Clear',()=>{LOG.length=0;draw()}),B('Save',()=>dl(new Blob([LOG.map(r=>r.t.toISOString()+' '+r.l+' '+r.m).join('\n')]),'avenger.log'))]),box);draw();const iv=setInterval(()=>{if(!w.isConnected)return clearInterval(iv);draw()},2000);return w});

/* ---------- Magnifier ---------- */
reg('magnify','Avenger Magnifier','🔍','#60a5fa','#1e3a8a',360,240,w0=>{
 const w=E('div',{class:'su'}),z=E('input',{type:'range',min:1.5,max:8,step:.5,value:3}),on=E('input',{type:'checkbox'});let lens,mv;
 const stop=()=>{lens&&lens.remove();lens=null;removeEventListener('pointermove',mv)};
 on.onchange=()=>{if(!on.checked)return stop();lens=E('div',{style:'position:fixed;width:220px;height:220px;border-radius:50%;border:3px solid var(--accent);overflow:hidden;pointer-events:none;z-index:99999;box-shadow:0 8px 30px #000a;background:#000'});document.body.append(lens);
  mv=e=>{const s=+z.value;lens.style.left=e.clientX-110+'px';lens.style.top=e.clientY-110+'px';lens.innerHTML='';const c=document.querySelector('#wins').cloneNode(true);c.style.cssText='position:absolute;left:0;top:0;width:'+innerWidth+'px;height:'+innerHeight+'px;transform-origin:0 0;transform:translate('+(110-e.clientX*s)+'px,'+(110-e.clientY*s)+'px) scale('+s+')';lens.append(c)};addEventListener('pointermove',mv)};
 w.append(E('div',{class:'row'},[E('label',{},[on,' Magnifier on']),'Zoom',z]),E('div',{style:'opacity:.7'},'Turn it on and move the pointer over any window; the lens follows it.'));w.__stop=stop;return w});

/* ---------- Kontact-style hub: contacts / calendar / notes / tasks ---------- */
reg('hub','Avenger Hub','🗂','#c084fc','#6b21a8',860,560,()=>tabsOf(['Calendar','Contacts','Tasks','Notes'],n=>{
 const w=E('div');
 if(n==='Contacts'){let L=store.get('contacts',[]);const nm=E('input',{placeholder:'Name'}),em=E('input',{placeholder:'Email'}),ph=E('input',{placeholder:'Phone'}),list=E('div'),q=E('input',{placeholder:'Search',style:'margin-left:auto'});const d=()=>{list.innerHTML='';L.filter(c=>JSON.stringify(c).toLowerCase().includes(q.value.toLowerCase())).forEach(c=>list.append(E('div',{class:'card row',style:'justify-content:space-between'},[E('div',{},[E('b',{},c.n),E('div',{style:'opacity:.7'},[c.e,c.p].filter(Boolean).join(' · '))]),B('✕',()=>{L.splice(L.indexOf(c),1);store.set('contacts',L);d()})])))};q.oninput=d;w.append(E('div',{class:'row'},[nm,em,ph,B('Add',()=>{if(!nm.value)return;L.push({n:nm.value,e:em.value,p:ph.value});store.set('contacts',L);nm.value=em.value=ph.value='';d()},'p'),q]),list);d()}
 else if(n==='Tasks'){let L=store.get('tasks',[]);const t=E('input',{placeholder:'New task',style:'flex:1'}),list=E('div');const d=()=>{list.innerHTML='';L.forEach((x,i)=>list.append(E('div',{class:'card row',style:'justify-content:space-between'},[E('label',{style:x.d?'text-decoration:line-through;opacity:.6':''},[E('input',{type:'checkbox',checked:x.d,onchange:e=>{x.d=e.target.checked;store.set('tasks',L);d()}}),' '+x.t]),B('✕',()=>{L.splice(i,1);store.set('tasks',L);d()})])))};w.append(E('div',{class:'row'},[t,B('Add',()=>{if(t.value){L.push({t:t.value,d:false});store.set('tasks',L);t.value='';d()}},'p')]),list);d()}
 else if(n==='Notes'){const ta=E('textarea',{style:'width:100%;height:380px;box-sizing:border-box;background:#06141f;color:#e4f1f8;border:1px solid #2a4a63;border-radius:8px;padding:10px;font:13px ui-monospace,monospace'});ta.value=store.get('notes','');ta.oninput=()=>store.set('notes',ta.value);w.append(ta)}
 else{let ev=store.get('events',{}),m=new Date();m.setDate(1);const head=E('div',{class:'row',style:'justify-content:space-between'}),grid=E('div',{style:'display:grid;grid-template-columns:repeat(7,1fr);gap:4px'}),side=E('div',{class:'card'});let sel=new Date().toISOString().slice(0,10);
  const d=()=>{head.innerHTML='';grid.innerHTML='';head.append(B('‹',()=>{m.setMonth(m.getMonth()-1);d()}),E('b',{},m.toLocaleDateString([],{month:'long',year:'numeric'})),B('›',()=>{m.setMonth(m.getMonth()+1);d()}));['M','T','W','T','F','S','S'].forEach(x=>grid.append(E('div',{style:'text-align:center;opacity:.6'},x)));const off=(m.getDay()+6)%7;for(let i=0;i<off;i++)grid.append(E('div'));for(let i=1;i<=new Date(m.getFullYear(),m.getMonth()+1,0).getDate();i++){const k=m.getFullYear()+'-'+pad(m.getMonth()+1)+'-'+pad(i);grid.append(E('div',{style:'padding:10px 4px;text-align:center;border-radius:8px;cursor:pointer;background:'+(k===sel?'var(--accent)':'#ffffff0d')+';color:'+(k===sel?'#001':'inherit')+';'+(ev[k]?.length?'outline:1px solid #c084fc':''),onclick:()=>{sel=k;d()}},String(i)))}
   side.innerHTML='';const inp=E('input',{placeholder:'Event on '+sel,style:'width:70%'});side.append(E('b',{},sel),...(ev[sel]||[]).map((x,i)=>E('div',{class:'row',style:'justify-content:space-between'},[x,B('✕',()=>{ev[sel].splice(i,1);store.set('events',ev);d()})])),E('div',{class:'row'},[inp,B('Add',()=>{if(inp.value){(ev[sel]=ev[sel]||[]).push(inp.value);store.set('events',ev);d()}},'p')]))};
  d();w.append(head,grid,side)}
 return w}));

/* ---------- Keyring (OpenPGP-style key tool using WebCrypto) ---------- */
reg('keyring','Avenger Keyring','🔐','#fbbf24','#78350f',620,520,()=>{
 let kp=null;const w=E('div',{class:'su'}),out=E('textarea',{style:'width:100%;height:120px;box-sizing:border-box;background:#06141f;color:#e4f1f8;border:1px solid #2a4a63;border-radius:8px;padding:8px',class:'mono'}),msg=E('textarea',{placeholder:'Message',style:'width:100%;height:90px;box-sizing:border-box;background:#06141f;color:#e4f1f8;border:1px solid #2a4a63;border-radius:8px;padding:8px'}),st=E('div',{style:'opacity:.7;margin:6px 0'},'No key yet — create one.');
 const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const fp=async()=>{const e=await crypto.subtle.exportKey('spki',kp.publicKey);return hx(await crypto.subtle.digest('SHA-256',e)).slice(0,40).match(/.{4}/g).join(' ')};
 const pub=async()=>'-----BEGIN AVENGER PUBLIC KEY-----\n'+b64(await crypto.subtle.exportKey('spki',kp.publicKey)).match(/.{1,64}/g).join('\n')+'\n-----END AVENGER PUBLIC KEY-----';
 const need=()=>kp||(st.textContent='Create a key first',false);
 w.append(E('div',{class:'row'},[B('Create key pair',async()=>{kp=await crypto.subtle.generateKey({name:'RSA-PSS',modulusLength:3072,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify']);st.textContent='Key created. Fingerprint: '+await fp();out.value=await pub()},'p'),B('Show public key',async()=>{if(need())out.value=await pub()}),B('Export private key',async()=>{if(need())dl(new Blob([b64(await crypto.subtle.exportKey('pkcs8',kp.privateKey))]),'private.key')})]),st,msg,E('div',{class:'row'},[B('Sign message',async()=>{if(!need())return;const s=await crypto.subtle.sign({name:'RSA-PSS',saltLength:32},kp.privateKey,new TextEncoder().encode(msg.value));out.value=msg.value+'\n-----SIGNATURE-----\n'+b64(s).match(/.{1,64}/g).join('\n')}),B('Verify (signed text below)',async()=>{if(!need())return;const [m,sg]=out.value.split('\n-----SIGNATURE-----\n');try{const ok=await crypto.subtle.verify({name:'RSA-PSS',saltLength:32},kp.publicKey,ub(sg.replace(/\s/g,'')),new TextEncoder().encode(m));st.textContent=ok?'✔ Good signature':'✘ Bad signature'}catch{st.textContent='✘ Not a signed message'}})]),out,E('div',{style:'opacity:.6;font-size:11px;margin-top:8px'},'RSA-3072 signing and verification run through the browser’s WebCrypto. The desktop version manages real OpenPGP keys with gpg.'));return w});

/* ---------- Downloader ---------- */
reg('getter','Avenger Downloads','⬇','#2dd4bf','#115e59',560,420,()=>{
 const w=E('div',{class:'su'}),u=E('input',{placeholder:'https://…/file',style:'flex:1;min-width:200px'}),list=E('div');
 w.append(E('div',{class:'row'},[u,B('Download',async()=>{const url=u.value.trim();if(!url)return;const bar=E('div',{style:'height:6px;background:#2a4a63;border-radius:3px;overflow:hidden'},E('div',{style:'height:100%;width:0;background:var(--accent)'})),lab=E('div',{style:'opacity:.7'},'Starting…'),cd=E('div',{class:'card'},[E('b',{},url.split('/').pop()||url),bar,lab]);list.prepend(cd);
  try{const r=await fetch(url);if(!r.ok)throw Error('HTTP '+r.status);const tot=+r.headers.get('content-length')||0,rd=r.body.getReader(),ch=[];let got=0,t0=performance.now();for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);got+=value.length;bar.firstChild.style.width=tot?got/tot*100+'%':'50%';lab.textContent=(got/1e6).toFixed(2)+' MB'+(tot?' of '+(tot/1e6).toFixed(2)+' MB':'')+' · '+(got/1e3/((performance.now()-t0)/1e3)).toFixed(0)+' KB/s'}bar.firstChild.style.width='100%';const bl=new Blob(ch);lab.textContent='Done — '+(got/1e6).toFixed(2)+' MB';cd.append(B('Save',()=>dl(bl,url.split('/').pop().split('?')[0]||'download'),'p'));notify('Download finished',url.split('/').pop())}catch(e){lab.textContent='Failed: '+e.message+' (the site may block downloads from other websites)';lab.style.color='#f87171'}},'p')]),list);return w});
})();
