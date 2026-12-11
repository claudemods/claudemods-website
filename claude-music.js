/* Avenger Desktop demo: the music widget with Spotify and YouTube libraries (playlists, albums, tracks).
   The installed desktop signs in with OAuth and your own app keys (src/musichub.cpp). A browser demo cannot, so here sign-in is
   SIMULATED with a demo account and an invented library; tracks play the demo's generated tones. Nothing leaves the page. */
(()=>{
const css=`#pp .mtabs{display:flex;gap:6px;margin:2px 0 10px}#pp .mtabs b{padding:5px 13px;border-radius:15px;border:1px solid rgba(var(--ovc),.18);font-weight:500;font-size:12px;cursor:pointer}#pp .mtabs b.on{background:var(--accent);color:#fff;border-color:transparent}
#pp .mgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}#pp .mc{cursor:pointer;min-width:0}#pp .mc .cv{aspect-ratio:1;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:30px;color:rgba(255,255,255,.85);position:relative;overflow:hidden}
#pp .mc .cv:after{content:"";position:absolute;inset:0;background:#fff;opacity:0;transition:.15s}#pp .mc:hover .cv:after{opacity:.14}#pp .mc b{display:block;font-size:12px;margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pp .mc small{display:block;color:var(--dim);font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#pp .mrow{display:flex;gap:10px;align-items:center;padding:7px 8px;border-radius:7px;cursor:pointer;font-size:12px}#pp .mrow:hover{background:rgba(var(--ovc),.1)}#pp .mrow i{font-style:normal;color:var(--dim);width:18px;text-align:right;font-size:11px}#pp .mrow span{flex:1;min-width:0}#pp .mrow span b{display:block;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pp .mrow small{color:var(--dim);font-size:10.5px}
#pp .mgo{display:block;width:100%;padding:9px;border-radius:19px;border:0;background:var(--accent);color:#fff;font-weight:700;font-size:13px;cursor:pointer;margin:8px 0}#pp .mnote{color:var(--dim);font-size:10.5px;line-height:1.35;margin-top:6px}#pp .mcode{font-size:28px;font-weight:700;letter-spacing:4px;text-align:center;color:var(--accent);margin:6px 0}
#pp .mlnk{color:var(--accent);cursor:pointer;font-size:11px}#pp .mpills{display:flex;gap:6px;margin-bottom:8px}#pp .mpills b{padding:3px 11px;border-radius:12px;border:1px solid rgba(var(--ovc),.18);font-weight:500;font-size:11px;cursor:pointer}#pp .mpills b.on{background:rgba(var(--ovc),.14)}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
/* invented library; track names reuse the demo's generated tones so there is always something to hear */
const T=(n,a,al,d)=>({t:n,a,al,d});
const LIB={
 spotify:{playlists:[
   {id:'liked',n:'Liked Songs',s:'Your saved tracks',c:['#7b5cff','#2ee6c5'],ic:'♥',tr:[T('Neon Drive','Kite Harbor','Glass Mountains','3:21'),T('Low Orbit','Mono Atlas','Low Orbit','4:05'),T('Glass Mountains','Kite Harbor','Glass Mountains','3:48')]},
   {id:'p1',n:'Late Night Drive',s:'You · 5 tracks',c:['#ff5f6d','#ffc371'],ic:'♪',tr:[T('Neon Drive','Kite Harbor','Glass Mountains','3:21'),T('Midnight Compile','Mono Atlas','Low Orbit','3:05'),T('Tiling Window Blues','Reed','Dwindle','4:12'),T('Low Orbit','Mono Atlas','Low Orbit','4:05'),T('Glass Mountains','Kite Harbor','Glass Mountains','3:48')]},
   {id:'p2',n:'Focus Mode',s:'Spotify · 120 tracks',c:['#11998e','#38ef7d'],ic:'♪',tr:[T('Low Orbit','Mono Atlas','Low Orbit','4:05'),T('Glass Mountains','Kite Harbor','Glass Mountains','3:48'),T('Midnight Compile','Mono Atlas','Low Orbit','3:05')]}],
  albums:[
   {id:'a1',n:'Glass Mountains',s:'Kite Harbor · 3 tracks',c:['#4776e6','#8e54e9'],ic:'♪',tr:[T('Neon Drive','Kite Harbor','Glass Mountains','3:21'),T('Glass Mountains','Kite Harbor','Glass Mountains','3:48'),T('Snow Line','Kite Harbor','Glass Mountains','5:02')]},
   {id:'a2',n:'Low Orbit',s:'Mono Atlas · 3 tracks',c:['#232526','#5c7a99'],ic:'♪',tr:[T('Low Orbit','Mono Atlas','Low Orbit','4:05'),T('Midnight Compile','Mono Atlas','Low Orbit','3:05'),T('Docking','Mono Atlas','Low Orbit','4:40')]}]},
 youtube:{playlists:[
   {id:'LL',n:'Liked videos',s:'Music you liked',c:['#ff0844','#ffb199'],ic:'♥',tr:[T('Neon Drive (official audio)','Kite Harbor','','3:22'),T('Low Orbit (live)','Mono Atlas','','4:11')]},
   {id:'PL1',n:'Chill mix',s:'You · 3 videos',c:['#f7971e','#ffd200'],ic:'♪',tr:[T('Glass Mountains','Kite Harbor','','3:48'),T('Midnight Compile','Mono Atlas','','3:05'),T('Tiling Window Blues','Reed','','4:12')]}]}};
const M=window.MUS={tab:0,lib:'playlists',open:null,code:null};
const loginWindow=svc=>{const name=svc==='spotify'?'Spotify':'YouTube Music',acc=S.mus=S.mus||{spotify:false,youtube:false};
  const ov=el('div',{style:'position:fixed;inset:0;z-index:99999;background:#000a;display:flex;align-items:center;justify-content:center'}),
   bx=el('div',{style:'width:min(440px,94vw);background:#0b1f30;border:1px solid #2a4a63;border-radius:12px;overflow:hidden;color:#e4f1f8;font:13px system-ui'}),
   inp='background:#06141f;color:#e4f1f8;border:1px solid #2a4a63;border-radius:8px;padding:9px 11px;font:inherit;width:100%;box-sizing:border-box;margin:4px 0 10px';
  bx.innerHTML='<div style="background:#08151f;padding:9px 14px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1d3d57"><b>Claude Music</b><span id=lx style="cursor:pointer;padding:2px 8px">✕</span></div><div style="padding:18px 20px"><div style="font-size:11px;color:#8fb0c4;margin-bottom:12px">🔒 '+(svc==='spotify'?'accounts.example/login':'accounts.example/signin')+' <span style="opacity:.7">(stand-in page for the demo)</span></div><h3 style="margin:0 0 4px">Log in to '+name+'</h3><div style="color:#8fb0c4;font-size:12px;margin-bottom:12px">Use any text: nothing leaves this page.</div><label>Email or username</label><input id=lu style="'+inp+'"><label>Password</label><input id=lp type=password style="'+inp+'"><button id=lg style="width:100%;padding:10px;border-radius:20px;border:0;background:var(--accent,#2aa6d6);color:#001;font-weight:700;cursor:pointer">Log in</button></div>';
  ov.append(bx);document.body.append(ov);bx.querySelector('#lx').onclick=()=>ov.remove();
  bx.querySelector('#lg').onclick=()=>{const b=bx.querySelector('#lg');b.textContent='Signing in…';setTimeout(()=>{acc[svc]=true;save();ov.remove();toast('Signed in to '+name+' (demo account)');rerender()},900)};};
const sig=()=>(S.mus=S.mus||{spotify:false,youtube:false});
const rerender=()=>{const pp=$('#pp');if(pp.dataset.id==='music'&&pp.classList.contains('show')){pp.innerHTML='';POP.music(pp,true)}};
const playTrack=(tr,list,i)=>{const k=TRACKS.findIndex(x=>x[0]===tr.t);MU.i=k>=0?k:(i%TRACKS.length);MU.pos=0;if(!MU.play)muToggle();else{}M.tab=0;toast('Playing '+tr.t);rerender()};
const orig=POP.music;
POP.music=(pp,re)=>{
  if(pp!==$('#pp')){rerender();return}   /* the original widget re-draws itself into the box it was given: redraw the whole popup instead */
  if(re)pp.innerHTML='';pp.style.width=Math.min(400,innerWidth-24)+'px';
  pp.append(el('h4',{},'Music'));
  pp.append(el('div',{class:'mtabs'},['Now playing','Spotify','YouTube Music'].map((n,i)=>el('b',{class:M.tab===i?'on':'',onclick:()=>{M.tab=i;M.open=null;rerender()}},n))));
  if(M.tab===0){const box=el('div');pp.append(box);orig(box,false);box.querySelector('h4')&&box.querySelector('h4').remove();
    // the original draws into the popup itself; move what it drew into our box so the tabs stay on top
    return}
  const svc=M.tab===1?'spotify':'youtube',name=svc==='spotify'?'Spotify':'YouTube',acc=sig();
  if(!acc[svc]){
    pp.append(el('div',{style:'font-weight:700;font-size:13px;margin-bottom:4px'},'Sign in to '+name),el('div',{class:'mnote',style:'font-size:11px;margin:0 0 8px'},svc==='spotify'?'Your playlists, saved albums and Liked Songs appear here. On the installed desktop, playing from the widget needs Spotify Premium and the Spotify app open; otherwise items open in the Spotify app.':'Your YouTube and YouTube Music playlists and Liked videos appear here and play in Avenger Player (mpv + yt-dlp). YouTube has no album list: YouTube Music albums show up as playlists.'));
    if(M.code){pp.append(el('div',{class:'mcode'},M.code),el('div',{class:'mnote',style:'text-align:center'},'Enter this code at google.com/device… (waiting, the demo approves it for you in a moment)'));return}
    pp.append(el('button',{class:'mgo',onclick:()=>loginWindow(svc)},svc==='spotify'?'Sign in with Spotify':'Sign in with Google'),
      el('div',{class:'mnote'},'A small browser window opens on the service\'s own sign-in page. Your password goes only to the service; only sign-in cookies stay on the computer. Demo: the window that opens is a stand-in, nothing is sent anywhere, and tracks play generated tones. On the installed desktop it is the real page and it plays there; what is playing shows here, on your media keys and in playerctl.'));
    return}
  const hdr=el('div',{style:'display:flex;justify-content:space-between;font-size:11px;color:var(--dim);margin-bottom:6px'},[el('span',{},'Demo account'),el('span',{style:'display:flex;gap:12px'},[el('span',{class:'mlnk',onclick:()=>{toast('Library refreshed')}},'Refresh'),el('span',{class:'mlnk',onclick:()=>{acc[svc]=false;M.open=null;save();toast('Signed out of '+name);rerender()}},'Sign out')])]);
  pp.append(hdr);
  if(M.open){const c=M.open;
    pp.append(el('div',{style:'display:flex;align-items:center;gap:10px;margin-bottom:6px'},[el('span',{class:'mlnk',style:'font-size:12px',onclick:()=>{M.open=null;rerender()}},'‹ Back'),el('b',{style:'flex:1;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis'},c.n),el('button',{class:'btn s',onclick:()=>playTrack(c.tr[0],c,0)},'▶ Play all')]));
    c.tr.forEach((tr,i)=>pp.append(el('div',{class:'mrow',onclick:()=>playTrack(tr,c,i)},[el('i',{},i+1),el('span',{},[el('b',{},tr.t),el('small',{},tr.a+(tr.al?' · '+tr.al:''))]),el('small',{},tr.d)])));
    return}
  if(svc==='spotify')pp.append(el('div',{class:'mpills'},[['playlists','Playlists'],['albums','Albums']].map(([k,l])=>el('b',{class:M.lib===k?'on':'',onclick:()=>{M.lib=k;rerender()}},l))));
  const items=svc==='spotify'?LIB.spotify[M.lib]:LIB.youtube.playlists;
  pp.append(el('div',{class:'mgrid'},items.map(c=>el('div',{class:'mc',onclick:()=>{M.open=c;rerender()}},[el('div',{class:'cv',style:`background:linear-gradient(145deg,${c.c[0]},${c.c[1]})`},c.ic),el('b',{},c.n),el('small',{},c.s)]))));
};
})();
