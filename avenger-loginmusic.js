/* Avenger Desktop demo: your songs, played inside the taskbar music widget (Now playing tab), starting at sign-in.
   Songs play to the end and the list repeats; the Avenger Music app can replace the list with any search.
   YouTube's player does the playing (same API the claudemods site uses in site/assets/js/music.js).
   It turns down while a desktop sound plays and then comes back. */
(()=>{
const CLIP=40;
const SONGS=[
  {id:'YlDkuFPmPSI',t:'Shoyu',a:'AMPRS&ND'},
  {id:'Uq3tfBl9hFk',t:'Rock The Party',a:'Ellie Scougall'},
  {id:'LKSCg9XOSgo',t:'On The Low (feat. RAEJMQ)',a:'NightFunk'},
  {id:'pVrb7jU4dp8',t:'No Hesitating',a:'Joe Rolét'},
  {id:'X1gIsY70MxQ',t:"A special groove (Let's groove) [feat. George Morel]",a:'Job De Jong'},
  {id:'Ek3XvCRvIZo',t:'Electric KISS',a:'VOLUNIX'}];
const st=document.createElement('style');st.textContent=`
#lmus{position:fixed;left:-9999px;top:0;width:288px;height:162px;border-radius:10px;overflow:hidden;pointer-events:none}
#lmus iframe{width:100%;height:100%;border:0}
#pp .lmv{width:288px;max-width:100%;height:162px;margin:0 auto 8px;border-radius:10px;background:#05060d}
#pp .lmt{font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pp .lma{color:var(--dim);font-size:12px}
#pp .lmbar{height:5px;border-radius:3px;background:rgba(var(--ovc),.18);overflow:hidden;margin:8px 0 3px}#pp .lmbar i{display:block;height:100%;width:0;background:#00ffff}
#pp .lmtime{display:flex;justify-content:center;gap:4px;color:var(--dim);font-size:11px}#pp .lmtime span+span:not(:empty)::before{content:'/ '}#pp details.lmmore{margin-top:8px}#pp details.lmmore summary{cursor:pointer;font-size:12px;opacity:.75;list-style:none;text-align:center}
#pp .lmfull{display:flex;justify-content:space-between;align-items:center;padding:8px 2px;font-size:12px;cursor:pointer}
#pp .lmfull u{width:40px;height:22px;border-radius:11px;background:rgba(var(--ovc),.25);position:relative;text-decoration:none;flex:none}#pp .lmfull u:after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .15s}
#pp .lmfull.on u{background:#00ffff}#pp .lmfull.on u:after{left:21px;background:#06223b}`;document.head.append(st);
const host=document.createElement('div');host.id='lmus';host.innerHTML='<div id="lmusv"></div>';document.body.append(host);

const failed=new Set();
let p=null,ready=false,wanted=false,at=0,ducked=false,timer=0,changing=false;
const full=()=>!!S.musFull;
const level=()=>Math.round((typeof S!=='undefined'&&S.vol!==undefined?S.vol:60)*(S.mute?0:1));
const target=()=>ducked?Math.round(level()*.35):level();
const playing=()=>ready&&p.getPlayerState()===1;
function fade(){if(!ready)return;clearInterval(timer);const from=p.getVolume(),to=target();let i=0;timer=setInterval(()=>{i++;p.setVolume(Math.round(from+(to-from)*i/8));if(i>=8)clearInterval(timer)},30)}
function go(n){at=(n+SONGS.length)%SONGS.length;changing=true;if(ready){wanted=true;p.loadVideoById(SONGS[at].id);p.setVolume(target())}redraw()}
function toggle(){if(!ready)return;if(playing()){wanted=false;p.pauseVideo()}else{wanted=true;p.playVideo()}}
function build(){p=new YT.Player('lmusv',{width:'288',height:'162',videoId:SONGS[0].id,playerVars:{playsinline:1,rel:0,controls:0,disablekb:1},events:{
  onReady:()=>{ready=true;p.setVolume(target());if(wanted)p.playVideo()},
  onStateChange:e=>{if(e.data===0)go(at+1);if(e.data===1){changing=false;failed.delete(at)}tick()},
  /* a song YouTube will not play here (error 101, 150 or 153) is skipped; it gets another try next time round */
  onError:e=>{Music.lastError={code:e.data,song:at+1};failed.add(at);if(failed.size<SONGS.length)go(at+1)}}})}
/* load the player early, so the click on the sign-in screen can start it */
const prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{prev&&prev();build()};
const tag=document.createElement('script');tag.src='https://www.youtube.com/iframe_api';document.head.append(tag);

/* ---- the widget: the Now playing tab ---- */
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function draw(box){
  const s=SONGS[at];
  if(location.protocol==='file:')box.append(el('div',{style:'font-size:12px;margin-bottom:8px;color:#ffb347'},'YouTube cannot play when the page is opened as a file. Start it with start-demo.sh in the demo folder.'));
  box.append(el('div',{class:'lmv'}),el('div',{class:'lmt'},s.t),el('div',{class:'lma'},s.a),
    el('div',{class:'lmbar'},el('i')),el('div',{class:'lmtime'},[el('span',{},'0:00'),el('span',{},'')]),
    el('div',{class:'ctl'},[el('button',{title:'Previous song',onclick:e=>{e.stopPropagation();go(at-1)}},'⏮'),
      el('button',{class:'lmpp',title:'Play or pause',onclick:e=>{e.stopPropagation();toggle()}},playing()?'⏸':'▶'),
      el('button',{title:'Next song',onclick:e=>{e.stopPropagation();go(at+1)}},'⏭')]),
    el('details',{class:'lmmore'},[el('summary',{},'Demo songs'),el('div',{class:'lmfull'+(full()?' on':''),onclick:e=>{e.stopPropagation();S.musFull=!full();save();e.currentTarget.classList.toggle('on',full());tick()}},[el('span',{},'Play full songs'),el('u')]),
    ...SONGS.map((x,i)=>el('div',{class:'li',style:i===at?'color:var(--accent)':'',onclick:e=>{e.stopPropagation();go(i)}},[el('span',{},(i===at?'▶ ':'♪ ')+x.t),el('small',{},failed.has(i)?'cannot play here':x.a)]))]));
}
const base=POP.music;
POP.music=(pp,re)=>{base(pp,re);if(pp!==$('#pp'))return;if(!window.MUS||MUS.tab===0){const box=pp.lastElementChild;box.innerHTML='';draw(box);place();tick()}};
function redraw(){const pp=$('#pp');if(pp.dataset.id==='music'&&pp.classList.contains('show')&&(!window.MUS||MUS.tab===0)){const y=pp.scrollTop;pp.innerHTML='';POP.music(pp,true);pp.scrollTop=y}}
/* the video sits over its space in the widget; with the widget closed it waits off screen and keeps playing */
function place(){const pp=$('#pp'),slot=pp.classList.contains('show')&&pp.dataset.id==='music'&&pp.querySelector('.lmv');
  if(!slot||document.querySelector('.lg')){host.style.left='-9999px';return}
  const r=slot.getBoundingClientRect(),o=pp.getBoundingClientRect();
  if(r.top<o.top-4||r.bottom>o.bottom+4){host.style.left='-9999px';return}
  Object.assign(host.style,{zIndex:(parseInt(getComputedStyle(pp).zIndex)||50)+1,left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'})}
function tick(){
  if(!ready)return;const now=p.getCurrentTime()||0,len=p.getDuration()||0,end=full()?len:Math.min(CLIP,len||CLIP);
  if(!full()&&!changing&&playing()&&now>=CLIP){go(at+1);return}
  const pp=$('#pp'),bar=pp.querySelector('.lmbar i');if(!bar)return;
  bar.style.width=(end?Math.min(100,now/end*100):0)+'%';
  const t=pp.querySelectorAll('.lmtime span');t[0].textContent=mmss(now);t[1].textContent=end?mmss(end):'';
  pp.querySelector('.lmpp').textContent=playing()?'⏸':'▶'}
setInterval(tick,500);setInterval(place,100);

const Music=window.DemoMusic={
  song(){return SONGS[at]},
  songs(){return SONGS}, index(){return at}, go(n){go(n)}, toggle(){toggle()},
  /* replace the queue (a search result, a playlist) and start it */
  queue(list,n){SONGS.length=0;SONGS.push(...list);failed.clear();wanted=true;go(n||0)},
  add(s){SONGS.push(s);redraw()},
  time(){return ready?[p.getCurrentTime()||0,p.getDuration()||0]:[0,0]},
  seekTo(s){if(ready)p.seekTo(s,true)},
  ready(){return ready},
  playing(){return playing()},
  info(){return ready?{state:p.getPlayerState(),volume:p.getVolume(),time:Math.round(p.getCurrentTime()),song:at+1}:null},
  next(){go(at+1)},
  play(n){go(n-1)},
  seek(s){if(ready)p.seekTo(s,true)},
  start(){wanted=true;if(ready){p.setVolume(target());p.playVideo()}},
  stop(){wanted=false;if(ready)p.pauseVideo()}};
addEventListener('sfxduck',e=>{ducked=e.detail;fade()});
addEventListener('input',()=>setTimeout(fade,0));            /* the volume slider moves the music too */
/* avenger-login.js starts the music at sign-in; signing out stops it */
if(window.Sounds){const play=Sounds.play;Sounds.play=function(ev){if(ev==='logout')Music.stop();return play.apply(this,arguments)}}
})();
