/* Avenger Login (demo) — the sign-in screen, Bluetooth and the Login Screen / Boot Splash pages of Settings.
   Same screens and options as the native app: lock screen with clock, round account picture, password, Sign-in options (method + Wayland / X11 session),
   account list, Wi-Fi / Accessibility / Power at the bottom right, blur / dim / themes / animations / splash. The password in the demo is "claude". */
(()=>{
const E=(t,a={},c=[])=>{const e=document.createElement(t);for(const k in a){if(a[k]==null)continue;if(k==='html')e.innerHTML=a[k];else if(k.startsWith('on'))e[k]=a[k];else e.setAttribute(k,a[k])}[].concat(c).forEach(x=>e.append(x&&x.nodeType?x:document.createTextNode(x==null?'':x)));return e};
const G={wifi:'<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.7 16a5 5 0 0 1 6.6 0"/><circle cx="12" cy="19.3" r="1" fill="currentColor"/>',
 nowifi:'<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.7 16a5 5 0 0 1 6.6 0"/><path d="M3 3l18 18"/>',
 power:'<path d="M12 3v9"/><path d="M18.4 6.6a9 9 0 1 1-12.8 0"/>',access:'<circle cx="12" cy="12" r="10"/><path d="M7.2 10.2c3.2 1 6.4 1 9.6 0"/><path d="M12 11.3v3.2"/><path d="m12 14.5-2.3 4"/><path d="m12 14.5 2.3 4"/><circle cx="12" cy="7.3" r="1" fill="currentColor"/>',
 key:'<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.8-9.8M16 7l3 3"/>',finger:'<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
 face:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
 eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',arrow:'<path d="M5 12h14M12 5l7 7-7 7"/>',kbd:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M7 15h10"/>',
 moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',restart:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',text:'<path d="m3 17 4-10 4 10M4.5 13h5M14 17l3-7 3 7M15 15h4"/>',contrast:'<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12z" fill="currentColor"/>',
 up:'<path d="m18 15-6-6-6 6"/>',lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',bt:'<path d="m7 7 10 10-5 5V2l5 5L7 17"/>',motion:'<path d="m12 3-1.9 5.8L4 10l5.2 3.6L7.5 20 12 16.3l4.5 3.7-1.7-6.4L20 10l-6.1-1.2z"/>',check:'<path d="M20 6 9 17l-5-5"/>'};
const svg=(n,sz=20,col='currentColor')=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${G[n]}</svg>`;
const cfg=()=>(S.cfg=S.cfg||{});
const LD={theme:'claude',blur:0,dim:10,clock24:true,showDate:true,fingerprint:false,faceLogin:false,sounds:true,soundFile:'login-chime',defaultSession:'',autoLoginUser:'',rememberUser:true,showUserList:true,showPasswordReveal:true,animation:'theme',splash:'avenger'};
const L=()=>{const c=cfg();c.login=Object.assign({},LD,c.login||{});return c.login};
const ANIM_OF={claude:'breeze',apex:'apex',spitfire:'spitfire'};
const THEMES=[{id:'claude',name:'Avenger',author:'Avenger Desktop',img:'wallpapers/login/sunset.jpg',accent:'#00ffff',text:'#fff',field:'rgba(6,10,32,.65)',ftext:'#00ffff',border:'#00ffff',desc:'The default sign-in screen: sunset beach background, round account picture, PIN or password.'},
 {id:'apex',name:'Apex Login',author:'claudemods',img:'wallpapers/login/apex.svg',accent:'#00ffff',text:'#00ffff',field:'rgba(0,86,143,.55)',ftext:'#00ffff',border:'#00ffff',desc:'Cyan on deep blue, from the ApexLogin2 theme.'},
 {id:'spitfire',name:'SpitFire Login',author:'claudemods',img:'wallpapers/login/spitfire.jpg',accent:'#00568f',text:'#fff',field:'rgba(0,0,0,.4)',ftext:'#fff',border:'#fff',desc:'Photo background, from the SpitFireLogin theme.'}];
const USERS=[{name:'avenger',real:'Avenger'}];
const SESS=[{id:'claude-desktop',name:'Avenger Desktop',type:'wayland'},{id:'claude-desktop-x11',name:'Avenger Desktop',type:'x11'}];
const NETS=[['Home-5G',90,1],['Claude-Lab',70,1],['CoffeeShop',45,0],['Neighbour_2.4',20,1]];

const css=`
.lg{position:fixed;inset:0;z-index:99990;overflow:hidden;font-family:'Segoe UI',Inter,system-ui,sans-serif;color:#fff;user-select:none}
.lg .bgp{position:absolute;inset:-40px;background-size:cover;background-position:center;transition:filter .45s}
.lg .dim{position:absolute;inset:0;background:#000;transition:opacity .45s}
.lg .ui{position:absolute;inset:0;transition:opacity .5s,transform .5s}
.lg .ui.out{opacity:0}.lg.fade .ui.in0{opacity:0}.lg.zoom .ui.in0{opacity:0;transform:scale(.88)}.lg.slide .ui.in0{opacity:0;transform:translateY(8%)}
.lg.zoom .ui.out{transform:scale(1.3)}.lg.slide .ui.out{transform:translateY(-25%)}.lg.none .ui,.lg.none .bgp{transition:none}
.lg .lock{position:absolute;inset:0;transition:transform .4s,opacity .3s;cursor:pointer}.lg .lock.gone{transform:translateY(-18%);opacity:0;pointer-events:none}
.lg .lock .tm{position:absolute;left:72px;top:70px;text-shadow:0 2px 8px #0005}.lg .lock .tm b{display:block;font-weight:300;font-size:132px;line-height:1.05}.lg .lock .tm span{font-size:30px}
.lg .lock .hint{position:absolute;left:0;right:0;bottom:84px;text-align:center;font-size:14px;opacity:.9}.lg .lock .hint svg{display:block;margin:0 auto 6px;animation:lgb 1.6s infinite}@keyframes lgb{50%{transform:translateY(-7px)}}
.lg .sign{position:absolute;inset:0;opacity:0;transform:translateY(5%);pointer-events:none;transition:opacity .35s,transform .4s}.lg .sign.on{opacity:1;transform:none;pointer-events:auto}
.lg .small{position:absolute;top:18px;left:0;right:0;text-align:center;text-shadow:0 1px 6px #0006}.lg .small b{display:block;font-weight:300;font-size:30px}.lg .small span{font-size:13px}
.lg .ctr{position:absolute;left:50%;top:54%;transform:translate(-50%,-50%);width:min(360px,92vw);display:flex;flex-direction:column;align-items:center;gap:14px;max-height:80vh;overflow:auto;scrollbar-width:none}
.lg .av{border-radius:50%;background:#eef3fa;display:grid;place-items:center;overflow:hidden;flex:none}.lg .av svg{width:62%;height:62%;color:#4a5563}
.lg .nm{font-size:26px;font-weight:600;text-shadow:0 1px 6px #0006}
.lg .pw{position:relative;width:100%;height:40px;border-radius:4px;display:flex;align-items:center;border:1px solid transparent}.lg .pw.f{border-width:2px}
.lg .pw input{flex:1;min-width:0;height:100%;border:0;background:transparent;outline:0;padding:0 12px;font-size:15px}
.lg .pw .ib{width:30px;height:30px;margin-right:4px;border-radius:4px;display:grid;place-items:center;cursor:pointer;flex:none}.lg .pw .go{background:var(--ac)}.lg .pw .go svg{color:#fff}
.lg.bz .ui{transition:opacity .9s,transform .5s}.lg.bz.idle .sign{opacity:.04;transition:opacity .9s}.lg.bz .sign{transition:opacity .9s}
.lg.bz-apex .tm b{text-shadow:0 0 6px var(--ac),0 0 22px var(--ac),0 0 2px var(--ac);animation:lgg 3.6s ease-in-out infinite}@keyframes lgg{50%{text-shadow:0 0 3px var(--ac),0 0 9px var(--ac)}}
.lg .avw{position:relative;display:inline-block;line-height:0}.lg.bz-apex .avw:before{content:"";position:absolute;inset:-9px;border-radius:50%;border:2px solid var(--ac);animation:lgq 3s ease-in-out infinite;pointer-events:none}@keyframes lgq{0%,100%{opacity:.9;transform:scale(1)}50%{opacity:.25;transform:scale(1.05)}}
.lg.bz-spitfire .avw:before{content:"";position:absolute;inset:-10px;border-radius:50%;background:conic-gradient(#fff0 0 65%,#fff);-webkit-mask:radial-gradient(farthest-side,#0000 calc(100% - 3px),#000 calc(100% - 2px));mask:radial-gradient(farthest-side,#0000 calc(100% - 3px),#000 calc(100% - 2px));animation:lgr 2.6s linear infinite;pointer-events:none}
.lg .lock .tm b,.lg .lock .tm span,.lg .small b{color:var(--ac)}.lg .ctr .av{border:4px solid var(--ac);box-shadow:0 0 26px rgba(0,255,255,.55)}.lg .nm{color:var(--ac);text-shadow:0 0 3px #000,0 2px 8px #000}.lg .small{top:38px}.lg .small b,.lg .small span,.lg .lock .tm b,.lg .lock .tm span{text-shadow:0 0 3px #000,0 2px 10px #000c}.lg .ctr{padding:18px 0 6px}.lg .users .u.on{border:1px solid var(--ac)}.lg .tray .t{color:var(--ac)}.lg .fly,.lg .opts{border-color:var(--ac)}
.lg .shake{animation:lgs .36s}@keyframes lgs{20%{transform:translateX(-14px)}45%{transform:translateX(12px)}70%{transform:translateX(-8px)}}
.lg .lnk{font-size:13px;cursor:pointer}.lg .lnk:hover{text-decoration:underline}.lg .msg{font-size:13px;text-align:center}.lg .msg.bad{color:#ffb4ab}
.lg .opts{width:100%;background:#0006;border:1px solid #fff3;border-radius:8px;padding:12px;display:flex;flex-direction:column;gap:10px}
.lg .opts .mth{display:flex;gap:10px;justify-content:center}.lg .opts .m{width:84px;height:70px;border-radius:8px;border:2px solid transparent;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer;font-size:12px}.lg .opts .m:hover{background:#fff2}.lg .opts .m.on{background:#fff3;border-color:var(--ac)}
.lg .opts hr{border:0;border-top:1px solid #fff3;width:100%;margin:0}.lg .opts .ss{display:flex;flex-wrap:wrap;gap:8px}.lg .opts .s{height:30px;padding:0 12px;border-radius:15px;background:#fff2;display:flex;align-items:center;gap:6px;cursor:pointer;font-size:12px;font-weight:500}.lg .opts .s small{opacity:.7;font-size:10px}.lg .opts .s.on{background:var(--ac);color:#06223b}
.lg .users{position:absolute;left:12px;bottom:12px;display:flex;flex-direction:column;gap:2px}.lg .users .u{display:flex;align-items:center;gap:12px;height:46px;min-width:150px;padding:0 14px 0 6px;border-radius:6px;cursor:pointer;font-size:13px}.lg .users .u:hover{background:#fff3}.lg .users .u.on{background:#0006}.lg .users .u .av{width:36px;height:36px;background:#c9d4c4}.lg .users .u .av svg{color:#52605a}
.lg .tray{position:absolute;right:12px;bottom:12px;display:flex;gap:2px;z-index:3}.lg .tray .t{width:44px;height:44px;border-radius:6px;display:grid;place-items:center;cursor:pointer}.lg .tray .t:hover{background:#fff3}.lg .tray .t.on{background:#0006}
.lg .fly{position:absolute;right:12px;bottom:64px;width:min(340px,calc(100vw - 24px));max-height:calc(100vh - 90px);overflow:auto;background:#1d2433f2;border:1px solid #fff4;border-radius:10px;padding:14px;z-index:4;font-size:14px}
.lg .fly h5{margin:0 0 8px;font-size:16px;font-weight:600}.lg .fly .r{display:flex;align-items:center;gap:12px;min-height:42px;padding:6px 8px;border-radius:6px;cursor:pointer}.lg .fly .r:hover{background:#fff2}.lg .fly .r.dis{opacity:.4;pointer-events:none}
.lg .fly .r small{display:block;color:#b8c4d4;font-size:11px}.lg .fly .r .tx{flex:1}.lg .fly .tg{width:40px;height:22px;border-radius:11px;background:#fff5;position:relative;flex:none}.lg .fly .tg:after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .12s}.lg .fly .tg.on{background:var(--ac)}.lg .fly .tg.on:after{left:21px;background:#06223b}
.lg .fly input{width:100%;height:30px;border-radius:4px;border:0;padding:0 8px;margin:4px 0}.lg .fly .b{display:inline-block;padding:5px 14px;border-radius:14px;background:var(--ac);color:#06223b;font-size:12px;font-weight:700;cursor:pointer;margin-top:4px}
.lg .osk{position:absolute;left:0;right:0;bottom:0;background:#1a2433;padding:10px 8px 14px;z-index:5;display:flex;flex-direction:column;gap:6px;align-items:center}.lg .osk div{display:flex;gap:5px}.lg .osk button{min-width:36px;height:42px;border:0;border-radius:6px;background:#2a3a50;color:#fff;font-size:17px;cursor:pointer;padding:0 6px}.lg .osk button:hover{background:var(--ac);color:#06223b}
.lg .splash{position:absolute;inset:0;opacity:0;pointer-events:none;transition:opacity .5s;background:#0b1722 center/cover}.lg .splash.on{opacity:1}
.lg .splash .lg1{position:absolute;left:50%;top:50%;width:200px;height:200px;margin:-100px;animation:lgp 2.4s infinite;transform:scale(0)}.lg .splash.on .lg1{transform:scale(1);transition:transform .7s cubic-bezier(.3,1.4,.5,1)}
.lg .splash .lg2{position:absolute;left:50%;top:50%;width:250px;height:250px;margin:-125px;animation:lgr 2s linear infinite}@keyframes lgp{50%{opacity:.75}}@keyframes lgr{to{transform:rotate(360deg)}}
.lg .splash .bgz{position:absolute;inset:0;background:center/cover;animation:avz 4s ease-out forwards}@keyframes avz{from{transform:scale(1.14)}to{transform:scale(1)}}
.lg .splash .avs{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:linear-gradient(rgba(0,0,0,.05),rgba(0,0,0,.35))}
.lg .splash .avs img{width:min(560px,76vw);filter:drop-shadow(0 0 3px #00ffff) drop-shadow(0 0 28px rgba(0,255,255,.6)) drop-shadow(0 6px 18px rgba(0,0,0,.6));transform:scale(.7);opacity:0;transition:transform .9s cubic-bezier(.2,1.3,.4,1),opacity .6s}.lg .splash.on .avs img{transform:scale(1);opacity:1}
.lg .splash .avs .ld{width:min(340px,56vw);height:6px;border-radius:4px;background:rgba(0,0,0,.45);border:1px solid rgba(0,255,255,.6);overflow:hidden}.lg .splash .avs .ld i{display:block;height:100%;width:0;background:#00ffff;box-shadow:0 0 12px #00ffff;animation:avld 2.6s ease-in-out forwards}@keyframes avld{to{width:100%}}
.lg .splash .avs b{font-weight:600;font-size:22px;letter-spacing:.04em;text-shadow:0 0 10px #000,0 2px 6px #000}
.lg .splash .wl{position:absolute;left:0;right:0;bottom:12%;text-align:center}.lg .splash .wl b{display:block;font-weight:300;font-size:26px}
.lg.big{font-size:125%}.lg.hc .fly,.lg.hc .opts{background:#000;border-color:#fff}.lg.hc .pw{background:#000!important;color:#fff!important;border:2px solid #fff}.lg.hc .pw input{color:#fff}
.lg .sleep{position:absolute;inset:0;background:#000;z-index:9;display:grid;place-items:center;color:#667;font-size:13px;cursor:pointer}
@media(max-width:720px){.lg .lock .tm{left:28px;top:56px}.lg .lock .tm b{font-size:84px}.lg .lock .tm span{font-size:20px}.lg .users .u span{display:none}.lg .users .u{min-width:0;padding:0 6px}.lg .users{flex-direction:row;max-width:55vw;overflow:hidden}.lg .small{display:none}}
`;
document.head.append(E('style',{},css));
const audio=f=>{if(!f)return;if(window.Sounds)Sounds.play('login',true,f);else try{const a=new Audio('sounds/'+f+'.ogg');a.volume=.6;a.play().catch(()=>{})}catch(e){}};

function greeter(startSigned){
  if(document.querySelector('.lg'))return;
  const c=L(),th=THEMES.find(t=>t.id===c.theme)||THEMES[0];let user=USERS[0],other=false,method='password',sess=SESS[0],net={on:true,cur:'Home-5G'},fly='',osk=false,optsOpen=false;
  const o={big:false,hc:false,calm:false};
  const anim=c.animation==='theme'||!c.animation?(ANIM_OF[th.id]||'breeze'):c.animation,breezy=['apex','spitfire','breeze'].includes(anim);
  const root=E('div',{class:'lg '+(breezy?'fade':anim)+(breezy?' bz bz-'+anim:'')});root.style.setProperty('--ac',th.accent);
  const bgp=E('div',{class:'bgp',style:`background-image:url(${th.img})`}),dim=E('div',{class:'dim'});
  const ui=E('div',{class:'ui in0'}),lock=E('div',{class:'lock'}),sign=E('div',{class:'sign'}),splash=E('div',{class:'splash'});
  root.append(bgp,dim,ui,splash);ui.append(lock,sign);
  let idleT=0;const wake=()=>{if(root.classList.contains('idle')){root.classList.remove('idle');setBg()}clearTimeout(idleT);if(0&&breezy&&sign.classList.contains('on')&&!o.calm)idleT=setTimeout(()=>{if(!document.body.contains(root)||sign.querySelector('input:focus')&&sign.querySelector('input:focus').value)return;root.classList.add('idle');setBg()},45000)};
  ['mousemove','keydown','pointerdown'].forEach(ev=>root.addEventListener(ev,wake,true));
  const fmt=()=>{const d=new Date();return[c.clock24?d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',hour12:false}):d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}),c.showDate?d.toLocaleDateString([],{weekday:'long',day:'numeric',month:'long'}):'']};
  const tmB=E('b'),tmS=E('span'),smB=E('b'),smS=E('span');
  const tick=()=>{const[t,d]=fmt();tmB.textContent=smB.textContent=t;tmS.textContent=smS.textContent=d};tick();const iv=setInterval(()=>{tick();if(!document.body.contains(root))clearInterval(iv)},1000);
  lock.append(E('div',{class:'tm'},[tmB,tmS]),E('div',{class:'hint',html:svg('up',22)+'Click or press any key to sign in'}));
  const setBg=()=>{const k=bgp;k.style.filter=sign.classList.contains('on')&&c.blur&&!(breezy&&root.classList.contains('idle'))?`blur(${Math.round(c.blur*.35)}px)`:'none';dim.style.opacity=Math.min(.6,c.dim/100*.6)+(sign.classList.contains('on')?.08:0);if(o.hc)dim.style.opacity=.75};
  const avEl=sz=>E('div',{class:'av',style:`width:${sz}px;height:${sz}px`,html:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="9" r="3.6"/><path d="M5.2 20.2a7 7 0 0 1 13.6 0"/></svg>'});
  function drawSign(){
    sign.innerHTML='';const small=E('div',{class:'small'},[smB,smS]);
    const ctr=E('div',{class:'ctr'});const av=avEl(optsOpen?96:Math.min(180,Math.max(100,innerHeight*.24)));
    const nm=E('div',{class:'nm'},other?'Other user':user.real);const uin=E('input',{placeholder:'User name',style:`width:100%;height:40px;border-radius:4px;border:0;padding:0 10px;font-size:15px;background:${th.field};color:${th.ftext}`});
    const pwin=E('input',{type:'password',placeholder:'Password'}),pw=E('div',{class:'pw',style:`background:${th.field};color:${th.ftext};${th.border?'border-color:'+th.border:''}`});
    const eye=E('div',{class:'ib',html:svg('eye',16),onmousedown:()=>pwin.type='text',onmouseup:()=>pwin.type='password',onmouseleave:()=>pwin.type='password'}),go=E('div',{class:'ib go',html:svg('arrow',16),onclick:submit});
    pw.append(pwin,...(c.showPasswordReveal?[eye]:[]),go);pwin.onfocus=()=>pw.classList.add('f');pwin.onblur=()=>pw.classList.remove('f');
    const msg=E('div',{class:'msg'});const hint=E('div',{class:'msg',style:'display:flex;gap:8px;align-items:center'});
    const bio=()=>{hint.innerHTML='';if(method==='fingerprint'&&c.fingerprint)hint.innerHTML=svg('finger',18)+'Touch the fingerprint reader';if(method==='face'&&c.faceLogin)hint.innerHTML=svg('face',18)+'Look at the camera'};bio();
    const link=E('div',{class:'lnk',onclick:()=>{optsOpen=!optsOpen;drawSign()}},'Sign-in options');
    const avw=E('div',{class:'avw'},[av]);const cl=E('div',{class:'lnk',style:'display:inline-block;padding:6px 30px;border-radius:999px;border:2px solid #00ffff;background:linear-gradient(90deg,#2a5fe0,#00ffff,#ae30b7,#f22d70,#fd7e21);color:#fff;font-weight:700;font-size:16px;cursor:pointer;text-decoration:none;box-shadow:0 6px 24px rgba(0,0,0,.4)',onclick:()=>success()},E('img',{src:'brand/login.png?v=1',alt:'Click to log in',draggable:false,style:'display:block;width:153px;height:30px'}));ctr.append(avw,nm,cl);
    if(optsOpen){const opts=E('div',{class:'opts'}),mth=E('div',{class:'mth'});
      [['password','Password','key',1],['fingerprint','Fingerprint','finger',c.fingerprint],['face','Face','face',c.faceLogin]].filter(m=>m[3]).forEach(m=>mth.append(E('div',{class:'m'+(method===m[0]?' on':''),html:svg(m[2],24)+'<span>'+m[1]+'</span>',onclick:()=>{method=m[0];drawSign()}})));
      const ss=E('div',{class:'ss'});SESS.forEach(s=>ss.append(E('div',{class:'s'+(sess===s?' on':''),onclick:()=>{sess=s;drawSign()}},[s.name,E('small',{},s.type==='wayland'?'Wayland':'X11')])));
      opts.append(mth,E('div',{style:'text-align:center;font-size:12px;opacity:.85'},method==='fingerprint'?'Touch the reader (demo: click “Touch” below). Your password still works.':method==='face'?'Look at the camera (demo: click “Look” below). Your password still works.':'Type your password and press Enter.'),
        ...(method!=='password'?[E('div',{style:'text-align:center'},E('span',{class:'b',onclick:()=>success()},method==='fingerprint'?'Touch':'Look'))]:[]),E('hr'),E('div',{style:'font-size:12px;font-weight:600'},'Session'),ss);ctr.append(opts)}
    const users=E('div',{class:'users'});if(c.showUserList)USERS.forEach(u=>users.append(E('div',{class:'u'+((u.other?other:(!other&&u===user))?' on':''),onclick:()=>{if(u.other){other=true}else{other=false;user=u}drawSign();setTimeout(()=>(other?uin:pwin).focus(),30)}},[avEl(36),E('span',{},u.other?'Other user':u.real)])));
    sign.append(small,ctr,users,trayEl(),...(fly?[flyEl()]:[]),...(osk?[oskEl(()=>other&&!uin.value&&document.activeElement!==pwin?uin:pwin,submit)]:[]));
    function submit(){if(other&&!user.__set){if(!uin.value.trim())return;user=USERS.find(x=>x.name===uin.value.trim())||{name:uin.value.trim(),real:uin.value.trim()};other=false;drawSign();setTimeout(()=>sign.querySelector('.pw input').focus(),30);return}
      if(pwin.value==='claude')success();else{pw.classList.remove('shake');void pw.offsetWidth;pw.classList.add('shake');msg.className='msg bad';msg.textContent='The password is incorrect. Try again.';pwin.value='';audio('sys-error')}}
    pwin.onkeydown=e=>{if(e.key==='Enter')submit();if(e.key==='Escape')back()};uin.onkeydown=e=>{if(e.key==='Enter'){other=false;user=USERS.find(x=>x.name===uin.value.trim())||{name:uin.value.trim()||'user',real:uin.value.trim()||'user'};drawSign();setTimeout(()=>sign.querySelector('.pw input').focus(),30)}};
    msg.textContent=lastMsg;lastMsg='';
  }
  let lastMsg='';
  const back=()=>{if(fly){fly='';drawSign();return}sign.classList.remove('on');lock.classList.remove('gone');setBg()};
  function trayEl(){const t=E('div',{class:'tray'});[['wifi',net.on?'wifi':'nowifi',net.on?'Wi-Fi':'Wi-Fi off'],['access','access','Accessibility'],['power','power','Power']].forEach(b=>t.append(E('div',{class:'t'+(fly===b[0]?' on':''),title:b[2],html:svg(b[1],21),onclick:e=>{e.stopPropagation();fly=fly===b[0]?'':b[0];drawSign()}})));return t}
  const tgl=(on,f)=>E('div',{class:'tg'+(on?' on':''),onclick:e=>{e.stopPropagation();f()}});
  function flyEl(){const f=E('div',{class:'fly',onclick:e=>e.stopPropagation()});
    if(fly==='power'){[['moon','Sleep',()=>{const s=E('div',{class:'sleep'},'Sleeping — click to wake');s.onclick=()=>s.remove();root.append(s);fly='';drawSign()}],['power','Shut down',()=>{fly='';drawSign();toast('Demo: the desktop stays on')}],['restart','Restart',()=>{fly='';drawSign();toast('Demo: the desktop stays on')}]].forEach(r=>f.append(E('div',{class:'r',onclick:r[2]},[E('span',{html:svg(r[0],20)}),E('span',{class:'tx'},r[1])])))}
    if(fly==='access'){f.append(E('h5',{},'Accessibility'));[['kbd','On-screen keyboard','Type with the mouse or touch',()=>osk,()=>{osk=!osk;fly=''}],['text','Larger text','Make the sign-in screen bigger',()=>o.big,()=>{o.big=!o.big;root.classList.toggle('big',o.big)}],['contrast','High contrast','Black panels, white and yellow text',()=>o.hc,()=>{o.hc=!o.hc;root.classList.toggle('hc',o.hc);setBg()}],['motion','Reduce motion','Turn off sign-in animations',()=>o.calm,()=>{o.calm=!o.calm;root.classList.toggle('none',o.calm)}]].forEach(r=>f.append(E('div',{class:'r',onclick:()=>{r[4]();drawSign()}},[E('span',{html:svg(r[0],20)}),E('span',{class:'tx'},[r[1],E('small',{},r[2])]),tgl(r[3](),()=>{r[4]();drawSign()})])))}
    if(fly==='wifi'){f.append(E('div',{style:'display:flex;align-items:center;margin-bottom:6px'},[E('h5',{style:'flex:1;margin:0'},'Wi-Fi'),tgl(net.on,()=>{net.on=!net.on;drawSign()})]));
      if(!net.on)f.append(E('div',{style:'font-size:12px;color:#b8c4d4'},'Wi-Fi is turned off.'));else{f.append(E('div',{style:'font-size:12px;color:#b8c4d4;margin-bottom:4px'},net.cur?'Connected to '+net.cur:'Not connected'));
        NETS.forEach(n=>{const r=E('div',{class:'r',onclick:()=>{sel=sel===n[0]?'':n[0];drawSign()}},[E('span',{html:svg('wifi',20),style:`opacity:${.35+n[1]/160}`}),E('span',{class:'tx',style:net.cur===n[0]?'font-weight:600':''},n[0]),n[2]?E('span',{html:svg('lock',14),style:'opacity:.7'}):'',net.cur===n[0]?E('small',{style:'color:'+th.accent},'Connected'):'']);f.append(r);
          if(sel===n[0]){const pi=E('input',{type:'password',placeholder:'Password (empty for saved networks)'});const go=()=>{net.cur=net.cur===n[0]?'':n[0];sel='';drawSign()};pi.onkeydown=e=>{if(e.key==='Enter')go()};f.append(...(n[2]&&net.cur!==n[0]?[pi]:[]),E('span',{class:'b',onclick:go},net.cur===n[0]?'Disconnect':'Connect'))}})}}
    return f}
  let sel='';
  const keys='qwertyuiop|asdfghjkl|zxcvbnm'.split('|');
  function oskEl(tgt,sub){const k=E('div',{class:'osk',onclick:e=>e.stopPropagation()});let shift=false;const draw=()=>{k.innerHTML='';keys.forEach(r=>k.append(E('div',{},[...r].map(ch=>E('button',{onclick:()=>{const t=tgt();t.value+=shift?ch.toUpperCase():ch;shift=false;draw()}},shift?ch.toUpperCase():ch)))));
    k.append(E('div',{},[E('button',{onclick:()=>{shift=!shift;draw()}},'⇧'),E('button',{style:'min-width:220px',onclick:()=>tgt().value+=' '},'space'),E('button',{onclick:()=>{const t=tgt();t.value=t.value.slice(0,-1)}},'⌫'),E('button',{onclick:sub},'✓'),E('button',{onclick:()=>{osk=false;drawSign()}},'⌄')]))};draw();return k}
  function open(first){lock.classList.add('gone');sign.classList.add('on');setBg();wake();drawSign();setTimeout(()=>{const i=sign.querySelector('.pw input');if(i){i.focus();if(first&&first.length===1)i.value=first}},60)}
  lock.onclick=()=>open();
  const kd=e=>{if(!document.body.contains(root))return removeEventListener('keydown',kd,true);if(!sign.classList.contains('on')&&!['Shift','Control','Alt','Meta'].includes(e.key)){e.stopPropagation();e.preventDefault();open(e.key)}else if(e.key==='Escape'){e.stopPropagation();back()}};addEventListener('keydown',kd,true);
  sign.onclick=()=>{if(fly){fly='';drawSign()}};
  function success(){audio(c.sounds?c.soundFile:'');if(window.DemoMusic)DemoMusic.start();const a=anim;if(o.calm||a==='none'){splashIn()}else{ui.classList.add('out');setTimeout(splashIn,520)}}
  function splashIn(){ui.style.display='none';bgp.style.filter='blur(6px) brightness(.7)';dim.style.opacity=0;splash.style.backgroundImage=`url(${th.img})`;splash.style.backgroundSize='cover';
    if(c.splash!=='none'){splash.append(E('div',{class:'bgz',style:`background-image:url(${th.img})`}),E('div',{class:'avs'},[E('img',{src:'avenger-logo.gif',alt:'Avenger'}),E('div',{class:'ld'},E('i')),E('b',{},'Welcome, '+user.real)]))}
    else splash.append(E('div',{class:'wl'},[E('b',{},'Welcome'),user.real]));
    splash.classList.add('on');setTimeout(()=>{root.style.transition='opacity .6s';root.style.opacity=0;setTimeout(()=>{root.remove();setTimeout(()=>{if(window.notify)notify('Avenger Desktop — demo','This is a demo of Avenger Desktop, built from scratch in C++26 by claudemods. It is not released yet. Go to the original claudemods site: open the Avenger Browser from the menu.')},900)},650)},c.splash==='none'?1100:3000)}
  document.body.append(root);{const pc=document.getElementById('precover');if(pc){pc.style.opacity=0;setTimeout(()=>pc.remove(),500)}}setBg();drawSign();requestAnimationFrame(()=>requestAnimationFrame(()=>ui.classList.remove('in0')));
  if(startSigned){ui.classList.remove('in0');open()}
}
window.claudeLogin=greeter;
document.addEventListener('click',e=>{if(!e.target.closest)return;const ask=document.getElementById('pwask'),d=e.target.closest('.lf .pw div'),c=e.target.closest('#pwask div');
  if(d&&d.title==='Lock'){closeAll();greeter(false)}else if(d&&d.title==='Power'){e.stopPropagation();ask.classList.toggle('show');return}
  else if(c){ask.classList.remove('show');closeAll();if(c.dataset.a==='Sign out'){if(window.Sounds)Sounds.play('logout');greeter(true)}else toast('Demo: the desktop stays on')}
  else if(ask)ask.classList.remove('show')},true);

/* ---------------- Bluetooth: panel button + popup ---------------- */
const BT=cfg().bt2=cfg().bt2||{on:true,vis:false,name:'claude-laptop',dev:[{id:1,n:'Claude Buds Pro',i:'🎧',p:1,c:1,b:82,t:1},{id:2,n:'MX Keys',i:'⌨',p:1,c:0,b:64,t:1},{id:3,n:'Pixel 9',i:'📱',p:1,c:0,b:-1,t:0}],found:[{id:4,n:'JBL Flip 6',i:'🔊'},{id:5,n:'Xbox Wireless Controller',i:'🎮'},{id:6,n:'Fitbit Charge',i:'⌚'}]};
const nConn=()=>BT.dev.filter(d=>d.c).length;
// Bluetooth lives under the Wi-Fi icon (one popup, two tabs); a badge on that icon counts connected devices
const _rp=renderPanel;renderPanel=function(){_rp();const p=$('#panel');if(!p)return;const n=[...p.querySelectorAll('.pb')].find(x=>/Wi-?Fi|Ethernet/i.test(x.title||''));if(n&&!n.querySelector('.mi'))n.append(E('span',{class:'mi',html:PI.bt,style:'opacity:'+(BT.on?1:.4)}));if(n&&BT.on&&nConn()&&!n.querySelector('.bdg'))n.append(E('span',{class:'bdg'},nConn()))};
POP._bt=function(pp){pp.append(E('h4',{},['Bluetooth',E('span',{class:'tg'+(BT.on?' on':''),style:'margin-left:auto',onclick:e=>{BT.on=!BT.on;save();renderPanel();window.__ppredo()}})]));
  if(!BT.on)return pp.append(E('div',{style:'color:var(--dim);padding:10px'},'Bluetooth is off'));
  pp.append(E('div',{style:'font-size:11px;color:var(--dim);margin:2px 0 6px'},'Searching… '+BT.name));
  BT.dev.forEach(d=>pp.append(E('div',{class:'li',onclick:()=>{d.c=!d.c;save();renderPanel();toast((d.c?'Connected to ':'Disconnected from ')+d.n)}},[E('span',{},d.i+'  '+d.n),E('small',{},(d.c?'connected':'paired')+(d.b>=0?'  '+d.b+'%':''))])));
  BT.found.forEach(d=>pp.append(E('div',{class:'li',onclick:()=>{BT.found=BT.found.filter(x=>x!==d);BT.dev.push({id:d.id,n:d.n,i:d.i,p:1,c:1,b:-1,t:1});save();renderPanel();toast('Paired and connected: '+d.n);window.__ppredo();}},[E('span',{},d.i+'  '+d.n),E('small',{},'pair')])));
  pp.append(E('div',{class:'li',onclick:()=>{BT.vis=!BT.vis;save();toast(BT.vis?'Visible to other devices':'Hidden')}},[E('span',{},'Make visible'),E('small',{},BT.vis?'on':'off')]),E('div',{class:'li',onclick:()=>{closeAll();openApp('set');setTimeout(()=>window.csOpen&&csOpen('bluetooth'),300)}},[E('span',{style:'color:var(--accent)'},'More Bluetooth settings…')]))};

{const _net=POP.net;let tab='net';const redo=window.__ppredo=()=>{const pp=$('#pp');pp.innerHTML='';POP[pp.dataset.id](pp)};
 const tabs=pp=>pp.append(E('div',{style:'display:flex;gap:8px;margin:0 0 8px'},[['net','Network'],['bt','Bluetooth'+(nConn()?'  · '+nConn():'')]].map(([k,l])=>E('div',{style:'flex:1;text-align:center;padding:6px 0;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;background:'+(tab===k?'var(--accent)':'var(--hover,#ffffff14)')+';color:'+(tab===k?'var(--onacc,#fff)':'inherit'),onclick:e=>{e.stopPropagation();tab=k;redo()}},l))));
 const WF=cfg().wifi2=cfg().wifi2||{cur:'Home-5G',nets:[{s:'Home-5G',q:92,sec:1,saved:1},{s:'Cafe Guest',q:64,sec:0,saved:0},{s:'FRITZ!Box 7590',q:48,sec:1,saved:0},{s:'Neighbour-WiFi',q:31,sec:1,saved:0}]};let wfAsk=null;
 const wifiList=pp=>{if(S.net==='wired'||!S.wifi)return;pp.append(E('div',{style:'font-size:11px;color:var(--dim);margin:8px 0 4px'},'Wi-Fi networks'));
  WF.nets.forEach(n=>pp.append(E('div',{class:'li',onclick:e=>{e.stopPropagation();if(n.s===WF.cur)return;if(n.sec&&!n.saved){wfAsk=n.s;redo();return}WF.cur=n.s;save();renderPanel();toast('Connected to '+n.s);redo()}},[E('span',{},(n.s===WF.cur?'● ':'○ ')+n.s),E('small',{},n.q+'%'+(n.sec?'  ·  secured':''))])));
  if(wfAsk){const inp=E('input',{type:'password',placeholder:'Password',style:'width:100%;box-sizing:border-box;padding:6px 8px;border-radius:6px;border:1px solid var(--line,#444);background:transparent;color:inherit;margin:6px 0'}),go=()=>{const n=WF.nets.find(x=>x.s===wfAsk);if(inp.value.length<8){toast('Wrong password for '+wfAsk+' (WPA needs 8+ characters)');return}n.saved=1;WF.cur=n.s;wfAsk=null;save();renderPanel();toast('Connected to '+n.s);redo()};inp.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')go()};
   pp.append(E('div',{style:'background:var(--hover,#ffffff14);border-radius:10px;padding:10px;margin-top:6px'},[E('div',{style:'font-size:12px'},'Password for '+wfAsk),inp,E('div',{style:'display:flex;gap:8px'},[E('button',{class:'btn',onclick:e=>{e.stopPropagation();go()}},'Connect'),E('button',{class:'btn',onclick:e=>{e.stopPropagation();wfAsk=null;redo()}},'Cancel')])]));setTimeout(()=>inp.focus(),30)}};
 POP.net=function(pp){tabs(pp);if(tab==='bt')POP._bt(pp);else{_net(pp);wifiList(pp)}};
 POP.bt=function(pp){tab='bt';POP.net(pp)};
 const _pop=popup;popup=function(id,a){if(id==='net')tab='net';return _pop(id,a)}}

/* ---------------- Settings pages ---------------- */
window.csPage=(f,K)=>{const{el,row,save}=K;const box=el('div',{});
  const sw=(on,fn)=>{const s=el('span',{class:'sw'+(on?' on':''),onclick:()=>{on=!on;s.classList.toggle('on',on);fn(on)}});return s};
  const chips=(opts,cur,fn)=>{const ch=opts.map(o=>el('span',{class:'chip'+(String(o[0])===String(cur)?' on':''),onclick:e=>{fn(o[0]);ch.forEach(x=>x.classList.remove('on'));e.currentTarget.classList.add('on')}},o[1]));return ch};
  const head=t=>el('div',{class:'sh2'},t);
  if(f==='BluetoothPage.qml'){const draw=()=>{box.innerHTML='';
    box.append(row('Bluetooth',BT.on?'On — '+BT.name+'  ·  00:1A:7D:DA:71:13':'Off',sw(BT.on,v=>{BT.on=v;save();renderPanel();draw()})));
    if(!BT.on)return;
    box.append(row('Device name','How this computer appears to other devices',el('input',{class:'tx2',value:BT.name,onchange:e=>{BT.name=e.target.value;save()}})),row('Visible to other devices','Needed when you pair from the other device',sw(BT.vis,v=>{BT.vis=v;save()})),head('DEVICES'));
    BT.dev.forEach(d=>box.append(row(d.i+'  '+d.n,(d.c?'Connected':'Paired')+(d.b>=0?'  ·  battery '+d.b+'%':'')+'  ·  AA:BB:CC:00:0'+d.id+':1'+d.id,[el('button',{class:'btn',onclick:()=>{d.c=!d.c;save();renderPanel();draw()}},d.c?'Disconnect':'Connect'),el('button',{class:'btn',style:'background:#5a2430',onclick:()=>{BT.dev=BT.dev.filter(x=>x!==d);BT.found.push({id:d.id,n:d.n,i:d.i});save();renderPanel();draw()}},'Forget')])));
    BT.found.forEach(d=>box.append(row(d.i+'  '+d.n,'Not paired',el('button',{class:'btn',onclick:()=>{BT.found=BT.found.filter(x=>x!==d);BT.dev.push({id:d.id,n:d.n,i:d.i,p:1,c:1,b:-1,t:1});save();renderPanel();draw()}},'Pair'))))};draw();return box}
  if(f==='LoginPage.qml'){const c=L(),sv=(k,v)=>{c[k]=v;save()};const pv=el('div',{style:'position:relative;width:min(100%,480px);aspect-ratio:16/9;border-radius:8px;overflow:hidden;margin:6px 0;background:#000'});
    const draw=()=>{const th=THEMES.find(t=>t.id===c.theme)||THEMES[0];pv.innerHTML='';pv.append(el('div',{style:`position:absolute;inset:-12px;background:url(${th.img}) center/cover;filter:blur(${Math.round(c.blur*.12)}px)`}),el('div',{style:`position:absolute;inset:0;background:#000;opacity:${Math.min(.6,c.dim/100*.6)+.08}`}),
      el('div',{style:'position:absolute;left:50%;top:14%;transform:translateX(-50%);text-align:center;color:#fff;font-size:13px;font-weight:600'},[el('div',{style:'width:62px;height:62px;border-radius:50%;background:#eef3fa;margin:0 auto 6px'}),'Avenger',el('div',{style:'width:150px;height:16px;border-radius:3px;background:#ffffffcc;margin:8px auto 0'})]),
      el('div',{style:'position:absolute;left:10px;bottom:8px;color:#fff;font-size:12px'},new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',hour12:!c.clock24})+(c.showDate?'  '+new Date().toLocaleDateString([],{weekday:'short',day:'numeric',month:'short'}):'')))};
    box.append(row('Avenger Login','A native login manager (replaces SDDM / GDM / greetd). Demo: nothing is installed',el('button',{class:'btn',onclick:()=>greeter(false)},'Preview the sign-in screen')),head('THEME'));
    const tg=el('div',{class:'wgd'},THEMES.map(t=>el('div',{class:'wt2'+(c.theme===t.id?' on':''),onclick:()=>{sv('theme',t.id);[...tg.children].forEach(x=>x.classList.remove('on'));tg.children[THEMES.indexOf(t)].classList.add('on');draw()}},[el('img',{src:t.img}),el('b',{},t.name)])));box.append(tg,head('BACKGROUND'),pv);
    const sl=(k,l,d)=>{const v=el('span',{class:'val'},c[k]+'%'),r=el('input',{type:'range',min:0,max:100,step:5,value:c[k],oninput:e=>{sv(k,+e.target.value);v.textContent=c[k]+'%';draw()}});return row(l,d,[r,v])};
    box.append(sl('blur','Blur','Blurs the picture behind the password box'),sl('dim','Darken','Dims the picture so text stays readable'),head('TIME AND DATE'),row('24-hour clock','Off shows 3:45 PM',sw(c.clock24,v=>{sv('clock24',v);draw()})),row('Show the date','',sw(c.showDate,v=>{sv('showDate',v);draw()})),
      head('ACCOUNT PICTURES'),...USERS.map(u=>row(u.real,u.name+' · picture is stored for the sign-in screen and as ~/.face',el('button',{class:'btn',onclick:()=>toast('Pick a picture: the real desktop crops it to 256×256 and saves it for the sign-in screen')},'Change picture…'))),
      head('FINGERPRINT'),row('Sign in with a fingerprint','Uses fprintd. Enrol a finger below',sw(c.fingerprint,v=>sv('fingerprint',v))),row('Enrol a finger','5 touches on the reader',el('button',{class:'btn',onclick:()=>{let n=0;const t=setInterval(()=>{n++;toast(n<5?'Good. Lift and touch again ('+n+'/5)':'Fingerprint saved.');if(n>=5)clearInterval(t)},700)}},'Enrol')),
      head('FACE'),row('Sign in with your face','Uses Howdy (IR camera). Your password always keeps working',sw(c.faceLogin,v=>sv('faceLogin',v))),
      head('DESKTOP SESSION (WINDOW MANAGER)'),row('Default session','Wayland or X11',chips([['','First available'],...SESS.map(s=>[s.id,s.name+' · '+(s.type==='wayland'?'Wayland':'X11')])],c.defaultSession,v=>sv('defaultSession',v))),
      row('Remember the last user and session','',sw(c.rememberUser,v=>sv('rememberUser',v))),row('Show the account list','',sw(c.showUserList,v=>sv('showUserList',v))),row('Allow showing the password','The eye button',sw(c.showPasswordReveal,v=>sv('showPasswordReveal',v))),
      row('Sign in automatically','Skips the sign-in screen at boot',chips([['','Nobody'],...USERS.map(u=>[u.name,u.real])],c.autoLoginUser,v=>sv('autoLoginUser',v))),
      head('ANIMATION AND SOUND'),row('Sign-in animation','Apex, SpitFire and Breeze fade the screen when nobody touches it and bring it back at the first key or mouse move. Apex adds a neon glow and a pulsing ring, SpitFire an afterburner ring.',chips([['theme','Theme\'s own'],['apex','Apex'],['spitfire','SpitFire'],['breeze','Breeze'],['fade','Fade'],['slide','Slide'],['zoom','Zoom'],['none','None']],c.animation,v=>sv('animation',v))),
      row('Welcome splash','The Avenger logo over your desktop picture after you sign in',chips([['avenger','Avenger logo'],['none','Just the welcome']],c.splash,v=>sv('splash',v))),
      row('Play a sound when you sign in','',sw(c.sounds,v=>sv('sounds',v))),row('Sign-in sound','Tap to hear it',chips([['login-chime','chime'],['login-claudemods','claudemods'],['login-orbit','orbit'],['login-pulse','pulse']],c.soundFile,v=>{sv('soundFile',v);audio(v)})));
    draw();return box}
  if(f==='PlymouthPage.qml'){const P=cfg().ply=cfg().ply||{cur:'bgrt',hook:true,splash:true};const TH=[['bgrt','BGRT','Vendor logo with a spinner'],['spinner','Spinner','A simple spinner'],['cachyos-spin','CachyOS spin','Rotating ring around the CachyOS logo'],['claude','Claude','Claude logo with a progress bar']];
    const draw=()=>{box.innerHTML='';box.append(el('div',{class:'rw',style:'display:block'},[el('b',{},'Is the splash set up?'),
      ...[['hook','plymouth hook in the initramfs (mkinitcpio)'],['splash','“splash” in the kernel command line (grub)']].map(([k,t])=>el('div',{style:'display:flex;gap:10px;align-items:center;margin-top:8px'},[el('span',{style:`width:20px;height:20px;border-radius:50%;background:${P[k]?'#2fbf71':'#c9702b'};display:grid;place-items:center;font-size:12px`},P[k]?'✓':'!'),t,P[k]?'':el('button',{class:'btn',onclick:()=>{P[k]=true;save();toast('Done (demo): the real desktop edits mkinitcpio.conf / the boot loader and rebuilds the initramfs');draw()}},'Fix it')]))]),head('BOOT SPLASH THEMES'));
      box.append(el('div',{class:'wgd'},TH.map(t=>el('div',{class:'wt2'+(P.cur===t[0]?' on':''),title:t[2],style:'background:#05090e;display:grid;place-items:center;height:96px',onclick:()=>{P.cur=t[0];save();toast('Boot splash set to '+t[1]+' (the real desktop rebuilds the initramfs)');draw()}},[el('b',{style:'position:static'},t[1]),el('small',{style:'color:#8fb0c4;font-size:10px;padding:0 8px;text-align:center'},t[2]),P.cur===t[0]?el('i',{style:'font-style:normal;color:#00ffff;font-size:11px'},'In use'):''])))
        ,head('INSTALL A THEME'),row('Install from a file','A .tar.gz, .zip or .7z with a Plymouth theme',el('input',{class:'tx2',placeholder:'/path/to/theme.tar.gz',onchange:()=>toast('Demo: the real desktop unpacks it into /usr/share/plymouth/themes')})),
        row('Find more themes','Opens a page of Plymouth themes',el('button',{class:'btn',onclick:()=>window.open('https://www.pling.com/search?projectSearchText=plymouth','_blank')},'Browse themes online')),row('Rebuild the initramfs','mkinitcpio -P (or dracut)',el('button',{class:'btn',onclick:()=>toast('Demo: rebuilding…')},'Rebuild now')))};draw();return box}
  return box};
/* ---------------- app identity: each window gets its icon colours (stripe under the title bar, soft wash) ---------------- */
(()=>{const PAL={"terminal":["#3b4355","#0e1118"],"settings":["#8b99ac","#434d5e"],"calc":["#9a8cff","#5a3fd6"],"files":["#56c2ff","#1c6fe0"],"store":["#ff6f91","#b3224a"],"archive":["#ffd166","#d48806"],"shot":["#4fd8ff","#0f78c8"],"view":["#b794ff","#5b3fc7"],"reader":["#7ee0a8","#157a55"],"link":["#3ee0a6","#0d8a63"],"remote":["#7d9bff","#2b46c4"],"vnc":["#6fd0ff","#1f5fc4"],"parts":["#ffa94d","#c2570c"],"iso":["#ff6b6b","#b0212b"],"login":["#5cb8ff","#1b49c9"],"keys":["#44d7b6","#0b7f73"],"keyring":["#f5c542","#b57a00"],"clock":["#6aa3ff","#2a48b8"],"logs":["#9aa7b8","#4a5668"],"torrent":["#46d97b","#0f8a43"],"debug":["#ff8f5a","#c23d0d"],"ruler":["#ffd35a","#c78a00"],"stopwatch":["#35d6a3","#0b8264"],"alarm":["#ff9a5c","#d1480c"],"mail":["#5cc8ff","#1177d6"],"player":["#ff5dcf","#a3157f"],"hub":["#8b9dff","#4338ca"],"paint":["#ff8a65","#c2413a"],"camera":["#6b7a90","#262d3a"],"scan":["#8fa4bd","#44556b"],"burn":["#ff9d3d","#c4410a"],"mixer":["#3ddc97","#0c7a55"],"tube":["#ff5252","#a50f1f"],"recorder":["#ff5a6e","#a8122d"],"magnify":["#52c7ff","#1067c9"],"mouse":["#8b8ffa","#4a45cc"],"winapps":["#4aa8ff","#5b2fd6"],"android":["#5be38f","#0b7a3b"],"boot":["#ffd84d","#d68a00"],"edit":["#33d6ae","#0b8a6e"],"monitor":["#ffb347","#e0742a"],"welcome":["#26d6c4","#0a7f8f"],"wiki":["#74a7ff","#3057c9"],"chat":["#4ad0ff","#0f78c8"],"browser":["#ff9055","#d43d0f"],"sounds":["#b28dff","#5b36c9"],"studio":["#3ddc97","#0c7a55"],"source":["#4ad0ff","#2149c9"],"sticky":["#ffe066","#e09a00"],"desktop":["#3fb6ff","#0b57c4"],"musicweb":["#9b6bff","#3a1fa8"],"dns":["#38d3c1","#0a6f8f"],"machines":["#a78bfa","#4527b8"],"mirrors":["#4fd1c5","#2563eb"],"kernels":["#ffb347","#d6402a"],"notes":["#ffe45e","#e0a500"],"write":["#5eead4","#0f766e"],"apps":["#a3e635","#15803d"]},AL={term:'terminal',set:'settings',mon:'monitor',syslog:'logs',getter:'torrent'};
 document.head.append(E('style',{},'.win .body{background:color-mix(in srgb,var(--i1,transparent) var(--itint,9%),var(--bg))!important}.win .idn{position:absolute;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--i1),var(--i2));z-index:6;pointer-events:none}.win .idg{position:absolute;left:0;right:0;height:240px;background:linear-gradient(color-mix(in srgb,var(--i1) 14%,transparent),transparent);z-index:5;pointer-events:none}'));
 const gv=k=>{const c=cfg();return k in c?c[k]:(typeof SETDEF!=='undefined'?SETDEF[k]:undefined)};
 const num=(k,d)=>{const v=gv(k);return v===undefined||v===''?d:+v};
 const hex2=h=>{const m=/^#?([0-9a-f]{6})$/i.exec(h||'');if(!m)return null;const n=parseInt(m[1],16);return[n>>16,n>>8&255,n&255]};
 const hsl=([r,g,b])=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]};
 const css=([h,s,l])=>`hsl(${h.toFixed(0)} ${(s*100).toFixed(0)}% ${(l*100).toFixed(0)}%)`;
 // the same rules as the desktop's Identity: app = the icon's colours, desktop = the colour scheme; a custom accent recolours all
 const colours=id=>{const mode=(gv('qs:appcolors/mode')||'desktop'),cu=hex2(gv('qs:appcolors/accent')),pr=PAL[id]||PAL[AL[id]];let a,b;
  if(mode==='desktop'&&typeof scheme==='function'){const sc=scheme(),ac=sc.sel||[46,230,214],[h,s]=hsl(ac);a=css([h,Math.max(s,.4),.62]);b=css([h,Math.min(.9,Math.max(.3,s)),.38])}else if(pr){a=pr[0];b=pr[1]}else return null;
  if(cu){const[h,s]=hsl(cu);a=css([h,s,Math.max(.6,hsl(cu)[2])]);b=css([h,s,.36])}return[a,b]};
 let sig='';
 const apply=()=>{if(typeof wins==='undefined')return;const tint=num('qs:appcolors/tint',60),stripe=num('qs:appcolors/stripe',1);
  const s2=JSON.stringify([gv('qs:appcolors/mode'),gv('qs:appcolors/accent'),tint,stripe,S.scheme]);const changed=s2!==sig;sig=s2;
  wins.forEach(w=>{if(!w.el||(w.__idn&&!changed))return;const id=w.app&&w.app.id,pr=colours(id);if(!pr)return;
   if(!w.__idn){w.__idn=1;const tb=w.el.querySelector('.tb'),top=(tb?tb.offsetHeight:30)+'px';w.el.append(E('div',{class:'idg',style:'top:'+top}),E('div',{class:'idn',style:'top:'+top}))}
   w.el.style.setProperty('--i1',pr[0]);w.el.style.setProperty('--i2',pr[1]);w.el.style.setProperty('--accent',pr[1]);w.el.style.setProperty('--onacc','#fff');w.el.style.setProperty('--itint',(tint*((gv('qs:appcolors/mode')||'desktop')==='desktop'?.04:.15)).toFixed(1)+'%');
   w.el.querySelectorAll('.idn,.idg').forEach(x=>x.style.display=stripe?'':'none')})};
 setInterval(apply,700);
 new MutationObserver(apply).observe(document.body,{childList:true,subtree:true});apply()})();
renderPanel();
})();
