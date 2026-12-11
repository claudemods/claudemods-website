/* Claude More — browser versions of the remaining desktop apps (same names and layouts as the native ones). Data is local and simulated where a browser cannot reach hardware. */
(function(){
const E=(t,a,c)=>el(t,a,c),B=(t,f,cls)=>E('button',{class:cls||'',onclick:f},t),pad=(n,l=2)=>String(n).padStart(l,'0');
const reg=(id,name,ic,c1,c2,w,h,fn)=>{const a=A(id,name,ic,c1,c2,id,w,h);APPS.push(a);byId[id]=a;BUILD[id]=(b,win)=>{b.append(fn(win)||'')}};
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem('cm.'+k))??d}catch{return d}},set:(k,v)=>localStorage.setItem('cm.'+k,JSON.stringify(v))};
const human=n=>n>1e9?(n/1e9).toFixed(1)+' GB':n>1e6?(n/1e6).toFixed(1)+' MB':n>1e3?Math.round(n/1e3)+' KB':n+' B';
const wrap=(c)=>E('div',{class:'su'},c);
const pick=(accept,cb,multi)=>{const i=E('input',{type:'file',accept:accept||'',multiple:!!multi,style:'display:none'});i.onchange=()=>cb([...i.files]);document.body.append(i);i.click();setTimeout(()=>i.remove(),60000)};
const dl=(name,blob)=>{const a=E('a',{href:URL.createObjectURL(blob),download:name});document.body.append(a);a.click();a.remove()};
const tabs=(names,build)=>{const w=E('div',{class:'su'}),bar=E('div',{class:'tabs'}),body=E('div');let cur=names[0];const go=n=>{cur=n;[...bar.children].forEach(b=>b.classList.toggle('on',b.textContent===n));body.innerHTML='';body.append(build(n))};names.forEach(n=>bar.append(B(n,()=>go(n))));w.append(bar,body);go(cur);return w};



/* Mail — local mailbox with compose, reply, flag, delete (a browser cannot open IMAP, so mail is kept on this device) */
reg('mail','Avenger Mail','✉','#00ffff','#0c6aa8',900,560,()=>{
 let box=store.get('mail',[{id:1,f:'Claude Team',s:'Welcome to Avenger Mail',t:'Add your accounts in the desktop version. Here you can try composing, replying and flagging.',d:Date.now()-36e5,u:1},{id:2,f:'Ada',s:'Lunch on Friday?',t:'Are you free around noon?',d:Date.now()-864e5,u:1}]),sel=null,folder='Inbox';
 const w=E('div',{class:'su sp',style:'display:flex;gap:10px;padding:10px'}),list=E('div',{style:'width:300px;overflow:auto'}),read=E('div',{style:'flex:1;overflow:auto'}),fl=E('div',{class:'row'});
 const save=()=>store.set('mail',box);
 const draw=()=>{list.innerHTML='';box.filter(m=>(m.fo||'Inbox')===folder).sort((a,b)=>b.d-a.d).forEach(m=>list.append(E('div',{class:'card',style:'cursor:pointer;'+(m.u?'border-left:3px solid var(--accent)':''),onclick:()=>{sel=m;m.u=0;save();draw();show()}},[E('b',{},m.f),E('div',{},m.s),E('div',{style:'opacity:.6;font-size:11px'},new Date(m.d).toLocaleString())])))};
 const show=()=>{read.innerHTML='';if(!sel)return;read.append(E('h3',{},sel.s),E('div',{style:'opacity:.7'},'From '+sel.f),E('p',{style:'white-space:pre-wrap'},sel.t),E('div',{class:'row'},[B('Reply',()=>compose('Re: '+sel.s,sel.f,'\n\n> '+sel.t)),B('Forward',()=>compose('Fwd: '+sel.s,'','\n\n'+sel.t)),B('Delete',()=>{if(folder==='Trash')box=box.filter(x=>x!==sel);else sel.fo='Trash';sel=null;save();draw();show()})]))};
 const compose=(s,to,t)=>{read.innerHTML='';const a=E('input',{placeholder:'To',value:to||'',style:'width:100%;margin:4px 0'}),b=E('input',{placeholder:'Subject',value:s||'',style:'width:100%;margin:4px 0'}),c=E('textarea',{style:'width:100%;height:240px;background:#06141f;color:#e4f1f8;border:1px solid #2a4a63;border-radius:7px;padding:8px;font:inherit'},t||'');read.append(a,b,c,E('div',{class:'row'},[B('Send',()=>{box.push({id:Date.now(),f:'Me → '+(a.value||'nobody'),s:b.value||'(no subject)',t:c.value,d:Date.now(),u:0,fo:'Sent'});save();folder='Sent';fb();draw();read.innerHTML='<p>Saved in Sent (this demo keeps mail on this device).</p>'},'p')]))};
 const fb=()=>{fl.innerHTML='';fl.append(B('✎ New message',()=>compose(),'p'));['Inbox','Sent','Trash'].forEach(n=>fl.append(E('button',{style:n===folder?'outline:2px solid var(--accent)':'',onclick:()=>{folder=n;fb();draw()}},n)))};
 fb();draw();const col=E('div',{style:'width:300px;display:flex;flex-direction:column'},[fl,list]);col.style.flex='none';w.append(col,read);return w});

/* Scan — simulated scanner producing a downloadable page */
reg('scan','Avenger Scan','🖨','#9aa7b4','#46525e',820,540,()=>{
 const w=E('div',{class:'su sp',style:'display:flex;gap:12px'}),cv=E('canvas',{width:595,height:842,style:'flex:1;max-width:100%;max-height:420px;background:#fff;border-radius:8px;object-fit:contain'}),ctl=E('div',{style:'width:220px'});
 let dpi=300,mode='Color';const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,595,842);g.fillStyle='#8fb0c4';g.font='16px sans-serif';g.fillText('Press Scan (demo page)',200,420);
 const sel=(arr,get,set)=>E('div',{class:'row'},arr.map(x=>B(x,()=>{set(x);[...sel_.children].forEach(c=>c.classList.toggle('on',c.textContent==x))})));
 const sel_=null;
 ctl.append(E('h4',{},'Scanner'),E('div',{class:'card'},'Avenger Virtual Scanner'),E('h4',{},'Resolution'),E('div',{class:'row'},[75,150,300,600].map(d=>B(d+' dpi',()=>dpi=d))),E('h4',{},'Mode'),E('div',{class:'row'},['Color','Gray','Lineart'].map(m=>B(m,()=>mode=m))),
  B('Scan',()=>{g.fillStyle='#fff';g.fillRect(0,0,595,842);g.fillStyle='#222';g.font='bold 26px sans-serif';g.fillText('Scanned page',40,70);g.font='14px sans-serif';for(let i=0;i<30;i++)g.fillText('Lorem ipsum dolor sit amet, consectetur adipiscing elit '+i,40,110+i*22);g.fillStyle='#3a7bd5';g.fillRect(40,780,200,16);if(mode!=='Color'){const d=g.getImageData(0,0,595,842),p=d.data;for(let i=0;i<p.length;i+=4){let v=.3*p[i]+.59*p[i+1]+.11*p[i+2];if(mode==='Lineart')v=v>160?255:0;p[i]=p[i+1]=p[i+2]=v}g.putImageData(d,0,0)}},'p'),
  B('Save PNG',()=>cv.toBlob(b=>dl('scan-'+Date.now()+'.png',b))));
 w.append(cv,ctl);return w});

/* Burner — build a disc layout, shows capacity and simulates writing */
reg('burn','Avenger Burner','💿','#ff9f1c','#a85c00',640,520,()=>{
 let files=[];const w=E('div',{class:'su'}),list=E('div'),info=E('div',{class:'card'}),bar=E('div',{style:'height:10px;border-radius:5px;background:#1c3447;overflow:hidden'},E('div',{style:'height:10px;width:0;background:#1fa8d8;transition:width .2s'}));
 const draw=()=>{list.innerHTML='';files.forEach((f,i)=>list.append(E('div',{class:'card row',style:'justify-content:space-between'},[E('span',{},f.name+' — '+human(f.size)),B('✕',()=>{files.splice(i,1);draw()})])));const t=files.reduce((a,f)=>a+f.size,0);info.textContent=files.length?files.length+' items · '+human(t)+(t>7e8?' — too big for a CD, use a DVD':' of 700 MB CD'):'Add files to put on the disc'};
 w.append(E('div',{class:'row'},[B('Add files…',()=>pick('',f=>{files.push(...f);draw()},true)),B('Clear',()=>{files=[];draw()})]),list,info,E('div',{class:'row'},[B('Burn disc',()=>{if(!files.length)return;let p=0;const t=setInterval(()=>{p+=7;bar.firstChild.style.width=Math.min(p,100)+'%';if(p>=100){clearInterval(t);toast('Disc written (demo)')}},200)},'p'),B('Save as image',()=>dl('disc.json',new Blob([JSON.stringify(files.map(f=>({name:f.name,size:f.size})))])))]),bar,E('p',{style:'opacity:.6;font-size:12px'},'A browser cannot reach a disc drive; the desktop version writes real discs.'));draw();return w});

/* Mixer — master volume, per-app volumes and an equaliser with presets, applied to a test tone */
reg('mixer','Avenger Mixer','🎚','#3ddc97','#0c7a55',600,560,()=>{
 const w=E('div',{class:'su'}),ac=new (window.AudioContext||window.webkitAudioContext)();let osc=null;
 const freqs=[32,64,125,250,500,1000,2000,4000,8000,16000],pre={Flat:[0,0,0,0,0,0,0,0,0,0],'Bass boost':[8,7,5,2,0,0,0,0,0,0],Treble:[0,0,0,0,0,1,3,5,7,8],'Vocal clarity':[-2,-2,-1,1,3,4,3,1,0,-1],Movie:[5,4,2,0,-1,0,2,4,5,4],Gaming:[4,3,1,-1,-2,1,3,5,4,2],Music:[4,3,1,0,-1,0,2,3,4,4],Night:[-3,-2,0,2,3,3,2,0,-2,-3]};
 const eq=freqs.map(f=>{const b=ac.createBiquadFilter();b.type='peaking';b.frequency.value=f;b.Q.value=1;return b}),vol=ac.createGain();vol.gain.value=.3;
 eq.reduce((a,b)=>(a.connect(b),b),eq[0]);eq[eq.length-1].connect(vol);vol.connect(ac.destination);
 const sl=(label,min,max,val,fn,vert)=>{const i=E('input',{type:'range',min,max,value:val,step:.01,style:vert?'writing-mode:vertical-lr;direction:rtl;height:120px':'flex:1',oninput:()=>fn(+i.value)});return E('div',{class:vert?'':'row',style:vert?'text-align:center':''},vert?[i,E('div',{style:'font-size:10px'},label)]:[E('span',{style:'width:110px'},label),i])};
 const devs=E('select',{style:'flex:1',onchange:async()=>{try{if(ac.setSinkId)await ac.setSinkId(devs.value);toast('Output: '+devs.selectedOptions[0].textContent)}catch(e){toast('Could not switch: '+e.name)}}},[E('option',{value:''},'Default output')]),inDevs=E('select',{style:'flex:1'},[E('option',{value:''},'Default input')]),mute=E('input',{type:'checkbox',onchange:()=>{vol.gain.value=mute.checked?0:+mv.value}});
 const fillDevs=()=>navigator.mediaDevices?.enumerateDevices?.().then(ds=>{const cur=devs.value;devs.length=1;inDevs.length=1;ds.forEach((d,i)=>{if(d.kind==='audiooutput')devs.append(E('option',{value:d.deviceId},d.label||'Speaker '+(i+1)));if(d.kind==='audioinput')inDevs.append(E('option',{value:d.deviceId},d.label||'Microphone '+(i+1)))});devs.value=cur}).catch(()=>{});fillDevs();navigator.mediaDevices?.addEventListener?.('devicechange',fillDevs);
 const mv=E('input',{type:'range',min:0,max:1,step:.01,value:.3,style:'flex:1',oninput:()=>{if(!mute.checked)vol.gain.value=+mv.value}}),lvl=E('canvas',{width:300,height:10,style:'width:100%;height:10px;border-radius:5px;background:#1c3447'}),an=ac.createAnalyser();an.fftSize=256;vol.connect(an);
 const meter=()=>{if(!w.isConnected)return;requestAnimationFrame(meter);const d=new Uint8Array(an.fftSize);an.getByteTimeDomainData(d);let m=0;d.forEach(v=>m=Math.max(m,Math.abs(v-128)));const g=lvl.getContext('2d');g.clearRect(0,0,300,10);g.fillStyle=m>120?'#ff6b6b':'#3ddc97';g.fillRect(0,0,m/128*300,10)};meter();
 w.append(E('h4',{},'Output'),E('div',{class:'row'},[E('span',{style:'width:110px'},'Master volume'),mv,E('label',{},[mute,' Mute'])]),lvl,E('div',{class:'row'},[E('span',{style:'width:110px'},'Speakers'),devs]),E('div',{class:'row'},[E('span',{style:'width:110px'},'Microphone'),inDevs,B('Test mic',async()=>{try{const s=await navigator.mediaDevices.getUserMedia({audio:inDevs.value?{deviceId:{exact:inDevs.value}}:true}),src=ac.createMediaStreamSource(s);src.connect(an);toast('Speak now — the bar above moves');setTimeout(()=>{src.disconnect();s.getTracks().forEach(t=>t.stop())},6000);fillDevs()}catch(e){toast('Microphone not allowed: '+e.name)}})]),E('h4',{},'Applications'),sl('Avenger Player',0,1,.8,()=>{}),sl('Avenger Tube',0,1,.6,()=>{}),E('h4',{},'Sound effects'),E('div',{class:'row'},Object.keys(pre).map(n=>B(n,()=>{pre[n].forEach((g,i)=>{eq[i].gain.value=g;bands.children[i].querySelector('input').value=g})}))));
 const bands=E('div',{class:'row',style:'align-items:flex-end'},freqs.map((f,i)=>sl(f>=1000?f/1000+'k':f,-12,12,0,v=>eq[i].gain.value=v,true)));w.append(bands,E('div',{class:'row'},[B('Play test sound',()=>{ac.resume();if(osc){osc.stop();osc=null;return}osc=ac.createBufferSource();const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*.5;osc.buffer=b;osc.loop=true;osc.connect(eq[0]);osc.start()},'p')]));return w});

/* Tube — video and music search over a small built-in catalogue (no outside service is contacted) */
reg('tube','Avenger Tube','▶','#ff5a5a','#a01818',820,560,()=>{
 const cat=[['Ocean waves','Nature','3:20'],['Lo-fi study beat','Music','45:10'],['Mountain sunrise','Nature','2:05'],['City at night','Travel','4:40'],['Piano relaxation','Music','1:02:00'],['Space documentary','Science','12:30']];
 const w=E('div',{class:'su'}),q=E('input',{placeholder:'Search videos and music',style:'width:60%'}),g=E('div',{style:'display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;margin-top:10px'});
 const draw=()=>{g.innerHTML='';cat.filter(c=>(c[0]+c[1]).toLowerCase().includes(q.value.toLowerCase())).forEach((c,i)=>g.append(E('div',{class:'card',style:'cursor:pointer',onclick:()=>toast('Playing “'+c[0]+'” (demo)')},[E('div',{style:'height:90px;border-radius:8px;background:linear-gradient(135deg,hsl('+i*55+',70%,45%),hsl('+(i*55+60)+',70%,25%))'}),E('b',{},c[0]),E('div',{style:'opacity:.6;font-size:11px'},c[1]+' · '+c[2])])))};
 q.oninput=draw;w.append(E('div',{class:'row'},[q,B('Audio only',e=>e.target.classList.toggle('p'))]),g,E('p',{style:'opacity:.6;font-size:12px'},'The desktop version searches and plays real online videos through yt-dlp and Avenger Player.'));draw();return w});

/* Mouse — dwell clicking */
reg('mouse','Avenger Mouse','🖱','#6c8cff','#2a3fa0',520,420,()=>{
 const w=E('div',{class:'su'}),area=E('div',{style:'height:220px;border-radius:12px;background:#0a1c2b;border:1px dashed #2a5a7c;display:flex;flex-wrap:wrap;gap:10px;padding:10px;align-content:flex-start;position:relative'}),bar=E('div',{style:'height:10px;border-radius:5px;background:#1c3447;overflow:hidden;margin-top:10px'},E('div',{style:'height:10px;width:0;background:#3ddc97'})),out=E('p',{},'Clicks: 0');let dwell=1,n=0,t=null,px=0,py=0,st=0,on=true;
 for(let i=1;i<=6;i++)area.append(B('Button '+i,()=>{out.textContent='Clicks: '+(++n)}));
 area.onpointermove=e=>{if(Math.abs(e.clientX-px)+Math.abs(e.clientY-py)>6){px=e.clientX;py=e.clientY;st=0;bar.firstChild.style.width=0}};
 t=setInterval(()=>{if(!on)return;st+=.1;bar.firstChild.style.width=Math.min(100,st/dwell*100)+'%';if(st>=dwell){st=-9;const el=document.elementFromPoint(px,py);if(el&&area.contains(el)&&el.tagName==='BUTTON')el.click()}},100);
 w.append(E('div',{class:'row'},[E('label',{},[E('input',{type:'checkbox',checked:true,onchange:e=>on=e.target.checked}),' Click when the pointer rests ']),E('label',{},['Rest time ',E('input',{type:'range',min:.3,max:3,step:.1,value:1,oninput:e=>dwell=+e.target.value})])]),area,bar,out);return w});

/* Archive */
reg('archive','Avenger Archive','🗜','#ffe066','#a37f00',640,500,()=>{
 const w=E('div',{class:'su'}),list=E('div');let files=[];
 const draw=()=>{list.innerHTML='';files.forEach(f=>list.append(E('div',{class:'card'},f.name+' — '+human(f.size))))};
 w.append(E('div',{class:'row'},[B('Add files…',()=>pick('',f=>{files.push(...f);draw()},true)),B('Compress to .gz (single file)',async()=>{if(!files.length||!window.CompressionStream)return toast('Add a file first');const f=files[0],s=f.stream().pipeThrough(new CompressionStream('gzip'));dl(f.name+'.gz',await new Response(s).blob())},'p'),B('Clear',()=>{files=[];draw()})]),list,E('p',{style:'opacity:.6;font-size:12px'},'The desktop version creates and opens zip, tar, 7z and rar archives and adds “Extract here / Compress” to the right-click menu.'));return w});

/* Shot */
reg('shot','Avenger Shot','📷','#00ffff','#0c6aa8',560,360,()=>{
 const w=E('div',{class:'su'}),img=E('img',{style:'max-width:100%;border-radius:8px;display:none'});
 w.append(E('div',{class:'row'},[B('Capture screen…',async()=>{try{const s=await navigator.mediaDevices.getDisplayMedia({video:true}),v=E('video',{srcObject:s,muted:true});await v.play();const c=E('canvas',{width:v.videoWidth,height:v.videoHeight});c.getContext('2d').drawImage(v,0,0);s.getTracks().forEach(t=>t.stop());img.src=c.toDataURL();img.style.display='block'}catch(e){toast('Capture was cancelled or is not available on this device')}},'p'),B('Save',()=>{if(img.src)dl('screenshot-'+Date.now()+'.png',new Blob([Uint8Array.from(atob(img.src.split(',')[1]),c=>c.charCodeAt(0))],{type:'image/png'}))})]),img);return w});

/* View */
reg('view','Avenger Viewer','🖼','#a78bfa','#5b3fc7',720,520,()=>{
 const w=E('div',{class:'su',style:'text-align:center'}),img=E('img',{style:'max-width:100%;max-height:380px;border-radius:8px;transition:transform .2s'});let rot=0,zoom=1,list=[],i=0;
 const apply=()=>img.style.transform='rotate('+rot+'deg) scale('+zoom+')',show=()=>{if(list[i])img.src=URL.createObjectURL(list[i])};
 w.append(E('div',{class:'row',style:'justify-content:center'},[B('Open…',()=>pick('image/*',f=>{list=f;i=0;show()},true)),B('◀',()=>{i=(i+list.length-1)%list.length;show()}),B('▶',()=>{i=(i+1)%list.length;show()}),B('⟲',()=>{rot-=90;apply()}),B('⟳',()=>{rot+=90;apply()}),B('+',()=>{zoom*=1.2;apply()}),B('−',()=>{zoom/=1.2;apply()})]),img);return w});

/* Link — phone link */
reg('link','Avenger Link','📱','#3ddc97','#0c7a55',560,460,()=>{
 const w=E('div',{class:'su'});w.append(E('div',{class:'card'},[E('b',{},'Phone: not connected (demo)'),E('div',{style:'opacity:.7'},'Pair over USB or Wi-Fi in the desktop version to mirror and control your phone, send files and see notifications.')]),E('div',{class:'row'},['Mirror screen','Send file','Notifications','Clipboard','Find my phone'].map(x=>B(x,()=>toast(x+' needs a paired phone (desktop version)')))));return w});

/* Remote — saved connections, share-this-desktop code, container login */
reg('remote','Avenger Remote','🖥','#6c8cff','#2a3fa0',680,500,()=>tabs(['Connect','Share this desktop','Containers'],n=>{
 if(n==='Connect'){const w=E('div'),saved=store.get('rdp',[]),h=E('input',{placeholder:'host or host:port',style:'width:200px'}),u=E('input',{placeholder:'user'}),p=E('input',{type:'password',placeholder:'password'}),pr=E('select',{},['RDP','VNC'].map(x=>E('option',{},x))),lst=E('div'),scr=E('div');
  const show=()=>{lst.innerHTML='';saved.forEach((c,i)=>lst.append(E('div',{class:'card row',style:'justify-content:space-between'},[E('span',{},c.pr+' · '+c.u+'@'+c.h),E('span',{},[B('Connect',()=>conn(c),'p'),B('✕',()=>{saved.splice(i,1);store.set('rdp',saved);show()})])])))};
  const conn=c=>{scr.innerHTML='';const v=E('div',{style:'height:200px;border-radius:10px;background:#000;color:#8fb0c4;display:flex;align-items:center;justify-content:center;text-align:center;margin-top:8px'},'Connecting to '+c.h+' as '+c.u+'…');scr.append(v);setTimeout(()=>v.textContent='A browser cannot open '+c.pr+'. The desktop version connects here and shows the remote screen.',900)};
  w.append(E('div',{class:'row'},[pr,h,u,p,B('Save',()=>{if(!h.value)return;saved.push({pr:pr.value,h:h.value,u:u.value||'user'});store.set('rdp',saved);show()}),B('Connect',()=>conn({pr:pr.value,h:h.value||'host',u:u.value||'user'}),'p')]),lst,scr);show();return w}
 if(n==='Share this desktop'){const w=E('div'),code=E('div',{class:'big',style:'font-size:40px'},'— — —'),st=E('div',{class:'card'},'Not sharing');let on=false;return E('div',{},[E('div',{class:'card'},'Share your screen: others connect with the one-time code. You approve every connection.'),code,st,B('Start sharing',function(){on=!on;this.textContent=on?'Stop sharing':'Start sharing';code.textContent=on?String(Math.floor(100000+Math.random()*900000)):'— — —';st.textContent=on?'Sharing — waiting for someone to connect…':'Not sharing'},'p')])}
 const w=E('div'),cl=store.get('incus',[{n:'web1',s:'Running'},{n:'dev-ubuntu',s:'Stopped'}]),lst=E('div');
 const show=()=>{lst.innerHTML='';cl.forEach(c=>lst.append(E('div',{class:'card row',style:'justify-content:space-between'},[E('span',{},c.n+' — '+c.s),E('span',{},[B(c.s==='Running'?'Stop':'Start',()=>{c.s=c.s==='Running'?'Stopped':'Running';store.set('incus',cl);show()}),B('Log in (desktop)',()=>toast(c.s==='Running'?'Opens the container desktop in the desktop version':'Start it first'),'p')])])))};
 w.append(E('div',{class:'card'},'Incus system containers: start them and sign in to their desktop or shell.'),lst);show();return w}));

/* Parts — partition editor with a pending-operations queue (works on an example disk; the desktop version applies to real disks after confirmation) */
reg('parts','Avenger Partitions','▥','#ff9f1c','#a85c00',760,520,()=>{
 const TOT=512;let parts=store.get('parts',[{n:'EFI System',fs:'fat32',gb:1,c:'#6c8cff'},{n:'System',fs:'ext4',gb:280,c:'#3ddc97'},{n:'Home',fs:'ext4',gb:200,c:'#ffe066'},{n:'Swap',fs:'swap',gb:16,c:'#ff6b6b'},{n:'(free)',fs:'free',gb:15,c:'#46525e'}]),ops=[],sel=1;
 const w=E('div',{class:'su'}),map=E('div',{style:'display:flex;height:60px;border-radius:8px;overflow:hidden;margin:8px 0'}),tb=E('tbody'),q=E('div');
 const merge=()=>{const o=[];parts.forEach(p=>{if(p.fs==='free'&&o.length&&o[o.length-1].fs==='free')o[o.length-1].gb+=p.gb;else o.push(p)});parts=o.filter(p=>p.gb>0||p.fs!=='free')};
 const draw=()=>{merge();if(sel>=parts.length)sel=0;map.innerHTML='';parts.forEach((p,i)=>map.append(E('div',{style:'flex:'+p.gb+';min-width:4px;background:'+p.c+';color:#001;display:flex;align-items:center;justify-content:center;font-size:11px;cursor:pointer;outline:'+(i===sel?'3px solid #fff inset':'none'),onclick:()=>{sel=i;draw()}},p.gb>20?p.n:'')));tb.innerHTML='';parts.forEach((p,i)=>tb.append(E('tr',{style:i===sel?'background:#ffffff18':'',onclick:()=>{sel=i;draw()}},[E('td',{},p.n),E('td',{},p.fs),E('td',{},p.gb+' GB')])));q.innerHTML='';ops.forEach(o=>q.append(E('div',{class:'card'},'• '+o)));store.set('parts',parts)};
 const P=()=>parts[sel];
 const btn=(t,f)=>B(t,()=>{f();draw()});
 w.append(E('div',{class:'card'},'Disk 1 — 512 GB (example disk)'),map,E('div',{class:'row'},[
  btn('New…',()=>{const p=P();if(p.fs!=='free')return toast('Select free space');const g=+prompt('Size in GB (max '+p.gb+')',Math.min(50,p.gb));if(!g||g>p.gb)return;const fs=prompt('Type (ext4, btrfs, xfs, fat32, ntfs, swap)','ext4')||'ext4';parts.splice(sel,1,{n:'New '+fs,fs,gb:g,c:'#00ffff'},{n:'(free)',fs:'free',gb:p.gb-g,c:'#46525e'});ops.push('Create '+g+' GB '+fs)}),
  btn('Delete',()=>{const p=P();if(p.fs==='free')return;ops.push('Delete '+p.n+' ('+p.gb+' GB)');parts[sel]={n:'(free)',fs:'free',gb:p.gb,c:'#46525e'}}),
  btn('Resize…',()=>{const p=P(),nx=parts[sel+1];if(p.fs==='free')return;const g=+prompt('New size in GB',p.gb);if(!g||g<1)return;const d=g-p.gb;if(d>0){if(!nx||nx.fs!=='free'||nx.gb<d)return toast('Not enough free space after it');nx.gb-=d}else{if(nx&&nx.fs==='free')nx.gb-=d;else parts.splice(sel+1,0,{n:'(free)',fs:'free',gb:-d,c:'#46525e'})}ops.push('Resize '+p.n+' '+p.gb+' → '+g+' GB');p.gb=g}),
  btn('Format…',()=>{const p=P();if(p.fs==='free')return;const fs=prompt('Format '+p.n+' as','ext4');if(!fs)return;ops.push('Format '+p.n+' as '+fs+' (erases data)');p.fs=fs}),
  btn('Undo last',()=>{if(ops.pop())parts=store.get('parts0',parts)}),
  B('Apply',()=>{if(!ops.length)return toast('Nothing to apply');if(confirm('Apply '+ops.length+' operation(s)? In the desktop version this changes the real disk.')){ops=[];toast('Applied (example disk)');draw()}},'p'),
  B('Reset',()=>{localStorage.removeItem('cm.parts');ops=[];parts=[{n:'EFI System',fs:'fat32',gb:1,c:'#6c8cff'},{n:'System',fs:'ext4',gb:280,c:'#3ddc97'},{n:'Home',fs:'ext4',gb:200,c:'#ffe066'},{n:'Swap',fs:'swap',gb:16,c:'#ff6b6b'},{n:'(free)',fs:'free',gb:15,c:'#46525e'}];draw()})]),
  E('table',{},[E('thead',{},E('tr',{},['Partition','Type','Size'].map(x=>E('th',{},x)))),tb]),E('h4',{},'Pending operations'),q);draw();return w});


/* Image writer */
reg('iso','Avenger Image Writer','💾','#ff5a5a','#a01818',560,380,()=>{
 let f=null;const w=E('div',{class:'su'}),info=E('div',{class:'card'},'Choose an .iso or .img file');
 w.append(E('div',{class:'row'},[B('Choose image…',()=>pick('.iso,.img',x=>{f=x[0];info.textContent=f.name+' — '+human(f.size)})),B('Write to USB',()=>toast(f?'Writing USB drives needs the desktop version':'Choose an image first'),'p')]),info,E('p',{style:'opacity:.6;font-size:12px'},'Checks the checksum, unmounts the drive and writes with progress.'));return w});


/* Chat — IRC client (a browser cannot open raw IRC sockets, so this keeps a local server with a helper bot; the desktop version connects to real servers) */
reg('chat','Avenger Chat','💬','#00ffff','#0c6aa8',760,520,()=>{
 let nick=store.get('nick','claude_user'),chan='#lobby',net='Local demo',chans=store.get('chans',['#lobby','#help']),log=store.get('irclog',{});
 const w=E('div',{class:'su sp',style:'display:flex;gap:10px;padding:10px'}),side=E('div',{style:'width:150px;flex:none'}),main=E('div',{style:'flex:1;display:flex;flex-direction:column;min-width:0'}),box=E('div',{style:'flex:1;overflow:auto;background:#06141f;border-radius:8px;padding:8px;font-family:ui-monospace,monospace;font-size:12px'}),inp=E('input',{placeholder:'Message or /join #room, /nick name, /me action, /part',style:'width:100%;margin-top:8px;box-sizing:border-box'});
 const add=(c,t,who)=>{(log[c]=log[c]||[]).push({t:Date.now(),who,txt:t});log[c]=log[c].slice(-200);store.set('irclog',log);if(c===chan)draw()};
 const bot=(c,m)=>setTimeout(()=>add(c,m,'helperbot'),500);
 const draw=()=>{side.innerHTML='';side.append(E('h4',{},net));chans.forEach(c=>side.append(E('div',{class:'card',style:'cursor:pointer;padding:6px 10px;'+(c===chan?'outline:2px solid var(--accent)':''),onclick:()=>{chan=c;draw()}},c)));box.innerHTML='';(log[chan]||[]).forEach(m=>box.append(E('div',{},[E('span',{style:'opacity:.5'},new Date(m.t).toLocaleTimeString().slice(0,5)+' '),E('b',{style:'color:'+(m.who===nick?'#00ffff':m.who==='*'?'#ffb86b':'#3ddc97')},m.who==='*'?'*':'<'+m.who+'>'),' '+m.txt])));box.scrollTop=1e9};
 inp.onkeydown=e=>{if(e.key!=='Enter'||!inp.value.trim())return;let v=inp.value.trim();inp.value='';
  if(v[0]==='/'){const [c,...r]=v.slice(1).split(' '),a=r.join(' ');
   if(c==='join'&&a){const n=a[0]==='#'?a:'#'+a;if(!chans.includes(n))chans.push(n);store.set('chans',chans);chan=n;add(n,'You joined '+n,'*');bot(n,'Welcome to '+n+', '+nick)}
   else if(c==='nick'&&a){add(chan,nick+' is now known as '+a,'*');nick=a;store.set('nick',a)}
   else if(c==='me'){add(chan,nick+' '+a,'*')}
   else if(c==='part'){chans=chans.filter(x=>x!==chan);store.set('chans',chans);chan=chans[0]||'#lobby';if(!chans.length)chans=['#lobby'];draw()}
   else add(chan,'Unknown command: /'+c,'*');draw();return}
  add(chan,v,nick);if(/hello|hi\b|hey/i.test(v))bot(chan,'Hello '+nick+'!');else if(/help/i.test(v))bot(chan,'Commands: /join /nick /me /part');else if(v.includes(nick)===false&&Math.random()<.35)bot(chan,'Interesting…')};
 if(!log['#lobby'])add('#lobby','Welcome to the Claude demo server. Try /join #room','*');w.append(side,E('div',{style:'flex:1;display:flex;flex-direction:column;min-width:0'},[box,inp]));draw();return w});


/* Torrent — transfer list with magnet parsing, pause/resume and speed limits (browser cannot join the swarm; progress is simulated) */
reg('torrent','Avenger Torrent','⬇','#3ddc97','#0c7a55',700,460,()=>{
 let items=store.get('tor',[]),lim=0;const w=E('div',{class:'su'}),list=E('div'),inp=E('input',{placeholder:'Paste a magnet link',style:'width:60%'});
 const nm=m=>{const x=/dn=([^&]+)/.exec(m);return x?decodeURIComponent(x[1].replace(/\+/g,' ')):'Torrent '+(m.slice(20,28)||'')};
 const draw=()=>{list.innerHTML='';items.forEach((t,i)=>list.append(E('div',{class:'card'},[E('div',{class:'row',style:'justify-content:space-between'},[E('b',{},t.n),E('span',{style:'opacity:.7'},t.p>=100?'Seeding':t.pause?'Paused':Math.round(t.p)+'% · '+human(t.sp||0)+'/s')]),E('div',{style:'height:6px;background:#1c3447;border-radius:3px;margin:6px 0'},E('div',{style:'height:6px;border-radius:3px;background:#3ddc97;width:'+t.p+'%'})),E('div',{class:'row'},[B(t.pause?'Resume':'Pause',()=>{t.pause=!t.pause;draw()}),B('Remove',()=>{items.splice(i,1);draw()})])])));if(!items.length)list.append(E('div',{class:'card'},'No downloads yet.'));store.set('tor',items)};
 setInterval(()=>{let ch=0;items.forEach(t=>{if(!t.pause&&t.p<100){const sp=(lim||2e6)*(.5+Math.random());t.sp=sp;t.p=Math.min(100,t.p+sp/(t.size||4e8)*100*4);ch=1}});if(ch)draw()},1000);
 w.append(E('div',{class:'row'},[inp,B('Add',()=>{const v=inp.value.trim();if(!/^magnet:/.test(v))return toast('That is not a magnet link');items.push({n:nm(v),p:0,size:3e8+Math.random()*9e8});inp.value='';draw()},'p'),E('label',{},['Speed limit (MB/s, 0 = none) ',E('input',{type:'number',value:0,min:0,style:'width:70px',oninput:e=>lim=+e.target.value*1e6})])]),list,E('p',{style:'opacity:.6;font-size:12px'},'Simulated here — the desktop version downloads real torrents with aria2.'));draw();return w});
})();
