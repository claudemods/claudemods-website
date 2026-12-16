/* Avenger Desktop demo: the music widget, same tabs as the desktop's: Now playing, Spotify, YouTube Music, My music.
   Sign in opens the real site (open.spotify.com / music.youtube.com) in a window over the widget: no keys. */
(()=>{
const css=`#pp .mtabs{display:flex;gap:6px;margin:2px 0 10px;flex-wrap:wrap}#pp .mtabs b{padding:5px 13px;border-radius:15px;border:1px solid rgba(var(--ovc),.18);font-weight:500;font-size:12px;cursor:pointer}#pp .mtabs b.on{background:var(--accent);color:#fff;border-color:transparent}
#pp .mbar{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:9px;background:rgba(var(--ovc),.07);border:1px solid rgba(var(--ovc),.14);font-size:11px;margin-bottom:8px}#pp .mbar span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--dim)}
#pp .mbtn{padding:4px 11px;border-radius:13px;border:0;background:var(--accent);color:#fff;font-weight:600;font-size:11.5px;cursor:pointer}#pp .mbtn.g{background:rgba(var(--ovc),.14);color:var(--fg)}
#pp .mfield{display:flex;gap:6px;margin-bottom:8px}#pp .mfield input{flex:1;min-width:0;background:rgba(var(--ovc),.08);color:var(--fg);border:1px solid rgba(var(--ovc),.18);border-radius:16px;padding:7px 12px;font:inherit;font-size:12.5px}
#pp .mchips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}#pp .mchips b{padding:3px 11px;border-radius:12px;border:1px solid rgba(var(--ovc),.18);font-weight:500;font-size:11px;cursor:pointer}#pp .mchips b.on{background:var(--accent);color:#fff;border-color:transparent}
#pp .mrow{display:flex;gap:10px;align-items:center;padding:6px 6px;border-radius:8px;cursor:pointer;font-size:12px}#pp .mrow:hover{background:rgba(var(--ovc),.1)}#pp .mrow img{width:64px;height:36px;border-radius:5px;object-fit:cover;flex:none;background:#05060d}#pp .mrow span{flex:1;min-width:0}#pp .mrow span b{display:block;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pp .mrow small{color:var(--dim);font-size:10.5px}
#pp .mnote{color:var(--dim);font-size:10.5px;line-height:1.4;margin:6px 0}#pp iframe.msp{width:100%;height:540px;border:0;border-radius:12px;background:#0b0b0b}#pp .mhint{font-size:11px;color:#ffb347;margin:4px 0}#pp .mgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}#pp .mc{cursor:pointer;min-width:0}#pp .mc .cv{aspect-ratio:1;border-radius:9px;background:#142636 center/cover;display:flex;align-items:center;justify-content:center;font-size:28px;color:rgba(255,255,255,.8)}#pp .mc b{display:block;font-size:12px;margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pp .mc small{display:block;color:var(--dim);font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pp .mcode{font:12px monospace;word-break:break-all;background:rgba(var(--ovc),.08);padding:6px 8px;border-radius:7px;margin:4px 0;user-select:all}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const M=window.MUS={tab:0,sp:{kind:'playlist',id:'37i9dQZF1DXcBWIGoYBM5M',lib:null},yt:{q:'',res:null,busy:false,err:''},local:[]};
const rerender=()=>{const pp=$('#pp');if(pp.dataset.id==='music'&&pp.classList.contains('show')){const y=pp.scrollTop;pp.innerHTML='';POP.music(pp,true);pp.scrollTop=y}};
/* the real site, signed in like a person signs in, in a window that sits where the widget is (no keys, no API) */
const siteWin=svc=>{const u=svc==='spotify'?'https://open.spotify.com/':'https://music.youtube.com/',pp=$('#pp'),r=pp.getBoundingClientRect(),
  l=Math.round((window.screenX||0)+r.left),t=Math.round((window.screenY||0)+(window.outerHeight-window.innerHeight)+r.top);
  const w=window.open(u,'avenger-music-'+svc,`popup=yes,width=${Math.max(420,Math.round(r.width))},height=${Math.max(560,Math.round(r.height))},left=${l},top=${t}`);
  if(!w)toast('The window was blocked: allow pop-ups for this page, or open '+u.replace('https://','')+' in a tab');return w};
/* ================= optional: your library inside the widget (needs your own app key) ================= */
const LS=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('avmusic.'+k));if(v===null)localStorage.removeItem('avmusic.'+k);else localStorage.setItem('avmusic.'+k,JSON.stringify(v))}catch(e){return null}};
const REDIRECT=location.origin+location.pathname;            // the address to register as the redirect / authorised origin
const b64=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const rnd=n=>b64(crypto.getRandomValues(new Uint8Array(n)));
/* --- Spotify: Authorization Code with PKCE (no secret needed) --- */
const SPW='https://accounts.spotify.com';
const spToken=async body=>{const r=await fetch(SPW+'/api/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(body)});const j=await r.json();if(!r.ok)throw new Error(j.error_description||j.error||'Spotify refused the sign-in');return j};
const spSave=j=>{const o=LS('sp')||{};LS('sp',{...o,access:j.access_token,refresh:j.refresh_token||o.refresh,exp:Date.now()+(j.expires_in-60)*1000})};
async function spAccess(){const o=LS('sp');if(!o)return null;if(Date.now()<o.exp)return o.access;if(!o.refresh)return null;spSave(await spToken({grant_type:'refresh_token',refresh_token:o.refresh,client_id:LS('spid')}));return LS('sp').access}
async function spApi(path){const t=await spAccess();if(!t)throw new Error('Signed out');const r=await fetch(path.startsWith('http')?path:'https://api.spotify.com/v1'+path,{headers:{Authorization:'Bearer '+t}});if(r.status===401){LS('sp',null);throw new Error('Spotify session ended: sign in again')}if(!r.ok)throw new Error('Spotify said '+r.status);return r.json()}
async function spStart(){const id=LS('spid');if(!id){toast('Paste your Spotify Client ID first');return}
  const ver=rnd(64),ch=b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ver))),state='avspotify.'+rnd(8);
  sessionStorage.setItem('avmusic.ver',ver);localStorage.setItem('avmusic.state',state);
  const u=SPW+'/authorize?'+new URLSearchParams({client_id:id,response_type:'code',redirect_uri:REDIRECT,code_challenge_method:'S256',code_challenge:ch,state,scope:'playlist-read-private playlist-read-collaborative user-library-read'});
  if(!window.open(u,'avenger-music-signin','popup=yes,width=500,height=760'))location.href=u}
/* the sign-in window lands back on this page with ?code=…: finish the sign-in, tell the page that opened it, close */
(async()=>{const q=new URLSearchParams(location.search),code=q.get('code'),st=q.get('state')||'';
  if(!code||!st.startsWith('avspotify.')||st!==localStorage.getItem('avmusic.state'))return;
  history.replaceState(null,'',location.pathname);
  try{spSave(await spToken({grant_type:'authorization_code',code,redirect_uri:REDIRECT,client_id:LS('spid'),code_verifier:sessionStorage.getItem('avmusic.ver')}));
    localStorage.setItem('avmusic.signedin',String(Date.now()));if(window.opener){window.close()}else{setTimeout(()=>{toast('Signed in to Spotify');M.tab=1;rerender()},1200)}}
  catch(e){setTimeout(()=>toast('Spotify sign-in failed: '+e.message),1200)}})();
addEventListener('storage',e=>{if(e.key==='avmusic.signedin'){M.sp.lib=null;rerender();toast('Signed in to Spotify')}});
/* --- Google / YouTube: Google Identity Services token flow --- */
let gisReady=null;const gis=()=>gisReady=gisReady||new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=ok;s.onerror=()=>no(new Error('Google sign-in could not load'));document.head.append(s)});
async function ytStart(){const id=LS('ytid');if(!id){toast('Paste your Google Client ID first');return}
  try{await gis();google.accounts.oauth2.initTokenClient({client_id:id,scope:'https://www.googleapis.com/auth/youtube.readonly',callback:r=>{if(r.error){toast('Google sign-in: '+r.error);return}LS('yt',{access:r.access_token,exp:Date.now()+(r.expires_in-60)*1000});M.yt.lib=null;rerender();toast('Signed in to YouTube')}}).requestAccessToken()}catch(e){toast(e.message)}}
const ytTok=()=>{const o=LS('yt');return o&&Date.now()<o.exp?o.access:null};
async function ytApi(path){const t=ytTok();if(!t){LS('yt',null);throw new Error('YouTube session ended: sign in again')}const r=await fetch('https://www.googleapis.com/youtube/v3/'+path,{headers:{Authorization:'Bearer '+t}});const j=await r.json();if(!r.ok)throw new Error((j.error&&j.error.message)||'YouTube said '+r.status);return j}
const setupCard=(pp,svc)=>{const sp=svc==='spotify',key=sp?'spid':'ytid',inp=el('input',{placeholder:sp?'Spotify Client ID':'Google OAuth Client ID',value:LS(key)||'',style:'width:100%;box-sizing:border-box;margin:4px 0 8px;background:rgba(var(--ovc),.08);color:var(--fg);border:1px solid rgba(var(--ovc),.18);border-radius:8px;padding:8px 10px;font:inherit;font-size:12px'});
  pp.append(el('div',{style:'font-weight:700;font-size:13px'},'Sign in to '+(sp?'Spotify':'YouTube Music')),
    el('div',{class:'mnote'},sp?'Your playlists, albums and Liked Songs appear here. Spotify needs an app key of your own (free): create an app at developer.spotify.com/dashboard, add this Redirect URI, and paste its Client ID:':'Your YouTube playlists and liked videos appear here. Google needs an app key of your own (free): in console.cloud.google.com create an OAuth client of type Web application, enable the YouTube Data API v3, add this as an Authorised JavaScript origin, and paste its Client ID:'),
    el('div',{class:'mcode'},sp?REDIRECT:location.origin),inp,
    el('button',{class:'mbtn',onclick:()=>{const v=inp.value.trim();if(!v){toast('Paste the Client ID first');return}LS(key,v);sp?spStart():ytStart()}},sp?'Sign in with Spotify':'Sign in with Google'),
    el('div',{class:'mnote'},'The key and your sign-in stay in this browser only. The sign-in itself happens on '+(sp?'Spotify':'Google')+'\'s own page. '+(sp?'Spotify requires an https address or http://127.0.0.1:PORT for the Redirect URI, so open this demo at 127.0.0.1 rather than localhost.':'')))};
/* ---- YouTube: search through public Piped / Invidious servers (YouTube's own search needs a key); the first one that answers is used ---- */
const SERVERS=['https://api.piped.private.coffee','https://pipedapi.kavin.rocks','https://pipedapi.adminforge.de','https://pipedapi.leptons.xyz'];
const parse=j=>{const a=Array.isArray(j)?j:(j&&j.items)||[];return a.map(x=>{const id=x.videoId||(x.url&&(x.url.match(/[?&]v=([\w-]{11})/)||[])[1]);if(!id)return null;
  return{id,t:x.title||'',a:(x.uploaderName||x.author||'').replace(/ - Topic$/,''),d:x.duration||x.lengthSeconds||0}}).filter(Boolean)};
const ytSearch=async q=>{for(const s of SERVERS){try{const c=new AbortController();const to=setTimeout(()=>c.abort(),8000);
  const r=await fetch(`${s}/search?q=${encodeURIComponent(q)}&filter=music_songs`,{signal:c.signal});clearTimeout(to);if(!r.ok)continue;const l=parse(await r.json());if(l.length)return l}catch(e){}}
  throw new Error('No search server answered. Paste a YouTube link instead, or try again in a moment.')};
const mmss=s=>s?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'';
const videoId=t=>{const m=t.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/)||t.match(/^([\w-]{11})$/);return m&&m[1]};
const playList=(list,i)=>{if(!window.DemoMusic||!DemoMusic.queue){toast('The player is still loading');return}DemoMusic.queue(list.map(x=>({id:x.id,t:x.t,a:x.a})),i);S.musFull=true;save();M.tab=0;rerender();toast('Playing '+list[i].t)};
const doSearch=async()=>{const q=M.yt.q.trim();if(!q)return;const v=videoId(q);if(v){playList([{id:v,t:'YouTube video',a:q}],0);return}
  M.yt.busy=true;M.yt.err='';M.yt.res=null;rerender();try{M.yt.res=await ytSearch(q)}catch(e){M.yt.err=e.message}M.yt.busy=false;rerender()};
/* ---- Spotify: the official embedded player ---- */
const SP=[['Today\'s Top Hits','playlist','37i9dQZF1DXcBWIGoYBM5M'],['RapCaviar','playlist','37i9dQZF1DX0XUsuxWHRQd'],['Lofi Beats','playlist','37i9dQZF1DWWQRwui0ExPn'],['Peaceful Piano','playlist','37i9dQZF1DX4sWSpwq3LiO'],['All Out 2010s','playlist','37i9dQZF1DX5Ejj0EkURtP']];
const spLink=t=>{const m=t.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist|artist|episode|show)\/([A-Za-z0-9]+)/)||t.match(/spotify:(track|album|playlist|artist|episode|show):([A-Za-z0-9]+)/);return m&&{kind:m[1],id:m[2]}};
/* ---- My music: files from your own computer (nothing is uploaded: the browser plays them) ---- */
let audio=null;const aud=()=>audio||(audio=new Audio());
const pick=folder=>{const i=document.createElement('input');i.type='file';i.accept='audio/*';i.multiple=true;if(folder)i.webkitdirectory=true;
  i.onchange=()=>{M.local=[...i.files].filter(f=>/^audio\//.test(f.type)||/\.(mp3|flac|ogg|opus|wav|m4a|aac)$/i.test(f.name)).map(f=>({f,n:f.name.replace(/\.[^.]+$/,'')}));rerender()};i.click()};
const playLocal=i=>{if(window.DemoMusic&&DemoMusic.playing&&DemoMusic.playing())DemoMusic.stop();const a=aud();a.src=URL.createObjectURL(M.local[i].f);a.volume=(S.vol||60)/100;a.onended=()=>{if(i+1<M.local.length)playLocal(i+1)};a.play();M.cur=i;rerender()};
const orig=POP.music;
POP.music=(pp,re)=>{
  if(pp!==$('#pp')){rerender();return}
  if(re)pp.innerHTML='';pp.style.width=Math.min(420,innerWidth-24)+'px';
  pp.append(el('h4',{},'Music'));
  pp.append(el('div',{class:'mtabs'},['Now playing','Spotify','YouTube Music','My music'].map((n,i)=>el('b',{class:M.tab===i?'on':'',onclick:()=>{M.tab=i;if(i!==3&&audio&&!audio.paused)audio.pause();rerender()}},n))));
  if(M.tab===0){const box=el('div');pp.append(box);orig(box,false);box.querySelector('h4')&&box.querySelector('h4').remove();return}
  if(M.tab===1){
    const signed=!!LS('sp');
    pp.append(el('div',{class:'mbar'},[el('span',{},signed?'🔒 open.spotify.com · signed in':'🔒 open.spotify.com'),
      signed?el('button',{class:'mbtn g',onclick:()=>{LS('sp',null);M.sp.lib=null;M.sp.open=null;rerender();toast('Signed out of Spotify')}},'Sign out'):el('button',{class:'mbtn',onclick:()=>siteWin('spotify')},'Sign in'),]));
    if(window.DemoMusic&&DemoMusic.playing())DemoMusic.stop();
    const embed=(k,id)=>el('iframe',{class:'msp',src:`https://open.spotify.com/embed/${k}/${id}?utm_source=generator&theme=0`,allow:'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture',loading:'lazy'});
    if(!signed&&(M.sp.setup||false)){setupCard(pp,'spotify');return}
    if(signed){
      if(!M.sp.lib&&!M.sp.loading){M.sp.loading=true;M.sp.err='';(async()=>{try{const [pl,al,lk]=await Promise.all([spApi('/me/playlists?limit=50'),spApi('/me/albums?limit=50'),spApi('/me/tracks?limit=50')]);
        M.sp.lib={pl:pl.items.filter(Boolean).map(x=>({id:x.id,n:x.name,s:(x.tracks&&x.tracks.total||0)+' tracks',img:x.images&&x.images[0]&&x.images[0].url,k:'playlist'})),
          al:al.items.map(x=>x.album).map(x=>({id:x.id,n:x.name,s:(x.artists[0]||{}).name,img:x.images&&x.images[0]&&x.images[0].url,k:'album'})),
          lk:lk.items.map(x=>x.track).filter(Boolean).map(x=>({id:x.id,n:x.name,s:x.artists.map(a=>a.name).join(', '),k:'track'}))}}catch(e){M.sp.err=e.message}M.sp.loading=false;rerender()})()}
      if(M.sp.err)pp.append(el('div',{class:'mhint'},M.sp.err));
      if(M.sp.loading)pp.append(el('div',{class:'mnote'},'Loading your library…'));
      if(M.sp.open){const o=M.sp.open;pp.append(el('div',{style:'display:flex;align-items:center;gap:10px;margin-bottom:6px'},[el('span',{class:'mbtn g',onclick:()=>{M.sp.open=null;rerender()}},'‹ Back'),el('b',{style:'flex:1;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'},o.n)]),embed(o.k,o.id));return}
      if(M.sp.lib){const L=M.sp.lib,v=M.sp.view||'pl';
        pp.append(el('div',{class:'mchips'},[['pl','Playlists'],['al','Albums'],['lk','Liked Songs']].map(([k,n])=>el('b',{class:v===k?'on':'',onclick:()=>{M.sp.view=k;rerender()}},n))));
        if(v==='lk')L.lk.forEach((x,i)=>pp.append(el('div',{class:'mrow',onclick:()=>{M.sp.open=x;rerender()}},[el('span',{},[el('b',{},x.n),el('small',{},x.s)])])));
        else pp.append(el('div',{class:'mgrid'},L[v].map(c=>el('div',{class:'mc',onclick:()=>{M.sp.open=c;rerender()}},[el('div',{class:'cv',style:c.img?`background-image:url(${c.img})`:''},c.img?'':'♪'),el('b',{},c.n),el('small',{},c.s)]))));
        if(!L[v].length&&v!=='lk'||v==='lk'&&!L.lk.length)pp.append(el('div',{class:'mnote'},'Nothing here yet.'));
        pp.append(el('div',{class:'mnote'},'Spotify plays in its own player. Signed in as you in this browser, it plays full songs (Premium) or the free tier.'));return}
      return}
    const inp=el('input',{placeholder:'Paste a Spotify link (song, album, playlist, artist)',onkeydown:e=>{if(e.key==='Enter')go.click()}}),go=el('button',{class:'mbtn',onclick:()=>{const l=spLink(inp.value);if(l){M.sp={...M.sp,...l};rerender()}else toast('That is not a Spotify link')}},'Play');
    pp.append(el('div',{class:'mchips'},SP.map(([n,k,id])=>el('b',{class:M.sp.id===id?'on':'',onclick:()=>{M.sp={...M.sp,kind:k,id};rerender()}},n))),el('div',{class:'mfield'},[inp,go]),embed(M.sp.kind,M.sp.id),
      el('div',{class:'mnote'},'Spotify limits this embedded player to 30-second previews until you are signed in to Spotify in this browser. Sign in opens open.spotify.com in a window right over the widget: log in there like on any website, then this player and that window both use your account.'));return}
  if(M.tab===2){
    const signed=!!ytTok();
    pp.append(el('div',{class:'mbar'},[el('span',{},signed?'🔒 music.youtube.com · signed in':'🔒 music.youtube.com'),
      signed?el('button',{class:'mbtn g',onclick:()=>{LS('yt',null);M.yt.lib=null;M.yt.open=null;rerender();toast('Signed out of YouTube')}},'Sign out'):el('button',{class:'mbtn',onclick:()=>siteWin('youtube')},'Sign in'),]));
    if(!signed&&M.yt.setup){setupCard(pp,'youtube')}
    if(signed){
      pp.append(el('div',{class:'mchips'},[['search','Search'],['lib','My library']].map(([k,n])=>el('b',{class:(M.yt.view||'search')===k?'on':'',onclick:()=>{M.yt.view=k;rerender()}},n))));
      if((M.yt.view||'search')==='lib'){
        if(!M.yt.lib&&!M.yt.loading){M.yt.loading=true;M.yt.err='';(async()=>{try{const [pl,ch]=await Promise.all([ytApi('playlists?part=snippet,contentDetails&mine=true&maxResults=50'),ytApi('channels?part=contentDetails&mine=true')]);
          const likes=(((ch.items||[])[0]||{}).contentDetails||{}).relatedPlaylists;const th=x=>x.snippet.thumbnails&&(x.snippet.thumbnails.medium||x.snippet.thumbnails.default||{}).url;
          M.yt.lib=[...(likes&&likes.likes?[{id:likes.likes,n:'Liked videos',s:'Music you liked',img:''}]:[]),...pl.items.map(x=>({id:x.id,n:x.snippet.title,s:x.contentDetails.itemCount+' videos',img:th(x)}))]}catch(e){M.yt.err=e.message}M.yt.loading=false;rerender()})()}
        if(M.yt.err)pp.append(el('div',{class:'mhint'},M.yt.err));if(M.yt.loading)pp.append(el('div',{class:'mnote'},'Loading your library…'));
        if(M.yt.open){const o=M.yt.open;pp.append(el('div',{style:'display:flex;align-items:center;gap:10px;margin-bottom:6px'},[el('span',{class:'mbtn g',onclick:()=>{M.yt.open=null;rerender()}},'‹ Back'),el('b',{style:'flex:1;font-size:13px'},o.n),o.items&&el('button',{class:'mbtn',onclick:()=>playList(o.items,0)},'▶ Play all')].filter(Boolean)));
          (o.items||[]).forEach((x,i)=>pp.append(el('div',{class:'mrow',onclick:()=>playList(o.items,i)},[el('img',{src:`https://i.ytimg.com/vi/${x.id}/mqdefault.jpg`,loading:'lazy'}),el('span',{},[el('b',{},x.t),el('small',{},x.a)])])));
          if(!o.items)pp.append(el('div',{class:'mnote'},'Loading…'));return}
        if(M.yt.lib)pp.append(el('div',{class:'mgrid'},M.yt.lib.map(c=>el('div',{class:'mc',onclick:async()=>{M.yt.open={...c};rerender();try{const j=await ytApi('playlistItems?part=snippet&maxResults=50&playlistId='+c.id);M.yt.open.items=j.items.filter(x=>x.snippet.resourceId&&x.snippet.title!=='Private video'&&x.snippet.title!=='Deleted video').map(x=>({id:x.snippet.resourceId.videoId,t:x.snippet.title,a:(x.snippet.videoOwnerChannelTitle||'').replace(/ - Topic$/,'')}))}catch(e){M.yt.err=e.message;M.yt.open.items=[]}rerender()}},[el('div',{class:'cv',style:c.img?`background-image:url(${c.img})`:''},c.img?'':'♥'),el('b',{},c.n),el('small',{},c.s)]))));
        return}}
    const inp=el('input',{placeholder:'Search songs, or paste a YouTube link',value:M.yt.q,oninput:e=>M.yt.q=e.target.value,onkeydown:e=>{if(e.key==='Enter')doSearch()}});
    pp.append(el('div',{class:'mfield'},[inp,el('button',{class:'mbtn',onclick:doSearch},'Search')]));
    if(M.yt.busy)pp.append(el('div',{class:'mnote'},'Searching…'));
    if(M.yt.err)pp.append(el('div',{class:'mhint'},M.yt.err));
    if(!M.yt.res&&!M.yt.busy)pp.append(el('div',{class:'mchips'},['Lofi hip hop','Synthwave','Chill house','Top hits','Classical piano','Drum and bass'].map(n=>el('b',{onclick:()=>{M.yt.q=n;doSearch()}},n))));
    if(M.yt.res){pp.append(el('div',{style:'display:flex;justify-content:flex-end;margin-bottom:4px'},el('button',{class:'mbtn',onclick:()=>playList(M.yt.res,0)},'▶ Play all')));
      M.yt.res.forEach((x,i)=>pp.append(el('div',{class:'mrow',onclick:()=>playList(M.yt.res,i)},[el('img',{src:`https://i.ytimg.com/vi/${x.id}/mqdefault.jpg`,loading:'lazy'}),el('span',{},[el('b',{},x.t),el('small',{},x.a)]),el('small',{},mmss(x.d))])))}
    pp.append(el('div',{class:'mnote'},'Songs play in the Now playing tab. Sign in opens music.youtube.com in a window right over the widget: sign in there like on any website and play from it.'));return}
  /* My music */
  pp.append(el('div',{class:'mfield'},[el('button',{class:'mbtn',onclick:()=>pick(true)},'Folder…'),el('button',{class:'mbtn g',onclick:()=>pick(false)},'Open file…')]));
  if(!M.local.length)pp.append(el('div',{class:'mnote'},'Pick a folder or files from your computer; they play right here and are never uploaded.'));
  M.local.forEach((x,i)=>pp.append(el('div',{class:'mrow',style:M.cur===i?'color:var(--accent)':'',onclick:()=>playLocal(i)},[el('span',{},[el('b',{},(M.cur===i?'▶ ':'♪ ')+x.n)])])));
};
/* the Spotify and YouTube Music pages are wider than the widget: the widget scrolls left to right with a bar you can see and drag */
const scrollCss=document.createElement("style");scrollCss.textContent='#pp[data-id=music]{overflow-x:auto;scrollbar-width:auto;scrollbar-color:var(--accent) rgba(var(--ovc),.14)}#pp[data-id=music]::-webkit-scrollbar{height:14px;width:12px}#pp[data-id=music]::-webkit-scrollbar-track{background:rgba(var(--ovc),.14);border-radius:7px}#pp[data-id=music]::-webkit-scrollbar-thumb{background:var(--accent);border-radius:7px;border:2px solid transparent;background-clip:padding-box}#pp .mwide{min-width:760px}';document.head.append(scrollCss);
const _m=POP.music;
POP.music=(pp,re)=>{_m(pp,re);if(pp!==$('#pp'))return;if(M.tab!==1&&M.tab!==2)return;
  const kids=[...pp.children].filter(c=>!c.matches('h4,.mtabs,.mwide'));if(!kids.length)return;const w=el('div',{class:'mwide'});kids.forEach(k=>w.append(k));pp.append(w);pp.scrollLeft=0};
})();
