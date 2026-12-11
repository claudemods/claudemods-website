/* Avenger Recovery, Firewall, VNC Viewer and the "Not responding" window: the demo versions of the desktop apps.
   A web page cannot repair a system, change a firewall or reach another computer, so every action shows what the desktop
   would do and says that nothing was changed. */
(function(){
const css=document.createElement('style');css.textContent=`
.ex>*{flex-shrink:0}.ex>.screen{flex:1}
.ex .card{background:rgba(6,20,31,.72);border:1px solid rgba(0,255,255,.35);border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;gap:8px;color:#eaf8ff}
.ex .card.go{cursor:pointer}.ex .card.go:hover{border-color:#00ffff;background:rgba(0,60,80,.75)}
.ex .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
.ex .card small{color:#a9c9d8}.ex .big{font-size:20px;font-weight:700}
.ex .dot{width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:24px;border:2px solid;flex:none}
.ex .good{color:#2cc08a;border-color:#2cc08a;background:#2cc08a33}.ex .bad{color:#ff7b7b;border-color:#e55f5f;background:#e55f5f33}
.ex .sheet{border:2px solid #00ffff;border-radius:12px;padding:12px;background:#04121c;color:#eaf8ff;display:flex;flex-direction:column;gap:8px}
.ex .screen{flex:1;min-height:260px;border-radius:10px;border:1px solid rgba(0,255,255,.35);position:relative;overflow:hidden;background:linear-gradient(160deg,#16325c,#4b2a6b 60%,#b0485a)}
.ex .screen .rw{position:absolute;background:#0d1822;border:1px solid #7fb8d6;border-radius:8px;color:#dff3ff;font:12px ui-monospace,monospace;padding:8px 10px;white-space:pre}
.ex .screen .rbar{position:absolute;left:0;right:0;bottom:0;height:26px;background:#0b141cdd;color:#cfe9f5;font-size:12px;padding:4px 10px;box-sizing:border-box}`;
document.head.append(css);
const E=(t,a,c)=>el(t,a,c),B=(t,f,cls)=>E('button',{class:cls||'',onclick:f},t);
const reg=(id,name,ic,c1,c2,w,h,fn)=>{const a=A(id,name,ic,c1,c2,id,w,h);APPS.push(a);byId[id]=a;BUILD[id]=(b,win)=>{b.append(fn(win))}};
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem('cn.'+k))??d}catch{return d}},set:(k,v)=>localStorage.setItem('cn.'+k,JSON.stringify(v))};
const page=()=>E('div',{class:'cn ex'});
const note=t=>E('div',{class:'cn-status'},t);

/* ---------- Recovery ---------- */
reg('recovery','Avenger Recovery','🛟','#2cc08a','#0b5f73',900,640,()=>{
 const w=page(),tabs=E('div',{class:'cn-tabs'}),body=E('div',{style:'display:flex;flex-direction:column;gap:10px'});let at='home',job=null;
 const PAGES=[['home','Home'],['check','Check system'],['backups','Backups'],['restore','Restore'],['partition','Recovery partition'],['repair','Repair'],['tools','Tools'],['info','System info']];
 const backups=()=>store.get('backups',[{n:'Whole system',d:'04/12/2026',s:'11.8 GB'},{n:'Settings only',d:'09/12/2026',s:'38 MB'}]);
 const ask=(title,cmds,after)=>{job={title,cmds,after};draw()};
 const sheet=()=>{const log=E('pre',{class:'cn-out cn-mono'},job.cmds.join('\n'));const j=job;
  return E('div',{class:'sheet'},[E('b',{},j.title),note('These are the commands the desktop app would run. Nothing runs until you press Run.'),log,
   E('div',{class:'cn-row'},[B('Run',e=>{e.target.disabled=true;log.textContent+='\n\nDemo: nothing was changed on your computer.\nDone.';j.after&&j.after()},'p'),B('Close',()=>{job=null;draw()})])])};
 const card=(title,small,go)=>E('div',{class:'card'+(go?' go':''),onclick:go||(()=>{})},[E('b',{},title),E('small',{},small)]);
 const grid=c=>E('div',{class:'grid'},c);
 const views={
  home:()=>[E('div',{class:'card',style:'flex-direction:row;align-items:center;gap:14px'},[E('div',{class:'dot good'},'✓'),E('div',{},[E('div',{class:'big'},'Your system looks healthy'),E('small',{},'It never repairs, restores or repartitions by itself.')])]),
   grid([['check','Check system','Find out why it will not start'],['backups','Backups',backups().length+' saved'],['restore','Restore','Put a backup back'],['partition','Recovery partition','A bootable rescue menu'],['repair','Repair','Initramfs, bootloader, kernel, updates'],['tools','Tools','Shell, password, start watcher'],['info','System info','Boot mode, Secure Boot, encryption']].map(([id,t,s])=>card(t,s,()=>{at=id;job=null;draw()})))],
  check:()=>[grid(['Boot files are present','The root file system is clean','There is free disk space','No package lock left behind','/etc/fstab entries all exist'].map(t=>card('✓ '+t,'No problem found'))),E('div',{class:'cn-row'},[B('Check again',()=>toast('System checked: no problems found'),'p'),B('See the boot log',()=>ask('Errors of the previous start',['journalctl -b -1 -p 3']))])],
  backups:()=>[E('div',{class:'cn-row'},[['Whole system','11.8 GB','tar --zstd -cpf system.tar.zst /'],['Settings only','38 MB','tar --zstd -cpf settings.tar.zst /etc']].map(([n,s,c])=>B('Back up: '+n,()=>ask('Back up '+n.toLowerCase(),['sudo '+c,'sha256sum > backup.sha256'],()=>{const l=backups();l.unshift({n,s,d:new Date().toLocaleDateString('en-GB')});store.set('backups',l.slice(0,6))}),'p'))),
    ...backups().map(b=>E('div',{class:'card',style:'flex-direction:row;align-items:center;justify-content:space-between'},[E('div',{},[E('b',{},b.n),E('br'),E('small',{},b.d+' · '+b.s)]),E('div',{class:'cn-row'},[B('Check',()=>ask('Check this backup',['sha256sum -c backup.sha256','tar --zstd -tf backup.tar.zst > /dev/null'])),B('Restore…',()=>{at='restore';draw()})])]))],
  restore:()=>[note('Files in the backup overwrite files with the same path on the system you pick.'),...backups().map(b=>E('div',{class:'card go',onclick:()=>ask('Restore '+b.n.toLowerCase()+' from '+b.d,['sudo mount /dev/nvme0n1p2 /mnt','sudo tar --zstd -xpf backup.tar.zst -C /mnt'])},[E('b',{},b.n),E('small',{},b.d+' · '+b.s)]))],
  partition:()=>[card('A bootable recovery partition','A small rescue system in your boot menu, for when the main one will not start. Size: 4 GB.'),E('div',{class:'cn-row'},[B('Create the recovery partition…',()=>ask('Create the recovery partition',['sudo sgdisk -n 0:0:+4G -c 0:"Avenger Recovery" /dev/nvme0n1','sudo mkfs.ext4 -L RECOVERY /dev/nvme0n1p5']),'p'),B('Add the boot entry…',()=>ask('Add the boot entry',['cp /boot/limine.conf /boot/limine.conf.bak','add entry "Avenger Recovery" (default entry unchanged)']))])],
  repair:()=>[note('Pick a repair to see the exact commands.'),grid([['Rebuild the initramfs','sudo mkinitcpio -P'],['Reinstall the kernel','sudo pacman -S linux-cachyos'],['Reinstall the bootloader','sudo limine-install'],['Undo the last update','sudo pacman -U /var/cache/pacman/pkg/<previous packages>'],['Remove a stale update lock','sudo rm /var/lib/pacman/db.lck'],['Free space','sudo paccache -rk2'],['Check file systems','sudo btrfs check --readonly /dev/nvme0n1p2'],['Fix /etc/fstab','sudo cp /etc/fstab /etc/fstab.bak && genfstab -U /']].map(([t,c])=>card(t,c,()=>ask(t,[c]))))],
  tools:()=>[grid([card('Watch for failed starts','Tells you after a start that did not finish.',()=>toast('Demo: the start watcher is on')),card('Open a shell in an installed system','A chroot terminal for fixing things by hand.',()=>ask('Open chroot',['sudo arch-chroot /mnt'])),card('Reset a user password','Opens a terminal where passwd asks for the new one.',()=>ask('Reset a password',['sudo arch-chroot /mnt passwd avenger']))])],
  info:()=>[grid([['Boot mode','UEFI'],['Boot loader','Limine'],['Secure Boot','Off'],['Disk encryption','Not encrypted'],['Root file system','Btrfs'],['Snapshots','Available']].map(([k,v])=>card(k,v)))]};
 const draw=()=>{tabs.innerHTML='';PAGES.forEach(([id,n])=>tabs.append(E('span',{class:id===at?'on':'',onclick:()=>{at=id;job=null;draw()}},n)));body.innerHTML='';if(job)body.append(sheet());body.append(...views[at]())};
 w.append(tabs,body,note('Demo: example values. The desktop app checks your real system.'));draw();return w});

/* ---------- Firewall ---------- */
const PRESETS=[['SSH','Remote login (22/tcp)','22/tcp'],['Web server','HTTP and HTTPS (80, 443)','80,443/tcp'],['Windows file sharing','Samba (137-139, 445)','137-139,445'],['BitTorrent','Incoming peers (6881-6889)','6881:6889'],['Steam game transfers','Local network transfers','27031:27036/udp'],['Device discovery','mDNS / Bonjour (5353/udp)','5353/udp']];
reg('firewall','Avenger Firewall','🛡️','#ff7b5a','#a8233f',860,660,()=>{
 const w=page();const s=store.get('fw',{on:true,in:'Block',out:'Allow all',rules:[{a:'Allow',d:'Incoming',p:'22/tcp',f:''}]});const f={a:'Allow',d:'Incoming'};
 const save=()=>{store.set('fw',s);draw()};
 const chips=(list,cur,set)=>E('div',{class:'cn-row'},list.map(v=>B(v,()=>set(v),v===cur?'p':'')));
 const draw=()=>{w.innerHTML='';
  const port=E('input',{placeholder:'22  or  6000:6010'}),from=E('input',{placeholder:'From address (optional)'});
  w.append(E('div',{class:'card',style:'flex-direction:row;align-items:center;gap:14px'},[E('div',{class:'dot '+(s.on?'good':'bad')},s.on?'✓':'✕'),E('div',{style:'flex:1'},[E('div',{class:'big'},s.on?'Your firewall is on':'Your firewall is off'),E('small',{},s.on?'Incoming connections are blocked unless a rule lets them in.':'Anything on your network can try to reach this computer.')]),B(s.on?'Turn off':'Turn on',()=>{s.on=!s.on;save()},'p')]),
   E('h4',{},'Default rules'),E('div',{class:'cn-row'},[E('span',{style:'width:80px'},'Incoming'),chips(['Block','Refuse','Allow all'],s.in,v=>{s.in=v;save()})]),E('div',{class:'cn-row'},[E('span',{style:'width:80px'},'Outgoing'),chips(['Allow all','Refuse','Block'],s.out,v=>{s.out=v;save()})]),
   E('h4',{},'Allow in one click'),E('div',{class:'grid'},PRESETS.map(([n,d,p])=>E('div',{class:'card go',onclick:()=>{if(!s.rules.some(r=>r.p===p))s.rules.push({a:'Allow',d:'Incoming',p,f:''});save()}},[E('b',{},n),E('small',{},d)]))),
   E('h4',{},'Your rules'),...(s.rules.length?s.rules.map((r,i)=>E('div',{class:'cn-row card',style:'flex-direction:row;padding:8px 12px'},[E('b',{style:'width:60px'},r.a),E('span',{style:'flex:1'},r.p+' · '+r.d.toLowerCase()+(r.f?' from '+r.f:'')),B('✕',()=>{s.rules.splice(i,1);save()})])):[note('No rules yet. Everything follows the default rules above.')]),
   E('h4',{},'Add a rule'),chips(['Allow','Block','Refuse','Limit'],f.a,v=>{f.a=v;draw()}),chips(['Incoming','Outgoing'],f.d,v=>{f.d=v;draw()}),
   E('div',{class:'cn-row'},[port,from,B('Add rule',()=>{const p=port.value.trim();if(!/^\d{1,5}([:,-]\d{1,5})*(\/(tcp|udp))?$/.test(p)){toast('Type a port number, like 22 or 6000:6010');return}s.rules.push({a:f.a,d:f.d,p,f:from.value.trim()});save()},'p')]),
   E('div',{class:'cn-row'},[B('Reset to safe defaults',()=>{s.on=true;s.in='Block';s.out='Allow all';s.rules=[];save()})]),
   note('Demo: no real firewall is changed. The desktop app controls ufw and asks for your password.'))};
 draw();return w});

/* ---------- VNC viewer ---------- */
reg('vnc','Avenger VNC Viewer','🖥️','#5aa9ff','#2b3fa8',900,620,()=>{
 const w=page();let host='',viewOnly=false;
 const start=()=>{w.innerHTML='';const h=E('input',{placeholder:'Computer name or address, e.g. 192.168.1.20',style:'flex:1',value:host,onkeydown:e=>{if(e.key==='Enter')go()}});
  const go=()=>{host=h.value.trim()||'192.168.1.20';session()};
  w.append(E('div',{class:'card'},[E('div',{class:'big'},'Connect to another computer'),E('small',{},'See its screen and control it with your mouse and keyboard.'),E('div',{class:'cn-row'},[h,B('Connect',go,'p')])]),note('Demo: this page cannot reach other computers, so you will see an example screen.'))};
 const session=()=>{w.innerHTML='';const term=E('div',{class:'rw',style:'left:6%;top:10%;min-width:55%'},'$ uname -sr\nLinux 6.18-cachyos\n$ uptime\n up 3 days, 4:12\n$ _');
  const scr=E('div',{class:'screen'},[term,E('div',{class:'rw',style:'right:6%;top:46%'},'Remote computer\n'+host),E('div',{class:'rbar'},'Connected to '+host+' · 1920×1080 (example)')]);
  const say=t=>{if(viewOnly){toast('View only is on: nothing is sent');return}term.textContent=term.textContent.replace(/_$/,'')+t+'\n$ _'};
  scr.onclick=()=>say('(click)');
  w.append(E('div',{class:'cn-row'},[B('Disconnect',start),B('View only',e=>{viewOnly=!viewOnly;e.target.classList.toggle('p',viewOnly)},viewOnly?'p':''),B('Ctrl+Alt+Del',()=>say('^Ctrl+Alt+Del')),B('Screenshot',()=>toast('Demo: screenshot saved to Pictures'))]),scr)};
 start();return w});

/* ---------- Not responding ---------- */
reg('hang','Not Responding','⏳','#e8b04a','#a85a12',470,290,win=>{
 const w=page();const close=()=>closeWin(win);
 w.append(E('div',{class:'big'},'Example App is not responding'),E('div',{},'It is busy using the processor, perhaps in an endless loop.'),E('div',{},'Process example-app (4821), using 212 MB of memory.'),E('div',{style:'color:#e6b422'},'Force closing loses anything it has not saved.'),
  E('div',{class:'cn-row',style:'justify-content:flex-end;margin-top:auto'},[B('Wait',()=>{toast('Waiting for Example App…');close()}),E('button',{style:'background:#c0392b',onclick:()=>{toast('Example App was closed');close()}},'Force close')]),
  note('On the desktop this appears by itself when an app freezes.'));
 return w});
})();
