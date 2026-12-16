/* Avenger Viz — the colourful visual that reacts to music (Player, Tube and the Music widget).
   Real sound: it reads the analyser of the shared audio chain (AvengerAudio). When nothing is really playing but the widget's built-in playlist is "playing",
   it moves to a beat of its own so the widget never looks dead. Click the visual to change its style.
   Styles: Spectrum (rainbow bars with glowing peaks), Burst (a circle of bars that spins and pulses), Neon wave, Fireworks (particles on every beat), Aurora. */
(()=>{
const MODES=['bars','burst','wave','fire','aurora'],NAMES={bars:'Spectrum',burst:'Burst',wave:'Neon wave',fire:'Fireworks',aurora:'Aurora'};
const N=64;
let simT=0;
/* a spectrum of N bytes (0-255) + a waveform of N bytes; real when the analyser has sound, otherwise simulated while `sim()` is true */
function read(sim){
  const f=new Uint8Array(N),w=new Uint8Array(N);let real=false;
  try{const an=window.AvengerAudio&&AvengerAudio.an;if(an&&an.context&&an.context.state==='running'){const d=new Uint8Array(an.frequencyBinCount),t=new Uint8Array(an.fftSize);an.getByteFrequencyData(d);an.getByteTimeDomainData(t);let s=0;for(let i=0;i<d.length;i++)s+=d[i];if(s>40){real=true;
    const top=Math.floor(d.length*.75);for(let i=0;i<N;i++){const a=Math.floor(Math.pow(i/N,1.7)*top),b=Math.max(a+1,Math.floor(Math.pow((i+1)/N,1.7)*top));let m=0;for(let k=a;k<b&&k<d.length;k++)m=Math.max(m,d[k]);f[i]=m;w[i]=t[Math.floor(i*t.length/N)]}}}}catch{}
  if(!real&&(window.__vizDemo||(sim&&sim()))){simT+=1/60;const beat=Math.pow(Math.max(0,Math.sin(simT*Math.PI*2.1)),6),off=Math.pow(Math.max(0,Math.sin(simT*Math.PI*1.05+1.2)),10);
    for(let i=0;i<N;i++){const x=i/N,body=1-x*.75,n=.5+.5*Math.sin(simT*(3+i*.35)+i*1.7)*Math.sin(simT*1.3+i*.4);f[i]=Math.max(0,Math.min(255,255*(body*(.25+.5*n)+(x<.18?beat*.55:0)+(x>.55?off*.3*n:0))));w[i]=128+Math.sin(simT*9+i*.5)*60*(.3+beat)+Math.sin(simT*23+i)*18}
    real=true}
  return{f,w,live:real}}
function attach(cv,o={}){
  const g=cv.getContext('2d');let mode=o.mode||MODES[+(localStorage.getItem('cm.vizmode')||0)%MODES.length]||'bars',t=0,hue=0,peaks=new Float32Array(N),smooth=new Float32Array(N),parts=[],last=0,bass=0,run=true,flash=0;
  const label=document.createElement('div');
  const fit=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);if(r.width&&(cv.width!==Math.round(r.width*d)||cv.height!==Math.round(r.height*d))){cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d)}};
  const col=(i,l=55,a=1)=>`hsla(${(hue+i*5.5)%360},95%,${l}%,${a})`;
  function draw(ts){
    if(!run||!cv.isConnected){if(run&&!cv.isConnected){run=false}return}
    requestAnimationFrame(draw);const dt=Math.min(.05,(ts-last)/1000||.016);last=ts;t+=dt;hue=(hue+dt*38)%360;fit();
    const W=cv.width,H=cv.height;if(!W||!H)return;const s=read(o.sim);
    for(let i=0;i<N;i++){const v=s.f[i]/255;smooth[i]+=(v-smooth[i])*(v>smooth[i]?.6:.18);peaks[i]=Math.max(smooth[i],peaks[i]-dt*.5)}
    let b=0;for(let i=0;i<7;i++)b+=smooth[i];b/=7;const beat=b>bass+.07&&b>.35;bass+=(b-bass)*.3;if(beat)flash=1;flash=Math.max(0,flash-dt*3.5);
    g.globalCompositeOperation='source-over';g.fillStyle=mode==='aurora'?'rgba(4,6,16,.14)':'rgba(4,5,14,'+(mode==='fire'?.22:.3)+')';g.fillRect(0,0,W,H);
    g.globalCompositeOperation='lighter';g.lineCap='round';
    if(mode==='bars'){const bw=W/N,mh=H*.92;for(let i=0;i<N;i++){const h=Math.max(2,smooth[i]*mh),x=i*bw;const gr=g.createLinearGradient(0,H,0,H-h);gr.addColorStop(0,col(i,38));gr.addColorStop(1,col(i+12,62));g.fillStyle=gr;g.shadowColor=col(i,55);g.shadowBlur=14;g.fillRect(x+1,H-h,bw-2,h);g.shadowBlur=0;g.fillStyle=col(i+25,80);g.fillRect(x+1,H-peaks[i]*mh-4,bw-2,3);g.fillStyle=col(i,50,.18);g.fillRect(x+1,H,bw-2,-h*.35)}}
    else if(mode==='burst'){const cx=W/2,cy=H/2,R=Math.min(W,H)*.2*(1+bass*.35);g.save();g.translate(cx,cy);g.rotate(t*.35);for(let i=0;i<N*2;i++){const k=i%N,m=i<N?k:N-1-k,a=i/(N*2)*Math.PI*2,len=smooth[m]*Math.min(W,H)*.34+3;g.strokeStyle=col(i*.5,58);g.shadowColor=col(i*.5,55);g.shadowBlur=12;g.lineWidth=Math.max(2,Math.min(W,H)*.012);g.beginPath();g.moveTo(Math.cos(a)*R,Math.sin(a)*R);g.lineTo(Math.cos(a)*(R+len),Math.sin(a)*(R+len));g.stroke()}g.shadowBlur=0;const gr=g.createRadialGradient(0,0,0,0,0,R);gr.addColorStop(0,col(0,70,.9));gr.addColorStop(1,col(60,40,.1));g.fillStyle=gr;g.beginPath();g.arc(0,0,R*(.8+bass*.3),0,7);g.fill();g.restore()}
    else if(mode==='wave'){for(let L=0;L<3;L++){g.strokeStyle=col(L*60,60,.85);g.shadowColor=col(L*60,60);g.shadowBlur=16;g.lineWidth=Math.max(2,H*.018);g.beginPath();for(let i=0;i<N;i++){const x=i/(N-1)*W,y=H/2+((s.w[i]-128)/128)*H*.42*(1+L*.18)+Math.sin(t*2+i*.3+L)*H*.02*smooth[Math.min(N-1,i)];i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}g.shadowBlur=0}
    else if(mode==='fire'){if(beat||(b>.28&&Math.random()<.25)){const n=18+Math.floor(b*30),cx=W*(.2+Math.random()*.6),cy=H*(.25+Math.random()*.4),h0=Math.random()*360;for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,sp=(.3+Math.random())*Math.min(W,H)*(.25+b*.5);parts.push({x:cx,y:cy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:1,h:h0+Math.random()*50})}}
      parts=parts.filter(p=>p.l>0);for(const p of parts){p.l-=dt*.8;p.vy+=dt*Math.min(W,H)*.35;p.vx*=.985;p.x+=p.vx*dt;p.y+=p.vy*dt;g.fillStyle=`hsla(${p.h},100%,${50+p.l*25}%,${Math.max(0,p.l)})`;g.shadowColor=`hsl(${p.h},100%,60%)`;g.shadowBlur=10;g.beginPath();g.arc(p.x,p.y,2+p.l*3,0,7);g.fill()}g.shadowBlur=0;
      const bw=W/N;for(let i=0;i<N;i++){g.fillStyle=col(i,50,.7);g.fillRect(i*bw+1,H-smooth[i]*H*.22,bw-2,smooth[i]*H*.22)}if(parts.length>900)parts.splice(0,parts.length-900)}
    else{for(let L=0;L<4;L++){g.beginPath();g.moveTo(0,H);for(let i=0;i<N;i++){const x=i/(N-1)*W,v=smooth[Math.min(N-1,Math.floor(i*(.4+L*.2)))];g.lineTo(x,H*(.78-L*.12)-v*H*.5*(1-L*.12)+Math.sin(t*(.8+L*.3)+i*.2)*H*.03)}g.lineTo(W,H);g.closePath();const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,col(L*70,60,.55));gr.addColorStop(1,col(L*70+90,45,0));g.fillStyle=gr;g.fill()}}
    if(flash>0&&mode!=='wave'){g.fillStyle=`hsla(${hue},100%,70%,${flash*.07})`;g.fillRect(0,0,W,H)}
    g.globalCompositeOperation='source-over';g.shadowBlur=0;
    if(!s.live){g.fillStyle='rgba(255,255,255,.35)';g.font=`${Math.round(H*.1)+4}px system-ui,sans-serif`;g.textAlign='center';g.fillText(o.idle||'Play something',W/2,H/2)}
    else if(t-(attach._shown||0)<1.6){g.fillStyle='rgba(255,255,255,.55)';g.font=`${Math.round(H*.08)+3}px system-ui,sans-serif`;g.textAlign='left';g.fillText(NAMES[mode],10,H-10)}}
  cv.addEventListener('click',()=>{mode=MODES[(MODES.indexOf(mode)+1)%MODES.length];try{localStorage.setItem('cm.vizmode',MODES.indexOf(mode))}catch{}attach._shown=t;parts=[];g.clearRect(0,0,cv.width,cv.height)});
  requestAnimationFrame(draw);
  return{setMode:m=>{if(MODES.includes(m))mode=m},get mode(){return mode},modes:MODES,names:NAMES,stop:()=>run=false}}
window.AvengerViz={attach,MODES,NAMES,read};
})();
