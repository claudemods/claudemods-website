/* Avenger QR: our own QR Code encoder (ISO/IEC 18004, byte mode, versions 1-40, levels L/M/Q/H) — a port of the desktop's src/qr.cpp.
   window.qrEncode(text,'M') -> {ok,size,version,rows:['0101…']}; window.qrShow(text,title) opens a window with the code. */
(()=>{
const EPB=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],NB=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],FMT=[1,0,3,2];
const raw=v=>{let r=(16*v+128)*v+64;if(v>=2){const na=Math.floor(v/7)+2;r-=(25*na-10)*na-55;if(v>=7)r-=36}return r};
const dcw=(v,e)=>(raw(v)>>3)-EPB[e][v]*NB[e][v];
const gmul=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>7)*0x11D);z^=((y>>i)&1)*x}return z&255};
const rsDiv=d=>{const r=new Array(d).fill(0);r[d-1]=1;let root=1;for(let i=0;i<d;i++){for(let j=0;j<d;j++){r[j]=gmul(r[j],root);if(j+1<d)r[j]^=r[j+1]}root=gmul(root,2)}return r};
const rsRem=(data,div)=>{const r=new Array(div.length).fill(0);for(const b of data){const f=b^r.shift();r.push(0);div.forEach((c,j)=>{r[j]^=gmul(c,f)})}return r};
function alignPos(v){if(v===1)return[];const na=Math.floor(v/7)+2,step=v===32?26:Math.floor((v*4+na*2+1)/(na*2-2))*2,r=new Array(na);r[0]=6;for(let i=na-1,pos=v*4+10;i>=1;i--,pos-=step)r[i]=pos;return r}
function Grid(n){const mod=[...Array(n)].map(()=>new Array(n).fill(false)),fn=[...Array(n)].map(()=>new Array(n).fill(false));
 const g={n,mod,fn};const set=g.set=(x,y,b)=>{g.mod[y][x]=b;g.fn[y][x]=true};
 return Object.assign(g,{
  finder(cx,cy){for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy)),x=cx+dx,y=cy+dy;if(x>=0&&x<n&&y>=0&&y<n)set(x,y,d!==2&&d!==4)}},
  align(cx,cy){for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(cx+dx,cy+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)},
  format(e,mask){const data=FMT[e]<<3|mask;let rem=data;for(let i=0;i<10;i++)rem=(rem<<1)^((rem>>9)*0x537);const bits=(data<<10|rem)^0x5412,bit=i=>((bits>>i)&1)!==0;
   for(let i=0;i<=5;i++)set(8,i,bit(i));set(8,7,bit(6));set(8,8,bit(7));set(7,8,bit(8));for(let i=9;i<15;i++)set(14-i,8,bit(i));
   for(let i=0;i<8;i++)set(n-1-i,8,bit(i));for(let i=8;i<15;i++)set(8,n-15+i,bit(i));set(8,n-8,true)},
  version(v){if(v<7)return;let rem=v;for(let i=0;i<12;i++)rem=(rem<<1)^((rem>>11)*0x1F25);const bits=v*4096+rem;for(let i=0;i<18;i++){const b=Math.floor(bits/Math.pow(2,i))%2===1,a=n-11+i%3,c=Math.floor(i/3);set(a,c,b);set(c,a,b)}}})}
function penalty(g){const n=g.n;let res=0;
 for(const rows of[true,false])for(let a=0;a<n;a++){let run=1;for(let b=1;b<n;b++){const c=rows?g.mod[a][b]:g.mod[b][a],p=rows?g.mod[a][b-1]:g.mod[b-1][a];if(c===p){run++;if(run===5)res+=3;else if(run>5)res++}else run=1}}
 for(let y=0;y+1<n;y++)for(let x=0;x+1<n;x++){const c=g.mod[y][x];if(c===g.mod[y][x+1]&&c===g.mod[y+1][x]&&c===g.mod[y+1][x+1])res+=3}
 const P1=[1,0,1,1,1,0,1,0,0,0,0],P2=[0,0,0,0,1,0,1,1,1,0,1];
 for(let a=0;a<n;a++)for(let b=0;b+11<=n;b++){let h1=1,h2=1,v1=1,v2=1;for(let k=0;k<11;k++){const h=g.mod[a][b+k]?1:0,v=g.mod[b+k][a]?1:0;h1&=h===P1[k];h2&=h===P2[k];v1&=v===P1[k];v2&=v===P2[k]}res+=40*(h1+h2+v1+v2)}
 let dark=0;g.mod.forEach(r=>r.forEach(b=>{if(b)dark++}));const total=n*n,k=Math.floor((Math.abs(dark*20-total*10)+total-1)/total)-1;return res+k*10}
function encode(bytes,ecl){ecl=Math.max(0,Math.min(3,ecl));let v=1;
 for(;v<=40;v++){const cc=v<=9?8:16;if(4+cc+bytes.length*8<=dcw(v,ecl)*8&&(cc===16||bytes.length<256))break}
 if(v>40)return{ok:false};
 const bits=[],put=(val,len)=>{for(let i=len-1;i>=0;i--)bits.push((val>>i)&1)};put(4,4);put(bytes.length,v<=9?8:16);bytes.forEach(b=>put(b,8));
 const cap=dcw(v,ecl)*8;for(let i=0;i<4&&bits.length<cap;i++)bits.push(0);while(bits.length%8)bits.push(0);for(let pad=0xEC;bits.length<cap;pad^=0xEC^0x11)put(pad,8);
 const data=[];for(let i=0;i<bits.length;i+=8){let b=0;for(let k=0;k<8;k++)b=b<<1|bits[i+k];data.push(b)}
 const nb=NB[ecl][v],eb=EPB[ecl][v],rw=raw(v)>>3,sb=nb-rw%nb,sl=Math.floor(rw/nb)-eb,div=rsDiv(eb),blocks=[];let k=0;
 for(let i=0;i<nb;i++){const len=sl+(i<sb?0:1),d=data.slice(k,k+len);k+=len;const ec=rsRem(d,div);if(i<sb)d.push(0);blocks.push(d.concat(ec))}
 const cw=[];for(let i=0;i<blocks[0].length;i++)for(let j=0;j<nb;j++)if(i!==sl||j>=sb)cw.push(blocks[j][i]);
 const n=v*4+17,g=Grid(n);
 for(let i=0;i<n;i++){g.set(6,i,i%2===0);g.set(i,6,i%2===0)}g.finder(3,3);g.finder(n-4,3);g.finder(3,n-4);
 const ap=alignPos(v),na=ap.length;for(let i=0;i<na;i++)for(let j=0;j<na;j++)if(!((i===0&&j===0)||(i===0&&j===na-1)||(i===na-1&&j===0)))g.align(ap[i],ap[j]);g.format(0,0);g.version(v);
 let i=0;for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let vert=0;vert<n;vert++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?n-1-vert:vert;if(!g.fn[y][x]&&i<cw.length*8){g.mod[y][x]=((cw[i>>3]>>(7-(i&7)))&1)!==0;i++}}}
 const masked=m=>{const t=Grid(n);t.mod=g.mod.map(r=>r.slice());t.fn=g.fn.map(r=>r.slice());
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const inv=[(x+y)%2===0,y%2===0,x%3===0,(x+y)%3===0,(Math.floor(x/3)+Math.floor(y/2))%2===0,x*y%2+x*y%3===0,(x*y%2+x*y%3)%2===0,((x+y)%2+x*y%3)%2===0][m];if(!t.fn[y][x]&&inv)t.mod[y][x]=!t.mod[y][x]}t.format(ecl,m);return t};
 let best=0,bp=1e9,keep=null;for(let m=0;m<8;m++){const t=masked(m),p=penalty(t);if(p<bp){bp=p;best=m;keep=t}}
 return{ok:true,size:n,version:v,mask:best,rows:keep.mod.map(r=>r.map(b=>b?'1':'0').join('')),codewords:cw}}
window.qrEncode=(text,level='M')=>{const r=encode([...new TextEncoder().encode(text)],{L:0,M:1,Q:2,H:3}[level]??1);return r.ok?r:{ok:false,error:'Too much text for a QR code'}};
window.qrShow=(text,title)=>{const r=window.qrEncode(text);const cv=document.createElement('canvas'),px=Math.max(3,Math.floor(300/(r.size||21))),m=4;if(r.ok){cv.width=cv.height=(r.size+2*m)*px;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.fillStyle='#000';r.rows.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch==='1')c.fillRect((x+m)*px,(y+m)*px,px,px)}))}
 const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:999999;background:#000a;display:flex;align-items:center;justify-content:center';
 const box=document.createElement('div');box.style.cssText='background:var(--bg,#12202c);color:var(--fg,#fff);border-radius:14px;padding:18px;max-width:360px;text-align:center;box-shadow:0 20px 60px #000a';
 const h=document.createElement('h3');h.style.margin='0 0 4px';h.textContent='Move to another device';const t=document.createElement('div');t.style.cssText='font-weight:700;margin-bottom:10px';t.textContent=title||'';
 const p=document.createElement('p');p.style.cssText='opacity:.7;font-size:12px';p.textContent=r.ok?'Scan this with the authenticator on your other device. It contains the secret, so keep it private.':r.error;
 const bt=document.createElement('button');bt.className='btn';bt.textContent='Close';bt.onclick=()=>ov.remove();ov.onclick=e=>{if(e.target===ov)ov.remove()};
 box.append(h,t);if(r.ok)box.append(cv);box.append(p,bt);ov.append(box);document.body.append(ov);return ov};
})();
