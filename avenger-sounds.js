/* Avenger Sounds (demo) — same events/defaults as the native Sounds singleton. Clicks are OFF by default. */
(()=>{
const EV=[['login','Login','login','login-pulse'],['logout','Logout / shutdown','logout','logout-fade'],['notify','Notification','notify','notify-pluck'],['click','Mouse click','click','click-soft'],
['error','Error','sys','sys-error'],['warning','Warning','sys','sys-warning'],['success','Success','sys','sys-success'],['volume','Volume change','sys','sys-volume'],
['chargerin','Charger plugged in','sys','sys-charger-in'],['chargerout','Charger unplugged','sys','sys-charger-out'],['plug','Device connected','sys','sys-plug'],['unplug','Device removed','sys','sys-unplug'],['trash','Empty trash','sys','sys-trash'],['screenshot','Screenshot','sys','sys-screenshot']];
const BUILTIN=['click-bubble','click-mechanical','click-pop','click-soft','click-tick','click-typewriter','login-chime','login-claudemods','login-orbit','login-pulse','logout-claudemods','logout-descend','logout-fade',
'notify-bubble','notify-claudemods','notify-glass','notify-marimba','notify-ping','notify-pluck','notify-soft','notify-twotone','sys-charger-in','sys-charger-out','sys-error','sys-plug','sys-screenshot','sys-success','sys-trash','sys-unplug','sys-volume','sys-warning'];
const G=id=>EV.find(e=>e[0]===id)[2];
const nice=n=>n.replace(/-/g,' ').replace(/^./,c=>c.toUpperCase());
const cs=()=>(S.snd=S.snd||{});
const cfg=()=>{const c=cs();if(c.enabled===undefined)c.enabled=true;if(c.clicks===undefined)c.clicks=false;if(c.volume===undefined)c.volume=80;c.file=c.file||{};c.on=c.on||{};return c};
const custom={}; // name -> object URL (session only; files can't be stored in localStorage)
const url=n=>custom[n]||`sounds/${n}.ogg`;
/* browsers only allow sound after the first click or key press: a sound asked for earlier (the login chime) waits for it */
let unlocked=false;const pending=[];
const unlock=()=>{if(unlocked)return;unlocked=true;setTimeout(()=>pending.splice(0).forEach(f=>f()),0)};
['pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,unlock,{capture:true,passive:true}));
/* while an event sound plays, anything that is playing music is turned down, then put back to exactly the volume it had */
const playing=()=>[...document.querySelectorAll('audio,video')].filter(m=>!m.paused&&!m.ended&&m.volume>0);
let depth=0;const saved=new Map();
const ramp=(m,to)=>{clearInterval(m.__rt);const from=m.volume;let i=0;m.__rt=setInterval(()=>{i++;try{m.volume=Math.max(0,Math.min(1,from+(to-from)*i/8))}catch(e){}if(i>=8)clearInterval(m.__rt)},25)};
const duck=()=>{if(depth++>0)return;playing().forEach(m=>{saved.set(m,m.volume);ramp(m,m.volume*.35)});window.__sfxDuck=true;dispatchEvent(new CustomEvent('sfxduck',{detail:true}))};
const unduck=()=>{if(depth<=0)return;if(--depth>0)return;saved.forEach((v,m)=>ramp(m,v));saved.clear();window.__sfxDuck=false;dispatchEvent(new CustomEvent('sfxduck',{detail:false}))};
const Sounds={
  options(ev){const g=G(ev);return BUILTIN.filter(n=>n.startsWith(g+'-')).concat(Object.keys(custom)).map(n=>[n,custom[n]?nice(n)+' (yours)':nice(n.replace(/^[a-z]+-/,''))])},
  current(ev){const c=cfg();return c.file[ev]||EV.find(e=>e[0]===ev)[3]},
  play(ev,force,file){const c=cfg();if(!force){if(!c.enabled)return;if(ev==='click'&&!c.clicks)return;if(c.on[ev]===false)return}
    const a=new Audio(url(file||Sounds.current(ev)));a.volume=Math.max(0,Math.min(1,c.volume/100));
    if(ev==='click'){a.play().catch(()=>{});return}
    let done=false;const fin=()=>{if(done)return;done=true;unduck()};
    a.addEventListener('ended',fin);a.addEventListener('error',fin);setTimeout(fin,9000);
    duck();a.play().catch(()=>{fin();if(!unlocked&&ev==='login')pending.push(()=>Sounds.play(ev,force,file))})},
  addCustom(file){const n='custom-'+file.name.replace(/\.[^.]+$/,'').replace(/[^\w]+/g,'-');custom[n]=URL.createObjectURL(file);return n}
};
window.Sounds=Sounds;window.SOUND_EVENTS=EV;window.soundCfg=cfg;
// hooks: notifications + clicks + login
const _n=window.notify;window.notify=function(t,b){if(!S.dnd)Sounds.play('notify');return _n.apply(this,arguments)};
addEventListener('pointerdown',()=>Sounds.play('click'),true);

})();
