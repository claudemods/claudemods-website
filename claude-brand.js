/* Product identity + the build notice in the bottom-right corner of the desktop (the demo's copy of src/brand.h and Wallpaper.qml).
   Like the evaluation / pre-release marks other desktops show: name, channel, version, build, and where to report problems.
   Hidden when the channel is "Release" and when switched off in Settings → About This System. */
(()=>{
const B=window.BRAND={name:'Avenger Desktop',version:'0.1.0',build:'11/12/2026',channel:'Development',website:'github.com/claudemods',
  notice:'',release:'Rolling release',discordUrl:'https://discord.gg/xUxYy7GKFB',githubUrl:'https://github.com/claudemods'};   // set discordUrl to your server's permanent invite
if(S.wm===undefined)S.wm=true;
const css=`#wm{position:absolute;right:24px;bottom:20px;text-align:right;color:rgba(255,255,255,.88);font:12px/1.4 "Segoe UI",system-ui,sans-serif;text-shadow:0 1px 3px rgba(0,0,0,.75);pointer-events:none;user-select:none;z-index:2}
#wm a{color:inherit;text-decoration:none;pointer-events:auto;cursor:pointer}#wm a:hover{color:#fff;text-decoration:underline}
#wm b{display:block;font-size:15px;font-weight:500;color:#fff}#wm span{display:block;opacity:.85}#wm span.s{font-size:11px;opacity:.72}
@media (max-width:1400px){#wm{bottom:84px;right:14px}}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const wm=el('div',{id:'wm','aria-hidden':'true'},[B.channel!=='Release'?el('b',{},B.name+' — '+B.channel+' Build'):'',el('span',{},B.release+'  ·  Version '+B.version),el('span',{id:'wmnow'}),B.notice?el('span',{class:'s'},B.notice):'',B.channel!=='Release'?el('span',{class:'s'},['Report issues on ',el('a',{href:B.discordUrl,target:'_blank',rel:'noopener'},'Discord'),'  ·  ',el('a',{href:B.githubUrl,target:'_blank',rel:'noopener'},B.website)]):'']);
document.querySelector('#wall').after(wm);
/* today's date, UK style (day/month/year), and the time on this computer's own clock */
const now=()=>{const d=new Date();wm.querySelector('#wmnow').textContent=d.toLocaleDateString('en-GB')+'  ·  '+d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})};now();setInterval(now,5000);
window.applyBrand=()=>{wm.style.display=(S.wm!==false)?'':'none'};applyBrand();
})();
