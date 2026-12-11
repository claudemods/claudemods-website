/* Avenger Wiki — explains every app and feature. Pages come from wiki.json (built by tools/build-wiki.js, shared with the desktop's WikiMain.qml).
   Layout: header with search, a tab for every category, the pages of that category on the left, and the page with pictures on the right.
   window.wikiOpen('page-id') opens the Wiki on a page from anywhere (Hello, help buttons, other apps). */
(()=>{
const E=(t,a,c)=>el(t,a,c);
const css=`.wk{display:flex;flex-direction:column;height:100%;font-size:13px;color:var(--fg);min-width:0}
.wk .hd{display:flex;gap:10px;align-items:center;padding:10px 16px;border-bottom:1px solid var(--line);background:rgba(var(--ovc),.04)}
.wk .logo{display:flex;align-items:center;gap:8px;font-weight:600;font-size:15px;cursor:pointer;white-space:nowrap}.wk .logo i{font-style:normal;width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:linear-gradient(135deg,var(--accent),#7c5cff);color:#fff;font-size:15px}
.wk .logo small{font-weight:400;color:var(--dim);font-size:11px;border:1px solid var(--line);border-radius:10px;padding:1px 7px}
.wk .nb{background:rgba(var(--ovc),.08);color:var(--fg);border:1px solid var(--line);border-radius:7px;padding:4px 10px;cursor:pointer}.wk .nb:hover{border-color:var(--accent)}.wk .nb[disabled]{opacity:.35;cursor:default}
.wk .sq{margin-left:auto;width:min(320px,40%);padding:8px 14px;border-radius:20px;border:1px solid var(--line);background:rgba(0,0,0,.2);color:var(--fg);outline:0;font:inherit}.wk .sq:focus{border-color:var(--accent)}
.wk .tb{display:flex;gap:2px;padding:0 10px;border-bottom:1px solid var(--line);overflow-x:auto;scrollbar-width:thin;background:rgba(var(--ovc),.02)}
.wk .tab{display:flex;align-items:center;gap:7px;padding:11px 14px;cursor:pointer;white-space:nowrap;color:var(--dim);border-bottom:3px solid transparent;font-weight:500}.wk .tab:hover{color:var(--fg);background:rgba(var(--ovc),.05)}
.wk .tab.on{color:var(--fg);border-bottom-color:var(--accent)}.wk .tab em{font-style:normal;font-size:10px;background:rgba(var(--ovc),.12);border-radius:9px;padding:0 6px;color:var(--dim)}
.wk .bd{flex:1;display:flex;min-height:0}
.wk .sb{width:230px;flex:none;border-right:1px solid var(--line);overflow:auto;padding:10px 8px;background:rgba(var(--ovc),.03)}
.wk .sb h5{margin:4px 8px 8px;font-size:10px;letter-spacing:1px;text-transform:uppercase;color:var(--dim)}
.wk .pg{display:flex;gap:9px;align-items:center;padding:7px 9px;border-radius:8px;cursor:pointer}.wk .pg:hover{background:rgba(var(--ovc),.08)}.wk .pg.on{background:var(--accent);color:var(--onacc)}
.wk .pg i{font-style:normal;width:20px;text-align:center}.wk .pg span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wk .doc{flex:1;min-width:0;overflow:auto;scroll-behavior:smooth}
.wk .in{max-width:920px;margin:0 auto;padding:26px 34px 50px}
.wk .crumb{color:var(--dim);font-size:12px;margin-bottom:10px}.wk .crumb a{color:var(--dim)}.wk a{color:var(--accent);cursor:pointer;text-decoration:none}.wk a:hover{text-decoration:underline}
.wk .hero{position:relative;border-radius:16px;overflow:hidden;min-height:190px;display:flex;align-items:flex-end;background:#0b1620 center/cover;margin-bottom:22px;box-shadow:0 10px 34px rgba(0,0,0,.35)}
.wk .hero:before{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(6,12,20,.92),rgba(6,12,20,.25) 70%)}
.wk .hero .t{position:relative;padding:22px 26px;color:#fff;width:100%}.wk .hero h1{margin:0;font-size:30px;line-height:1.15;display:flex;gap:12px;align-items:center}.wk .hero p{margin:6px 0 0;color:#d4e4ef;font-size:15px;max-width:640px}
.wk .hero.big{min-height:270px}.wk .hero.big h1{font-size:38px}
.wk h2.sec{font-size:17px;margin:26px 0 12px;display:flex;align-items:center;gap:10px}.wk h2.sec:after{content:"";flex:1;height:1px;background:var(--line)}
.wk .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px}
.wk .card{border:1px solid var(--line);border-radius:12px;overflow:hidden;background:rgba(var(--ovc),.05);cursor:pointer;display:flex;flex-direction:column;transition:transform .12s,box-shadow .12s,border-color .12s}
.wk .card:hover{transform:translateY(-3px);border-color:var(--accent);box-shadow:0 10px 26px rgba(0,0,0,.3)}
.wk .card .im{height:112px;background:#0b1620 top center/cover;border-bottom:1px solid var(--line)}.wk .card .tx{padding:11px 13px 13px}.wk .card b{display:flex;gap:8px;align-items:center;font-size:14px}.wk .card small{display:block;color:var(--dim);margin-top:4px;line-height:1.4}
.wk .card.cat .im{height:130px}
.wk .body h3{margin:28px 0 8px;font-size:18px;color:var(--fg);padding-bottom:6px;border-bottom:2px solid var(--accent);display:inline-block}
.wk .body p{line-height:1.7;margin:9px 0;font-size:14px}.wk .body ul{margin:8px 0 8px 22px;line-height:1.8;font-size:14px}.wk code{background:rgba(var(--ovc),.1);padding:1px 6px;border-radius:5px;font-family:ui-monospace,Consolas,monospace;font-size:12px}
.wk blockquote{margin:16px 0;padding:12px 16px;border-left:4px solid var(--accent);background:rgba(var(--ovc),.07);border-radius:0 10px 10px 0;font-size:14px;line-height:1.6}
.wk .fig{margin:18px 0}.wk .fig img{display:block;width:100%;max-width:100%;height:auto;border-radius:12px;border:1px solid var(--line);box-shadow:0 8px 28px rgba(0,0,0,.3);cursor:zoom-in}.wk .fig i{display:block;color:var(--dim);font-size:12px;margin-top:7px;text-align:center}
.wk .gal{display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:16px;margin:18px 0}.wk .gal .fig{margin:0}
.wk .meta{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}.wk .chip{background:rgba(var(--ovc),.08);border:1px solid var(--line);border-radius:14px;padding:4px 12px;font-size:12px}.wk .chip b{color:var(--dim);font-weight:400;margin-right:6px}
.wk .go{background:var(--accent);color:var(--onacc);border:0;border-radius:10px;padding:9px 18px;font-weight:600;cursor:pointer;margin:2px 0 6px}
.wk .keys{border-collapse:collapse;margin:8px 0}.wk .keys td{padding:5px 14px 5px 0}.wk kbd{background:rgba(var(--ovc),.1);border:1px solid var(--line);border-bottom-width:2px;border-radius:5px;padding:2px 8px;font:12px ui-monospace,Consolas,monospace}
.wk .toc{position:sticky;top:0;float:right;width:190px;margin:0 0 14px 24px;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:rgba(var(--ovc),.05);font-size:12px}
.wk .toc b{display:block;font-size:10px;letter-spacing:1px;text-transform:uppercase;color:var(--dim);margin-bottom:6px}.wk .toc a{display:block;padding:3px 0;color:var(--fg);opacity:.85}
.wk .pn{display:flex;gap:14px;margin-top:34px}.wk .pn .card{flex:1}.wk .pn .tx small{margin:0 0 3px;text-transform:uppercase;letter-spacing:1px;font-size:10px}
.wk .hit{display:flex;gap:14px;padding:10px;border-radius:12px;border:1px solid var(--line);background:rgba(var(--ovc),.05);margin:10px 0;cursor:pointer}.wk .hit:hover{border-color:var(--accent)}
.wk .hit .im{width:130px;height:78px;border-radius:8px;background:#0b1620 top/cover;flex:none}.wk .hit small{display:block;color:var(--dim);margin-top:3px}
.wk .zoom{position:fixed;inset:0;background:rgba(0,0,0,.82);z-index:99999;display:grid;place-items:center;cursor:zoom-out}.wk .zoom img{max-width:94vw;max-height:92vh;border-radius:10px}
@media(max-width:760px){.wk .sb{display:none}.wk .in{padding:16px}.wk .toc{display:none}.wk .hero h1{font-size:24px}.wk .sq{width:46%}}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
let DATA=null,loading=null,pending=null,live=null;
const load=()=>DATA?Promise.resolve(DATA):(loading=loading||fetch('wiki.json').then(r=>r.json()).then(d=>DATA=d));
window.wikiOpen=id=>{pending=id;if(live&&live.isConnected){live.__go(id);return}openApp('wiki')};
const A_=A('wiki','Avenger Wiki','📖','#00ffff','#0c6aa8','wiki',1040,700);APPS.push(A_);byId.wiki=A_;{const hi=APPS.findIndex(a=>a.id==='welcome'),i=hi>=0?hi:APPS.findIndex(a=>a.id==='files');if(i>=0){APPS.splice(APPS.indexOf(A_),1);APPS.splice(i+1,0,A_)}}   // pinned right after Hello/Files, not buried at the end
const IMG=n=>`wiki/img/${n}.jpg`,bg=n=>n?`background-image:url(${IMG(n)})`:'';
const CATGLYPH={start:'🚀',shell:'🪟',files:'📁',net:'🌐',media:'🎵',tools:'🧰',system:'⚙',community:'💜'};
BUILD.wiki=(b,win)=>{
 const root=E('div',{class:'wk'}),doc=E('div',{class:'doc'}),sd=E('div',{class:'sb'}),tb=E('div',{class:'tb'});
 const q=E('input',{class:'sq',placeholder:'Search the Wiki…',type:'search',spellcheck:'false'});
 let hist=[],hi=-1,cur={t:'home'};
 const back=E('button',{class:'nb',title:'Back'},'◀'),fwd=E('button',{class:'nb',title:'Forward'},'▶');
 const logo=E('div',{class:'logo',onclick:()=>go({t:'home'})},[E('i',{},'📖'),'Avenger Wiki',E('small',{},'v1')]);
 const hd=E('div',{class:'hd'},[logo,back,fwd,q]);
 const P=id=>DATA.pages.find(p=>p.id===id),C=id=>DATA.categories.find(c=>c.id===id);
 const catOf=v=>v.t==='page'?P(v.id).cat:v.t==='cat'?v.id:null;
 const thumb=p=>p.thumb||(C(p.cat)||{}).img||'desktop';
 const card=p=>E('div',{class:'card',onclick:()=>go({t:'page',id:p.id})},[E('div',{class:'im',style:bg(thumb(p))}),E('div',{class:'tx'},[E('b',{},[E('span',{},p.glyph),p.title]),E('small',{},p.summary)])]);
 const catCard=c=>{const n=DATA.pages.filter(p=>p.cat===c.id).length;return E('div',{class:'card cat',onclick:()=>go({t:'cat',id:c.id})},[E('div',{class:'im',style:bg(c.img)}),E('div',{class:'tx'},[E('b',{},[E('span',{},CATGLYPH[c.id]||'📄'),c.name]),E('small',{},c.blurb+'  ·  '+n+' pages')])])};
 const tabs=()=>{tb.innerHTML='';const on=catOf(cur);tb.append(E('div',{class:'tab'+(cur.t==='home'?' on':''),onclick:()=>go({t:'home'})},['🏠 Home']));DATA.categories.forEach(c=>{tb.append(E('div',{class:'tab'+(on===c.id?' on':''),onclick:()=>go({t:'cat',id:c.id})},[(CATGLYPH[c.id]||'')+' '+c.name,E('em',{},DATA.pages.filter(p=>p.cat===c.id).length)]))})};
 const side=()=>{sd.innerHTML='';const cid=catOf(cur);if(!cid){sd.style.display='none';return}sd.style.display='';const c=C(cid);sd.append(E('h5',{},c.name),...DATA.pages.filter(p=>p.cat===cid).map(p=>E('div',{class:'pg'+(cur.t==='page'&&cur.id===p.id?' on':''),title:p.title,onclick:()=>go({t:'page',id:p.id})},[E('i',{},p.glyph),E('span',{},p.title)])))};
 const hero=(img,title,sub,big)=>E('div',{class:'hero'+(big?' big':''),style:bg(img)},E('div',{class:'t'},[E('h1',{},title),sub?E('p',{},sub):'']));
 const render=()=>{q.value='';doc.innerHTML='';const inn=E('div',{class:'in'});
  if(cur.t==='home'){
   inn.append(hero('desktop',[E('span',{},'📖'),'Avenger Desktop Wiki'],'Every app and feature explained, with pictures, keys and commands.',true));
   inn.append(E('h2',{class:'sec'},'Browse by topic'),E('div',{class:'grid'},DATA.categories.map(catCard)));
   const pop=['welcome','install','tour','shortcuts','themes','print-screen','files','browser','discord','troubleshooting'].map(P).filter(Boolean);
   inn.append(E('h2',{class:'sec'},'Popular pages'),E('div',{class:'grid'},pop.map(card)));
   inn.append(E('p',{style:'margin-top:26px;color:var(--dim);font-size:12px'},DATA.pages.length+' pages · '+DATA.categories.length+' topics. Something missing? ',E('a',{onclick:()=>go({t:'page',id:'report-bug'})},'Report it'),'.'));
  }else if(cur.t==='cat'){
   const c=C(cur.id);inn.append(E('div',{class:'crumb'},[E('a',{onclick:()=>go({t:'home'})},'Wiki'),' › '+c.name]),hero(c.img,[E('span',{},CATGLYPH[c.id]||''),c.name],c.blurb),E('div',{class:'grid'},DATA.pages.filter(p=>p.cat===c.id).map(card)));
  }else{
   const p=P(cur.id),c=C(p.cat),inCat=DATA.pages.filter(x=>x.cat===p.cat),ix=inCat.indexOf(p);
   inn.append(E('div',{class:'crumb'},[E('a',{onclick:()=>go({t:'home'})},'Wiki'),' › ',E('a',{onclick:()=>go({t:'cat',id:c.id})},c.name),' › '+p.title]));
   inn.append(hero(p.thumb||c.img,[E('span',{},p.glyph),p.title],p.summary));
   if(p.app&&byId[p.app])inn.append(E('button',{class:'go',onclick:()=>openApp(p.app)},'Open '+byId[p.app].name+' ↗'));
   if(p.toc&&p.toc.length>2)inn.append(E('div',{class:'toc'},[E('b',{},'On this page'),...p.toc.map(([s,t])=>E('a',{onclick:()=>{const h=doc.querySelector('#'+s);h&&h.scrollIntoView({block:'start'})}},t))]));
   const body=E('div',{class:'body',html:p.html});
   body.addEventListener('click',e=>{const a=e.target.closest('a[href^="wiki:"]');if(a){e.preventDefault();go({t:'page',id:a.getAttribute('href').slice(5)});return}const im=e.target.closest('.fig img');if(im){const z=E('div',{class:'zoom',onclick:()=>z.remove()},E('img',{src:im.src}));root.append(z)}});inn.append(body);
   const meta=[];if(p.cmd)meta.push(['Command',p.cmd]);if(p.needs)meta.push(['Needs on the desktop',p.needs]);if(p.web)meta.push(['In the demo',p.web]);
   if(meta.length)inn.append(E('div',{class:'meta'},meta.map(([k,v])=>E('span',{class:'chip'},[E('b',{},k),v]))));
   if(p.keys&&p.keys.length)inn.append(E('h3',{style:'margin-top:24px;font-size:18px'},'Shortcuts'),E('table',{class:'keys'},p.keys.map(([k,d])=>E('tr',{},[E('td',{},E('kbd',{},k)),E('td',{},d)]))));
   const rel=(p.related||[]).map(P).filter(Boolean);if(rel.length)inn.append(E('h2',{class:'sec'},'See also'),E('div',{class:'grid'},rel.map(card)));
   const pv=inCat[ix-1],nx=inCat[ix+1];if(pv||nx)inn.append(E('div',{class:'pn'},[pv?E('div',{class:'card',onclick:()=>go({t:'page',id:pv.id})},E('div',{class:'tx'},[E('small',{},'◀ Previous'),E('b',{},pv.glyph+' '+pv.title)])):E('div',{style:'flex:1'}),nx?E('div',{class:'card',style:'text-align:right',onclick:()=>go({t:'page',id:nx.id})},E('div',{class:'tx'},[E('small',{},'Next ▶'),E('b',{style:'justify-content:flex-end'},nx.glyph+' '+nx.title)])):E('div',{style:'flex:1'})]));
   inn.append(E('p',{style:'margin-top:26px;color:var(--dim);font-size:12px'},['Something missing or wrong? ',E('a',{onclick:()=>go({t:'page',id:'report-bug'})},'Report it'),'.']));
  }
  doc.append(inn);doc.scrollTop=0;back.disabled=hi<=0;fwd.disabled=hi>=hist.length-1;tabs();side()};
 const go=(v,noPush)=>{if(typeof v==='string')v={t:'page',id:v};if(v.t==='page'&&!P(v.id))return;if(!noPush){hist=hist.slice(0,hi+1);hist.push(v);hi=hist.length-1}cur=v;render()};
 back.onclick=()=>{if(hi>0){hi--;cur=hist[hi];render()}};fwd.onclick=()=>{if(hi<hist.length-1){hi++;cur=hist[hi];render()}};
 const search=t=>{t=t.trim().toLowerCase();if(!t){render();return}const words=t.split(/\s+/);
  const rank=DATA.pages.map(p=>{let s=0;for(const w of words){if(p.title.toLowerCase().includes(w))s+=10;if(p.summary.toLowerCase().includes(w))s+=4;if(p.text.includes(w))s+=1;else if(!p.title.toLowerCase().includes(w)&&!p.summary.toLowerCase().includes(w)){s=-1e3}}return[p,s]}).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
  doc.innerHTML='';const inn=E('div',{class:'in'},[E('h2',{class:'sec',style:'margin-top:0'},'Search results'),E('div',{style:'color:var(--dim);margin-bottom:8px'},rank.length+(rank.length===1?' page matches':' pages match')+' “'+t+'”')]);
  rank.slice(0,30).forEach(([p])=>inn.append(E('div',{class:'hit',onclick:()=>go({t:'page',id:p.id})},[E('div',{class:'im',style:bg(thumb(p))}),E('div',{},[E('b',{},p.glyph+'  '+p.title),E('small',{},p.summary),E('small',{},(C(p.cat)||{}).name||'')])])));
  if(!rank.length)inn.append(E('p',{},'Nothing found. Try fewer words, or browse the tabs above.'));doc.append(inn)};
 q.oninput=()=>search(q.value);q.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'){q.value='';render()}};
 root.append(hd,tb,E('div',{class:'bd'},[sd,doc]));b.append(root);
 root.__go=id=>go(id);live=root;
 load().then(()=>{const first=pending;pending=null;go(first?{t:'page',id:first}:{t:'home'})}).catch(()=>{doc.append(E('div',{class:'in'},E('p',{},'The Wiki data could not be loaded (wiki.json).')))});
 root.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='f'){e.preventDefault();q.focus()}})};
})();
