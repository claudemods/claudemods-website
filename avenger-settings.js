/* Avenger Settings (demo) — photo tiles, same map + controls as the native app (settings.json) */
(()=>{
const css=`
.cs{height:100%;display:flex;flex-direction:column;background:#07131d;color:#e4f1f8;font-size:13px}
.cs .nv{height:50px;flex:none;background:#0a1c2b;display:flex;align-items:center;gap:8px;padding:0 12px;border-bottom:1px solid #123349}
.cs .rb{width:34px;height:34px;border-radius:50%;background:#16354b;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#fff;font-size:16px;flex:none}
.cs .rb:hover{background:#1f7aa8}.cs .rb.off{opacity:.4;pointer-events:none}
.cs .bc{color:#8fb0c4;font-size:14px;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cs .sb{width:260px;height:34px;border-radius:17px;background:#06141f;border:1px solid #2a4a63;color:#e4f1f8;padding:0 14px;font:inherit;outline:none}.cs .sb:focus{border-color:#00ffff}
.cs .ct{flex:1;overflow:auto;padding:16px}
.cs .gr{display:grid;gap:12px}
.cs .tile{position:relative;border-radius:10px;overflow:hidden;cursor:pointer;background:#10202e;border:1px solid #2a4a63;aspect-ratio:1/.6}
.cs .tile.m{aspect-ratio:1/.56}.cs .tile:hover{border:2px solid #00ffff}
.cs .tile .ph{position:absolute;inset:0;background-repeat:no-repeat;transition:transform .18s}.cs .tile:hover .ph{transform:scale(1.06)}
.cs .tile .sc{position:absolute;inset:0;background:linear-gradient(#0a223699,#0a223699),linear-gradient(#0000 30%,#050e18e6);background-blend-mode:normal}.cs .tile .gl{position:absolute;left:50%;top:12%;height:50%;max-height:84px;transform:translateX(-50%);opacity:.95;transition:transform .18s}.cs .tile:hover .gl{transform:translateX(-50%) scale(1.1)}.cs .pg .tile .gl{top:8%;height:55%}
.cs .tile .tx{position:absolute;left:12px;right:12px;bottom:10px}
.cs .tile b{display:block;font-size:16px;color:#fff;text-shadow:0 1px 3px #0008;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cs .tile span.c{display:block;font-size:11px;color:#d4e4ee;line-height:1.25;max-height:28px;overflow:hidden}
.cs .tile i{position:absolute;top:8px;right:8px;font-style:normal;font-size:10px;font-weight:700;color:#fff;background:#1f7aa8;border-radius:10px;padding:3px 8px}
.cs .tile i.planned{background:#c07a1a}.cs .tile i.na{background:#6b7783}
.cs .sh2{color:#00ffff;font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;margin:14px 0 8px}
.cs .pg{max-width:860px;margin:0 auto}.cs .pg .tile{cursor:default;aspect-ratio:auto;height:120px;margin-bottom:10px}.cs .pg .tile:hover{border:1px solid #2a4a63}
.cs .note{color:#e8b866;font-size:12px;margin:0 0 8px}.cs .src{color:#5f8196;font-size:11px;margin-top:14px}
.cs .rw{display:flex;align-items:center;gap:12px;background:#0c2438;border-radius:8px;padding:9px 14px;margin-bottom:4px;min-height:46px}
.cs .rw .l{flex:1}.cs .rw .l b{display:block;font-weight:400;font-size:14px}.cs .rw .l small{color:#8fb0c4;font-size:11px}
.cs .rw .k{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;max-width:420px}
.cs .chip{padding:5px 11px;border-radius:13px;background:#1b3a52;border:1px solid #3a5a72;font-size:11px;cursor:pointer;color:#fff}.cs .chip.on{background:#1f9bd8;border-color:#7fd8ff}
.cs .sw{width:46px;height:24px;border-radius:12px;background:#31495c;border:1px solid #4d6b80;position:relative;cursor:pointer;flex:none}
.cs .sw:after{content:"";position:absolute;top:2px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:left .12s}.cs .sw.on{background:#1f9bd8;border-color:#7fd8ff}.cs .sw.on:after{left:25px}
.cs input[type=range]{width:230px;accent-color:#1f9bd8}.cs .val{min-width:44px;text-align:right;color:#cfe6f2;font-size:12px}
.cs .btn{padding:6px 18px;border-radius:14px;background:#1f7aa8;color:#fff;font-weight:700;font-size:12px;cursor:pointer;border:0}.cs .btn:hover{background:#2aa8e6}
.cs .tx2{background:#06141f;border:1px solid #3a5a72;border-radius:6px;color:#e4f1f8;padding:6px 8px;font:inherit;width:230px;outline:none}
@media(max-width:600px){.cs .tx2{width:100%;min-width:0;box-sizing:border-box}.cs .tx2+*{min-width:0}}
.cs .tr{display:flex;gap:12px;padding:6px 12px;border-radius:5px;font-size:12px}.cs .tr:nth-child(odd){background:#0c2438}.cs .tr b{color:#00ffff;width:140px;flex:none}.cs .tr em{font-style:normal;color:#e4f1f8;flex:1}
.cs .wgd{display:flex;flex-wrap:wrap;gap:10px}.cs .wgd .wt2{width:190px;height:107px;border-radius:8px;overflow:hidden;position:relative;cursor:pointer;border:1px solid #3a5a72}.cs .wgd .wt2.on{border:3px solid #00ffff}.cs .wgd .wt2 img{width:100%;height:100%;object-fit:cover}.cs .wgd .wt2 b{position:absolute;left:6px;bottom:4px;font-size:11px;color:#fff;text-shadow:0 1px 3px #000}
.cs .scs{width:190px;height:70px;border-radius:10px;position:relative;cursor:pointer;border:1px solid #3a5a72}.cs .scs.on{border:3px solid #00ffff}.cs .scs b{position:absolute;left:8px;bottom:6px;color:#fff;text-shadow:0 1px 3px #000a}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);

const MAPPED={ // demo keys that drive the live desktop
 'sys:volume':['vol',v=>{renderPanel()}],'sys:mute':['mute',()=>renderPanel()],'sys:brightness':['bright',()=>applyVars&&applyVars()],'sys:dnd':['dnd'],'sys:wifi':['wifi',()=>renderPanel()],
 'sys:nightlight':['night',()=>applyVars&&applyVars()],'sys:gamemode':['game'],'ui:buildinfo':['wm',()=>window.applyBrand&&applyBrand()],
 'hypr:general:gaps_in':['gap',()=>{applyVars();layout()}],'hypr:general:border_size':['bw',()=>applyVars()],'hypr:decoration:rounding':['radius',()=>applyVars()],
 'hypr:decoration:blur:size':['blur',()=>applyVars()],'hypr:general:layout':['layout',()=>layout()]};
const cfg=()=>(S.cfg=S.cfg||{});
const rd=k=>{const m=MAPPED[k];if(m&&S[m[0]]!==undefined)return S[m[0]];const c=cfg();if(k in c)return c[k];if(k in SETDEF)return SETDEF[k];if(k==='sys:animspeed')return 4;if(k==='sys:nightlight_temp')return 4000;if(k==='sys:sink')return 'Speakers';return ''};
const wr=(k,v)=>{const m=MAPPED[k];if(m){S[m[0]]=v;save();m[1]&&m[1](v)}else{cfg()[k]=v;save()}};
const catBy=id=>SETMAP.categories.find(c=>c.id===id);
const CROP=[[0,0],[.5,.45],[.25,.22],[0,.45],[.5,0],[.25,.45]];
const PAL={io:['#2563a8','#0c1f3d'],devices:['#1f7a8c','#0a2230'],network:['#2a7fd4','#0a1f44'],appearance:['#8a3fb5','#1d1040'],apps:['#2c8a5a','#0b2a24'],workspace:['#1d8f9c','#0b2a3a'],personal:['#b5543f','#2e1228'],security:['#3f6ab5','#101b3a'],time:['#b58a2c','#2a1f0c'],gaming:['#c0304e','#26081a'],system:['#5b6b82','#141c2a']};
function tile(photo,title,cap,badge,count,crop,cls,click,glyph){
  const [cx]=crop||[0,0],c=PAL[photo]||PAL.io;
  const t=el('div',{class:'tile '+(cls||''),onclick:click},[el('div',{class:'ph',style:`background:radial-gradient(circle at ${35+cx*60}% -10%,#ffffff26 0,#ffffff00 45%),radial-gradient(circle at 5% 100%,#ffffff1c 0,#ffffff00 40%),linear-gradient(${cx>.2?'90deg':'180deg'},${c[0]},${c[1]})`}),el('div',{class:'sc'}),glyph?el('img',{class:'gl',src:`glyphs/${glyph}.svg`}):'',el('div',{class:'tx'},[el('b',{},title),el('span',{class:'c'},cap||'')])]);
  if(badge)t.append(el('i',{class:badge},badge==='partial'?'partial':badge==='planned'?'planned':'Hyprland: n/a'));
  else if(count)t.append(el('i',{},count+' pages'));
  return t;
}
window.csKit={};
function row(l,d,ctl){return el('div',{class:'rw'},[el('div',{class:'l'},[el('b',{},l),d?el('small',{},d):''].filter(Boolean)),el('div',{class:'k'},[ctl].flat())])}
function ctlOf(c,redraw){
  switch(c.t){
  case 'sec':return el('div',{class:'sh2'},c.l);
  case 'toggle':{const sw=el('span',{class:'sw'+(rd(c.k)==1||rd(c.k)===true?' on':''),onclick:()=>{const n=!(rd(c.k)==1||rd(c.k)===true);wr(c.k,n);sw.classList.toggle('on',n)}});return row(c.l,c.d,sw)}
  case 'slider':{const val=el('span',{class:'val'},''),sh=()=>val.textContent=(Math.round(+rd(c.k)*100)/100)+(c.unit||'');
    const r=el('input',{type:'range',min:c.min,max:c.max,step:c.step||1,value:rd(c.k),oninput:e=>{wr(c.k,+e.target.value);sh()}});sh();return row(c.l,c.d,[r,val])}
  case 'choice':{const opts=c.o||[['Speakers','Speakers'],['HDMI','HDMI / DisplayPort'],['Headphones','Headphones']];
    const ch=opts.map(o=>el('span',{class:'chip'+(String(rd(c.k))===String(o[0])?' on':''),onclick:e=>{wr(c.k,o[0]);ch.forEach(x=>x.classList.remove('on'));e.target.classList.add('on')}},o[1]));return row(c.l,c.d,ch)}
  case 'text':return row(c.l,c.d,el('input',{class:'tx2',value:rd(c.k)||'',onchange:e=>wr(c.k,e.target.value)}));
  case 'action':return row(c.l,c.d,el('button',{class:'btn',onclick:()=>{const m=(c.cmd||'');if(/avenger-terminal/.test(m))openApp('term');else toast('Runs on the real desktop: '+m.slice(0,70))}},c.b||'Open'));
  case 'info':return row(c.l,c.d,el('span',{class:'val',style:'max-width:300px;text-align:right'},c.v||(c.k?'(live value on the real desktop)':'—')));
  case 'mime':{const A={'x-scheme-handler/https':['Avenger Browser','Firefox','Chromium'],'inode/directory':['Avenger Files','Thunar'],'text/plain':['Avenger Editor','Vim','Nano'],'video/mp4':['mpv','VLC'],'audio/mpeg':['mpv','Lollypop'],'image/png':['Image Viewer','Feh'],'application/pdf':['Zathura','Firefox'],'x-scheme-handler/mailto':['Thunderbird','Avenger Mail'],'x-scheme-handler/tel':['Dialer']}[c.mime]||['Default'];
    const key='mime:'+c.mime,cur=cfg()[key]||A[0];const ch=A.map(a=>el('span',{class:'chip'+(a===cur?' on':''),onclick:e=>{cfg()[key]=a;save();ch.forEach(x=>x.classList.remove('on'));e.target.classList.add('on')}},a));return row(c.l,c.mime,ch)}
  case 'scheme':return el('div',{class:'wgd'},SCHEMES.map(sc=>el('div',{class:'scs'+(S.scheme===sc.id?' on':''),style:`background:linear-gradient(90deg,rgb(${sc.bg}),rgb(${twoTone(sc)}))`,onclick:()=>{applyScheme(sc.id);redraw()}},[el('b',{},sc.name)])));
  case 'pointer':return window.pointerSettings?pointerSettings(redraw):el('div');
  case 'wall':return el('div',{},[el('div',{class:'wgd'},walls().map(w=>el('div',{class:'wt2'+(S.wall===w.id?' on':''),onclick:()=>{setWall(w.id);redraw()}},[el('img',{src:`wallpapers/thumb-${w.id}.jpg`}),el('b',{},w.name),wallDel(w,redraw)]))),wallRestore(redraw)]);
  case 'presets':{const P={'Balanced':{gap:10,radius:12,bw:2,blur:18},'Max performance':{gap:2,radius:0,bw:1,blur:0},'Max beauty':{gap:16,radius:18,bw:2,blur:28}};
    return el('div',{class:'wgd'},Object.keys(P).map(n=>el('button',{class:'btn',style:'width:190px;height:56px;font-size:14px;border-radius:10px',onclick:()=>{Object.assign(S,P[n]);save();applyVars();layout();toast('Preset: '+n)}},n)))}
  case 'monitors':{const cur=cfg()['mon:mode']||'1920x1200@120Hz',sc=cfg()['mon:scale']||1.5;
    const mk=(arr,key,cur2)=>{const ch=arr.map(a=>el('span',{class:'chip'+(String(a)===String(cur2)?' on':''),onclick:e=>{cfg()[key]=a;save();ch.forEach(x=>x.classList.remove('on'));e.target.classList.add('on')}},typeof a==='number'&&key==='mon:scale'?a+'×':a));return ch};
    return el('div',{class:'rw',style:'display:block'},[el('b',{},'eDP-1 — Built-in display (demo)'),el('div',{class:'sh2'},'Resolution / refresh'),el('div',{class:'k',style:'justify-content:flex-start;max-width:none'},mk(['1920x1200@120Hz','1920x1200@60Hz','1600x1000@120Hz','1280x800@60Hz'],'mon:mode',cur)),el('div',{class:'sh2'},'Scale'),el('div',{class:'k',style:'justify-content:flex-start'},mk([1,1.25,1.5,1.75,2],'mon:scale',sc)),el('div',{class:'sh2'},'HDR (experimental)'),el('div',{class:'k',style:'justify-content:flex-start'},mk(['Off','On'],'mon:hdr',cfg()['mon:hdr']||'Off')),el('div',{style:'color:var(--dim);font-size:12px;margin-top:4px'},'Needs an HDR display and Hyprland 0.49 or newer on the real desktop (10-bit colour and HDR mode). A browser cannot switch your monitor to HDR, so here the choice is only remembered.')])}
  case 'binds':return el('div',{},[['Alt','Space','Application launcher'],['Alt','Enter','New terminal'],['Alt','Q','Close window'],['Alt','T','Toggle tiling'],['Alt','F','Toggle floating'],['Alt','M','Maximize'],['Alt + Shift','Q','Exit session'],['Alt','I','Avenger Settings']].map(r=>el('div',{class:'tr'},[el('b',{},r[0]),el('em',{style:'flex:none;width:110px;color:#fff;font-weight:700'},r[1]),el('em',{},r[2])])));
  case 'rules':{const L=cfg().rules=cfg().rules||[];const box=el('div',{});const d=()=>{box.innerHTML='';L.forEach((r,i)=>box.append(el('div',{class:'tr'},[el('em',{style:'font-family:monospace'},r),el('span',{style:'color:#e0705f;cursor:pointer',onclick:()=>{L.splice(i,1);save();d()}},'✕')])));
      const inp=el('input',{class:'tx2',style:'width:100%',placeholder:'windowrule = float, class:^(pavucontrol)$  — press Enter to add',onkeydown:e=>{if(e.key==='Enter'&&inp.value.trim()){L.push(inp.value.trim());save();d()}}});box.append(inp)};d();return box}
  case 'page':return window.csPage?window.csPage(c.f,{el,row,cfg,save}):el('div',{},'Page not loaded');
  case 'sounds':{const c=soundCfg(),box=el('div',{});
    const tg=(l,d,k)=>{const sw=el('span',{class:'sw'+(c[k]?' on':''),onclick:()=>{c[k]=!c[k];save();sw.classList.toggle('on',c[k])}});return row(l,d,sw)};
    box.append(tg('Play event sounds','Master switch for every sound below','enabled'),tg('Click sounds','Off by default. Plays a sound when you click','clicks'));
    const val=el('span',{class:'val'},c.volume+'%');box.append(row('Volume','',[el('input',{type:'range',min:0,max:100,value:c.volume,oninput:e=>{c.volume=+e.target.value;val.textContent=c.volume+'%';save()},onchange:()=>Sounds.play('notify',true)}),val]));
    box.append(el('div',{class:'sh2'},'Sound for each event'));
    SOUND_EVENTS.forEach(e=>{const id=e[0],ctl=[];const nm=el('span',{class:'val',style:'min-width:150px;text-align:center'},'');
      const upd=()=>{const o=Sounds.options(id),cur=Sounds.current(id),f=o.find(x=>x[0]===cur);nm.textContent=f?f[1]:cur};
      const step=d=>()=>{const o=Sounds.options(id),i=Math.max(0,o.findIndex(x=>x[0]===Sounds.current(id))),n=o[(i+d+o.length)%o.length][0];c.file[id]=n;save();upd();Sounds.play(id,true)};
      const sw=el('span',{class:'sw'+(c.on[id]!==false?' on':''),onclick:()=>{c.on[id]=c.on[id]===false;save();sw.classList.toggle('on',c.on[id]!==false)}});
      upd();box.append(row(e[1],id==='click'?'Only plays when Click sounds is on':'',[el('span',{class:'chip',onclick:step(-1)},'‹'),nm,el('span',{class:'chip',onclick:step(1)},'›'),el('span',{class:'chip on',onclick:()=>Sounds.play(id,true)},'▶'),sw]))});
    box.append(el('div',{class:'sh2'},'Your own sounds'));
    const fi=el('input',{type:'file',accept:'audio/*',multiple:true,style:'display:none',onchange:e=>{[...e.target.files].forEach(f=>Sounds.addCustom(f));toast('Added '+e.target.files.length+' sound(s) — pick them with ‹ ›');redraw()}});
    box.append(row('Add sound files','Real desktop: drop .ogg/.wav/.mp3 into ~/.local/share/avenger-desktop/sounds (demo keeps them for this session)',[fi,el('button',{class:'btn',onclick:()=>fi.click()},'Add…')]));
    return box}
  case 'hwreport':return window.hwReport?hwReport():el('div',{},'');
  case 'sysinfo':return el('div',{},[['OS','Avenger Desktop (CachyOS base)'],['Version',BRAND.version+' ('+BRAND.channel+' build '+BRAND.build+')'],['DE','Avenger Desktop'],['WM','Hyprland'],['Shell','fish'],['Terminal','Avenger Terminal'],['Display','Wayland + XWayland'],['Theme',scheme().name],['Toolkit','Qt Quick / QML, C++26'],['Note','Real values are read live on the desktop (avenger-fetch)']].map(r=>el('div',{class:'tr'},[el('b',{},r[0]),el('em',{},r[1])])));
  case 'autostart':{/* the shell and the network applet are system components that the session starts itself; they are not user startup apps, so they are never listed (also removed from lists saved by older versions) */const SYS=/(^|\/)(avenger-shell|avenger-desktop|nm-applet|network-manager-applet)(\s|$)/;const L=cfg().autostart=(cfg().autostart||[]).filter(r=>!SYS.test(r.e));const box=el('div',{});const d=()=>{box.innerHTML='';L.forEach((r,i)=>{const sw=el('span',{class:'sw'+(r.on?' on':''),onclick:()=>{r.on=!r.on;save();sw.classList.toggle('on',r.on)}});box.append(el('div',{class:'rw'},[el('div',{class:'l'},[el('b',{},r.n),el('small',{},r.e)]),sw,el('span',{style:'color:#e0705f;cursor:pointer',onclick:()=>{L.splice(i,1);save();d()}},'✕')]))});
      const n=el('input',{class:'tx2',placeholder:'Name',style:'width:150px'}),e=el('input',{class:'tx2',placeholder:'Command',style:'width:300px'});box.append(el('div',{style:'display:flex;gap:6px;margin-top:6px'},[n,e,el('button',{class:'btn',onclick:()=>{if(n.value&&e.value){L.push({n:n.value,e:e.value,on:true});save();d()}}},'Add')]))};d();return box}
  case 'services':{const L=cfg().svc=cfg().svc||[{u:'pipewire.service',d:'PipeWire Multimedia Service',on:true},{u:'wireplumber.service',d:'Multimedia Service Session Manager',on:true},{u:'pipewire-pulse.service',d:'PipeWire PulseAudio',on:true},{u:'xdg-desktop-portal.service',d:'Portal service',on:true},{u:'gamemoded.service',d:'Feral GameMode daemon',on:false}];
    const box=el('div',{});const d=()=>{box.innerHTML='';L.forEach(r=>box.append(el('div',{class:'rw'},[el('span',{style:`width:10px;height:10px;border-radius:50%;background:${r.on?'#2ee07a':'#6b7783'}`}),el('div',{class:'l'},[el('b',{style:'font-size:12px'},r.u),el('small',{},r.d)]),el('span',{class:'chip',onclick:()=>{r.on=!r.on;save();d()}},r.on?'stop':'start')])))};d();return box}
  }
  return el('div',{});
}
BUILD.set=(b)=>{
  const root=el('div',{class:'cs'}),nv=el('div',{class:'nv'}),ct=el('div',{class:'ct'});
  let st={v:'home',cat:null,mod:null},stack=[];
  const bk=el('div',{class:'rb off',html:'‹',onclick:()=>back()}),hm=el('div',{class:'rb',html:'⌂',onclick:()=>home()}),bc=el('div',{class:'bc'}),sb=el('input',{class:'sb',placeholder:'Search all settings',oninput:()=>{if(sb.value){if(st.v!=='search')stack.push({...st});st={v:'search',q:sb.value}}else if(st.v==='search')back();else return;draw()}});
  nv.append(bk,hm,bc,sb);root.append(nv,ct);b.append(root);
  const go=(s)=>{stack.push({...st});st=s;draw()};
  const back=()=>{if(!stack.length)return;st=stack.pop();if(st.v!=='search')sb.value='';draw()};
  const home=()=>{stack=[];st={v:'home'};sb.value='';draw()};
  const mods=f=>SETMAP.modules.filter(f);
  const cols=()=>{const w=ct.clientWidth;return w>900?4:w>650?3:2};
  function draw(){
    bk.classList.toggle('off',!stack.length);ct.innerHTML='';
    const crumbs=['Settings'];if(st.cat)crumbs.push(st.cat.name);if(st.v==='page')crumbs.push(st.mod.name);bc.textContent=st.v==='search'?'Search results':crumbs.join('   ›   ');
    const redraw=()=>{const y=ct.scrollTop;draw();ct.scrollTop=y};
    if(st.v==='home'){const g=el('div',{class:'gr',style:`grid-template-columns:repeat(${cols()},1fr)`});SETMAP.categories.forEach(c=>g.append(tile(c.photo,c.name,c.subs.map(s=>s.name).slice(0,3).join(' · '),'',mods(m=>m.cat===c.id).length,null,'',()=>go({v:'cat',cat:c}),c.icon)));ct.append(g)}
    else if(st.v==='cat'){st.cat.subs.forEach(s=>{const L=mods(m=>m.cat===st.cat.id&&m.sub===s.id);if(!L.length)return;ct.append(el('div',{class:'sh2'},s.name));
        const g=el('div',{class:'gr',style:`grid-template-columns:repeat(${cols()},1fr)`});L.forEach((m,i)=>g.append(tile(st.cat.photo,m.name,m.desc,m.status==='ready'?'':m.status,0,CROP[(i+m.name.length)%6],'m',()=>go({v:'page',cat:st.cat,mod:m}),m.icon)));ct.append(g)})}
    else if(st.v==='search'){const q=st.q.toLowerCase(),g=el('div',{class:'gr',style:`grid-template-columns:repeat(${cols()},1fr)`});mods(m=>(m.name+' '+m.desc+' '+(m.sub||'')).toLowerCase().includes(q)).forEach((m,i)=>g.append(tile(catBy(m.cat).photo,m.name,m.desc,m.status==='ready'?'':m.status,0,CROP[i%6],'m',()=>go({v:'page',cat:catBy(m.cat),mod:m}),m.icon)));ct.append(g)}
    else{const m=st.mod,pg=el('div',{class:'pg'});
      const hd=tile(st.cat.photo,m.name,m.desc,m.status==='ready'?'':m.status,0,[0,.25],'',null,m.icon);pg.append(hd);
      if(m.note)pg.append(el('div',{class:'note'},m.note));
      m.controls.forEach(c=>pg.append(ctlOf(c,redraw)));
      ct.append(pg)}
  }
  draw();
  const ro=new ResizeObserver(()=>{if(st.v==='home'||st.v==='cat'||st.v==='search')draw()});ro.observe(ct);
  window.csOpen=id=>{const c=catBy(id);if(c)go({v:'cat',cat:c});else{const m=SETMAP.modules.find(x=>x.id===id);if(m)go({v:'page',cat:catBy(m.cat),mod:m})}};
};
})();
