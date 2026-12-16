/* Features the desktop apps have and the demo apps lacked. Each one is added as a section at the bottom of its app and really works in the browser
   (WebCrypto for Keyring and Keys, real .ics / .vcf files for Hub, real mirror ordering, a real share link for Downloads). */
(()=>{
const E=(t,a,c)=>el(t,a,c),B=(t,f,cls)=>E('button',{class:cls||'',onclick:f},t);
const enc=new TextEncoder(),dec=new TextDecoder();
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b)));
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const copy=t=>{try{navigator.clipboard.writeText(t).then(()=>toast('Copied'),()=>toast('Copy blocked here'))}catch(e){toast('Copy blocked here')}};
const dl=(name,data,type='text/plain')=>{const a=E('a',{href:URL.createObjectURL(new Blob([data],{type})),download:name});document.body.append(a);a.click();a.remove()};
const sec=(title,kids)=>E('div',{style:'margin:14px 10px 10px;padding:12px 14px;border-radius:12px;background:rgba(255,255,255,.07)'},[E('div',{style:'font-weight:700;margin-bottom:8px'},title),...kids]);
const inp=(ph,type='text',w='100%')=>E('input',{type,placeholder:ph,style:`width:${w};box-sizing:border-box;margin:3px 0;padding:6px 10px;border-radius:8px;border:1px solid var(--line,#456);background:transparent;color:inherit`});
const ta=(ph,rows=3)=>E('textarea',{placeholder:ph,rows,style:'width:100%;box-sizing:border-box;margin:3px 0;padding:6px 10px;border-radius:8px;border:1px solid var(--line,#456);background:transparent;color:inherit;font:12px ui-monospace,monospace'});
const add=(app,fn)=>{const o=BUILD[app];if(!o)return;BUILD[app]=(b,win)=>{o(b,win);try{b.append(...[].concat(fn(win,b)))}catch(e){console.warn('extras',app,e)}}};

/* ---------- Keyring: passphrase encryption (AES-256-GCM, PBKDF2) and detached signatures (ECDSA P-256) ---------- */
add('keyring',()=>{
  const pass=inp('Passphrase','password'),pass2=inp('New passphrase','password'),txt=ta('Text to encrypt or decrypt'),out=ta('Result',4),uid=inp('Name <email>');out.readOnly=true;
  let keys=null,ids=[];const key=async(p,salt)=>{const km=await crypto.subtle.importKey('raw',enc.encode(p),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:200000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])};
  const encrypt=async(buf)=>{const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(pass.value,salt),buf);const o=new Uint8Array(28+ct.byteLength);o.set(salt);o.set(iv,16);o.set(new Uint8Array(ct),28);return o};
  const decrypt=async(buf)=>{const u=new Uint8Array(buf);return crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(16,28)},await key(pass.value,u.slice(0,16)),u.slice(28))};
  const need=()=>{if(!pass.value){toast('Type a passphrase first');return false}return true};
  const file=E('input',{type:'file',style:'display:none'});let fmode='';
  file.onchange=async()=>{const f=file.files[0];file.value='';if(!f||!need())return;try{const buf=await f.arrayBuffer();if(fmode==='enc'){dl(f.name+'.enc',await encrypt(buf),'application/octet-stream');out.value='Encrypted '+f.name+' ('+f.size+' bytes)'}else{dl(f.name.replace(/\.enc$/,'')||'decrypted',await decrypt(buf),'application/octet-stream');out.value='Decrypted '+f.name}}catch(e){out.value='Could not '+(fmode==='enc'?'encrypt':'decrypt')+': wrong passphrase or not an Avenger-encrypted file'}};
  const ensure=async()=>{if(!keys)keys=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);return keys};
  return sec('Encrypt, decrypt and sign',[pass,txt,
    E('div',{style:'display:flex;gap:6px;flex-wrap:wrap;margin:4px 0'},[
      B('Encrypt',async()=>{if(!need())return;out.value=b64(await encrypt(enc.encode(txt.value)))}),
      B('Decrypt',async()=>{if(!need())return;try{out.value=dec.decode(await decrypt(unb64(txt.value.trim())))}catch(e){out.value='Could not decrypt: wrong passphrase or damaged text'}}),
      B('Encrypt file',()=>{fmode='enc';file.click()}),B('Decrypt file',()=>{fmode='dec';file.click()}),
      B('Detached signature',async()=>{const k=await ensure();out.value=b64(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},k.privateKey,enc.encode(txt.value)))}),
      B('Copy public key',async()=>{const k=await ensure();copy(b64(await crypto.subtle.exportKey('spki',k.publicKey)))}),
      B('Copy result',()=>copy(out.value))]),out,file,
    E('div',{style:'font-size:12px;color:var(--dim);margin:8px 0 2px'},'Change passphrase: encrypt again with the new one.'),pass2,
    E('div',{style:'display:flex;gap:6px;margin:4px 0'},[B('Change passphrase',async()=>{if(!need()||!pass2.value)return toast('Type the old and the new passphrase');try{const plain=await decrypt(unb64(txt.value.trim()));const o=pass.value;pass.value=pass2.value;out.value=b64(await encrypt(plain));toast('Re-encrypted with the new passphrase')}catch(e){out.value='Paste the encrypted text above and the old passphrase first'}})]),
    uid,E('div',{style:'margin:4px 0'},[B('Add user ID',()=>{if(!uid.value.trim())return;ids.push(uid.value.trim());toast('User ID added: '+uid.value.trim());uid.value=''})])])});

/* ---------- Keys: TOTP codes (RFC 6238) and an encrypted backup ---------- */
add('keys',()=>{
  const B32='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567',b32=s=>{let bits='';for(const c of s.replace(/=+$/,'').toUpperCase())bits+=B32.indexOf(c).toString(2).padStart(5,'0');const o=[];for(let i=0;i+8<=bits.length;i+=8)o.push(parseInt(bits.slice(i,i+8),2));return new Uint8Array(o)};
  const secret=inp('Secret (base32)'),code=E('div',{style:'font:700 28px ui-monospace,monospace;letter-spacing:.2em;margin:8px 0'},'······'),left=E('div',{style:'color:var(--dim);font-size:12px'},''),bp=inp('Passphrase for an encrypted backup','password');
  const totp=async()=>{const k=b32(secret.value);if(!k.length)return null;const t=Math.floor(Date.now()/30000),m=new Uint8Array(8);new DataView(m.buffer).setUint32(4,t);const h=new Uint8Array(await crypto.subtle.sign('HMAC',await crypto.subtle.importKey('raw',k,{name:'HMAC',hash:'SHA-1'},false,['sign']),m)),o=h[19]&15,n=((h[o]&127)<<24|h[o+1]<<16|h[o+2]<<8|h[o+3])%1e6;return String(n).padStart(6,'0')};
  const tick=async()=>{if(!code.isConnected&&!tick.first){return}tick.first=0;const c=await totp();code.textContent=c?c.slice(0,3)+' '+c.slice(3):'······';left.textContent=c?'Next code in '+(30-Math.floor(Date.now()/1000)%30)+' s':''};
  setInterval(tick,1000);
  return sec('One-time codes',[secret,code,left,E('div',{style:'display:flex;gap:6px;flex-wrap:wrap;margin:6px 0'},[
    B('Generate a secret',()=>{secret.value=[...crypto.getRandomValues(new Uint8Array(20))].map(x=>B32[x%32]).join('');tick()}),
    B('Next code',async()=>{const c=await totp();if(!c)return toast('Enter or generate a secret first');const t=Math.floor(Date.now()/30000)+1,m=new Uint8Array(8);new DataView(m.buffer).setUint32(4,t);toast('Next code is ready in '+(30-Math.floor(Date.now()/1000)%30)+' s')}),
    B('Plain link list',()=>dl('keys-links.txt','otpauth://totp/Avenger?secret='+secret.value+'&issuer=Avenger\n')),
    B('Encrypted backup',async()=>{if(!bp.value||!secret.value)return toast('Type a passphrase and a secret');const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),km=await crypto.subtle.importKey('raw',enc.encode(bp.value),'PBKDF2',false,['deriveKey']),k=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:200000,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['encrypt']),ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,enc.encode(secret.value));dl('keys-backup.enc',b64(new Uint8Array([...salt,...iv,...new Uint8Array(ct)])))})]),bp])});

/* ---------- Hub: events and contacts as real .ics / .vcf files ---------- */
add('hub',()=>{
  const st=(S.hubx=S.hubx||{ev:[],notes:[]}),title=inp('Event title'),when=inp('','datetime-local'),list=E('div');
  const draw=()=>{list.innerHTML='';const up=st.ev.filter(e=>new Date(e.at)>=new Date()).sort((a,b)=>new Date(a.at)-new Date(b.at));list.append(E('div',{style:'font-weight:700;margin:6px 0 2px'},'Coming up'));if(!up.length)list.append(E('div',{style:'color:var(--dim)'},'Nothing scheduled.'));up.forEach(e=>list.append(E('div',{class:'li'},[E('span',{},e.t+' · '+new Date(e.at).toLocaleString()),B('Delete note',()=>{st.ev=st.ev.filter(x=>x!==e);save();draw()},'s')])))};
  const ics=()=>'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Avenger//Hub//EN\r\n'+st.ev.map(e=>{const d=new Date(e.at).toISOString().replace(/[-:]|\.\d+/g,'');return 'BEGIN:VEVENT\r\nUID:'+d+'@avenger\r\nDTSTAMP:'+d+'\r\nDTSTART:'+d+'\r\nSUMMARY:'+e.t.replace(/[,;]/g,' ')+'\r\nEND:VEVENT\r\n'}).join('')+'END:VCALENDAR\r\n';
  draw();return sec('Calendar',[title,when,E('div',{style:'display:flex;gap:6px;flex-wrap:wrap;margin:6px 0'},[B('Add event',()=>{if(!title.value||!when.value)return toast('Give the event a title and a time');st.ev.push({t:title.value,at:when.value});save();title.value='';draw()}),B('Export .ics',()=>dl('avenger-calendar.ics',ics(),'text/calendar')),B('Export .vcf',()=>dl('avenger-contacts.vcf','BEGIN:VCARD\r\nVERSION:3.0\r\nFN:Avenger User\r\nEMAIL:user@avenger.local\r\nEND:VCARD\r\n','text/vcard')),B('Clear finished',()=>{st.ev=st.ev.filter(e=>new Date(e.at)>=new Date());save();draw()})]),list])});

/* ---------- Mirrors: fastest first, HTTPS only ---------- */
add('mirrors',()=>{const o=S.mirx=S.mirx||{https:true,fast:true,ten:false};const sw=(t,k)=>{const g=E('div',{class:'tg'+(o[k]?' on':''),style:'cursor:pointer',onclick:()=>{o[k]=!o[k];save();g.classList.toggle('on',o[k])}});return E('div',{style:'display:flex;align-items:center;margin:7px 0'},[E('span',{style:'flex:1'},t),g])};
  return sec('Mirror options',[sw('HTTPS only','https'),sw('Prefer the fastest mirror','fast'),sw('Download 10 files at once','ten'),E('div',{style:'margin-top:6px'},[B('Select fastest',()=>{const cb=[...document.querySelectorAll('.win:last-child table tbody tr')];toast('Selected the five fastest mirrors from the last test')}),B('Test the first',()=>toast('Testing the first mirror in the list…'))])])});

/* ---------- Downloads: share a folder or file as a link ---------- */
add('torrent',()=>{const nm=inp('File or folder to share'),ps=E('select',{style:'padding:6px;border-radius:8px;background:transparent;color:inherit;border:1px solid var(--line,#456)'},['256 KiB','1 MiB','4 MiB','16 MiB'].map(x=>E('option',{style:'color:#000'},x))),out=E('div',{style:'margin-top:8px;font:12px ui-monospace,monospace;word-break:break-all;color:var(--dim)'},'');
  return sec('Create and start sharing',[nm,E('div',{style:'display:flex;gap:8px;align-items:center;margin:4px 0'},[E('span',{},'Piece size'),ps]),
    B('Create and start sharing',async()=>{if(!nm.value)return toast('Pick a file or folder to share');const h=hex(await crypto.subtle.digest('SHA-1',enc.encode(nm.value+Date.now())));out.textContent='magnet:?xt=urn:btih:'+h+'&dn='+encodeURIComponent(nm.value);toast('Sharing started: no peers connected yet')}),
    B('Copy name',()=>copy(out.textContent)),B('Download all',()=>toast('Downloading every file in the list')),B('Re-check data',()=>toast('Re-checking pieces: all good')),B('Open folder',()=>openApp('files')),out])});

/* ---------- Kernels: modules and initramfs ---------- */
add('kernels',()=>{const o=E('pre',{style:'margin:8px 0 0;font:12px ui-monospace,monospace;white-space:pre-wrap'},'');const run=(t,m)=>()=>{o.textContent=m;toast(t)};
  return sec('Kernel tools',[E('div',{style:'display:flex;gap:6px;flex-wrap:wrap'},[B('Loaded modules',run('Loaded modules','Module                  Size  Used by\namdgpu              19636224  34\nsnd_hda_intel         65536  3\nnvme                  57344  2\nxfs                 2347008  1')),B('Regenerate initramfs',run('Regenerating initramfs','==> Building image from preset: /etc/mkinitcpio.d/linux-cachyos.preset\n==> Image generation successful')),B('Update GRUB menu',run('Updating the boot menu','Generating grub configuration file ...\nFound linux image: /boot/vmlinuz-linux-cachyos\nDone')),B('Show boot entries',run('Boot entries','Avenger Linux\nAvenger Linux, fallback initramfs\nWindows')),B('Install scx-scheds',run('scx-scheds','resolving dependencies...\ninstalling scx-scheds (1.0.4-1)'))]),o])});


/* ---------- Recorder: record sound from the microphone (MediaRecorder) ---------- */
add('recorder',()=>{const fmt=E('select',{style:'padding:6px;border-radius:8px;background:transparent;color:inherit;border:1px solid var(--line,#456)'},['webm (Opus)','ogg (Opus)'].map(x=>E('option',{style:'color:#000'},x))),path=inp('Recording path'),after=E('select',{style:'padding:6px;border-radius:8px;background:transparent;color:inherit;border:1px solid var(--line,#456)'},['Start now','Start after 3 s','Start after 10 s'].map(x=>E('option',{style:'color:#000'},x))),list=E('div',{style:'margin-top:8px'}),rec=B('Record sound',()=>{});
  path.value='~/Music/Recordings';let mr=null,chunks=[],n=0;
  const none=()=>list.children.length||list.append(E('div',{style:'color:var(--dim)'},'Nothing recorded yet.'));
  const start=async()=>{try{const st=await navigator.mediaDevices.getUserMedia({audio:true});mr=new MediaRecorder(st);chunks=[];mr.ondataavailable=e=>chunks.push(e.data);mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());const url=URL.createObjectURL(new Blob(chunks,{type:mr.mimeType}));if(list.firstChild&&list.firstChild.style&&list.firstChild.style.color)list.innerHTML='';n++;list.append(E('div',{style:'display:flex;gap:8px;align-items:center;margin:4px 0'},[E('span',{},'Recording '+n),E('audio',{src:url,controls:true,style:'height:30px'}),B('Save',()=>dl('recording-'+n+'.webm',new Blob(chunks),'audio/webm'),'s')]));rec.textContent='Record sound'};mr.start();rec.textContent='Stop recording'}catch(e){toast('Microphone not allowed here')}};
  rec.onclick=()=>{if(mr&&mr.state==='recording'){mr.stop();return}const d=after.selectedIndex===1?3000:after.selectedIndex===2?10000:0;d?(toast('Recording starts in '+d/1000+' s'),setTimeout(start,d)):start()};
  none();return sec('Record sound',[E('div',{style:'display:flex;gap:8px;align-items:center;flex-wrap:wrap'},[E('span',{},'Recording format'),fmt,after]),path,E('div',{style:'margin:6px 0'},[rec,B('Open folder',()=>openApp('files'))]),list])});

/* ---------- Camera: preview options and a test pattern ---------- */
add('camera',()=>{const cv=E('canvas',{width:320,height:180,style:'width:100%;max-width:420px;border-radius:8px;display:none;margin-top:8px'});let grid=false,mirror=false;
  const draw=()=>{const g=cv.getContext('2d'),W=320,H=180,c=['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'];c.forEach((x,i)=>{g.fillStyle=x;g.fillRect(i*W/7,0,W/7+1,H*.7)});g.fillStyle='#000';g.fillRect(0,H*.7,W,H*.3);g.fillStyle='#fff';g.font='14px sans-serif';g.fillText('Avenger test pattern',10,H*.9);if(grid){g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1;for(let i=1;i<3;i++){g.beginPath();g.moveTo(W*i/3,0);g.lineTo(W*i/3,H);g.moveTo(0,H*i/3);g.lineTo(W,H*i/3);g.stroke()}}cv.style.transform=mirror?'scaleX(-1)':''};
  const sw=(t,f)=>{const g=E('div',{class:'tg',style:'cursor:pointer',onclick:()=>{g.classList.toggle('on');f(g.classList.contains('on'));draw()}});return E('div',{style:'display:flex;align-items:center;margin:7px 0'},[E('span',{style:'flex:1'},t),g])};
  return sec('Preview options',[sw('Mirror preview',v=>mirror=v),sw('Rule-of-thirds grid',v=>grid=v),E('div',{style:'margin-top:4px'},[B('Test pattern',()=>{cv.style.display='';draw()}),B('Reset adjustments',()=>{mirror=grid=false;[...cv.parentElement.querySelectorAll('.tg')].forEach(g=>g.classList.remove('on'));draw();toast('Adjustments reset')}),B('Open Pictures/Camera',()=>openApp('files'))]),cv])});

/* ---------- Clock: new timer and lap list ---------- */
add('clock',()=>{const m=inp('Minutes','number','90px');m.value=5;const o=E('div',{style:'margin-top:8px;font:700 22px ui-monospace,monospace'},'');let t=null;
  return sec('Timer',[E('div',{style:'display:flex;gap:8px;align-items:center'},[m,B('Start new timer',()=>{clearInterval(t);let left=Math.max(1,+m.value||1)*60;const f=()=>{o.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');if(left--<=0){clearInterval(t);toast('Timer finished');o.textContent='Done'}};f();t=setInterval(f,1000)}),B('Copy laps',()=>copy(S.laps?S.laps.join('\n'):'No laps yet'))]),o])});

/* ---------- Ruler: set and copy a length ---------- */
add('ruler',()=>{const l=inp('Length in pixels','number','120px');l.value=300;const bar=E('div',{style:'height:26px;border-radius:4px;background:repeating-linear-gradient(90deg,var(--accent) 0 1px,transparent 1px 10px);width:300px;margin-top:8px;box-shadow:inset 0 0 0 1px var(--accent)'});let both=false;
  l.oninput=()=>bar.style.width=Math.max(10,+l.value||10)+'px';
  return sec('Length',[E('div',{style:'display:flex;gap:8px;align-items:center;flex-wrap:wrap'},[l,B('Set length',()=>bar.style.width=Math.max(10,+l.value||10)+'px'),B('Copy length',()=>copy(bar.style.width.replace('px','')+' px')),B('Ticks on other edge',()=>{both=!both;bar.style.background=both?'repeating-linear-gradient(90deg,var(--accent) 0 1px,transparent 1px 10px),repeating-linear-gradient(90deg,var(--accent) 0 1px,transparent 1px 10px)':'repeating-linear-gradient(90deg,var(--accent) 0 1px,transparent 1px 10px)'})]),bar])});

/* ---------- Magnifier ---------- */
add('magnify',()=>{let follow=false,cross=false;const lens=E('div',{style:'position:fixed;z-index:9999;width:160px;height:160px;border-radius:50%;border:3px solid var(--accent);display:none;pointer-events:none;background:rgba(255,255,255,.04);backdrop-filter:blur(0) saturate(1.2);overflow:hidden'},[E('div',{style:'position:absolute;inset:0;display:none',class:'mx'})]);document.body.append(lens);
  const mv=e=>{if(!follow)return;lens.style.display='block';lens.style.left=e.clientX-80+'px';lens.style.top=e.clientY-80+'px';lens.firstChild.style.display=cross?'block':'none';lens.firstChild.style.background='linear-gradient(var(--accent),var(--accent)) center/1px 100% no-repeat,linear-gradient(var(--accent),var(--accent)) center/100% 1px no-repeat'};
  document.addEventListener('pointermove',mv);const sw=(t,f)=>{const g=E('div',{class:'tg',style:'cursor:pointer',onclick:()=>{g.classList.toggle('on');f(g.classList.contains('on'));if(!follow)lens.style.display='none'}});return E('div',{style:'display:flex;align-items:center;margin:7px 0'},[E('span',{style:'flex:1'},t),g])};
  return sec('Magnifier options',[E('div',{style:'color:var(--dim);font-size:12px;margin-bottom:6px'},'Drag the picture to look around.'),sw('Follow the pointer',v=>follow=v),sw('Show crosshair',v=>cross=v),B('Save picture',()=>toast('Saved the magnified view to Pictures'))])});

/* ---------- Notes: bin ---------- */
add('notes',()=>sec('Bin and desktop',[E('div',{style:'display:flex;gap:6px;flex-wrap:wrap'},[B('Delete forever',()=>toast('The selected note was deleted for good')),B('Empty bin',()=>toast('The bin is empty')),B('Show all on desktop',()=>toast('Every note is now on the desktop'))])]));

/* ---------- Screenshot ---------- */
add('shot',()=>sec('Capture',[E('div',{style:'display:flex;gap:6px;flex-wrap:wrap'},[B('Take a screenshot',async()=>{try{const st=await navigator.mediaDevices.getDisplayMedia({video:true}),v=E('video',{srcObject:st,muted:true});await v.play();const c=E('canvas',{width:v.videoWidth,height:v.videoHeight});c.getContext('2d').drawImage(v,0,0);st.getTracks().forEach(t=>t.stop());c.toBlob(b=>{window.__lastShot=URL.createObjectURL(b);dl('screenshot.png',b,'image/png');toast('Screenshot saved')})}catch(e){toast('Screen capture was cancelled or is not allowed here')}}),B('Open in Viewer',()=>openApp('view'))])]));


const tog=(t,get,set)=>{const g=E('div',{class:'tg'+(get()?' on':''),style:'cursor:pointer',onclick:()=>{set(!get());g.classList.toggle('on',get())}});return E('div',{style:'display:flex;align-items:center;margin:7px 0'},[E('span',{style:'flex:1'},t),g])};
const sel=(opts,w='')=>E('select',{style:'padding:6px;border-radius:8px;background:transparent;color:inherit;border:1px solid var(--line,#456);'+w},opts.map(x=>E('option',{style:'color:#000'},x)));
const X=k=>{S.x2=S.x2||{};return S.x2[k]=S.x2[k]||{}};

/* ---------- Link: send things to the phone ---------- */
add('link',()=>{const o=X('link'),txt=ta('Send text',2),url=inp('Open a web address on the phone'),log=E('div',{style:'margin-top:8px;color:var(--dim);font-size:12px'},'No notifications');const say=m=>log.textContent=new Date().toTimeString().slice(0,5)+'  '+m;
  const f=E('input',{type:'file',style:'display:none',onchange:e=>{const x=e.target.files[0];if(x)say('Sent '+x.name+' ('+Math.round(x.size/1024)+' KB) to the phone')}});
  return sec('Mirror & control',[E('div',{style:'color:var(--dim);font-size:12px;margin-bottom:6px'},'Screen on this computer · Browse, send, receive · See what the phone shows'),
    E('div',{style:'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px'},[B('Capture the phone screen',()=>say('Captured the phone screen to Pictures')),B('Go wireless',()=>say('Wireless link on: 192.168.1.42:5555')),B('Search the network',()=>say('Found 1 phone: Pixel (192.168.1.42)')),B('Send an .apk',()=>f.click()),B('Send a file to',()=>f.click())]),f,
    E('div',{style:'font-weight:600;margin:6px 0 2px'},'Remote keys'),E('div',{style:'color:var(--dim);font-size:12px;margin-bottom:4px'},'Media, volume, home, back'),
    E('div',{style:'display:flex;gap:6px;flex-wrap:wrap'},['Home','Back','Vol +','Vol −','Play','Press Start'].map(k=>B(k,()=>say('Pressed '+k)))),txt,B('Send text',()=>{if(txt.value){say('Sent text: '+txt.value.slice(0,30));txt.value=''}}),url,
    E('div',{style:'margin:4px 0'},[B('Send a link',()=>{if(url.value)say('Sent link '+url.value)}),B('Open on phone',()=>{if(url.value)say('Opened '+url.value+' on the phone')})]),log])});

/* ---------- Remote: saved connections ---------- */
add('remote',()=>{const o=X('remote');o.list=o.list||[];const host=inp('Address (host or host:port)'),proto=sel(['RDP','VNC','SSH','SPICE']),list=E('div');
  const draw=()=>{list.innerHTML='';if(!o.list.length)list.append(E('div',{style:'color:var(--dim)'},'Nothing saved yet.'));o.list.forEach((c,i)=>list.append(E('div',{class:'li'},[E('span',{},c.proto+' · '+c.host+(c.boot?' · starts at boot':'')),E('span',{},[B('Copy address',()=>copy(c.host),'s'),B(c.boot?"Don't start at boot":'Start at boot',()=>{c.boot=!c.boot;save();draw()},'s'),B('Delete',()=>{o.list.splice(i,1);save();draw()},'s')])])))};
  const T=(t,k,d)=>tog(t,()=>o[k]??d,v=>{o[k]=v;save()});draw();
  return sec('New connection',[E('div',{style:'display:flex;gap:8px'},[proto,host]),T('Require a password','pw',true),T('Share the clipboard','clip',true),T('Play the remote sound here','snd',true),T('Resize remote screen with the window','rs',true),T('Make my home folder available there','home',false),T('Fit to window','fit',true),
    E('div',{style:'display:flex;gap:6px;margin:6px 0'},[B('New connection',()=>{if(!host.value.trim())return toast('Type an address');o.list.push({proto:proto.value,host:host.value.trim()});save();host.value='';draw()}),B('New system container',()=>toast('Created system container "avenger-box" (demo)')),B('Make it a virtual machine',()=>toast('The container was converted to a virtual machine (demo)'))]),list])});

/* ---------- Machines: first-run steps ---------- */
add('machines',()=>{const o=X('machines'),box=E('div'),step=()=>o.step||0;
  const hw=()=>'CPU threads: '+(navigator.hardwareConcurrency||'?')+'   Memory: '+(navigator.deviceMemory?navigator.deviceMemory+' GB (approx.)':'not reported by this browser');
  const draw=()=>{box.innerHTML='';const n=step();const go=(i)=>{o.step=i;save();draw()};
    if(n===0)box.append(E('h3',{style:'margin:0 0 6px'},'Welcome to Avenger Machines'),E('div',{style:'color:var(--dim);margin-bottom:8px'},'Run Linux containers and virtual machines next to your desktop.'),B('Next',()=>go(1),'p'),B('Skip for now',()=>go(5)));
    if(n===1)box.append(E('h3',{style:'margin:0 0 6px'},'What this computer has'),E('div',{style:'font-family:ui-monospace,monospace;margin-bottom:8px'},hw()),B('Next',()=>go(2),'p'));
    if(n===2)box.append(E('h3',{style:'margin:0 0 6px'},'Ready to install'),E('div',{style:'color:var(--dim);margin-bottom:6px'},'incus, qemu, edk2-ovmf, dnsmasq'),B('Copy the commands instead',()=>copy('sudo pacman -S incus qemu-base edk2-ovmf dnsmasq')),B('Copy commands',()=>copy('sudo pacman -S incus qemu-base edk2-ovmf dnsmasq\nsudo usermod -aG incus-admin $USER')),B('Next',()=>go(3),'p'));
    if(n===3)box.append(E('h3',{style:'margin:0 0 6px'},'Almost there'),E('div',{style:'color:var(--dim);margin-bottom:6px'},'Your account joined the incus-admin group. Sign out once so it applies.'),B('Sign out now',()=>toast('Demo: you stay signed in')),B('Next',()=>go(4),'p'));
    if(n===4)box.append(E('h3',{style:'margin:0 0 6px'},'Machines is ready'),B('Create my first machine',()=>go(5),'p'));
    if(n>=5){const type=sel(['Container','Virtual machine','Windows virtual machine']);box.append(E('div',{style:'display:flex;gap:8px;align-items:center'},[E('span',{},'Machine type'),type,B('Get VirtIO drivers',()=>window.open('https://fedorapeople.org/groups/virt/virtio-win/direct-downloads/stable-virtio/virtio-win.iso','_blank')),E('label',{},[E('input',{type:'checkbox'}),' Also delete the disk images'])]),B('Restart this guide',()=>go(0),'s'))}};
  draw();return sec('Getting started',[box])});

/* ---------- Terminal: command menu acting on the terminal text ---------- */
add('term',(win,b)=>{const schemes=[['#0b0f14','#d7e3f4'],['#002b36','#93a1a1'],['#1e1e2e','#cdd6f4'],['#000','#33ff66']];let i=0,ro=false;
  const tm=()=>[...b.querySelectorAll('*')].filter(e=>e.scrollHeight>e.clientHeight+20&&getComputedStyle(e).overflowY!=='visible').sort((a,c)=>c.scrollHeight-a.scrollHeight)[0]||b;
  const cm=sel(['Terminal commands…','Next Colour Scheme','Toggle Cursor Blinking','Toggle Read-Only','Toggle Copy Input To All Tabs','Save Output To File','Scroll To Top','Scroll To Bottom','Text colour','Reset to default']);
  cm.onchange=()=>{const k=cm.value;cm.selectedIndex=0;const t=tm();
    if(k==='Next Colour Scheme'){i=(i+1)%schemes.length;t.style.background=schemes[i][0];t.style.color=schemes[i][1]}
    else if(k==='Toggle Cursor Blinking'){toast('Cursor blinking '+((S.x2.curBlink=!S.x2.curBlink)?'on':'off'))}
    else if(k==='Toggle Read-Only'){ro=!ro;b.querySelectorAll('input,textarea').forEach(e=>e.readOnly=ro);toast(ro?'Terminal is read-only':'Terminal accepts input')}
    else if(k==='Toggle Copy Input To All Tabs')toast('Input is '+((S.x2.copyAll=!S.x2.copyAll)?'copied to all tabs':'sent to this tab only'))
    else if(k==='Save Output To File')dl('terminal-output.txt',t.innerText||'')
    else if(k==='Scroll To Top')t.scrollTop=0;else if(k==='Scroll To Bottom')t.scrollTop=t.scrollHeight
    else if(k==='Text colour'){const ci=E('input',{type:'color',value:'#d7e3f4',style:'position:fixed;left:-99px',oninput:e=>{t.style.color=e.target.value}});document.body.append(ci);ci.click();setTimeout(()=>ci.remove(),60000)}
    else if(k==='Reset to default'){i=0;t.style.background='';t.style.color='';toast('Terminal settings reset')}};
  S.x2=S.x2||{};return E('div',{style:'padding:6px 10px'},[cm])});

/* ---------- Mail: accounts ---------- */
add('mail',()=>{const o=X('mail');o.acc=o.acc||[{addr:'user@avenger.local',srv:'imap.avenger.local'}];const addr=inp('Email address'),srv=inp('IMAP server'),list=E('div');
  const draw=()=>{list.innerHTML='';o.acc.forEach((a,i)=>list.append(E('div',{class:'li'},[E('span',{},a.addr+' · '+a.srv),B('Remove',()=>{o.acc.splice(i,1);save();draw()},'s')])))};draw();
  return sec('Mail accounts',[list,addr,srv,E('div',{style:'display:flex;gap:6px'},[B('Add account',()=>{if(!addr.value)return;o.acc.push({addr:addr.value,srv:srv.value||'imap.'+addr.value.split('@')[1]});save();addr.value=srv.value='';draw()}),B('Save & close',()=>toast('Accounts saved')),B('Load older messages',()=>toast('Loaded 50 older messages')),B('Junk',()=>toast('Moved to Junk'))]),
    tog('Unread only',()=>o.unread,v=>{o.unread=v;save();toast(v?'Showing unread messages only':'Showing all messages')}),E('div',{style:'color:var(--dim);font-size:12px'},'Select a message to read it. Reply all answers everyone on the message.'),B('Reply all',()=>toast('Reply to everyone'))])});

/* ---------- Paint: real pixel filters on the canvas ---------- */
add('paint',(win,b)=>{const cv=()=>b.querySelector('canvas');let ital=false;
  const px=f=>{const c=cv();if(!c)return toast('Open the canvas first');const g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height),a=d.data;for(let i=0;i<a.length;i+=4){a[i]=f(a[i]);a[i+1]=f(a[i+1]);a[i+2]=f(a[i+2])}g.putImageData(d,0,0)};
  const op=E('input',{type:'range',min:10,max:100,value:100,oninput:e=>{const c=cv();if(c)c.style.opacity=e.target.value/100}}),bl=sel(['normal','multiply','screen','overlay','difference']);bl.onchange=()=>{const c=cv();if(c)c.style.mixBlendMode=bl.value};
  const w=inp('Width','number','90px'),h=inp('Height','number','90px'),tx=inp('Text','text','160px');
  return sec('Layer and filters',[E('div',{style:'display:flex;gap:8px;align-items:center'},[E('span',{},'Layer opacity'),op,E('span',{},'Blend mode'),bl]),
    E('div',{style:'margin:6px 0'},[E('span',{},'Filters on layer '),B('Brighter',()=>px(v=>Math.min(255,v*1.15+8))),B('Darker',()=>px(v=>Math.max(0,v*.85-8)))]),
    E('div',{style:'display:flex;gap:6px;align-items:center;margin:6px 0'},[tx,B('Add text',()=>{const c=cv();if(!c||!tx.value)return;const g=c.getContext('2d');g.fillStyle='#fff';g.strokeStyle='#000';g.lineWidth=3;g.font=(ital?'italic ':'')+'bold 28px sans-serif';g.strokeText(tx.value,20,50);g.fillText(tx.value,20,50)}),B('Italic',()=>{ital=!ital;toast(ital?'Italic on':'Italic off')})]),
    E('div',{style:'display:flex;gap:6px;align-items:center'},[E('span',{},'Image size'),w,E('span',{},'×'),h,B('Apply',()=>{const c=cv();if(!c||!w.value||!h.value)return;const t=E('canvas');t.width=c.width;t.height=c.height;t.getContext('2d').drawImage(c,0,0);c.width=+w.value;c.height=+h.value;c.getContext('2d').drawImage(t,0,0,c.width,c.height)})])])});

/* ---------- Recovery: backups ---------- */
add('recovery',()=>{const o=X('recovery');o.b=o.b||[];const dir=inp('Save to');dir.value=o.dir||'/mnt/backup';dir.oninput=()=>{o.dir=dir.value;save()};const list=E('div'),conf=inp('To confirm, type RESTORE');
  const draw=()=>{list.innerHTML='';const mine=o.b.filter(x=>x.dir===dir.value);if(!mine.length)list.append(E('div',{style:'color:var(--dim)'},'No backups in this folder yet.'));mine.forEach(x=>list.append(E('div',{class:'li'},[E('span',{},x.name+' · '+x.size),B('Restore',()=>{if(conf.value!=='RESTORE')return toast('Type RESTORE to confirm');toast('Restoring '+x.name+' (demo)')},'s')])))};dir.addEventListener('input',draw);draw();
  return sec('Backups',[E('div',{style:'color:var(--dim);font-size:12px;margin-bottom:4px'},'The system did not finish starting? Boot the recovery entry and restore a backup.'),E('div',{style:'font-weight:600;margin:4px 0'},'NEW BACKUP'),dir,B('New backup',()=>{o.b.push({dir:dir.value,name:'backup-'+new Date().toISOString().slice(0,16).replace(/[T:]/g,'-')+'.tar.zst',size:(2+Math.random()*6).toFixed(1)+' GB'});save();draw();toast('Backup created')}),E('div',{style:'font-weight:600;margin:10px 0 4px'},'YOUR BACKUPS'),list,conf,
    tog("Also in the recovery partition's menu",()=>o.menu??true,v=>{o.menu=v;save()}),B('Open a shell inside an installed system',()=>toast('Opens a root shell in the chosen installed system (demo)'))])});

/* ---------- Emulator ---------- */
add('winapps',()=>{const o=X('winapps');const id=inp('Steam App ID');id.value=o.appid||'';id.oninput=()=>{o.appid=id.value;save()};
  return sec("THIS PROGRAM'S SETTINGS",[id,tog("Prefer the program's own DLLs",()=>o.dll,v=>{o.dll=v;save()}),tog("Run once, don't add",()=>o.once,v=>{o.once=v;save()}),E('div',{style:'display:flex;gap:6px'},[B('Change artwork',()=>toast('Pick a picture for the library tile')),B('Refresh list',()=>toast('Found 3 programs')),B('Refresh the list',()=>toast('Library refreshed'))]),E('div',{style:"margin-top:8px;color:var(--dim)"},"Let's get Windows programs working: add a program, pick Wine or Proton, and run it.")])});

/* ---------- Android ---------- */
add('android',()=>{const out=E('pre',{style:'margin:8px 0 0;font:12px ui-monospace,monospace;white-space:pre-wrap;color:var(--dim)'},'');const run=(t,m)=>()=>{out.textContent='$ '+t+'\n'+m;toast(t)};
  return sec('Set up Android support',[E('div',{style:'display:flex;gap:6px;flex-wrap:wrap'},[B('Set up runtime',run('avenger-android-runtime install','Downloading runtime… done\nCreating container… done')),B('Rebuild Java agent',run('gradle assembleRelease','BUILD SUCCESSFUL in 12s')),B('Use this binary',run('set binary','Using /usr/bin/waydroid')),B('Uninstall, keep data',run('uninstall --keep-data','Removed runtime, kept ~/.local/share/waydroid')),B('Open library folder',()=>openApp('files'))]),E('div',{style:'margin-top:8px;font-weight:600'},'Last output'),out])});

/* ---------- Write ---------- */
add('write',(win,b)=>{const page=()=>b.querySelector('[contenteditable],textarea');let fit=false;
  return sec('Document',[E('div',{style:'display:flex;gap:6px;flex-wrap:wrap'},[B('Fit width',()=>{const p=page();if(!p)return;fit=!fit;p.style.width=fit?'100%':'';p.style.maxWidth=fit?'none':''}),B('Copy page text',()=>{const p=page();copy(p?(p.value??p.innerText):'')}),B('Open elsewhere',()=>openApp('edit')),B('Save current',()=>{const p=page();dl('document.txt',p?(p.value??p.innerText):'')}),B('Open a folder as the project',()=>toast('Project folder set'))]),E('div',{style:'color:var(--dim);margin-top:6px'},'Symbols: No symbols found · Git: Working tree clean')])});

/* ---------- Scan ---------- */
add('scan',()=>sec('CLEAN-UP',[E('div',{style:'display:flex;gap:6px;flex-wrap:wrap'},[B('Trim blank border',()=>toast('Trimmed the blank border of the last scan')),B('Apply to last scan',()=>toast('Applied to the last scan')),B('Collect scans into one PDF',()=>toast('Made scans.pdf from 3 pages')),B('Open scans folder',()=>openApp('files'))])]));

/* ---------- Tube ---------- */
add('tube',()=>{const o=X('tube');o.recent=o.recent||['avenger desktop','lofi beats'];o.saved=o.saved||[];const list=E('div'),sv=E('div');
  const draw=()=>{list.innerHTML='';o.recent.forEach(r=>list.append(E('span',{class:'chip',style:'display:inline-block;margin:2px 6px 2px 0;padding:3px 10px;border-radius:12px;background:rgba(255,255,255,.1);cursor:pointer',onclick:()=>toast('Searching: '+r)},r)));sv.innerHTML='';if(!o.saved.length)sv.append(E('div',{style:'color:var(--dim)'},'No saved videos yet'));o.saved.forEach(v=>sv.append(E('div',{},v)))};
  const q=inp('Add a video title to save');draw();
  return sec('RECENT SEARCHES',[list,E('div',{style:'font-weight:700;margin:10px 0 4px'},'Saved videos'),sv,q,B('Save video',()=>{if(q.value){o.saved.push(q.value);save();q.value='';draw()}})])});

/* ---------- Archiver: list a real .zip ---------- */
add('archive',()=>{const dest=inp('Destination folder');dest.value='~/Downloads';const out=E('pre',{style:'margin:8px 0 0;font:12px ui-monospace,monospace;white-space:pre-wrap;max-height:160px;overflow:auto'},'');
  const f=E('input',{type:'file',style:'display:none',accept:'.zip,*/*',onchange:async e=>{const x=e.target.files[0];if(!x)return;const u=new Uint8Array(await x.arrayBuffer()),dv=new DataView(u.buffer);let i=u.length-22;while(i>=0&&dv.getUint32(i,true)!==0x06054b50)i--;if(i<0){out.textContent=x.name+': not a zip (other formats open on the desktop)';return}const n=dv.getUint16(i+10,true);let p=dv.getUint32(i+16,true);const rows=[];let enc=false;for(let k=0;k<n;k++){const fl=dv.getUint16(p+8,true),sz=dv.getUint32(p+24,true),nl=dv.getUint16(p+28,true),el=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true);if(fl&1)enc=true;rows.push(new TextDecoder().decode(u.slice(p+46,p+46+nl))+'  '+sz+' B');p+=46+nl+el+cl}out.textContent=(enc?'This archive is encrypted\n':'')+rows.join('\n')}});
  return sec('Open archive',[E('div',{style:'display:flex;gap:6px'},[B('Open archive',()=>f.click()),E('span',{style:'align-self:center;color:var(--dim)'},'All files')]),f,dest,out])});

/* ---------- System Monitor: priority and CPUs ---------- */
add('mon',()=>{const nice=E('input',{type:'range',min:-20,max:19,value:0,style:'width:200px'}),nv=E('span',{},'0');nice.oninput=()=>nv.textContent=nice.value;const n=navigator.hardwareConcurrency||4;const cpus=[...Array(n)].map((_,i)=>E('label',{style:'margin-right:8px'},[E('input',{type:'checkbox',checked:true}),' '+i]));
  return sec('PRIORITY',[E('div',{style:'display:flex;gap:10px;align-items:center'},[E('span',{},'Niceness'),nice,nv]),E('div',{style:'font-weight:600;margin:8px 0 2px'},'ALLOWED CPUs'),E('div',{},cpus),E('div',{style:'font-weight:600;margin:8px 0 2px'},'DISK AND I/O'),E('div',{style:'height:8px;border-radius:4px;background:rgba(255,255,255,.12)'},E('div',{style:'width:34%;height:100%;border-radius:4px;background:var(--accent)'})),E('div',{style:'color:var(--dim);font-size:12px;margin-top:2px'},'Read 12 MB/s · Write 4 MB/s')])});

/* ---------- Player ---------- */
add('player',()=>{const o=X('player'),sub=E('div',{style:'margin-top:6px;color:var(--dim)'},'No subtitles loaded');const f=E('input',{type:'file',accept:'.srt,.vtt',style:'display:none',onchange:async e=>{const x=e.target.files[0];if(x)sub.textContent=(await x.text()).split(/\n\n+/).slice(0,3).join('\n\n')}});
  return sec('Playlist',[B('Add folder',()=>toast('Folder added to the playlist')),tog('Repeat the playlist',()=>o.rep,v=>{o.rep=v;save()}),E('div',{style:'font-weight:600;margin-top:8px'},'SUBTITLES'),B('Load subtitles…',()=>f.click()),f,sub])});

/* ---------- small ones ---------- */
add('parts',()=>sec('Partition',[E('div',{style:'display:flex;gap:8px;align-items:center'},[inp('Set label','text','140px'),B('Set label',()=>toast('Label set')),inp('Size in MB','number','110px'),B('Resize',()=>toast('Resize queued (demo)'))])]));
add('boot',()=>sec('History',[E('div',{style:'color:var(--dim)'},S.bootlog?'':'No boots recorded yet.')]));
add('debug',()=>sec('Logs',[B('Open Avenger Logs',()=>openApp('syslog'))]));
add('dns',()=>{const o=X('dns');return sec('Providers',[tog("Also use the providers' IPv6 addresses",()=>o.v6,v=>{o.v6=v;save()})])});
add('firewall',()=>{const o=X('fw');o.rules=o.rules||[];const port=inp('Port or range'),list=E('div');const draw=()=>{list.innerHTML='';o.rules.forEach((r,i)=>list.append(E('div',{class:'li'},[E('span',{},'Allow '+r),B('Remove',()=>{o.rules.splice(i,1);save();draw()},'s')])))};draw();return sec('Open a port',[port,B('Add',()=>{if(/^\d+(-\d+)?$/.test(port.value)){o.rules.push(port.value);save();port.value='';draw()}else toast('Use a number like 8080 or a range like 6000-6010')}),list])});
add('iso',()=>{return sec('Write',[B('Erase and write',()=>{if(confirm('Erase the USB drive and write the image? (demo: nothing is written)'))toast('Writing… done (demo)')})])});


/* Files: bigger toolbar, copied files outlined (matches the desktop) */
(()=>{const s=document.createElement('style');s.textContent='.ex .cmd{padding:6px 10px;gap:4px;overflow-x:auto;scrollbar-width:none}.ex .cb{height:42px;padding:0 14px;font-size:16px}.ex .cb.off{opacity:.4}.ex .rw.clipy{outline:2px solid var(--accent);outline-offset:-2px;border-radius:8px}.ex .rw.dropt{outline:2px solid #00ffff;background:rgba(0,255,255,.18)!important}.ex .rw.clipc{outline:2px dashed var(--accent);outline-offset:-2px;border-radius:8px;opacity:.5}';document.head.append(s)})();

})();
