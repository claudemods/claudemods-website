/* Avenger Android (demo) — same tabs and pages as the native app: library of apps, per-app options, runtime health, device profile, log.
   A browser cannot run the Android Translation Layer, so "Open" runs a small simulated app window and the manifest is read from the file name. */
(function(){
const css=document.createElement('style');css.textContent=`
.ad{height:100%;display:flex;flex-direction:column;background:#07200f;color:#e4f6ea;font-size:13px;position:relative}
.ad .tabs{flex:none;height:44px;background:#0a2a15;display:flex;align-items:center;padding:0 8px;overflow-x:auto;scrollbar-width:none}
.ad .tab{padding:0 16px;height:44px;display:flex;align-items:center;color:#8fc4a3;font-size:14px;cursor:pointer;position:relative;white-space:nowrap}.ad .tab.on{color:#fff;font-weight:700}
.ad .tab.on:after{content:"";position:absolute;left:8px;right:8px;bottom:0;height:3px;border-radius:1px;background:#3ddc84}
.ad .sp{flex:1}.ad .cnt{color:#8fc4a3;font-size:12px;padding-right:10px;white-space:nowrap}
.ad .note{background:#145a31;color:#fff;padding:7px 14px;font-size:12px}
.ad .main{flex:1;overflow:auto;padding:14px 16px}
.ad .hero{position:relative;overflow:hidden;border-radius:14px;padding:18px 20px;background:linear-gradient(90deg,#1a8f4e,#0a3a1d);min-height:104px}
.ad .hero:before{content:"";position:absolute;right:-30px;top:-60px;width:220px;height:220px;border-radius:50%;background:#ffffff12}
.ad .hero h2{margin:0 0 6px;font-size:24px;color:#fff;max-width:70%}.ad .hero p{margin:0 0 10px;color:#c9f0d8;max-width:68%;line-height:1.4}
.ad .droid{position:absolute;right:30px;top:20px;width:86px;height:86px}
.ad .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin:14px 0}
.ad .tile{height:150px;border-radius:12px;background:#103f23;border:1px solid #1e6a3b;position:relative;cursor:pointer;text-align:center;padding-top:14px;box-sizing:border-box}
.ad .tile:hover{background:#17502e}.ad .tile.run{border:2px solid #3ddc84}
.ad .ico2{width:64px;height:64px;border-radius:16px;margin:0 auto 10px;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:700;color:#fff}
.ad .tile b{display:block;padding:0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ad .tile small{color:#8fc4a3;font-size:10px}
.ad .tile .pl{position:absolute;right:10px;top:10px;width:30px;height:30px;border-radius:15px;background:#3ddc84;color:#07200f;display:none;align-items:center;justify-content:center;font-size:12px}.ad .tile:hover .pl{display:flex}
.ad .card{background:#103f23;border:1px solid #1e6a3b;border-radius:10px;padding:14px 16px;margin:0 0 12px}
.ad .card h4{margin:0 0 8px;font-size:14px;color:#fff}
.ad .wb{display:inline-block;background:#12304a;color:#fff;border-radius:6px;padding:6px 12px;cursor:pointer;margin:0 6px 6px 0;font-size:12px}.ad .wb.ac{background:#1f8fc0}.ad .wb.red{background:#8e2a22}
.ad .pl2{display:inline-block;background:#12304a;color:#fff;border-radius:14px;padding:5px 12px;margin:0 6px 6px 0;cursor:pointer;font-size:12px}.ad .pl2.on{background:#1f7aa8}
.ad .or{display:grid;grid-template-columns:170px 1fr;gap:8px;align-items:start;margin:8px 0}.ad .or b{font-size:12px}.ad .or small{display:block;color:#7fb596;font-size:10px;font-weight:400}
.ad .stat{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:12px 0}.ad .stat div{background:#103f23;border:1px solid #3ddc84;border-radius:10px;padding:10px;font-size:11px;color:#c9f0d8}.ad .stat div.no{border-color:#7a5a1f}.ad .stat b{display:block;font-size:12px;color:#3ddc84;margin-bottom:4px}.ad .stat .no b{color:#ffd166}
.ad .devs{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;margin:12px 0}.ad .dev{background:#103f23;border:1px solid #1e6a3b;border-radius:12px;padding:12px 12px 12px 60px;position:relative;cursor:pointer;min-height:80px}.ad .dev.on{border:2px solid #3ddc84;background:#17502e}
.ad .dev:before{content:"";position:absolute;left:12px;top:12px;width:34px;height:76px;border-radius:8px;background:#07200f;border:2px solid #3ddc84;box-sizing:border-box}.ad .dev b{display:block;color:#fff;font-size:14px}.ad .dev small{color:#9fd5b5;font-size:11px}
.ad code,.ad pre{font-family:monospace;font-size:11px;color:#9fe3bb;white-space:pre-wrap;word-break:break-all;margin:0}
.ad input[type=text]{background:#06141f;border:1px solid #2a4a63;border-radius:15px;color:#e4f1f8;padding:6px 12px;font-size:12px;width:min(420px,100%);box-sizing:border-box}
.ad h2.t{margin:2px 0 8px;font-size:22px;color:#fff}.ad p.d{color:#9fd5b5;margin:4px 0 12px;line-height:1.45}
.adapp{height:100%;display:flex;align-items:center;justify-content:center;flex-direction:column;background:#101820;color:#fff;gap:10px}.adapp .bar{width:80%;max-width:320px;height:8px;border-radius:4px;background:#ffffff22;overflow:hidden}.adapp .bar i{display:block;height:100%;width:30%;background:#3ddc84;animation:adm 1.4s ease-in-out infinite alternate}@keyframes adm{to{margin-left:70%}}
`;document.head.append(css);
const E=(t,a,c)=>el(t,a,c);
const hue=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%360;return h};
const x=A('android','Avenger Android','',"#5be38f","#0b7a3b",'android',1040,720);APPS.push(x);byId.android=x;
const P16=(m,d,b,fp)=>({'ro.product.model':m,'ro.product.manufacturer':'Google','ro.product.brand':'google','ro.product.device':d,'ro.product.name':d,'ro.hardware':d,'ro.build.id':b,'ro.build.fingerprint':fp,'ro.build.version.release':b.startsWith('BP')?'16':'14','ro.build.version.sdk':b.startsWith('BP')?'36':'34','ro.build.version.security_patch':b.startsWith('BP')?'2025-08-05':'2023-11-05','ro.build.type':'user','ro.build.tags':'release-keys','gsm.sim.state':'READY','gsm.current.phone-type':'1','gsm.operator.alpha':'Avenger Mobile'});
const PROFILES=[{id:'pixel6',name:'Google Pixel 6 · Android 16',desc:'raven · API 36. For apps built for Android 16 and newer.',p:P16('Pixel 6','raven','BP2A.250805.005','google/raven/raven:16/BP2A.250805.005/13498143:user/release-keys')},
 {id:'pixel6-14',name:'Google Pixel 6 · Android 14',desc:'raven · API 34. For apps that break on newer Android.',p:P16('Pixel 6','raven','UP1A.231105.001','google/raven/raven:14/UP1A.231105.001/10817346:user/release-keys')},
 {id:'pixel8',name:'Google Pixel 8 · Android 16',desc:'shiba · API 36.',p:P16('Pixel 8','shiba','BP2A.250805.005','google/shiba/shiba:16/BP2A.250805.005/13498143:user/release-keys')},
 {id:'none',name:'As the runtime reports',desc:'No spoofing.',p:{}},{id:'custom',name:'Custom',desc:'Your own key=value list.',p:{}}];
const st=(S.android=S.android||{tab:0,cfg:{renderer:'auto',backend:'auto',profile:'pixel6',env:'',custom:'',telephony:true,features:'',permissions:''},apps:[{id:'org.sample.notes',name:'Sample Notes',package:'org.sample.notes',version:'2.4.1',size:6400000,minSdk:24,perms:['INTERNET','POST_NOTIFICATIONS']},{id:'org.sample.maps',name:'Sample Maps',package:'org.sample.maps',version:'1.9.0',size:31000000,minSdk:26,perms:['INTERNET','ACCESS_FINE_LOCATION','CAMERA']}],log:[]});
const BUILDER=(b,win)=>{
 let sub='',note='',pend=null,q='',run={};
 const root=E('div',{class:'ad'});b.append(root);
 const say=t=>{note=t;draw();clearTimeout(say.t);say.t=setTimeout(()=>{note='';draw()},6000)};
 const ap=id=>st.apps.find(a=>a.id===id);
 const eff=a=>Object.assign({},st.cfg,a.o||{});
 const pill=(t,on,f)=>E('span',{class:'pl2'+(on?' on':''),onclick:f},t),btn=(t,f,c)=>E('span',{class:'wb '+(c||''),onclick:f},t);
 const pills=(items,val,f)=>E('div',{},items.map(([t,v])=>pill(t,val===v,()=>f(v))));
 const REND=[['Automatic','auto'],['GL (ngl)','ngl'],['Vulkan','vulkan'],['Cairo (safe)','cairo']],BACK=[['Automatic','auto'],['Wayland','wayland'],['X11','x11']];
 const row=(l,h,c)=>E('div',{class:'or'},[E('b',{},[l,h?E('small',{},h):'']),c]);
 const sz=b=>b>1048576?(b/1048576).toFixed(1)+' MB':Math.round(b/1024)+' kB';
 const setO=(a,k,v)=>{a.o=a.o||{};if(v==='__d')delete a.o[k];else a.o[k]=v;save();draw()};
 const launch=a=>{if(run[a.id]){say(a.name+' is already running.');return}run[a.id]=1;st.log.push('▶ '+a.name+'  GSK_RENDERER='+eff(a).renderer+' android-translation-layer base.apk');save();
   draw();setTimeout(()=>{delete run[a.id];draw()},9000);say('▶ '+a.name+' (simulated in the demo)')};
 const tile=a=>E('div',{class:'tile'+(run[a.id]?' run':''),onclick:()=>{sub='app:'+a.id;draw()}},[E('div',{class:'ico2',style:`background:hsl(${hue(a.package)} 50% 38%)`},a.name[0]),E('b',{},a.name),E('small',{style:run[a.id]?'color:#3ddc84':''},run[a.id]?'● running':a.version||a.package),E('div',{class:'pl',onclick:e=>{e.stopPropagation();launch(a)}},run[a.id]?'■':'▶')]);
 const pick=()=>{const i=E('input',{type:'file',accept:'.apk',style:'display:none'});i.onchange=()=>{const f=i.files[0];if(!f)return;const base=f.name.replace(/\.apk$/i,'');pend={name:base.replace(/[-_.]+/g,' ').replace(/\b\w/g,c=>c.toUpperCase()),package:'org.imported.'+base.toLowerCase().replace(/[^a-z0-9]+/g,''),version:'1.0',size:f.size,minSdk:24,perms:['INTERNET']};sub='install';draw()};document.body.append(i);i.click();i.remove()};
 function draw(){
  root.innerHTML='';const cfgOk=st.cfg.runtimeOk!==false;
  const tabs=E('div',{class:'tabs'},[...['Apps','Runtime','Device','Log'].map((t,i)=>E('div',{class:'tab'+(st.tab===i?' on':''),onclick:()=>{st.tab=i;if(i)sub='';save();draw()}},t)),E('div',{class:'sp'}),E('div',{class:'cnt'},st.apps.length+' apps'+(Object.keys(run).length?' · '+Object.keys(run).length+' running':''))]);
  root.append(tabs);if(note)root.append(E('div',{class:'note'},note));
  const m=E('div',{class:'main'});root.append(m);
  m.ondragover=e=>e.preventDefault();m.ondrop=e=>{e.preventDefault();say('Drop works in the native app. In the demo press Install APK.')};
  if(st.tab===0){
   if(sub==='install'&&pend){m.append(btn('← Back',()=>{sub='';pend=null;draw()}),E('div',{class:'card'},[E('div',{style:'display:flex;gap:14px;align-items:center'},[E('div',{class:'ico2',style:`background:hsl(${hue(pend.package)} 50% 38%);margin:0`},pend.name[0]),E('div',{},[E('div',{style:'font-size:20px;font-weight:700'},pend.name),E('div',{style:'color:#8fc4a3;font-size:12px'},pend.package+' · '+pend.version)])]),E('p',{class:'d'},'Size '+sz(pend.size)+' · Android '+pend.minSdk+' to 34 · no native code (runs on any CPU)'),E('b',{},'Asks for '+pend.perms.length+' permission'),E('p',{class:'d'},pend.perms.join('  ·  ')),btn('Install',()=>{const id=pend.package;if(!ap(id))st.apps.push(pend);else Object.assign(ap(id),pend);sub='app:'+id;pend=null;save();say('✔ Installed '+ap(id).name);},'ac'),btn('Cancel',()=>{sub='';pend=null;draw()})]));return}
   if(sub.startsWith('app:')){const a=ap(sub.slice(4));if(!a){sub='';return draw()}const e=eff(a);
    m.append(btn('← Apps',()=>{sub='';draw()}),E('div',{class:'card'},[E('div',{style:'display:flex;gap:14px;align-items:center;margin-bottom:12px'},[E('div',{class:'ico2',style:`background:hsl(${hue(a.package)} 50% 38%);margin:0;width:72px;height:72px`},a.name[0]),E('div',{},[E('div',{style:'font-size:22px;font-weight:700'},a.name),E('div',{style:'color:#8fc4a3;font-size:12px'},a.package),E('div',{style:'color:#8fc4a3;font-size:11px'},'Version '+a.version+' · '+sz(a.size)+' · Android '+a.minSdk+'+')])]),
      btn(run[a.id]?'■ Stop':'▶ Open',()=>{if(run[a.id]){delete run[a.id];draw()}else launch(a)},run[a.id]?'red':'ac'),btn('Add to menu',()=>say('✔ Shortcut added')),btn('Add to desktop',()=>say('✔ Shortcut added')),btn('Update from APK…',pick),btn('Data folder',()=>say('Opens the data folder in Avenger Files.'))]),
     E('div',{class:'card'},[E('h4',{},'Options for this app'),row('Renderer','GSK_RENDERER',pills(REND,e.renderer,v=>setO(a,'renderer',v))),row('Display backend','GDK_BACKEND',pills(BACK,e.backend,v=>setO(a,'backend',v))),row('Device','What the app thinks it runs on',pills([['Pixel 6 · A16','pixel6'],['Pixel 6 · A14','pixel6-14'],['Pixel 8 · A16','pixel8'],['None','none'],['Custom','custom']],e.profile,v=>setO(a,'profile',v))),
       row('Window size','0 = the app decides',E('div',{},[btn('Phone 412×892',()=>setO(a,'size','412x892')),btn('Tablet 1280×800',()=>setO(a,'size','1280x800')),E('span',{style:'color:#8fc4a3'},a.o&&a.o.size||'app decides')])),
       a.o&&Object.keys(a.o).length?btn('Use the defaults from Device',()=>{a.o={};save();draw()}):'']),
     E('div',{class:'card'},[E('h4',{},'Permissions it asks for'),E('p',{class:'d'},a.perms.join('  ·  '))]),
     E('div',{class:'card'},[E('h4',{},'How it starts'),E('code',{},`GSK_RENDERER=${e.renderer} ANDROID_APP_DATA_DIR=~/.local/share/avenger-android/apps/${a.id}/data LD_PRELOAD=spoof.so android-translation-layer ~/.local/share/avenger-android/apps/${a.id}/base.apk`),E('div',{style:'margin-top:10px'},[btn('Clear app data',()=>say('Data cleared.')),btn('Uninstall',()=>{st.apps=st.apps.filter(z=>z!==a);sub='';save();say('Removed '+a.name)},'red')])]));return}
   const hero=E('div',{class:'hero'},[E('h2',{},'Android apps, natively'),E('p',{},'Drop an .apk here or press Install. Apps run on your desktop’s own graphics, with no virtual machine.'),btn('Install APK…',pick,'ac'),
     E('div',{class:'droid',html:'<svg viewBox="0 0 86 86"><g fill="#3ddc84"><path d="M6 50a37 37 0 0 1 74 0z"/><rect x="6" y="52" width="74" height="30" rx="8"/><rect x="20" y="4" width="3" height="18" rx="2" transform="rotate(-28 21 13)"/><rect x="63" y="4" width="3" height="18" rx="2" transform="rotate(28 64 13)"/></g><circle cx="30" cy="46" r="4.5" fill="#07200f"/><circle cx="56" cy="46" r="4.5" fill="#07200f"/></svg>'})]);
   m.append(hero);
   if(st.apps.length>6)m.append(E('input',{type:'text',placeholder:'Search apps',value:q,oninput:e=>{q=e.target.value.toLowerCase();draw()}}));
   m.append(E('div',{class:'grid'},st.apps.filter(a=>!q||a.name.toLowerCase().includes(q)).map(tile)));
   m.append(E('div',{class:'card'},[E('p',{class:'d',style:'margin:0'},'Android apps come as .apk files (from F-Droid, your own builds, or a store you trust). Google services are not part of the runtime: apps that need them work after you install microG or the Google apps yourself as ordinary APKs here.')]));
  }
  if(st.tab===1){const S2=[['Android runtime',1,'/usr/bin/android-translation-layer'],['Java',1,'JDK 26.0.1'],['GTK 4',1,'Found'],['Display',1,'Wayland + X11'],['Device shim',1,'Built'],['Framework patches',1,'Java agent built']];
   m.append(E('h2',{class:'t'},'Runtime'),E('p',{class:'d'},'Apps run on the Android Translation Layer: Android’s framework re-implemented on GTK, Mesa and your own audio and input stack. Nothing is emulated, so apps start fast and use your GPU directly.'),E('div',{class:'stat'},S2.map(s=>E('div',{class:s[1]?'':'no'},[E('b',{},(s[1]?'✔ ':'• ')+s[0]),s[2]]))),
    E('div',{class:'card'},[E('h4',{},'Install or update the runtime'),row('Package','From the Arch User Repository',E('div',{},[E('input',{type:'text',value:'android_translation_layer-git'}),' ',btn('Install with paru',()=>say('A terminal opens running paru in the native app.'),'ac')])),row('Build from source','Any git address: upstream or a fork with extra fixes',E('div',{},[E('input',{type:'text',value:'https://gitlab.com/android_translation_layer/android_translation_layer.git'}),E('div',{style:'margin-top:6px'},btn('Build in a terminal',()=>say('The native app builds it with meson and ninja in a terminal.')))])),btn('Check again',()=>say('Checked.')),btn('Rebuild device shim',()=>say('Device-profile shim built.'))]),
    E('div',{class:'card'},[E('b',{},'Google services'),E('p',{class:'d',style:'margin:6px 0 0'},'The runtime does not include Google Mobile Services. Apps that need sign-in or push work after you install microG or the Google apps yourself: add their APKs under Apps like any other app, and keep them in the same device profile.')]));}
  if(st.tab===2){const cur=st.cfg.profile,pp=(PROFILES.find(p=>p.id===cur)||{}).p||{};
   m.append(E('h2',{class:'t'},'Device'),E('p',{class:'d'},'Many apps check what phone they are on and refuse to draw, or ask for a SIM, when the answer looks wrong. The profile below is what every app is told, unless an app has its own.'),E('div',{class:'devs'},PROFILES.map(p=>E('div',{class:'dev'+(cur===p.id?' on':''),onclick:()=>{st.cfg.profile=p.id;save();draw()}},[E('b',{},p.name),E('small',{},p.desc)]))));
   if(cur==='custom')m.append(E('div',{class:'card'},[E('h4',{},'Custom properties (key=value, one per line)'),E('textarea',{style:'width:100%;height:90px;background:#06141f;color:#e4f1f8;border:1px solid #2a4a63;border-radius:8px;font-family:monospace',oninput:e=>{st.cfg.custom=e.target.value;save()}},st.cfg.custom)]));
   else if(cur!=='none')m.append(E('div',{class:'card'},[E('h4',{},'What apps see'),E('pre',{},Object.entries(pp).map(([k,v])=>k.padEnd(34)+v).join('\n'))]));
   m.append(E('div',{class:'card'},[E('h4',{},'Phone features'),row('Look like a phone','Forces android.hardware.telephony and READ_PHONE_STATE, and reports a SIM that is ready',pill(st.cfg.telephony?'On':'Off',st.cfg.telephony,()=>{st.cfg.telephony=!st.cfg.telephony;save();draw()})),row('More features','Reported as present',E('input',{type:'text',value:st.cfg.features,placeholder:'android.hardware.nfc',onchange:e=>{st.cfg.features=e.target.value;save()}})),row('More permissions','Always granted',E('input',{type:'text',value:st.cfg.permissions,placeholder:'READ_CONTACTS',onchange:e=>{st.cfg.permissions=e.target.value;save()}})),E('p',{class:'d',style:'margin:6px 0 0;font-size:11px'},'Applied inside the runtime’s Java by a small agent (JDK 24 or newer) that rewrites PackageManager, the permission checks, TelephonyManager and Build.VERSION as they load.')]));
   m.append(E('div',{class:'card'},[E('h4',{},'Defaults for every app'),row('Renderer','Wayland and COSMIC often draw a blank window with the GL renderer; Cairo always draws',pills(REND,st.cfg.renderer,v=>{st.cfg.renderer=v;save();draw()})),row('Display backend','',pills(BACK,st.cfg.backend,v=>{st.cfg.backend=v;save();draw()})),row('Environment','KEY=value; separate with ;',E('input',{type:'text',value:st.cfg.env,onchange:e=>{st.cfg.env=e.target.value;save()}}))]));}
  if(st.tab===3)m.append(E('h2',{class:'t'},'Log'),btn('Clear',()=>{st.log=[];save();draw()}),E('div',{class:'card'},[E('pre',{},st.log.join('\n')||'Nothing has been started yet.')]));
 }
 draw();
};
BUILD.android=BUILDER;
})();
