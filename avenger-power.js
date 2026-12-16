/* Power & Battery (panel battery icon + popup) and Avenger Boot — the web versions of the desktop's Power singleton / BatteryPopup and avengerboot.
   Battery: the browser's Battery API is used when this device really has a battery; otherwise a demo battery is shown so the feature can be tried.
   "Manually Block Sleep and Screen Locking" uses the Screen Wake Lock API. Power profiles and the charge limit are simulated here;
   the desktop version drives power-profiles-daemon and your avenger-batteryconfig helper (polkit prompt on Apply). */
(()=>{
const E=(t,a,c)=>el(t,a,c),pad=n=>String(n).padStart(2,'0');
const css=`
#pp.pw{width:min(420px,94vw);font-size:12.5px}.pw .sec{display:flex;gap:12px;align-items:flex-start;padding:7px 2px}.pw .sec>svg{flex:none;margin-top:1px;color:var(--accent)}.pw .sec>div{flex:1;min-width:0}
.pw .t{display:flex;justify-content:space-between;gap:8px;font-size:13px}.pw .t span{color:var(--dim);font-size:12px}.pw .s{color:var(--dim);font-size:11px;margin-top:3px}
.pw .seg3{display:flex;gap:6px;margin-top:6px}.pw .seg3 div{flex:1;text-align:center;padding:7px 4px;border-radius:9px;background:rgba(var(--ovc),.08);cursor:pointer;font-size:11.5px}.pw .seg3 div.on{background:var(--accent);color:var(--onacc);font-weight:600}
.pw .sw{width:38px;height:20px;border-radius:10px;background:rgba(var(--ovc),.15);border:1px solid var(--line);position:relative;cursor:pointer;flex:none}.pw .sw::after{content:'';position:absolute;top:1px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--fg);transition:left .12s}.pw .sw.on{background:var(--accent)}.pw .sw.on::after{left:19px;background:var(--onacc)}
.pw hr{border:0;border-top:1px solid var(--line);margin:10px 0 8px}
.pw .win{position:relative;height:18px;border-radius:9px;background:rgba(var(--ovc),.1);border:1px solid var(--line);overflow:hidden;margin:6px 0}.pw .win i{position:absolute;top:0;bottom:0;background:var(--accent);opacity:.25}.pw .win b{position:absolute;top:0;bottom:0;left:0;background:var(--accent);opacity:.85;border-radius:9px}
.pw .mk{position:absolute;top:-2px;width:3px;height:22px;background:var(--fg);border-radius:1px}
.pw .rg{display:flex;align-items:center;gap:8px;margin:4px 0}.pw .rg input{flex:1}.pw .rg span{width:34px;text-align:right}
.pw .pre{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0}.pw .pre div{padding:8px;border-radius:9px;background:rgba(var(--ovc),.08);cursor:pointer;text-align:center;font-size:11.5px}.pw .pre div.on{background:var(--accent);color:var(--onacc);font-weight:600}
.pw .msg{font-size:11px;margin:6px 0}.pw .auth{background:rgba(var(--ovc),.08);border:1px solid var(--line);border-radius:10px;padding:10px;margin:8px 0}.pw .auth input{width:100%;margin:6px 0;background:rgba(0,0,0,.25);border:1px solid var(--line);border-radius:6px;color:var(--fg);padding:5px 8px}
.bt .ctr{display:grid;gap:12px}.bt .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}.bt .cd{background:rgba(var(--ovc),.06);border:1px solid var(--line);border-radius:10px;padding:12px 14px}
.bt .cd small{color:var(--dim);font-size:11.5px;display:block}.bt .cd b{display:block;font-size:20px;font-weight:600;margin:3px 0;font-variant-numeric:tabular-nums}.bt .hd{font-size:40px;color:var(--accent);font-weight:600}
.bt .ph{display:flex;height:18px;gap:2px;margin:10px 0}.bt .ph div{border-radius:3px}.bt .lg{display:flex;flex-wrap:wrap;gap:6px 20px;font-size:12px}.bt .lg i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px}
.bt .ch{display:flex;align-items:flex-end;gap:2px;height:54px;margin:8px 0}.bt .ch div{flex:1;max-width:24px;background:var(--accent);opacity:.6;border-radius:2px}.bt .ch div.cur{opacity:1}
.bt table{width:100%;border-collapse:collapse;font-size:12px;font-variant-numeric:tabular-nums}.bt th{color:var(--dim);font-weight:400;text-align:right;padding:4px 6px}.bt td{padding:4px 6px;text-align:right}.bt th:first-child,.bt td:first-child,.bt th:nth-child(2),.bt td:nth-child(2){text-align:left}
.bt .tabs2{display:flex;gap:4px}.bt .tabs2 div{padding:6px 18px;border-radius:6px;cursor:pointer;color:var(--dim)}.bt .tabs2 div.on{background:rgba(var(--ovc),.1);color:var(--fg);box-shadow:inset 0 -2px var(--accent)}
.bt .sp2{display:flex;gap:12px;font-size:12px;padding:3px 0}.bt .sp2 span{width:140px;color:var(--dim);flex:none}.bt .sp2 div{flex:1;user-select:text;word-break:break-word}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);

/* ---------------- icons ---------------- */
const ico=(d,w=22)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const body='<rect x="2.5" y="7" width="16" height="10" rx="2.2"/><path d="M21 10.5v3"/>';
const fillW=w=>`<rect x="4.4" y="8.9" width="${w}" height="6.2" rx=".9" fill="currentColor" stroke="none"/>`;
const BI={b10:ico(body+fillW(2.2)),b25:ico(body+fillW(4.2)),b50:ico(body+fillW(7.4)),b75:ico(body+fillW(10.6)),b100:ico(body+fillW(12.2)),
  chg:ico(body+fillW(12.2).replace('fill="currentColor"','fill="currentColor" opacity=".35"')+'<path d="M11.6 8.6 8.6 12.4h3.2l-1 3.2 3.2-4.1h-3.1z" fill="currentColor" stroke="none"/>'),
  gauge:ico('<path d="M12 14l4-4"/><path d="M3.3 15a9 9 0 1 1 17.4 0"/>'),lock:ico('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>')};

/* ---------------- battery state ---------------- */
const P=S.pow=Object.assign({profile:'balanced',start:0,end:100,persist:true,inhibit:false},S.pow||{});
const BAT={has:true,real:false,level:49,charging:true,mins:null,health:100,note:'Demo battery — this device has no readable battery, so a sample one is shown.'};
window.AvBAT=BAT;
let wake=null,pend={start:P.start,end:P.end,persist:P.persist},auth=false,msg='',msgErr=false,busy=false;
const status=()=>BAT.charging?'Charging':BAT.level>=100?'Fully charged':(BAT.level>=P.end&&P.end<100&&BAT.plugged!==false&&!BAT.discharging)?'Not charging':'Discharging';
const bimg=f=>`<img src="picons/${f}.svg" width="32" height="32" alt="" draggable="false" style="display:block">`;
const glyph=()=>bimg(BAT.charging?'bat-chg':BAT.level>=88?'bat-100':BAT.level>=63?'bat-75':BAT.level>=38?'bat-50':BAT.level>=15?'bat-25':'bat-10');
const timeLeft=()=>{if(BAT.mins==null||!isFinite(BAT.mins)||BAT.mins<=0)return'';const m=Math.round(BAT.mins);return (m>=60?Math.floor(m/60)+' h ':'')+(m%60)+' min '+(BAT.charging?'until full':'until empty')};
function applyReal(b){const looksReal=!(b.charging&&b.level>=0.999&&(b.chargingTime===0)&&!isFinite(b.dischargingTime));
  if(!looksReal)return false;BAT.real=true;BAT.level=Math.round(b.level*100);BAT.charging=b.charging;BAT.mins=(b.charging?b.chargingTime:b.dischargingTime)/60;BAT.note='';return true}
if(navigator.getBattery){navigator.getBattery().then(b=>{const upd=()=>{applyReal(b);renderPanel();refreshPopup()};if(applyReal(b)){['levelchange','chargingchange','chargingtimechange','dischargingtimechange'].forEach(e=>b.addEventListener(e,upd));renderPanel()}}).catch(()=>{})}
// demo battery: charges up to the stop limit, then drains until it falls below the start limit
setInterval(()=>{if(BAT.real)return;
  if(BAT.charging){if(BAT.level<P.end)BAT.level=Math.min(100,BAT.level+1);if(BAT.level>=P.end){BAT.charging=false;BAT.discharging=P.end<100&&P.start>0}}
  else{ if(BAT.level<=P.start||P.start===0&&BAT.level<P.end&&!BAT.discharging)BAT.charging=BAT.level<P.end; if(BAT.discharging&&BAT.level>0)BAT.level--; if(BAT.discharging&&BAT.level<P.start){BAT.charging=true;BAT.discharging=false} }
  BAT.mins=BAT.charging?(P.end-BAT.level)*1.1:BAT.level*3.2;renderPanel();refreshPopup()},20000);
BAT.mins=(P.end-BAT.level)*1.1;

/* ---------------- panel button ---------------- */
const _renderPanel=renderPanel;
renderPanel=function(){_renderPanel();if(!BAT.has)return;const p=$('#panel'),c=p.querySelector('.clock');if(!c)return;
  const d=E('div',{class:'pb'+($('#pp').dataset.id==='power'&&$('#pp').classList.contains('show')?' act':''),title:'Battery '+BAT.level+'% — '+status(),onclick:e=>{e.stopPropagation();popup('power',d)}},E('span',{html:glyph(),style:'display:flex'}));d.append(E('span',{style:'font-size:12px;font-weight:600;color:var(--fg)'},BAT.level+'%'));p.insertBefore(d,c)};

/* ---------------- popup ---------------- */
const _popup=popup;popup=function(id,anchor){$('#pp').classList.remove('pw');return _popup(id,anchor)};
const refreshPopup=()=>{const pp=$('#pp');if(pp.dataset.id==='power'&&pp.classList.contains('show')&&!pp.__busy)POP.power(pp,true)};
const needsLoop=()=>false;
const dirty=()=>pend.start!==P.start||pend.end!==P.end;
const setPreset=(s,e)=>{pend.end=Math.max(e,20);pend.start=Math.min(s,pend.end-1);draw()};
const draw=()=>{const pp=$('#pp');pp.__busy=0;POP.power(pp,true)};
const apply=()=>{busy=true;msg='';draw();setTimeout(()=>{P.start=pend.start;P.end=pend.end;P.persist=pend.persist;save();busy=false;auth=false;msgErr=false;
  msg='Applied: resume below '+P.start+'%, stop at '+P.end+'%';if(!BAT.real){if(BAT.level>=P.end){BAT.charging=false;BAT.discharging=P.end<100&&P.start>0}else if(!BAT.discharging)BAT.charging=true}renderPanel();draw()},700)};
POP.power=function(pp,re){if(re)pp.innerHTML='';pp.classList.add('pw');
  const row=(icon,main,sub)=>E('div',{class:'sec'},[E('span',{html:icon,style:'display:flex'}),E('div',{},main),sub||'']);
  pp.append(E('h4',{},'Power & Battery'));
  // power profile
  pp.append(row(BI.gauge,[E('div',{class:'t'},['Power Profile',E('span',{},{'power-saver':'Power Save',balanced:'Balanced',performance:'Performance'}[P.profile])]),
    E('div',{class:'seg3'},[['power-saver','Power Save'],['balanced','Balanced'],['performance','Performance']].map(([k,l])=>E('div',{class:P.profile===k?'on':'',onclick:()=>{P.profile=k;save();toast('Power profile: '+l+' (demo)');draw()}},l))),
    E('div',{class:'s'},'Demo only. The desktop version switches power-profiles-daemon; on a device without profiles it shows “Not available”.')]));
  // battery
  const bar=E('div',{class:'bar'},E('i',{style:'width:'+BAT.level+'%'}));
  pp.append(row(glyph(),[E('div',{class:'t'},['Battery',E('span',{},status()+'  '+BAT.level+'%')]),bar,timeLeft()?E('div',{class:'s'},timeLeft()):'']));
  pp.append(E('div',{class:'t',style:'padding:0 2px 4px 34px'},[E('span',{style:'font-size:11px'},'Battery Health:'),E('span',{style:'font-size:11px'},BAT.health+'%')]));
  // block sleep
  const sw=E('div',{class:'sw'+(P.inhibit?' on':''),onclick:async()=>{P.inhibit=!P.inhibit;save();
      try{if(P.inhibit&&navigator.wakeLock)wake=await navigator.wakeLock.request('screen');else if(wake){await wake.release();wake=null}}catch{}
      toast(P.inhibit?'Sleep and screen locking blocked':'Sleep and screen locking allowed');draw()}});
  pp.append(E('div',{class:'sec',style:'align-items:center'},[E('span',{html:BI.lock,style:'display:flex'}),sw,E('div',{style:'cursor:pointer',onclick:()=>sw.click()},'Manually Block Sleep and Screen Locking')]));
  // charge limit
  pp.append(E('hr'),E('div',{class:'t',style:'font-weight:600'},'Charge limit'));
  const a=pend;
  pp.append(E('div',{class:'win'},[E('i',{style:`left:${a.start}%;width:${a.end-a.start}%`}),E('b',{style:`width:${BAT.level}%`}),E('span',{class:'mk',style:`left:calc(${a.start}% - 1px)`}),E('span',{class:'mk',style:`left:calc(${a.end}% - 1px)`})]),
    E('div',{class:'s'},'Charging resumes below '+a.start+'% and stops at '+a.end+'%'));
  const rg=(label,key,min)=>E('div',{},[E('div',{style:'margin-top:8px'},label),E('div',{class:'rg'},[E('input',{type:'range',min,max:key==='start'?99:100,value:a[key],oninput:e=>{const v=+e.target.value;if(key==='start'){a.start=Math.min(v,99);if(a.end<=a.start)a.end=a.start+1}else{a.end=Math.max(v,min);if(a.start>=a.end)a.start=a.end-1}e.target.nextSibling.textContent=a[key]+'%';pp.querySelector('.win i').style.cssText=`left:${a.start}%;width:${a.end-a.start}%`;const mk=pp.querySelectorAll('.mk');mk[0].style.left=`calc(${a.start}% - 1px)`;mk[1].style.left=`calc(${a.end}% - 1px)`},onchange:draw}),E('span',{},a[key]+'%')])]);
  pp.append(rg('Start charging below','start',0),rg('Stop charging at','end',20));
  pp.append(E('div',{class:'s',style:'margin-top:8px'},'PRESETS · resume below → stop at'),E('div',{class:'pre'},[[30,80,'Lifespan 30→80'],[20,90,'Daily 20→90'],[20,100,'Full 20→100'],[0,100,'No limit']].map(([s,e,l])=>E('div',{class:a.start===s&&a.end===e?'on':'',onclick:()=>setPreset(s,e)},l))));
  pp.append(E('label',{style:'display:flex;gap:8px;align-items:center;margin:6px 0;cursor:pointer'},[E('input',{type:'checkbox',checked:a.persist||null,onchange:e=>{a.persist=e.target.checked}}),'Keep after reboot and resume']));
  if(msg)pp.append(E('div',{class:'msg',style:'color:'+(msgErr?'#ff6b6b':'#3ddc97')},msg));
  if(auth){const pw=E('input',{type:'password',placeholder:'Password (demo: anything)'});
    pp.append(E('div',{class:'auth'},[E('b',{},'Authentication is required'),E('div',{class:'s'},'to change the battery charge start/stop thresholds'),pw,E('div',{style:'display:flex;gap:6px'},[E('button',{class:'btn s',onclick:()=>{auth=false;draw()}},'Cancel'),E('button',{class:'btn s',style:'background:var(--accent);color:var(--onacc)',onclick:apply},'Authenticate')])]));setTimeout(()=>pw.focus(),30)}
  pp.append(E('div',{style:'display:flex;gap:6px'},[E('button',{class:'btn s',style:'flex:1;padding:8px',onclick:()=>{pend={start:P.start,end:P.end,persist:P.persist};msg='';draw()}},'Reset'),
    E('button',{class:'btn',style:'flex:2;margin:0;opacity:'+(dirty()&&!busy?1:.45),onclick:()=>{if(dirty()&&!busy){auth=true;msg='';draw()}}},busy?'Applying…':'Apply')]));
  pp.append(E('div',{class:'s',style:'margin-top:8px'},BAT.note||'Real battery read from this device. Charge limit and profiles are simulated in the demo.'))};
pend={start:P.start,end:P.end,persist:P.persist};

/* ======================= Avenger Boot (avengerboot) ======================= */
const reg=(id,name,ic,c1,c2,w,h,fn)=>{const a=A(id,name,ic,c1,c2,id,w,h);APPS.push(a);byId[id]=a;BUILD[id]=(b,win)=>{b.append(fn(win)||'')}};
let seed=42;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const T0=Date.now();
const HIST=(()=>{const out=[];const base=Date.now()-5.2*3600e3;for(let i=0;i<26;i++){const bios=+(6+rnd()*9).toFixed(1),loader=+(1.5+rnd()*2).toFixed(1),kernel=+(1.6+rnd()*.6).toFixed(1),initrd=+(.5+rnd()*.5).toFixed(1),user=+(6+rnd()*5).toFixed(1);
  out.push({bootedAtMs:base-i*(26+rnd()*40)*3600e3,kernel:i<4?'6.17.4-2-cachyos':i<12?'6.17.2-1-cachyos':'6.16.9-1-cachyos',os:'CachyOS Linux',biosSec:bios,firmwareSec:bios,loaderSec:loader,kernelSec:kernel,initrdSec:initrd,userspaceSec:user,totalSec:+(bios+loader+kernel+initrd+user).toFixed(1),isCurrent:i===0,bootId:'b'+i})}return out})();
window.BOOT_CUR=HIST[0];   // the notification at sign-in reads this
const SPECS=[{title:'Processor',rows:[['Name','AMD Ryzen Z2 Go'],['Architecture','x86_64'],['Cores / threads','4 / 8'],['Max frequency','4.30 GHz']]},
 {title:'Graphics',rows:[['GPU','AMD Radeon Graphics (RDNA 3.5, 12 CU)'],['Driver','amdgpu / Mesa 25.2']]},
 {title:'Memory',rows:[['Installed','16.0 GB LPDDR5X-6400'],['In use','5.8 GB']]},{title:'Storage',rows:[['Drive','NVMe SSD 512 GB'],['Root filesystem','btrfs · 196 GB used of 243 GB']]},
 {title:'Motherboard and BIOS',rows:[['Product','Lenovo Legion Go S (83L3)'],['BIOS','N3CN29WW'],['BIOS date','10/21/2025']]},{title:'Software',rows:[['Operating system','CachyOS Linux'],['Kernel','Linux 6.17.4-2-cachyos'],['Desktop','Avenger Desktop (Hyprland)'],['Session','Wayland']]}];
reg('boot','Avenger Boot','⏱','#00ffff','#0b5a8f',920,820,()=>{
  let page=0;const w=E('div',{class:'su bt',style:'overflow:auto;height:100%'}),tipEl=E('div',{style:'color:var(--dim);font-size:12px;padding:6px 2px'},'Sample boot history. On the desktop, avenger-bootd records every real boot.');
  const cur=HIST[0],sec=v=>v==null||v<0?'—':v.toFixed(1)+' s',when=ms=>{const d=new Date(ms);return pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'+d.getFullYear()+'  '+pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds())};
  const PH=[['Firmware','firmwareSec'],['Boot loader','loaderSec'],['Kernel','kernelSec'],['Initrd','initrdSec'],['Userspace','userspaceSec']],COL=['#3987e5','#d95926','#199e70','#c98500','#9085e9'];
  const dur=s=>Math.floor(s/86400)+':'+pad(Math.floor(s/3600)%24)+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60);
  const card=(t,v,d)=>E('div',{class:'cd'},[E('small',{},t),E('b',{},v),E('small',{},d||'')]);
  const draw=()=>{w.innerHTML='';const up=Math.floor((Date.now()-cur.bootedAtMs)/1000);
    const top=E('div',{style:'display:flex;align-items:center;gap:10px;margin-bottom:12px'},[E('b',{style:'font-size:22px'},'Avenger Boot'),E('span',{style:'color:var(--dim);font-size:12px'},'v1.0  ·  26.11-2026'),E('span',{style:'flex:1'}),
      E('div',{class:'tabs2'},['Boot','System'].map((n,i)=>E('div',{class:page===i?'on':'',onclick:()=>{page=i;draw()}},n))),E('button',{class:'btn s',onclick:draw},'Refresh')]);
    w.append(top);
    if(page===1){SPECS.forEach(s=>w.append(E('div',{class:'cd',style:'margin-bottom:12px'},[E('b',{style:'font-size:14px;margin-bottom:6px'},s.title),...s.rows.map(r=>E('div',{class:'sp2'},[E('span',{},r[0]),E('div',{},r[1])]))])));w.append(tipEl);return}
    const sum=PH.reduce((a,p)=>a+cur[p[1]],0),mx=Math.max(...HIST.map(h=>h.biosSec),.1);
    w.append(E('div',{class:'ctr'},[
      E('div',{class:'cards'},[card('Operating system',cur.os,'x86_64'),card('Kernel','Linux '+cur.kernel,'Running kernel release')]),
      E('div',{class:'cd',style:'display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap'},[E('div',{},[E('small',{style:'font-size:14px'},'Last BIOS time'),E('div',{class:'hd'},cur.biosSec.toFixed(1)+' seconds')]),E('small',{style:'text-align:right'},'Source: ACPI firmware table (FPDT)')]),
      E('div',{class:'cards'},[card('Up time',dur(up),'days:hours:minutes:seconds'),card('Total boot time',sec(cur.totalSec),'Firmware to startup finished'),card('Booted',new Date(cur.bootedAtMs).toLocaleTimeString([],{hour12:false}),new Date(cur.bootedAtMs).toLocaleDateString([],{weekday:'long',day:'2-digit',month:'2-digit',year:'numeric'}))]),
      E('div',{class:'cd'},[E('b',{style:'font-size:14px'},'Boot breakdown'),E('div',{class:'ph'},PH.map((p,i)=>E('div',{style:`width:${cur[p[1]]/sum*100}%;background:${COL[i]};min-width:3px`,onmouseenter:()=>tipEl.textContent=p[0]+': '+sec(cur[p[1]]),onmouseleave:()=>tipEl.textContent=''}))),
        E('div',{class:'lg'},PH.map((p,i)=>E('span',{},[E('i',{style:'background:'+COL[i]}),p[0]+'  ',E('b',{style:'font-size:12px;display:inline;font-weight:600'},sec(cur[p[1]]))])))]),
      E('div',{class:'cd'},[E('div',{style:'display:flex;justify-content:space-between'},[E('b',{style:'font-size:14px'},'History  ·  BIOS time per boot'),E('small',{style:'display:inline'},HIST.length+' boots recorded')]),
        E('div',{class:'ch'},HIST.slice(0,30).slice().reverse().map(h=>E('div',{class:h.isCurrent?'cur':'',style:`height:${Math.max(2,h.biosSec/mx*100)}%`,onmouseenter:()=>tipEl.textContent=when(h.bootedAtMs)+'   ·   BIOS time: '+sec(h.biosSec),onmouseleave:()=>tipEl.textContent=''}))),
        E('table',{},[E('thead',{},E('tr',{},['Booted','Kernel','BIOS time','Loader','System','Total'].map(h=>E('th',{},h)))),E('tbody',{},HIST.map(h=>E('tr',{style:h.isCurrent?'font-weight:700':''},[when(h.bootedAtMs)+(h.isCurrent?'  (current)':''),h.kernel,sec(h.biosSec),sec(h.loaderSec),sec(h.kernelSec+h.initrdSec+h.userspaceSec),sec(h.totalSec)].map(c=>E('td',{},c)))))])]),tipEl]))};
  draw();const iv=setInterval(()=>{if(!w.isConnected)return clearInterval(iv);if(page===0){const f=w.querySelectorAll('.cards')[1];if(f){const b=f.querySelector('b');if(b)b.textContent=dur(Math.floor((Date.now()-cur.bootedAtMs)/1000))}}},1000);return w});
renderPanel();
})();
