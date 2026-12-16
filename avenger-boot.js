/* Avenger Desktop demo: the machine starts like the real one.
   1) the Limine boot menu, themed with the Avenger picture and the taskbar colours (data/limine/avenger-limine-theme.sh)  2) the Avenger boot splash: the same frames the Plymouth theme plays
   (logo builds up, then the glowing slider runs)  3) press Esc at any time to switch to the boot messages CachyOS shows without "splash"
   (kernel + systemd), Esc again goes back to the splash  4) the sign-in screen. Restart in the power menu runs it again. */
(()=>{
const W=window;
const css=`#avboot{position:fixed;inset:0;z-index:2147483000;background:#000;color:#ddd;font:14px/1.35 ui-monospace,"DejaVu Sans Mono",Menlo,monospace;overflow:hidden;user-select:none;cursor:none}
#avboot .menu{position:absolute;inset:0;background:#0a0f1e url(boot/avenger-boot.jpg) center/cover no-repeat;font-size:clamp(20px,1.9vw,38px);line-height:1.25}   /* term_font_scale 2x2: the menu text is twice as large */
/* no dark panel, margin or edge gradient any more (term_background 00000000, term_margin 0, term_margin_gradient 0): the picture is clean */
#avboot .menu>*{position:absolute}
#avboot .hint{left:0;right:0;top:3%;text-align:center;line-height:1.7;color:#00ffff}#avboot .hint b{color:#3ddc84;font-weight:400}#avboot .hint span{margin:0 1.3em}
#avboot .box{left:50%;transform:translateX(-50%);top:44%}
#avboot .it{padding:0 .5em;color:#00ffff;white-space:nowrap;width:max-content;min-width:23.5em}#avboot .it.on{background:#00ffff;color:#0a0f1e}   /* the selected entry: colours swapped */
#avboot .ft{left:0;right:0;bottom:10%;text-align:center;color:#3ddc84}#avboot .ft i{font-style:normal;color:#9dffc4}
#avboot .spl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#000;transition:opacity .35s}
#avboot .spl img{width:min(700px,80vw);height:auto;display:block}
#avboot .log{position:absolute;inset:0;padding:10px 14px;background:#000;overflow:hidden;white-space:pre;font-size:13px;line-height:1.28;display:none}
#avboot.verbose .log{display:block}#avboot.verbose .spl{opacity:0}
#avboot .ok{color:#3ddc84}#avboot .fail{color:#ff5555}#avboot .dim{color:#8a97a6}
#avboot .skip{position:absolute;right:14px;bottom:10px;font:11px system-ui,sans-serif;color:#8a97a6;opacity:.55;cursor:pointer}#avboot .skip:hover{opacity:1}
#avboot.off{opacity:0;transition:opacity .6s;pointer-events:none}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const E=(t,a={},c=[])=>{const e=document.createElement(t);for(const k in a)k==='html'?e.innerHTML=a[k]:e.setAttribute(k,a[k]);[].concat(c).forEach(x=>e.append(x));return e};
/* what the kernel and systemd print on a CachyOS start (condensed); [t] is seconds since power on */
const OK=(u,t)=>[t,`[  <span class="ok">OK</span>  ] ${u}`];
const LOG=[
[0.0,'Loading Linux claudemods-linux ...'],[0.1,'Loading initial ramdisk ...'],
[0.5,'[    0.000000] Linux version 7.3.8-1-claudemods-linux (claudemods@claudemods) (gcc (GCC) 15.2.1, GNU ld (GNU Binutils) 2.45) #1 SMP PREEMPT_DYNAMIC'],
[0.5,'[    0.000000] Command line: initrd=\\initramfs-claudemods-linux.img root=UUID=5b1c…e3 rw quiet splash nowatchdog'],
[0.6,'[    0.000000] BIOS-provided physical RAM map:'],[0.6,'[    0.000000] x86/fpu: Supporting XSAVE feature 0x001: \'x87 floating point registers\''],
[0.7,'[    0.004213] tsc: Detected 2000.000 MHz processor'],[0.7,'[    0.114532] Memory: 29913420K/31457280K available'],
[0.8,'[    0.190771] smpboot: CPU0: AMD Ryzen Z2 Go (family: 0x1a, model: 0x20, stepping: 0x1)'],
[0.9,'[    0.310021] PCI: ECAM at [mem 0xe0000000-0xefffffff] reserved as E820 entry'],[0.9,'[    0.402310] ACPI: Added _OSI(Linux-Dell-Video)'],
[1.0,'[    0.688402] NET: Registered PF_INET protocol family'],[1.0,'[    0.801233] nvme nvme0: pci function 0000:03:00.0'],
[1.1,'[    0.944180] amdgpu 0000:c3:00.0: amdgpu: Fetched VBIOS from VFCT'],[1.1,'[    1.018655] [drm] Initialized amdgpu 3.64.0 for 0000:c3:00.0 on minor 1'],
[1.2,'[    1.120004] fbcon: amdgpudrmfb (fb0) is primary device'],[1.2,'[    1.244100] Console: switching to colour frame buffer device 240x75'],
[1.4,':: running early hook [udev]'],[1.4,'Starting systemd-udevd version 258.3-1-cachyos'],[1.5,':: running hook [plymouth]'],[1.5,':: running hook [encrypt]'],[1.6,':: performing fsck on \'/dev/nvme0n1p2\''],
[1.7,'/dev/nvme0n1p2: clean, 482311/30531584 files, 9211042/122070016 blocks'],[1.8,':: mounting \'UUID=5b1c…e3\' on real root'],[1.9,'[    1.402391] EXT4-fs (nvme0n1p2): mounted filesystem with ordered data mode.'],
[2.1,'systemd 258.3-1-cachyos running in system mode (+PAM +AUDIT -SELINUX +APPARMOR +IMA +IPE +SMACK +SECCOMP +GCRYPT +GNUTLS +OPENSSL +ACL +BLKID +CURL +ELFUTILS +FIDO2 +IDN2 -IDN +IPTC +KMOD +LIBCRYPTSETUP +PWQUALITY +P11KIT +QRENCODE +TPM2 +BZIP2 +LZ4 +XZ +ZLIB +ZSTD)'],
[2.2,'Detected architecture x86-64.'],[2.2,'Hostname set to &lt;avenger&gt;.'],
OK('Created slice Slice /system/modprobe.',2.3),OK('Created slice Slice /system/systemd-fsck.',2.3),OK('Started Journal Service.',2.4),
OK('Mounted Huge Pages File System.',2.4),OK('Mounted POSIX Message Queue File System.',2.4),OK('Mounted Kernel Debug File System.',2.5),
OK('Finished Load Kernel Module configfs.',2.5),OK('Finished Load Kernel Module fuse.',2.5),OK('Finished Remount Root and Kernel File Systems.',2.6),
OK('Reached target Local File Systems.',2.7),OK('Finished Create Volatile Files and Directories.',2.8),OK('Finished Coldplug All udev Devices.',2.9),
OK('Started Rule-based Manager for Device Events and Files.',3.0),OK('Found device /dev/disk/by-uuid/9A2F-1C3B (EFI System Partition).',3.1),
OK('Mounted /boot.',3.2),OK('Reached target Swap.',3.2),OK('Started Network Manager.',3.4),OK('Started WPA supplicant.',3.5),OK('Started Bluetooth service.',3.6),
OK('Started D-Bus System Message Bus.',3.7),OK('Started Avenger Boot time recorder.',3.8),OK('Started Avenger Login Manager (avenger-login).',4.0),
OK('Started Login Service.',4.0),OK('Started User Login Management.',4.1),OK('Reached target Multi-User System.',4.2),OK('Reached target Graphical Interface.',4.3),
[4.4,'Starting Avenger Login Manager…'],[4.5,'<span class="dim">avenger-comp: output eDP-1 1920x1200@120.000 (VRR on)</span>'],[4.6,'<span class="dim">avenger-login: greeter started on seat0</span>']];
const END=5.6;    // seconds until the sign-in screen
const FR=(n)=>'boot/'+(n<22?'animation-'+String(n).padStart(2,'0'):'throbber-'+String((n-22)%61).padStart(2,'0'))+'.png';
let running=false;
W.AvBoot={run(opt){if(running)return;running=true;opt=opt||{};
  const root=E('div',{id:'avboot'});document.body.append(root);
  let verbose=false,done=false,timers=[];
  const T=(f,ms)=>{const id=setTimeout(f,ms);timers.push(id)};
  const finish=()=>{if(done)return;done=true;timers.forEach(clearTimeout);removeEventListener('keydown',key,true);root.classList.add('off');running=false;
    if(W.AvGreeter)W.AvGreeter(false);setTimeout(()=>root.remove(),700)};
  /* 1. boot menu */
  const items=['Avenger Linux','Avenger Linux, fallback initramfs','Windows'];   /* the entries avenger-limine-setup.sh writes */
  let sel=0,left=opt.skipMenu?0:5,tick=null,phase='menu';
  const menu=E('div',{class:'menu'}),box=E('div',{class:'box'}),foot=E('div',{class:'ft'});
  const hint=E('div',{class:'hint',html:'<span><b>ARROWS</b> Select</span><span><b>ENTER</b> Boot</span><span><b>E</b> Edit</span><br><span><b>S</b> Firmware Setup</span><span><b>B</b> Blank Entry</span>'});
  const drawM=()=>{box.innerHTML=items.map((x,i)=>`<div class="it${i===sel?' on':''}">${x}</div>`).join('');
    foot.innerHTML=left>0?`Booting automatically in <i>${left}</i>...`:''};
  menu.append(hint,box,foot);root.append(menu);drawM();
  const spl=E('div',{class:'spl'}),img=E('img',{src:FR(0),alt:''}),log=E('div',{class:'log'});spl.append(img);
  const skip=E('div',{class:'skip',html:'Skip boot ›'});skip.onclick=e=>{e.stopPropagation();finish()};
  const startBoot=()=>{if(phase!=='menu')return;phase='boot';clearInterval(tick);menu.remove();root.insertBefore(spl,root.firstChild);root.insertBefore(log,spl.nextSibling);root.append(skip);
    /* the splash: frames at 30 fps */
    let n=0;const fi=setInterval(()=>{n++;img.src=FR(n)},33);timers.push(fi);
    /* the boot messages, written on their own clock whichever one is on screen */
    const rows=[];LOG.forEach(([t,x])=>T(()=>{rows.push(x);if(rows.length>60)rows.shift();log.innerHTML=rows.join('\n')},t*1000));
    T(finish,END*1000)};
  tick=setInterval(()=>{left--;if(left<=0){clearInterval(tick);startBoot()}else drawM()},1000);
  const key=e=>{if(done)return;
    if(phase==='menu'){if(e.key==='ArrowDown')sel=(sel+1)%items.length;else if(e.key==='ArrowUp')sel=(sel+items.length-1)%items.length;else if(e.key==='Enter')return startBoot(e.preventDefault());else return;clearInterval(tick);left=0;drawM();e.preventDefault();e.stopPropagation();return}
    if(e.key==='Escape'){verbose=!verbose;root.classList.toggle('verbose',verbose);e.preventDefault();e.stopPropagation()}};
  addEventListener('keydown',key,true);
  root.addEventListener('click',()=>{if(phase==='menu')startBoot()});
  root.append(skip);   /* the Limine menu counts down and boots the first entry; Skip boot jumps straight to the sign-in screen */
}};
/* start like a machine that was just switched on */
W.AvBoot.run();
})();
