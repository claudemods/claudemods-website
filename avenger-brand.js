/* Product identity + the build notice in the bottom-right corner of the desktop (the demo's copy of src/brand.h and Wallpaper.qml).
   Like the evaluation / pre-release marks other desktops show: name, channel, version, build, and where to report problems.
   Hidden when the channel is "Release" and when switched off in Settings → About This System. */
(()=>{
const B=window.BRAND={name:'Avenger Desktop',version:'0.1.0',build:'15/12/2026',channel:'Development',website:'github.com/claudemods',
  notice:'',release:'Rolling release',discordUrl:'https://discord.gg/ScWVkBkGcX',githubUrl:'https://github.com/claudemods'};   // set discordUrl to your server's permanent invite
if(S.wm===undefined)S.wm=true;
const css=`#wm{position:absolute;right:8px;bottom:8px;text-align:right;color:#00ffff;font:700 14px/1.45 "Segoe UI",system-ui,sans-serif;pointer-events:none;user-select:none;z-index:2}
#wm a{pointer-events:auto;cursor:pointer}#wm a:hover{filter:brightness(1.6)}
#wm img{display:block;margin-left:auto}#wm span{color:#00ffff!important;display:block;padding-right:2px;font-size:11px;font-weight:800;-webkit-text-stroke:3px #160830;paint-order:stroke fill}#wm .rp{display:flex;justify-content:flex-end;align-items:center;gap:10px}#wm .rp.tight{gap:0}#wm .rp img{margin:0}
#wm.up{bottom:88px}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
/* The fixed lines are pictures drawn in the Pricedown font (tools/corner-text.py); its licence does not allow the font file on a website. */
const pic=(name,alt)=>el('img',{src:'brand/'+name+'.png?v=5',alt,onload:e=>{e.target.style.height=e.target.naturalHeight/3+'px'}});   // drawn at 3x
const link=(href,child)=>el('a',{href,target:'_blank',rel:'noopener'},child);
const dev=B.channel!=='Release';
/* all in the bottom-right corner, two things to a row so it is not one tall stack */
const row=(...c)=>el('div',{class:'rp'},c);
const wm=el('div',{id:'wm'},[row(pic('title',B.name),dev?pic('channel',B.channel+' Build'):''),row(pic('release',B.release+' · Version '+B.version),el('span',{id:'wmnow'})),B.notice?row(el('span',{},B.notice)):'',dev?row(el('div',{class:'rp tight'},[pic('report','Report issues on '),link(B.discordUrl,pic('discord','Discord'))]),link(B.githubUrl,pic('github',B.website))):'']);
document.querySelector('#wall').after(wm);
/* today's date, UK style (day/month/year); the time is on the taskbar already */
/* the date is drawn from pictures of the digits in the same Pricedown lettering (tools/corner-text.py makes them); until they exist it falls back to plain text */
let digitsOk=null;const dimg=new Image();dimg.onload=()=>{digitsOk=true;now()};dimg.onerror=()=>{digitsOk=false};dimg.src='brand/d0.png?v=5';
const now=()=>{const t=new Date().toLocaleDateString('en-GB'),box=wm.querySelector('#wmnow');if(box.dataset.t===t+digitsOk)return;box.dataset.t=t+digitsOk;
  if(digitsOk){box.textContent='';box.style.cssText='display:flex;align-items:center;padding-right:2px;-webkit-text-stroke:0';[...t].forEach(c=>{const i=new Image();i.src='brand/d'+(c==='/'?'s':c)+'.png?v=5';i.alt=c;i.onload=()=>{i.style.height=i.naturalHeight/3+'px'};i.style.margin='0';box.append(i)})}
  else box.textContent=t};now();setInterval(now,5000);
/* always in the bottom-right corner, level with the taskbar edge */
const clear=()=>{wm.style.zoom=Math.max(.75,Math.min(1,innerWidth/1920));
  const p=document.querySelector('#panel'),r=p&&p.getBoundingClientRect(),low=!!r&&r.bottom>innerHeight-120;
  wm.classList.remove('up')};   /* always in the bottom-right corner */
addEventListener('resize',clear);setInterval(clear,1000);
window.applyBrand=()=>{wm.style.display=(S.wm!==false)?'':'none'};applyBrand();
})();
