'use strict';
// Altı oyun. Her oyun: kur(g), adim(g,dt), ciz(g). Her bölüm aynı tohumla kurulur.
let VW=800,VH=600;                       // sanal ekran ölçüsü
const P={x:0,y:0,bas:false,yeni:false};  // parmak ya da fare
const TUS={};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const lerp=(a,b,k)=>a+(b-a)*k, sinir=(v,a,b)=>Math.max(a,Math.min(b,v));
const parca=[];
function patla(x,y,renkler,n=16){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=80+Math.random()*220;parca.push({x,y,a:Math.cos(a)*v,b:Math.sin(a)*v-80,o:1,r:4+Math.random()*6,f:renkler[i%renkler.length]})}}
function parcalar(dt){for(let i=parca.length;i--;){const p=parca[i];p.x+=p.a*dt;p.y+=p.b*dt;p.b+=400*dt;p.o-=dt*1.3;if(p.o<=0)parca.splice(i,1);else{X.globalAlpha=p.o;ci(p.x,p.y,p.r,p.f)}}X.globalAlpha=1}

function yildizAl(g,e){g.yildiz++;sfx('yildiz');patla(e.x,e.y,['#ffd23f','#fff']);if(g.yildiz===3)soyle(g.biter);else soyle(['','bir','iki'][g.yildiz])}
// Çarpınca bir parça düşer. Üçüncüde robot onarılır ve kalkan alır; oyun hiç kaybedilmez.
function carp(g,x,y){if(g.dok>0||g.kalkan>0)return false;g.dok=1.6;g.eksik++;g.sars=.35;sfx('carp');patla(x,y,['#8d9db0','#ff6b57']);if(g.eksik>=3){g.eksik=0;g.kalkan=6;sfx('kalkan');soyle('Tamir oldu!')}return true}
function sureler(g,dt){g.dok=Math.max(0,g.dok-dt);g.kalkan=Math.max(0,g.kalkan-dt);g.sars=Math.max(0,g.sars-dt)}
function bizim(g,x,y,s,o={}){if(g.kalkan>0){const n=g.kalkan<1.5&&g.t*8%2<1?.15:.4;X.globalAlpha=n;ci(x,y-150*s,185*s,'#9be8ff');X.globalAlpha=1;arc(x,y-150*s,185*s,0,TAU,4,'#fff')}
 if(g.dok>0&&g.t*12%2<.7)return;at(x,y,o.q||0,s,()=>robot(R,{t:g.t,eksik:g.eksik,...o}))}
function yildizCubugu(g){const w=190,x=VW/2-w/2;rr(x,14,w,56,28,'#0006');for(let i=0;i<3;i++)star(x+40+i*55,42,i<g.yildiz?20:16,i<g.yildiz?'#ffd23f':'#ffffff55')}
function kalkanSimge(x,y,t){ci(x,y,30+Math.sin(t*5)*2,'#9be8ff99');po([x-15,y-16,x,y-21,x+15,y-16,x+13,y+6,x,y+19,x-13,y+6],'#3f8efc');star(x,y-3,7,'#fff')}
function el_(x,y,s=1){at(x,y,-.25,s,()=>{rr(-9,-34,18,50,9,'#fff');rr(-24,2,48,42,18,'#fff');ln([-22,20,-32,6],14,'#fff');ln([-7,-30,-7,8],2,'#13343b33');ln([4,20,4,34],3,'#13343b33');ln([15,20,15,34],3,'#13343b33')})}

const K={}; // oyunlar
/* ---------- Uzay: uç, kaç, yıldız topla ---------- */
K.uzay={ad:'Uzay',anlat:'Robotu parmağınla uçur. Üç yıldızı topla!',biter:'Üç! Şimdi gezegene uç!',
 kur(g){g.v=(140+170*g.z)*[.65,.85,1.05][g.yas];g.aralik=(2.7-1.6*g.z)/[.7,.9,1.1][g.yas];g.x=VW*.24;g.y=VH*.55;g.ne=1.5;g.ny=2.5;g.nk=9+g.r()*5;g.e=[];g.fon=Array.from({length:70},()=>[g.r(),g.r(),g.r()]);P.x=g.x;P.y=g.y},
 adim(g,dt){
  if(P.bas){g.hx=P.x;g.hy=P.y-20}
  const kx=(TUS.ArrowRight?1:0)-(TUS.ArrowLeft?1:0),ky=(TUS.ArrowDown?1:0)-(TUS.ArrowUp?1:0);
  if(kx||ky){g.hx=g.x+kx*90;g.hy=g.y+ky*90}
  if(g.hx!=null){const px=g.x,py=g.y;g.x=lerp(g.x,sinir(g.hx,50,VW*.8),1-Math.exp(-dt*15));g.y=lerp(g.y,sinir(g.hy,120,VH-60),1-Math.exp(-dt*15));g.vy=(g.y-py)/dt;if(kx||ky){}else if(!P.bas&&Math.hypot(g.hx-g.x,g.hy-g.y)<4)g.hx=null}
  g.ne-=dt;g.ny-=dt;g.nk-=dt;
  const yy=()=>110+g.r()*(VH-190);
  if(g.yildiz<3){
   if(g.ny<=0){g.ny=5+3*g.z;g.e.push({n:'yildiz',x:VW+50,y:yy(),r:34,v:1})}
   if(g.ne<=0){g.ne=g.aralik*(.8+g.r()*.4);const c=1+Math.floor(g.r()*Math.min(4,1+g.b/3)),n=['','kaya','uydu','kuyruklu','ufo'][c];g.e.push({n,x:VW+60,y:yy(),r:n==='kaya'?26+g.r()*20:30,v:n==='kuyruklu'?1.7:1,q:g.r()*6,f:g.r()*6})}
   if(g.nk<=0){g.nk=14;g.e.push({n:'kalkan',x:VW+40,y:yy(),r:32,v:1})}
  }else if(!g.son){g.son=1;g.e.push({n:'gezegen',x:VW+170,y:VH*.55,r:120,v:1.3})}
  for(const e of g.e){e.x-=g.v*e.v*dt;if(e.n==='ufo')e.y+=Math.sin(g.t*2+e.f)*60*dt;
   const d=Math.hypot(e.x-g.x,e.y-g.y);
   if(d<e.r+30){if(e.n==='yildiz'){yildizAl(g,e);e.bit=1}else if(e.n==='kalkan'){g.kalkan=7;sfx('kalkan');e.bit=1}else if(e.n==='gezegen')kazan(g);else if(d<e.r+22&&carp(g,e.x,e.y))e.bit=1}
   if(e.n==='gezegen'&&e.x<VW*.62)e.v=0;}
  g.e=g.e.filter(e=>!e.bit&&e.x>-200)},
 ciz(g){const a=X.createLinearGradient(0,0,0,VH);a.addColorStop(0,'#1b1464');a.addColorStop(1,'#5b3fa8');rr(0,0,VW,VH,0,a);
  for(const[x,y,z]of g.fon){const u=((x*VW-g.t*g.v*(.1+z*.25))%VW+VW)%VW;ci(u,y*VH,1+z*2.2,z>.8?'#ffd23f':'#ffffffb0')}
  const m=((VW*1.2-g.t*g.v*.12)%(VW+400)+VW+400)%(VW+400)-200;ci(m,VH*.24,70,'#ff8fc7');X.save();X.beginPath();X.arc(m,VH*.24,70,0,TAU);X.clip();ci(m+34,VH*.24+26,70,'#d765a4');X.restore();el(m,VH*.24,112,13,'#ffd9ec99',-.25);
  for(const e of g.e)NES[e.n](e,g);
  for(let i=0;i<3;i++)ci(g.x-8+Math.sin(g.t*20+i)*5,g.y+58+i*12,9-i*2.5,['#fff3b0','#ffb020','#ff6b57'][i]);
  bizim(g,g.x,g.y+52,.36,{q:sinir((g.vy||0)/1800,-.25,.25)+.08,f:g.t*3});yildizCubugu(g);
  if(g.t<4&&!g.dokundu)el_(g.x+20,VH*.55+Math.sin(g.t*3)*90,1.2)}};
const NES={
 yildiz:(e,g)=>{ci(e.x,e.y,e.r+8+Math.sin(g.t*5)*4,'#ffd23f33');star(e.x,e.y,e.r*.85,'#ffd23f',Math.sin(g.t*3)*.2);ci(e.x-8,e.y-4,3.5,INK);ci(e.x+8,e.y-4,3.5,INK);smile(e.x,e.y+1,8,3)},
 kalkan:(e,g)=>kalkanSimge(e.x,e.y,g.t),
 kaya:(e,g)=>at(e.x,e.y,g.t*.6+e.q,e.r/40,()=>{po([-38,-10,-22,-36,12,-40,38,-16,36,18,10,40,-24,34,-40,12],'#b99a7d');po([36,18,10,40,-24,34,-6,22,20,16,38,-16],'#8f7158');ci(-12,-12,9,'#8f7158');ci(12,-20,5,'#8f7158')}),
 uydu:(e,g)=>at(e.x,e.y,Math.sin(g.t+e.q)*.4,1,()=>{ln([-44,0,44,0],6,'#8d9db0');rr(-62,-17,36,34,4,'#3f8efc');rr(26,-17,36,34,4,'#3f8efc');ln([-44,-17,-44,17],2,'#fff8');ln([44,-17,44,17],2,'#fff8');rr(-19,-22,38,44,8,'#eef3f5');ci(0,0,9,'#ff6b57')}),
 kuyruklu:(e,g)=>{po([e.x,e.y-22,e.x+110,e.y-10,e.x+90,e.y,e.x+110,e.y+12,e.x,e.y+22],'#5cc8f288');ci(e.x,e.y,26,'#c9f1ff');ci(e.x-6,e.y-6,10,'#fff')},
 ufo:(e,g)=>{ci(e.x,e.y-10,20,'#c9f1ff');ci(e.x,e.y-12,9,'#7ac74f');el(e.x,e.y+6,42,15,'#ff8fc7');for(let i=-1;i<2;i++)ci(e.x+i*22,e.y+8,4.5,g.t*4%2<1?'#ffd23f':'#fff')},
 gezegen:(e,g)=>{ci(e.x,e.y,e.r,'#7ac74f');X.save();X.beginPath();X.arc(e.x,e.y,e.r,0,TAU);X.clip();ci(e.x+50,e.y+50,e.r,'#57a336');el(e.x-40,e.y-30,38,20,'#a5e07f');X.restore();ln([e.x,e.y-e.r,e.x,e.y-e.r-80],7,'#fff');po([e.x,e.y-e.r-80,e.x+54,e.y-e.r-60,e.x,e.y-e.r-40],'#ff6b57')}
};
/* ---------- Oda: dokun ve zıpla ---------- */
K.oda={ad:'Oda',anlat:'Ekrana dokun, robot zıplasın. Üç yıldızı topla!',biter:'Üç! Kapıya koş!',
 kur(g){g.v=(190+130*g.z)*[.85,.95,1.08][g.yas];g.x=VW*.24;g.h=0;g.vh=0;g.e=[];g.yol=0;g.ne=520;g.ny=700;g.nk=2600},
 adim(g,dt){
  if(P.yeni)g.iste=.3;g.iste=Math.max(0,(g.iste||0)-dt); // havadayken dokunuş unutulmaz
  if((g.iste>0||TUS.Space||TUS.ArrowUp)&&g.h<=0){g.iste=0;g.vh=650;g.h=.1;sfx('zip');g.dokundu=1}
  if(g.h>0){g.h+=g.vh*dt;g.vh-=1120*dt;if(g.h<=0){g.h=0;g.vh=0}}
  const y=g.v*dt;g.yol+=y;g.ne-=y;g.ny-=y;g.nk-=y;
  if(g.yildiz<3){
   if(g.ne<=0){const n=['kup','top','araba','trambolin'][Math.floor(g.r()*Math.min(4,1+g.b/3))];g.ne=g.v*(2.5-1*g.z)*(.85+g.r()*.5)+90;g.e.push({n,x:VW+60,y:0,w:n==='araba'?44:n==='trambolin'?50:28,hh:n==='trambolin'?24:n==='top'?46:48,f:Math.floor(g.r()*6),v:n==='top'?1.25:1})}
   if(g.ny<=0){g.ny=g.v*(5+2*g.z);g.e.push({n:'yildiz',x:VW+60,h:[60,150,190][Math.floor(g.r()*3)],w:30,r:32,v:1})}
   if(g.nk<=0){g.nk=g.v*13;g.e.push({n:'kalkan',x:VW+60,h:130,w:30,v:1})}
  }else if(!g.son){g.son=1;g.e.push({n:'kapi',x:VW+120,w:20,v:1})}
  for(const e of g.e){e.x-=g.v*e.v*dt;const yak=Math.abs(e.x-g.x)<e.w+26;
   if(!yak)continue;
   if(e.n==='yildiz'||e.n==='kalkan'){if(Math.abs(g.h+60-e.h)<78){if(e.n==='yildiz')yildizAl(g,{x:e.x,y:yer()-e.h});else{g.kalkan=7;sfx('kalkan')}e.bit=1}}
   else if(e.n==='kapi')kazan(g);
   else if(e.n==='trambolin'){if(g.h<34&&g.vh<=0){g.vh=820;g.h=30;sfx('boing')}}
   else if(g.h<e.hh-6&&Math.abs(e.x-g.x)<e.w+16&&carp(g,e.x,yer()-30))e.bit=1}
  g.e=g.e.filter(e=>!e.bit&&e.x>-120)},
 ciz(g){const Y=yer();if(g.b>9)odaFon(g,Y);else{rr(0,0,VW,Y,0,'#ffe3c2');for(let x=-(g.yol*.3%120)-60;x<VW+60;x+=120)rr(x,0,60,Y,0,'#ffd8ad');
  const w=900;for(let i=0;i<Math.ceil(VW/w)+2;i++){const x=i*w-(g.yol*.3%w)-100;
   rr(x+60,Y-430,180,170,14,'#fff');rr(x+72,Y-418,156,146,8,'#7fd4f5');ci(x+190,Y-380,22,'#ffd23f');el(x+120,Y-320,36,14,'#fff');ln([x+150,Y-418,x+150,Y-272],7,'#fff');
   rr(x+400,Y-330,220,14,7,'#c98544');[['#3f8efc',90],['#ff6b57',74],['#7ac74f',84],['#a56eff',66],['#ffd23f',88]].forEach((b,j)=>rr(x+420+j*26,Y-330-b[1],22,b[1],4,b[0]));ci(x+590,Y-356,26,'#25c4c0');
   rr(x+700,Y-190,150,190,12,'#e58aa8');rr(x+714,Y-174,122,70,8,'#f7b6cb');rr(x+714,Y-90,122,70,8,'#f7b6cb');ci(x+775,Y-139,7,'#fff');ci(x+775,Y-55,7,'#fff')}
  rr(0,Y,VW,VH-Y,0,'#c98544');rr(0,Y,VW,10,0,'#a96a30');for(let x=-(g.yol%160);x<VW;x+=160)ln([x,Y+10,x-60,VH],3,'#a96a30')}
  for(const e of g.e){const x=e.x;
   if(e.n==='yildiz')NES.yildiz({x,y:Y-e.h,r:e.r},g);else if(e.n==='kalkan')kalkanSimge(x,Y-e.h,g.t);
   else if(e.n==='kup'){const f=RENK[e.f];rr(x-28,Y-48,56,48,6,f);rr(x+12,Y-48,16,48,[0,6,6,0],mix(f,-.25));rr(x-20,Y-57,16,10,3,f);rr(x+4,Y-57,16,10,3,f)}
   else if(e.n==='top'){at(x,Y-25,-g.yol/25,1,()=>{ci(0,0,26,'#fff');for(let i=0;i<3;i++){X.beginPath();X.moveTo(0,0);X.arc(0,0,26,i*TAU/3,i*TAU/3+TAU/6);X.fillStyle=RENK[(e.f+i)%8];X.fill()}ci(0,0,6,'#fff')})}
   else if(e.n==='araba'){const f=RENK[e.f];rr(x-46,Y-34,92,24,10,f);rr(x-24,Y-54,48,26,[14,14,0,0],f);rr(x-17,Y-48,34,17,6,'#c9f1ff');for(const s of[-26,26]){ci(x+s,Y-11,11,INK);ci(x+s,Y-11,4,'#fff')}}
   else if(e.n==='trambolin'){ln([x-34,Y,x-34,Y-20],6,INK);ln([x+34,Y,x+34,Y-20],6,INK);rr(x-50,Y-28,100,12,6,'#3f8efc')}
   else if(e.n==='kapi'){rr(x-62,Y-206,124,206,[20,20,0,0],'#a8241b');rr(x-52,Y-196,104,196,[14,14,0,0],'#e8412f');star(x,Y-130,24);ci(x-36,Y-88,8,'#ffd23f')}}
  el(g.x,Y+4,40*(1-g.h/500),8,'#0003');bizim(g,g.x,Y-g.h,.42,{f:g.h?1:g.yol/16,kol:g.h?1.4:undefined});yildizCubugu(g);
  if(g.t<6&&!g.dokundu)el_(g.x+90,Y-90+Math.abs(Math.sin(g.t*4))*24,1.4)}};
const yer=()=>VH>VW?VH*.7:VH-110;
/* ---------- Labirent ---------- */
const YON=[[0,-1],[1,0],[0,1],[-1,0]];
K.labirent={ad:'Labirent',anlat:'Parmağını yolda gezdir. Üç yıldızı bul, sonra kupaya git!',biter:'Üç! Kupaya git!',
 kur(g){const n=3+Math.floor(g.b*(2+g.yas)/29),yatay=VW>VH,C=g.C=yatay?Math.round(n*1.7):n,S=g.S=yatay?n:Math.round(n*1.4),r=g.r;
  const d=g.d=Array.from({length:C*S},()=>[1,1,1,1]),gor=new Set([0]),yig=[0];
  while(yig.length){const c=yig.at(-1),x=c%C,y=c/C|0,a=[0,1,2,3].filter(k=>{const u=x+YON[k][0],v=y+YON[k][1];return u>=0&&v>=0&&u<C&&v<S&&!gor.has(v*C+u)});if(!a.length){yig.pop();continue}const k=a[r()*a.length|0],m=(y+YON[k][1])*C+x+YON[k][0];d[c][k]=0;d[m][(k+2)%4]=0;gor.add(m);yig.push(m)}
  for(let i=0;i<C*S/9;i++){const x=1+r()*(C-2)|0,y=r()*S|0;d[y*C+x][1]=0;d[y*C+x+1][3]=0}
  const u=uzak(g,0);let son=0;u.forEach((v,i)=>{if(v>u[son])son=i});g.kupa=son;
  const ad=[...u.keys()].filter(i=>i&&i!==son).sort((a,b)=>u[b]*(.5+r())-u[a]*(.5+r()));g.ys=ad.slice(0,3).map(i=>({i}));
  g.c=0;g.x=0;g.y=0;g.hd=null;g.du=[];const nd=g.b<8?0:Math.min(3,Math.floor((g.b-2)/9)+g.yas-1);for(let i=0;i<nd;i++){const c=C*S-1-(i*3);g.du.push({c,x:c%C,y:c/C|0,h:null,g:-1})}},
 olcu(g){const b=Math.min((VW-32)/g.C,(VH-112)/g.S);return{b,ox:(VW-b*g.C)/2,oy:88+(VH-100-b*g.S)/2}},
 adim(g,dt){const{b,ox,oy}=this.olcu(g);
  const git=(o,hiz)=>{const tx=o.h%g.C,ty=o.h/g.C|0,dx=tx-o.x,dy=ty-o.y,m=Math.hypot(dx,dy),s=hiz*dt;if(m<=s){o.x=tx;o.y=ty;o.c=o.h;o.h=null}else{o.x+=dx/m*s;o.y+=dy/m*s}};
  if(g.hd==null){let sec=[];
   if(TUS.ArrowUp)sec=[0];else if(TUS.ArrowRight)sec=[1];else if(TUS.ArrowDown)sec=[2];else if(TUS.ArrowLeft)sec=[3];
   else if(P.bas){const dx=(P.x-ox)/b-.5-g.x,dy=(P.y-oy)/b-.5-g.y,hx=dx>0?1:3,hy=dy>0?2:0;if(Math.abs(dx)>.42||Math.abs(dy)>.42)sec=Math.abs(dx)>Math.abs(dy)?[hx,...(Math.abs(dy)>.42?[hy]:[])]:[hy,...(Math.abs(dx)>.42?[hx]:[])]}
   for(const k of sec)if(!g.d[g.c][k]){g.hd=g.c+YON[k][0]+YON[k][1]*g.C;break}
  }
  if(g.hd!=null){const o={x:g.x,y:g.y,c:g.c,h:g.hd};git(o,[3.8,4.6,5.4][g.yas]);g.x=o.x;g.y=o.y;g.c=o.c;g.hd=o.h;g.f=(g.f||0)+dt*14}
  for(const e of g.ys)if(!e.al&&Math.hypot(e.i%g.C-g.x,(e.i/g.C|0)-g.y)<.4){e.al=1;yildizAl(g,{x:ox+(g.x+.5)*b,y:oy+(g.y+.5)*b})}
  if(g.yildiz===3&&Math.hypot(g.kupa%g.C-g.x,(g.kupa/g.C|0)-g.y)<.3)kazan(g);
  for(const u of g.du){if(u.h==null){let a=[0,1,2,3].filter(k=>!g.d[u.c][k]);if(a.length>1)a=a.filter(k=>(k+2)%4!==u.g);const k=a[Math.random()*a.length|0];u.g=k;u.h=u.c+YON[k][0]+YON[k][1]*g.C}git(u,.9+g.z);if(Math.hypot(u.x-g.x,u.y-g.y)<.55)carp(g,ox+(u.x+.5)*b,oy+(u.y+.5)*b)}},
 ciz(g){const{b,ox,oy}=this.olcu(g);rr(0,0,VW,VH,0,LAB_RENK[g.b/10|0][0]);X.globalAlpha=.16;for(let x=0;x<VW;x+=30)ln([x,0,x,VH],1.5,'#fff');for(let y=0;y<VH;y+=30)ln([0,y,VW,y],1.5,'#fff');X.globalAlpha=1;
  rr(ox-6,oy-6,b*g.C+12,b*g.S+12,16,LAB_RENK[g.b/10|0][1]);
  const w=Math.max(7,b*.12);g.d.forEach((h,i)=>{const x=ox+i%g.C*b,y=oy+(i/g.C|0)*b;if(h[0])ln([x,y,x+b,y],w,'#fff');if(h[3])ln([x,y,x,y+b],w,'#fff');if(h[1]&&i%g.C===g.C-1)ln([x+b,y,x+b,y+b],w,'#fff');if(h[2]&&i>=g.C*(g.S-1))ln([x,y+b,x+b,y+b],w,'#fff')});
  const q=i=>[ox+(i%g.C+.5)*b,oy+((i/g.C|0)+.5)*b];
  for(const e of g.ys)if(!e.al){const[x,y]=q(e.i);NES.yildiz({x,y,r:b*.28},g)}
  const[kx,ky]=q(g.kupa);X.globalAlpha=g.yildiz===3?1:.4;at(kx,ky+b*.02,g.yildiz===3?Math.sin(g.t*6)*.12:0,b/110,()=>{arc(-22,-14,14,1.2,5,7,'#e0a800');arc(22,-14,14,-1.9,1.9,7,'#e0a800');X.beginPath();X.moveTo(-26,-36);X.lineTo(26,-36);X.quadraticCurveTo(24,12,0,14);X.quadraticCurveTo(-24,12,-26,-36);X.fillStyle='#ffd23f';X.fill();rr(-5,10,10,16,2,'#e0a800');rr(-20,24,40,12,4,'#c98544');star(0,-15,9,'#fff')});X.globalAlpha=1;
  for(const u of g.du)at(ox+(u.x+.5)*b,oy+(u.y+.5)*b,0,b/110,()=>NES.ufo({x:0,y:0},g));
  const x=ox+(g.x+.5)*b,y=oy+(g.y+.5)*b;bizim(g,x,y+b*.38,b*.76/300,{f:g.hd!=null?g.f:0});yildizCubugu(g);
  if(g.t<5&&!g.dokundu){const k=[1,2].find(k=>!g.d[0][k])||1,s=(g.t%1.4)/1.4*b*1.1;el_(x+YON[k][0]*s+10,y+YON[k][1]*s+20,1.1)}}};
function uzak(g,bas){const u=new Map([[bas,0]]),k=[bas];while(k.length){const c=k.shift();for(let i=0;i<4;i++)if(!g.d[c][i]){const m=c+YON[i][0]+YON[i][1]*g.C;if(!u.has(m)){u.set(m,u.get(c)+1);k.push(m)}}}return Array.from({length:g.C*g.S},(_,i)=>u.get(i)??-1)}
/* ---------- Yarış ---------- */
K.yaris={ad:'Yarış',anlat:'Gitmek istediğin yola dokun. Üç yıldızı topla!',biter:'Üç! Bitişe sür!',
 kur(g){g.n=g.yas===0||g.b<12?3:4;g.v=(210+230*g.z)*[.75,.9,1.08][g.yas];g.s=1;g.e=[];g.ne=500;g.ny=800;g.nk=3500;g.yol=0;g.x=null},
 yolu(g){const w=Math.min(VW-24,g.n*125),o=(VW-w)/2;return{w,o,k:w/g.n}},
 adim(g,dt){const{w,o,k}=this.yolu(g),hx=()=>o+(g.s+.5)*k;if(P.bas){const s=sinir(Math.floor((P.x-o)/k),0,g.n-1);if(s!==g.s){g.s=s;sfx('kay')}}
  if(TUS._sol){TUS._sol=0;g.s=Math.max(0,g.s-1)}if(TUS._sag){TUS._sag=0;g.s=Math.min(g.n-1,g.s+1)}
  if(g.x==null)g.x=hx();const e0=g.x;g.x=lerp(g.x,hx(),1-Math.exp(-dt*18));g.q=(g.x-e0)/dt/1500;
  const y=g.v*dt,Y=VH-60;g.yol+=y;g.ne-=y;g.ny-=y;g.nk-=y;const sec=()=>g.r()*g.n|0;
  if(g.yildiz<3){
   if(g.ne<=0){g.ne=(640-150*g.z)*(.9+g.r()*.3);const c=g.z>.35&&g.yas&&g.r()<.3?2:1,a=[...Array(g.n).keys()].sort(()=>g.r()-.5).slice(0,c);for(const s of a)g.e.push({n:'rakip',s,y:-90,v:.8,f:g.r()*8|0,rb:{bas:g.r()*8|0,govde:g.r()*8|0,kol:g.r()*6|0,bacak:2,tepe:g.r()*6|0,renk:g.r()*8|0}})}
   if(g.ny<=0){g.ny=g.v*(5+2*g.z);g.e.push({n:'yildiz',s:sec(),y:-50,v:1})}
   if(g.nk<=0){g.nk=g.v*13;g.e.push({n:'kalkan',s:sec(),y:-50,v:1})}
  }else if(!g.son){g.son=1;g.e.push({n:'bitis',s:0,y:-120,v:1})}
  for(const e of g.e){e.y+=g.v*e.v*dt;const x=o+(e.s+.5)*k;if(e.n==='bitis'){if(e.y>Y-60)kazan(g);continue}
   if(Math.abs(x-g.x)<k*.55&&Math.abs(e.y-(Y-40))<62){if(e.n==='yildiz'){yildizAl(g,{x,y:e.y});e.bit=1}else if(e.n==='kalkan'){g.kalkan=7;sfx('kalkan');e.bit=1}else if(carp(g,x,e.y))e.bit=1}}
  g.e=g.e.filter(e=>!e.bit&&e.y<VH+140)},
 ciz(g){const{w,o,k}=this.yolu(g);const T=g.b/10|0;rr(0,0,VW,VH,0,YARIS_RENK[T][0]);for(let i=0;i<10;i++){const y=((i*173+g.yol)%(VH+160))-80,s=i%2?o-60-(i*47%90):o+w+60+(i*61%90);yarisSus(T,s,y,i)}
  rr(o-10,0,w+20,VH,0,'#fff');for(let y=(g.yol%80)-80;y<VH;y+=80){rr(o-10,y,10,40,0,'#ff6b57');rr(o+w,y,10,40,0,'#ff6b57')}rr(o,0,w,VH,0,YARIS_RENK[T][1]);
  for(let i=1;i<g.n;i++)for(let y=(g.yol%90)-90;y<VH;y+=90)rr(o+i*k-4,y,8,46,4,'#ffffffb0');
  for(const e of g.e){const x=o+(e.s+.5)*k;if(e.n==='yildiz')NES.yildiz({x,y:e.y,r:34},g);else if(e.n==='kalkan')kalkanSimge(x,e.y,g.t);
   else if(e.n==='bitis'){for(let i=0;i<w/25;i++)for(let j=0;j<3;j++)rr(o+i*25,e.y+j*25,Math.min(25,w-i*25),25,0,(i+j)%2?'#fff':'#13343b')}
   else{at(x,e.y+44,0,.24,()=>robot(e.rb,{t:g.t+e.f}));kart(x,e.y+20,e.f)}}
  if(!(g.dok>0&&g.t*12%2<.7)){}bizim(g,g.x,VH-34,.34,{q:sinir(g.q||0,-.25,.25)});kart(g.x,VH-62,(R.renk+2)%8,1.25);yildizCubugu(g);
  if(g.t<5&&!g.dokundu)el_(o+(1.5+Math.sin(g.t*2.4))*k,VH*.6,1.3)}};
function kart(x,y,f,s=1){const k=RENK[f];at(x,y,0,s,()=>{rr(-40,8,16,26,6,INK);rr(24,8,16,26,6,INK);rr(-34,-4,68,34,12,k);rr(-34,16,68,14,[0,0,12,12],mix(k,-.25));ci(-22,8,6,'#fff3b0');ci(22,8,6,'#fff3b0')})}
/* ---------- Balon: rengi, şekli, sayıyı bul ---------- */
const BR=[['#e8412f','kırmızı'],['#3f8efc','mavi'],['#ffd23f','sarı'],['#5dbb46','yeşil'],['#a56eff','mor'],['#ff8a3c','turuncu']],BS=['daire','kare','üçgen','yıldız','kalp'],SAYI=['','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz','on'];
K.balon={ad:'Balon',biter:'',
 kur(g){g.tip=g.b%3;const c=g.r;g.cok=g.tip===0?Math.min(6,2+g.yas+(g.b/6|0)):g.tip===1?Math.min(5,2+g.yas+(g.b/8|0)):Math.min(10,3+g.yas*2+(g.b/6|0));g.hedef=c()*g.cok|0;g.say=0;g.ister=5+Math.round(5*g.z);g.v=(65+70*g.z)*[.75,1,1.2][g.yas];g.e=[];g.ne=.2;
  g.anlat=g.tip===0?BR[g.hedef][1]+' balonları patlat!':g.tip===1?BS[g.hedef]+' olan balonları patlat!':'Üstünde '+SAYI[g.hedef+1]+' yazan balonları patlat!'},
 adim(g,dt){g.ne-=dt;if(g.ne<=0){g.ne=(1-.35*g.z)/Math.max(1,VW/800);const d=g.r()<.45?g.hedef:g.r()*g.cok|0;g.e.push({d,x:60+g.r()*(VW-120),y:VH+60,r:[50,46,42][g.yas],f:g.tip===0?d:g.r()*6|0,s:g.r()*6})}
  for(const e of g.e){e.y-=g.v*dt;e.x+=Math.sin(g.t*1.5+e.s)*18*dt;e.sal=Math.max(0,(e.sal||0)-dt)}
  if(P.yeni){if(P.y<100&&Math.abs(P.x-VW/2)<130)soyle(g.anlat);else for(let i=g.e.length;i--;){const e=g.e[i];if(Math.hypot(P.x-e.x,(P.y-e.y)*.9)<e.r+26){if(e.d===g.hedef){e.bit=1;g.say++;sfx('pat');patla(e.x,e.y,[BR[e.f][0],'#fff']);soyle(SAYI[g.say]);if(g.say>=g.ister)kazan(g)}else{e.sal=.6;sfx('olmaz');soyle(g.anlat)}break}}}
  g.e=g.e.filter(e=>!e.bit&&e.y>-100)},
 ciz(g){const a=X.createLinearGradient(0,0,0,VH);a.addColorStop(0,'#4cb8ee');a.addColorStop(1,'#d8f4ff');rr(0,0,VW,VH,0,a);for(let i=0;i<5;i++){const x=((i*290+g.t*14)%(VW+300))-150,y=130+i*97%(VH*.5);el(x,y,70,22,'#ffffffcc');ci(x-20,y-16,28,'#ffffffcc');ci(x+20,y-12,22,'#ffffffcc')}
  el(VW*.2,VH+60,VW*.5,130,'#8fd16a');el(VW*.8,VH+70,VW*.5,120,'#6cc04a');bizim(g,VW/2,VH-14,.4,{sevinc:g.say&&g.t-(g.son_||0)<.5});
  for(const e of g.e)balon(g,e.x+(e.sal?Math.sin(e.sal*40)*8:0),e.y,e.r,e.d,e.f,1);
  const w=250,x=VW/2-w/2;rr(x,12,w,78,39,'#fff');balon(g,x+44,48,24,g.hedef,g.tip===0?g.hedef:1,0);const s=Math.ceil(g.ister/2);for(let i=0;i<g.ister;i++)ci(x+92+(i%s)*28,38+(i/s|0)*26,9,i<g.say?'#ff6b57':'#d5dde2');
  if(g.t<7&&!g.say){const e=g.e.find(e=>e.d===g.hedef&&e.y<VH-60&&e.y>130);if(e)el_(e.x+22,e.y+34+Math.abs(Math.sin(g.t*5))*14,1.1)}}};
function balon(g,x,y,r,d,f,ip){const k=BR[f][0];if(ip){X.beginPath();X.moveTo(x,y+r*1.1);X.quadraticCurveTo(x+10,y+r*1.6,x-4,y+r*2);X.lineWidth=2.5;X.strokeStyle='#ffffffcc';X.stroke()}po([x-7,y+r*1.25,x+7,y+r*1.25,x,y+r],mix(k,-.25));el(x,y,r,r*1.12,k);el(x-r*.4,y-r*.5,r*.16,r*.28,'#ffffff99',.5);
 if(g.tip===1){const q=r*.44,c=f===2?INK:'#fff';if(d===0)ci(x,y,q,c);if(d===1)rr(x-q,y-q,q*2,q*2,3,c);if(d===2)po([x,y-q,x+q*1.1,y+q*.8,x-q*1.1,y+q*.8],c);if(d===3)star(x,y,q*1.05,c);if(d===4)at(x,y,0,q/26,()=>{X.beginPath();X.moveTo(0,26);X.bezierCurveTo(-52,-8,-26,-42,0,-16);X.bezierCurveTo(26,-42,52,-8,0,26);X.fillStyle=c;X.fill()})}
 if(g.tip===2){X.font=`800 ${r*1.1}px "Baloo 2","Trebuchet MS",sans-serif`;X.textAlign='center';X.textBaseline='middle';X.fillStyle=f===2?INK:'#fff';X.fillText(d+1,x,y+r*.08)}}
/* ---------- Kod: okları sırala, çalıştır ---------- */
K.kod={ad:'Kodla',anlat:'Okları sırala, sonra yeşil düğmeye bas. Robotu pile götür!',biter:'',
 kur(g){const r=g.r,n=[2,3,4][g.yas]+Math.round(g.b*[5,6,8][g.yas]/29),yy=g.b>=12;g.C=g.b<6?4:g.b<18?5:6;g.S=g.b<6?3:4;
  for(let dene=0;;dene++){const T=g.C*g.S,eng=new Set(),m=Math.floor(T*(.12+.18*g.z)*r()+g.z*3);while(eng.size<m)eng.add(r()*T|0);const bas=r()*T|0;if(eng.has(bas))continue;g.eng=eng;const u=kUzak(g,bas),ad=[...u];
   if(!yy){const h=ad.filter(a=>a[1]===Math.min(n,dene>300?3:n));if(!h.length)continue;g.pil=h[r()*h.length|0][0];g.yl=null}
   else{const a=ad.filter(a=>a[1]>=2&&a[1]<n-1);if(!a.length)continue;g.yl=a[r()*a.length|0][0];const u2=kUzak(g,g.yl),h=[...u2].filter(q=>q[0]!==bas&&q[1]===n-u.get(g.yl));if(!h.length)continue;g.pil=h[r()*h.length|0][0]}
   g.bas0=bas;break}
  g.c=g.bas0;g.sira=[];g.cal=-1;g.hata=0;g.en=Math.min(14,n+3);g.aldi=!g.yl&&g.yl!==0;kodCiz(g)},
 sonuc(g){let c=g.bas0,al=g.yl==null;for(const k of g.sira){const m=kGit(g,c,k);if(m<0)return{c,al,boz:1};c=m;if(c===g.yl)al=true}return{c,al}},
 ipucu(g){if(g.hata<2||g.cal>=0)return-1;const s=this.sonuc(g);if(s.boz)return 4;const hed=s.al?g.pil:g.yl;if(s.c===hed)return 5;const u=kUzak(g,hed);for(let k=0;k<4;k++){const m=kGit(g,s.c,k);if(m>=0&&u.get(m)<u.get(s.c))return k}return 4},
 calistir(g){if(g.cal>=0||!g.sira.length)return;g.cal=0;g.sure=0;g.c=g.bas0;g.o=g.c;g.aldi=g.yl==null;kodCiz(g)},
 adim(g,dt){if(g.cal<0)return;g.sure+=dt/.5;if(g.bek){g.bek-=dt;if(g.bek<=0){g.bek=0;g.cal=-1;g.c=g.o=g.bas0;g.aldi=g.yl==null;kodCiz(g);soyle('Bir daha dene!')}return}
  if(!g.adimda){const k=g.sira[g.cal];g.o=g.c;const m=kGit(g,g.c,k);if(m<0){g.hata++;g.sars=.35;sfx('carp');g.bek=.9;return}g.c=m;g.adimda=1;g.sure=0;sfx('kay')}
  if(g.sure>=1){g.adimda=0;g.o=g.c;if(g.c===g.yl&&!g.aldi){g.aldi=true;sfx('yildiz')}if(g.c===g.pil&&g.aldi)return kazan(g);g.cal++;if(g.cal>=g.sira.length){g.cal=g.sira.length-1;g.hata++;sfx('olmaz');g.bek=.9;return}kodCiz(g)}},
 ciz(g){rr(0,0,VW,VH,0,'#25c4c0');const alt=kodYuk/OL,b=Math.min((VW-28)/g.C,(VH-alt-100)/g.S,130),ox=(VW-b*g.C)/2,oy=84+(VH-alt-96-b*g.S)/2,q=i=>[ox+(i%g.C+.5)*b,oy+((i/g.C|0)+.5)*b];
  rr(ox-10,oy-10,b*g.C+20,b*g.S+26,18,'#0d8784');for(let i=0;i<g.C*g.S;i++){const[x,y]=q(i);rr(x-b/2+3,y-b/2+3,b-6,b-6,b*.14,(i%g.C+(i/g.C|0))%2?'#fff3d6':'#ffe3a8')}
  for(const i of g.eng){const[x,y]=q(i);at(x,y,0,b/100,()=>{po([-36,30,-30,-8,-8,-30,20,-26,36,6,32,30],'#8d9db0');po([36,6,32,30,-36,30,-10,14,14,12],'#66788c');el(-10,-12,9,5,'#c3ced8',-.6)})}
  if(g.yl!=null&&!g.aldi){const[x,y]=q(g.yl);NES.yildiz({x,y,r:b*.3},g)}
  const[px,py]=q(g.pil);X.globalAlpha=g.aldi?1:.45;at(px,py,Math.sin(g.t*4)*.08,b/100,()=>{rr(-11,-40,22,12,4,INK);rr(-22,-31,44,66,10,INK);rr(-16,-25,32,54,6,'#7ac74f');po([4,-20,-12,6,-1,6,-4,24,12,-3,1,-3],'#fff')});X.globalAlpha=1;
  const a=q(g.o??g.c),c=q(g.c),t=g.adimda?Math.min(1,g.sure):1,x=lerp(a[0],c[0],t),y=lerp(a[1],c[1],t)-Math.sin(t*Math.PI)*(g.adimda?b*.12:0);el(x,y+b*.36,b*.24,b*.06,'#0002');bizim(g,x,y+b*.38,b*.8/300,{f:g.adimda?g.sure*10:0})}};
const kGit=(g,c,k)=>{const x=c%g.C+YON[k][0],y=(c/g.C|0)+YON[k][1],m=y*g.C+x;return x<0||y<0||x>=g.C||y>=g.S||g.eng.has(m)?-1:m};
function kUzak(g,b){const u=new Map([[b,0]]),q=[b];while(q.length){const c=q.shift();for(let k=0;k<4;k++){const m=kGit(g,c,k);if(m>=0&&!u.has(m)){u.set(m,u.get(c)+1);q.push(m)}}}return u}
