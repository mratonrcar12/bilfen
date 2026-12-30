'use strict';
// Robot arkadaşlar (hediye albümü), yeni dünyalar ve altı yeni oyun.
const ARK=(()=>{const r=rng(2027),a=[];for(let i=0;i<36;i++)a.push({bas:i%8,govde:(i*3+(i/8|0))%8,kol:r()*6|0,bacak:(i+(i/6|0))%6,tepe:(i*5+(i/8|0))%6,renk:(i*3+(i/8|0)*2+1)%8});return a})();
const SPR=new Map();
function sprite(ad,ciz,golge){const k=ad+(golge||'');if(!SPR.has(k)){const c=document.createElement('canvas');resim(c,200,200,()=>{ciz();if(golge){X.globalCompositeOperation='source-in';rr(0,0,200,200,0,golge)}});SPR.set(k,c)}return SPR.get(k)}
const arkSpr=(i,golge)=>sprite('a'+i,()=>at(100,192,0,.55,()=>robot(ARK[i],{t:1})),golge);
const parSpr=(t,i,k,golge)=>sprite([t,i,k],()=>{const m=MRK[t],c=RENK[k],d=mix(c,-.28);at(100-m[0]*m[2]*1.6,100-m[1]*m[2]*1.6,0,m[2]*1.6,()=>t==='bas'||t==='govde'?DEPO[t][i](c,d,mix(c,.45),false):DEPO[t][i](c,d,0))},golge);
const koy=(c,x,y,r,q=0)=>{if(q)at(x,y,q,1,()=>X.drawImage(c,-r,-r,r*2,r*2));else X.drawImage(c,x-r,y-r,r*2,r*2)};
function nokta(n,m){const s=m>6?Math.ceil(m/2):m,a=Math.ceil(m/s),w=s*28+28,x=VW/2-w/2;rr(x,14,w,a>1?62:46,23,'#0006');for(let i=0;i<m;i++)ci(x+28+(i%s)*28,a>1?33+(i/s|0)*25:37,9,i<n?'#ffd23f':'#ffffff55')}
function sekil(d,x,y,q,c){if(d===0)ci(x,y,q,c);if(d===1)rr(x-q*.9,y-q*.9,q*1.8,q*1.8,q*.15,c);if(d===2)po([x,y-q,x+q*1.1,y+q*.8,x-q*1.1,y+q*.8],c);if(d===3)star(x,y,q*1.05,c)}
const karistir=(a,r)=>{for(let i=a.length;i-->1;){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const zemin=(a,b)=>{const g=X.createLinearGradient(0,0,0,VH);g.addColorStop(0,a);g.addColorStop(1,b);rr(0,0,VW,VH,0,g)};
function bulut(x,y,s=1){at(x,y,0,s,()=>{el(0,0,70,22,'#fff');ci(-20,-16,28,'#fff');ci(20,-12,22,'#fff')})}
function agac(x,y,s,k='#3f9b45'){at(x,y,0,s,()=>{rr(-10,-60,20,60,4,'#a96a30');ci(0,-100,52,k);ci(-18,-114,28,mix(k,.2))})}

/* ===== yeni dünyalar ===== */
// Uzay: 11-20 deniz altı, 21-30 gökyüzü
const DUNYA=[null,{
 kaya:(e,g)=>at(e.x,e.y,0,e.r/40,()=>{for(let i=0;i<12;i++){const a=i*TAU/12;ln([Math.cos(a)*30,Math.sin(a)*30,Math.cos(a)*44,Math.sin(a)*44],5,'#d99b1f')}ci(0,0,35,'#ffd23f');el(0,14,25,18,'#fff3b0');eye(-14,-8,9);eye(12,-8,9);ci(-1,10,5,INK);po([32,0,52,-14,52,14],'#d99b1f')}),
 uydu:(e,g)=>{const u=Math.sin(g.t*4+e.q)*5;for(let i=-2;i<3;i++)ln([e.x+i*12,e.y,e.x+i*12+u,e.y+22,e.x+i*12-u,e.y+44],5,'#ff8fc7');X.beginPath();X.arc(e.x,e.y+4,34+u/2,Math.PI,0);X.fillStyle='#ff8fc7';X.fill();eye(e.x-11,e.y-10,7);eye(e.x+11,e.y-10,7)},
 kuyruklu:(e,g)=>{const u=Math.sin(g.t*14)*8;po([e.x+22,e.y,e.x+52,e.y-20+u,e.x+52,e.y+20+u],'#e8412f');el(e.x,e.y,34,21,'#ff8a3c');rr(e.x-4,e.y-20,9,40,4,'#fff');eye(e.x-18,e.y-4,7)},
 ufo:(e,g)=>{for(let i=-3;i<4;i++)ln([e.x+i*9,e.y+8,e.x+i*13+Math.sin(g.t*5+i)*5,e.y+40],9,'#8a4fe0');ci(e.x,e.y-6,31,'#a56eff');eye(e.x-11,e.y-10,9);eye(e.x+11,e.y-10,9);smile(e.x,e.y+2,9,4)},
 gezegen:(e,g)=>at(e.x,VH-70,0,1.5,()=>{ci(-30,-58,14,'#ffd23f');ci(0,-66,16,'#ffd23f');ci(30,-58,14,'#ffd23f');rr(-64,-52,128,72,8,'#a96a30');rr(-64,-52,128,20,8,'#c98544');rr(-44,-52,10,72,0,'#ffd23f');rr(34,-52,10,72,0,'#ffd23f');star(0,-18,16)}),
 fon(g){zemin('#25b3d9','#0b4f8a');for(let i=0;i<5;i++)po([i*VW/4-60,0,i*VW/4+10,0,i*VW/4-120,VH],'#ffffff12');for(const[x,y,z]of g.fon.slice(0,30)){const u=((x*VW-g.t*g.v*.2)%VW+VW)%VW,v=VH-((y*VH+g.t*40*(z+.5))%VH);arc(u,v,3+z*7,0,TAU,2,'#ffffff77')}
  for(let i=0;i<9;i++){const x=((i*170-g.t*g.v*.6)%(VW+200)+VW+200)%(VW+200)-100;ln([x,VH-20,x+Math.sin(g.t*2+i)*14,VH-90-i%3*26,x-Math.sin(g.t*2+i)*10,VH-140-i%3*30],14,i%2?'#3f9b45':'#ff6b8f')}el(VW/2,VH+30,VW*.8,70,'#f0cf8a')}
},{
 kaya:(e,g)=>at(e.x,e.y,Math.sin(g.t*2)*.1,e.r/40,()=>{ln([-14,24,-12,44],3,INK);ln([14,24,12,44],3,INK);el(0,-14,36,42,'#e8412f');el(0,-14,15,42,'#ffd23f');rr(-15,42,30,20,5,'#c98544')}),
 uydu:(e,g)=>{const u=Math.sin(g.t*10+e.q)*20;el(e.x,e.y,30,18,'#3f8efc');po([e.x-6,e.y-6,e.x+22,e.y-6,e.x+16,e.y-34+u],'#1f62c9');po([e.x-28,e.y-6,e.x-50,e.y+2,e.x-28,e.y+6],'#ffb020');eye(e.x-16,e.y-7,7)},
 kuyruklu:(e,g)=>{el(e.x+20,e.y,60,15,'#fff');po([e.x+58,e.y-6,e.x+84,e.y-38,e.x+84,e.y],'#ff6b57');po([e.x+4,e.y+3,e.x+46,e.y+3,e.x+56,e.y+34],'#d5dde2');for(let i=0;i<4;i++)ci(e.x+i*16,e.y-3,4,'#3f8efc')},
 ufo:(e,g)=>{const s=Math.sin(g.t*3+e.f)*8;po([e.x,e.y-40,e.x+30,e.y,e.x,e.y+40,e.x-30,e.y],'#a56eff');po([e.x,e.y-40,e.x,e.y+40,e.x-30,e.y],'#ff8fc7');ln([e.x,e.y+40,e.x+s,e.y+60,e.x-s,e.y+80],4,'#ff6b57')},
 gezegen:(e,g)=>{for(let i=0;i<6;i++)arc(e.x,e.y+90,190-i*16,Math.PI,TAU,17,['#e8412f','#ff8a3c','#ffd23f','#5dbb46','#3f8efc','#a56eff'][i]);bulut(e.x-150,e.y+90,1);bulut(e.x+150,e.y+90,1)},
 fon(g){zemin('#5cc3f5','#fbe3f0');ci(VW-110,150,54,'#ffd23f');for(let i=0;i<8;i++){const v=.15+i%3*.15,x=((i*210-g.t*g.v*v)%(VW+300)+VW+300)%(VW+300)-150;X.globalAlpha=.85;bulut(x,120+i*131%(VH-160),.7+i%3*.35);X.globalAlpha=1}}
}];
{const o=K.uzay.ciz,kur=K.uzay.kur;K.uzay.kur=function(g){kur.call(this,g);const d=g.b/10|0;if(d===1)g.biter='Üç! Şimdi hazineye git!';if(d===2)g.biter='Üç! Gökkuşağına uç!'};
 K.uzay.ciz=function(g){const d=DUNYA[g.b/10|0];if(!d)return o.call(this,g);d.fon(g);for(const e of g.e)(d[e.n]||NES[e.n])(e,g);for(let i=0;i<3;i++)ci(g.x-14-i*12+Math.sin(g.t*9+i)*4,g.y+46+i*9,9-i*2,'#ffffffaa');bizim(g,g.x,g.y+52,.36,{q:sinir((g.vy||0)/1800,-.25,.25)+.08,f:g.t*3});yildizCubugu(g);if(g.t<4&&!g.dokundu)el_(g.x+20,VH*.55+Math.sin(g.t*3)*90,1.2)}}
// Oda: 11-20 bahçe, 21-30 karlı tepe
function odaFon(g,Y){const d=g.b/10|0,kay=(i,ara,h)=>{const w=Math.ceil(VW/ara+2)*ara;return((i*ara-g.yol*h)%w+w)%w-ara};
 if(d===1){const a=X.createLinearGradient(0,0,0,Y);a.addColorStop(0,'#5cc3f5');a.addColorStop(1,'#e4f7d9');rr(0,0,VW,Y,0,a);ci(VW-90,150,46,'#ffd23f');const n=Math.ceil(VW/260+2);for(let i=0;i<n;i++)bulut(kay(i,260,.08),Y*.25+i%2*50,.8);for(let i=0;i<Math.ceil(VW/210+2);i++)agac(kay(i,210,.3),Y,1.3+i%2*.4);for(let i=0;i<Math.ceil(VW/44+2);i++){const x=kay(i,44,.6);po([x,Y,x,Y-54,x+13,Y-68,x+26,Y-54,x+26,Y],'#fff')}rr(0,Y-42,VW,9,0,'#e4eaed');rr(0,Y,VW,VH-Y,0,'#6cc04a');rr(0,Y,VW,12,0,'#8fd16a');for(let i=0;i<Math.ceil(VW/90+2);i++){const x=kay(i,90,1);ci(x,Y+40+i%3*18,7,RENK[i%6]);ci(x,Y+40+i%3*18,3,'#fff')}}
 else{const a=X.createLinearGradient(0,0,0,Y);a.addColorStop(0,'#3558a8');a.addColorStop(1,'#cfe6fb');rr(0,0,VW,Y,0,a);for(let i=0;i<Math.ceil(VW/360+2);i++){const x=kay(i,360,.12);po([x-190,Y,x,Y-300,x+190,Y],'#8fb3df');po([x-51,Y-220,x,Y-300,x+51,Y-220,x+20,Y-236,x,Y-216,x-22,Y-238],'#fff')}
  for(let i=0;i<Math.ceil(VW/190+2);i++){const x=kay(i,190,.4);rr(x-7,Y-26,14,26,0,'#a96a30');for(let j=0;j<3;j++){po([x-52+j*12,Y-22-j*38,x,Y-86-j*38,x+52-j*12,Y-22-j*38],'#2f7d5b');po([x-19,Y-63-j*38,x,Y-86-j*38,x+19,Y-63-j*38],'#fff')}}
  rr(0,Y,VW,VH-Y,0,'#fff');rr(0,Y,VW,12,0,'#dcecfa');for(let i=0;i<Math.ceil(VW/170+2);i++)el(kay(i,170,1),Y+50+i%2*40,60,9,'#dcecfa');for(let i=0;i<34;i++)ci((i*97+Math.sin(g.t+i)*20-g.yol*.2%VW+VW*2)%VW,(i*61+g.t*(40+i%4*15))%Y,3+i%3,'#fff')}}
// Yarış: 11-20 çöl, 21-30 kar; Labirent: renkler
const YARIS_RENK=[['#6cc04a','#4a5568'],['#f0c674','#8a6a4f'],['#e6f1fb','#5a6b8c']],LAB_RENK=[['#1f5fc4','#1a4fa6'],['#3f9b45','#2f7d3a'],['#e85c9a','#c93f7f']];
function yarisSus(d,s,y,i){if(!d){ci(s,y,34,'#3f9b45');ci(s-10,y-10,20,'#5bb85a')}else if(d===1){ln([s,y+30,s,y-30],18,'#3f9b45');ln([s,y+6,s-22,y+6,s-22,y-12],12,'#3f9b45');ln([s,y-4,s+22,y-4,s+22,y-20],12,'#3f9b45')}else{ci(s,y+16,24,'#fff');ci(s,y-14,17,'#fff');ci(s-6,y-17,2.5,INK);ci(s+6,y-17,2.5,INK);po([s,y-12,s+16,y-8,s,y-7],'#ff8a3c');rr(s-14,y-4,28,7,3,'#ff6b57')}}

/* ===== 1. Banyo ===== */
K.yika={ad:'Banyo',anlat:'Robot çok kirlenmiş! Süngerle ov, temizle!',biter:'',
 kur(g){g.a=g.r()*36|0;g.asama=0;g.son=g.b<4?1:g.b<14?2:3;this.doldur(g)},
 doldur(g){const r=g.r,n=Math.round((9+15*g.z)*[.7,.9,1.1][g.yas]);g.m=Array.from({length:n},(_,i)=>{const b=[[0,-230,42],[0,-125,50],[0,-50,34],[-66,-120,18],[66,-120,18]][i%5],q=r()*TAU,w=b[2]*Math.sqrt(r());return{x:b[0]+Math.cos(q)*w,y:b[1]+Math.sin(q)*w,r:19+r()*13,c:1,q:r()*6,k:r()*3|0}})},
 yer(g){const s=Math.min(1.75,(VH-190)/320,VW/250);return{s,x:VW/2,y:VH-62}},
 adim(g,dt){const{s,x,y}=this.yer(g);if(g.ara>0){g.ara-=dt;if(g.ara<=0){this.doldur(g)}return}
  const h=g.px!=null&&P.bas?Math.hypot(P.x-g.px,P.y-g.py):0;g.px=P.bas?P.x:null;g.py=P.y;
  if(P.bas){for(const m of g.m)if(m.c>0&&Math.hypot(x+m.x*s-P.x,y+m.y*s-P.y)<m.r*s+22){m.c-=dt*.4+h*.0022;if(m.c<=0){sfx('pop');patla(x+m.x*s,y+m.y*s,['#fff','#9be8ff'],7)}}
   if(h>3&&Math.random()<.35)parca.push({x:P.x+(Math.random()-.5)*50,y:P.y,a:(Math.random()-.5)*80,b:-120,o:1,r:5+Math.random()*9,f:'#ffffffcc'})}
  if(g.m.every(m=>m.c<=0)){g.asama++;if(g.asama>=g.son)kazan(g);else{g.ara=.7;sfx('yildiz');soyle(g.asama===1?'Şimdi köpükleri suyla yıka!':'Havluyla kurula!')}}},
 ciz(g){zemin('#bfeaf5','#e9f8fb');X.globalAlpha=.6;for(let a=0;a<VW;a+=64)ln([a,0,a,VH],3,'#fff');for(let b=0;b<VH;b+=64)ln([0,b,VW,b],3,'#fff');X.globalAlpha=1;rr(0,VH-70,VW,70,0,'#5fa9c9');const{s,x,y}=this.yer(g);
  el(x,y+6,110*s,16*s,'#3b87a8');const mutlu=g.m.every(m=>m.c<=0);at(x,y,0,s,()=>robot(ARK[g.a],{t:g.t,sevinc:mutlu,kol:P.bas?Math.sin(g.t*14)*.15:0}));
  for(const m of g.m)if(m.c>0){const a=x+m.x*s,b=y+m.y*s,r=m.r*s*(.55+.45*m.c);X.globalAlpha=.35+.65*m.c;if(g.asama===0){const k=['#7a5230','#6b4a8f','#4f7a34'][g.b%3];ci(a,b,r,k);ci(a+r*.7,b+r*.3,r*.5,k);ci(a-r*.6,b+r*.5,r*.45,k);ci(a-r*.3,b-r*.3,r*.22,'#ffffff44')}else if(g.asama===1){ci(a,b,r,'#fff');ci(a+r*.6,b+r*.4,r*.6,'#eef8ff');ci(a-r*.6,b+r*.3,r*.6,'#f4fbff');arc(a,b,r*.6,3.4,4.6,3,'#bfe4f5')}else{po([a-r*.5,b,a,b-r,a+r*.5,b],'#3fa9e8');ci(a,b+r*.1,r*.52,'#3fa9e8');ci(a-r*.15,b,r*.14,'#fff')}X.globalAlpha=1}
  nokta(g.asama,g.son);const ox=P.bas?P.x:x+Math.sin(g.t*3)*90,oy=P.bas?P.y:y-150*s+Math.cos(g.t*4)*40;
  if(!mutlu&&(P.bas||g.t<6||g.ara>0)){if(g.asama===0){rr(ox-38,oy-24,76,48,14,'#ffd23f');for(let i=0;i<5;i++)ci(ox-26+i*13,oy-8+i%2*14,4,'#e0a800')}else if(g.asama===1){ln([ox+20,oy-26,ox+70,oy-76],16,'#8d9db0');el(ox,oy-8,36,18,'#aebcc6',-.7);for(let i=0;i<5;i++)ln([ox-30+i*12,oy+14,ox-34+i*12,oy+34+(g.t*90+i*13)%26],4,'#3fa9e8')}else{rr(ox-44,oy-30,88,60,8,'#ff8fc7');rr(ox-44,oy-14,88,9,0,'#fff');rr(ox-44,oy+6,88,9,0,'#fff')}if(!P.bas)el_(ox+24,oy+26,1.1)}}};

/* ===== 2. Eş bul ===== */
K.es={ad:'Eş Bul',anlat:'Aynı iki robotu bul!',biter:'',
 kur(g){const n=g.cift=Math.min([5,7,9][g.yas],2+Math.floor(g.b*([4,6,8][g.yas])/29)),a=karistir([...Array(36).keys()],g.r),u=[],b=new Set();for(const i of a){const k=ARK[i].renk*10+ARK[i].bas;if(u.some(q=>ARK[q].renk===ARK[i].renk&&u.length<8||ARK[q].bas===ARK[i].bas&&u.length<8))continue;u.push(i);if(u.length===n)break}for(const i of a){if(u.length>=n)break;if(!u.includes(i))u.push(i)}
  g.kart=karistir([...u,...u],g.r).map(i=>({i,d:1,h:1}));g.bas=1.4+n*.35;g.ac=[];g.say=0},
 izgara(g){const n=g.kart.length;let e=null;for(let C=1;C<=n;C++){const S=Math.ceil(n/C),b=Math.min((VW-24)/C,(VH-110)/S/1.15,210);if(!e||b>e.b+1)e={C,S,b}}e.ox=(VW-e.b*e.C)/2;e.oy=92+(VH-104-e.b*1.15*e.S)/2;return e},
 adim(g,dt){if(g.bas>0){g.bas-=dt;if(g.bas<=0){for(const k of g.kart)k.h=0;sfx('kay')}}for(const k of g.kart)k.d+=Math.sign(k.h-k.d)*Math.min(Math.abs(k.h-k.d),dt*9);
  // Beklerken yeni karta dokunulursa eskiler hemen kapanır, dokunuş yutulmaz.
  if(g.bek>0){g.bek-=dt;if(g.bek<=0||P.yeni){g.bek=0;for(const i of g.ac)g.kart[i].h=0;g.ac=[]}}
  if(P.yeni&&g.bas>0){if(g.t>.6)g.bas=.0001;return}
  if(P.yeni){const e=this.izgara(g),c=Math.floor((P.x-e.ox)/e.b),s=Math.floor((P.y-e.oy)/e.b/1.15),i=s*e.C+c,k=g.kart[i];if(c<0||c>=e.C||s<0||!k||k.h)return;k.h=1;g.ac.push(i);sfx('tik');
   if(g.ac.length===2){const[a,b]=g.ac;if(g.kart[a].i===g.kart[b].i){g.kart[a].ok=g.kart[b].ok=g.t;g.ac=[];g.say++;sfx('yildiz');patla(P.x,P.y,['#ffd23f','#fff','#ff6b57']);if(g.say===g.cift)kazan(g,1);else soyle(SAYI[g.say])}else{g.bek=[1.3,1.1,.9][g.yas];sfx('olmaz')}}}},
 ciz(g){zemin('#ff9f6b','#ff6b8f');for(let i=0;i<24;i++)ci(i*149%VW,i*211%VH,26,'#ffffff18');const e=this.izgara(g),b=e.b;g.kart.forEach((k,i)=>{const x=e.ox+(i%e.C+.5)*b,y=e.oy+((i/e.C|0)+.5)*b*1.15,z=k.ok?1+Math.max(0,.4-(g.t-k.ok))*Math.sin((g.t-k.ok)*20)*.5:1,w=Math.max(.04,Math.abs(k.d*2-1));X.save();X.translate(x,y);X.scale(w*z,z);const p=b*.45,q=b*.52;rr(-p,-q+5,p*2,q*2,b*.12,'#0003');rr(-p,-q,p*2,q*2,b*.12,k.d>.5?(k.ok?'#fff3b0':'#fff'):'#3f8efc');if(k.d>.5)koy(arkSpr(k.i),0,0,b*.44);else{rr(-p*.84,-q*.86,p*1.68,q*1.72,b*.08,'#6aa9ff');star(0,0,b*.2)}X.restore()});nokta(g.say,g.cift);
  if(g.bas<=0&&g.t<9&&!g.say&&!g.dokundu)el_(e.ox+b*.65,e.oy+b*.8+Math.sin(g.t*5)*8,1.2)}};

/* ===== 3. Kablo ===== */
// Bütün kareler tek bir ağaç oluşturacak şekilde üretilir, sonra çevrilerek karıştırılır: her bölümün çözümü vardır.
const cevir=(m,n=1)=>{while(n--)m=(m<<1|m>>3)&15;return m};
K.kablo={ad:'Kablo',anlat:'Kablolara dokun, çevir. Pilden robota elektrik götür!',biter:'',
 // Zorluk: çevrilecek parça sayısı (D), tahta, robot sayısı ve şaşırtma kabloları bölüm bölüm artar.
 zorluk(b,yas){const z=b/29,sec=a=>a.findLast(q=>b>=q[0]).slice(1);
  const[A,B]=sec([[[0,2,3],[8,3,3],[20,3,4]],[[0,2,3],[6,3,3],[14,3,4],[23,4,4]],[[0,2,3],[4,3,3],[10,3,4],[14,4,4],[22,4,5]]][yas]),[n]=sec([[[0,1],[22,2]],[[0,1],[16,2]],[[0,1],[11,2],[22,3]]][yas]);
  return{A,B,n,D:Math.round([1,1,2][yas]+[5,8,11][yas]*z),sas:Math.round([1,3,4][yas]*Math.max(0,z-.25)/.75)}},
 kur(g){const r=g.r,{A,B,n:ist,D,sas}=this.zorluk(g.b,g.yas),dik=VH>VW,C=g.C=dik?A:B,S=g.S=dik?B:A,T=C*S;
  for(let dene=0;;dene++){const t=Array(T).fill(0),v=[r()*T|0],gor=new Set(v);while(v.length){const j=r()<.25?r()*v.length|0:v.length-1,c=v[j],a=[0,1,2,3].filter(k=>{const n=this.kom(g,c,k);return n>=0&&!gor.has(n)});if(!a.length){v.splice(j,1);continue}const k=a[r()*a.length|0],n=this.kom(g,c,k);t[c]|=1<<k;t[n]|=1<<(k+2)%4;gor.add(n);v.push(n)}
   const h=karistir([...Array(T).keys()],r);g.pil=h[0];const uz=this.uzak(g,t,g.pil),uc=h.slice(1,1+ist),m=Array(T).fill(0),bag=(c,k)=>{m[c]|=1<<k;m[this.kom(g,c,k)]|=1<<(k+2)%4};
   for(const u of uc){let c=u;while(c!==g.pil){const k=[0,1,2,3].find(k=>t[c]>>k&1&&uz.get(this.kom(g,c,k))<uz.get(c));bag(c,k);c=this.kom(g,c,k)}}
   const son=[g.pil,...uc];if(son.some(i=>![1,2,4,8].includes(m[i])))continue;
   const ic=m.map((x,i)=>i).filter(i=>m[i]&&!son.includes(i));if(Math.abs(ic.length-D)>Math.floor(dene/1500))continue;
   g.yol=new Set(ic);for(let q=0;q<sas;q++){const a=[];for(let c=0;c<T;c++)if(m[c]&&!son.includes(c))for(let k=0;k<4;k++)if(t[c]>>k&1&&!m[this.kom(g,c,k)])a.push([c,k]);if(!a.length)break;bag(...a[r()*a.length|0])}
   g.coz=m;g.rb=uc.map((i,n)=>({i,a:(r()*12|0)+n*12,on:0}));g.sabit=new Set(son);
   // Yoldaki her parça yanlış yönde başlar; dört ağızlı parça çevrilmez.
   if(ic.some(i=>m[i]===15))continue;
   g.m=m.map((x,i)=>{if(g.sabit.has(i)||!x)return x;let y=cevir(x,r()*4|0);while(g.yol.has(i)&&y===x)y=cevir(x,1+(r()*3|0));return y});
   g.akim=this.uzak(g,g.m,g.pil);if(g.rb.some(o=>g.akim.has(o.i)))continue;break}
  g.q=Array(T).fill(0);g.bekle=0},
 kom:(g,c,k)=>{const x=c%g.C+YON[k][0],y=(c/g.C|0)+YON[k][1];return x<0||y<0||x>=g.C||y>=g.S?-1:y*g.C+x},
 uzak(g,m,b){const u=new Map([[b,0]]),q=[b];while(q.length){const c=q.shift();for(let k=0;k<4;k++)if(m[c]>>k&1){const n=this.kom(g,c,k);if(n>=0&&!u.has(n)&&m[n]>>(k+2)%4&1){u.set(n,u.get(c)+1);q.push(n)}}}return u},
 olcu(g){const b=Math.min((VW-28)/g.C,(VH-112)/g.S,150);return{b,ox:(VW-b*g.C)/2,oy:90+(VH-104-b*g.S)/2}},
 dondur(g,i){g.m[i]=cevir(g.m[i]);g.q[i]=1;g.bekle=0;g.bak=1;sfx('kay')},
 // Elektrik ancak parça dönüşünü bitirince akar.
 akit(g){g.bak=0;const e=this.olcu(g);g.akim=this.uzak(g,g.m,g.pil);for(const o of g.rb){const on=g.akim.has(o.i);if(on&&!o.on){sfx('yildiz');patla(e.ox+(o.i%g.C+.5)*e.b,e.oy+((o.i/g.C|0)+.5)*e.b,['#ffd23f','#fff'],14)}o.on=on?1:0}if(g.rb.every(o=>o.on))kazan(g,1.5)},
 adim(g,dt){g.bekle+=dt;for(let i=0;i<g.q.length;i++)g.q[i]=Math.max(0,g.q[i]-dt*8);if(g.bak&&g.q.every(q=>!q))this.akit(g);
  if(P.yeni){const e=this.olcu(g),x=Math.floor((P.x-e.ox)/e.b),y=Math.floor((P.y-e.oy)/e.b);if(x>=0&&y>=0&&x<g.C&&y<g.S){const i=y*g.C+x;if(!g.m[i])return;if(g.sabit.has(i)){sfx('boing');g.sal=[i,g.t]}else this.dondur(g,i)}}},
 ciz(g){zemin('#2a2f6b','#4b3a8f');for(let i=0;i<30;i++)ci(i*137%VW,i*211%VH,2.5,'#ffffff44');const{b,ox,oy}=this.olcu(g);rr(ox-10,oy-10,b*g.C+20,b*g.S+20,20,'#1b1f4d');
  const ip=[7,10,13][g.yas]<g.bekle||(g.b===0&&!g.dokundu)?[...g.yol].find(i=>g.m[i]!==g.coz[i]&&!g.sabit.has(i)):-1,yer=i=>[ox+(i%g.C+.5)*b,oy+((i/g.C|0)+.5)*b];
  g.m.forEach((m,i)=>{const[x,y]=yer(i),on=g.akim.has(i),st=g.sabit.has(i);rr(x-b/2+3,y-b/2+3,b-6,b-6,b*.14,st?'#5a62b8':m?'#3a4190':'#242958');if(!m)return;
   at(x,y,-g.q[i]*Math.PI/2+(i===ip?Math.sin(g.t*10)*.12:0),b/100,()=>{for(const[w,f]of[[25,'#12153a'],[17,on?'#ffd23f':'#8d9db0'],[5,on?'#fff8d8':'#b9c4d0']])for(let k=0;k<4;k++)if(m>>k&1)ln([0,0,YON[k][0]*46,YON[k][1]*46],w,f);if(!st){ci(0,0,14,on?'#ffb020':'#66788c');ci(0,0,6,on?'#fff':'#aebcc6')}});
   if(on&&!st&&(g.t*3+i)%3<.5)star(x+b*.2,y-b*.2,b*.07,'#fff')});
  const sl=i=>g.sal&&g.sal[0]===i&&g.t-g.sal[1]<.4?Math.sin((g.t-g.sal[1])*50)*4:0;
  {const[x,y]=yer(g.pil);at(x+sl(g.pil),y,0,b/105,()=>{rr(-11,-42,22,12,4,INK);rr(-25,-33,50,72,11,INK);rr(-19,-27,38,60,7,'#7ac74f');po([5,-22,-13,6,-1,6,-5,27,14,-3,1,-3],'#fff')})}
  for(const o of g.rb){const[x,y]=yer(o.i),z=o.on?Math.abs(Math.sin(g.t*8))*b*.06:0;if(o.on){X.globalAlpha=.35;ci(x,y,b*.48,'#ffd23f');X.globalAlpha=1}koy(arkSpr(o.a,o.on?'':'#aab3d6'),x+sl(o.i),y-z,b*.47,o.on?Math.sin(g.t*8)*.08:0);if(!o.on){X.font=`800 ${b*.2}px "Baloo 2",sans-serif`;X.textAlign='center';X.fillStyle='#fff';const u=g.t*.6%1;X.globalAlpha=1-u;X.fillText('z',x+b*.28,y-b*(.2+u*.25));X.globalAlpha=1}}
  nokta(g.rb.filter(o=>o.on).length,g.rb.length);if(ip>=0){const[x,y]=yer(ip);el_(x+18,y+26+Math.abs(Math.sin(g.t*5))*12,1.1)}}};

/* ===== 4. Gölge ===== */
K.golge={ad:'Gölge',anlat:'Parçayı gölgesine götür!',biter:'',
 kur(g){g.tur=0;g.turs=g.b<10?2:3;g.n=Math.min([3,4,5][g.yas],2+(g.b/7|0));this.kurTur(g)},
 kurTur(g){const r=g.r,h=[],zor=g.b>=15,t0=['bas','govde','kol','tepe'][r()*4|0];for(const t of zor?[t0]:['bas','govde','kol','bacak','tepe'])for(let i=0;i<DEPO[t].length;i++)h.push({t,i});g.p=karistir(h,r).slice(0,g.n).map((a,i)=>({...a,k:[0,1,3,4,5,6][r()*6|0],ok:0}));const s=karistir([...Array(g.n).keys()],r);g.p.forEach((p,i)=>{p.g=i;p.a=s[i];p.x=p.y=null})},
 yer(g){const dik=VH>VW,q=dik?Math.min((VH-120)/g.n/2.1,VW/5):Math.min(VW/g.n/2.3,(VH-120)/4.6),r=Math.min(q,95);return{r,g:i=>dik?[VW*.74,110+(i+.5)*(VH-130)/g.n]:[(i+.5)*VW/g.n,100+(VH-100)*.26],a:i=>dik?[VW*.25,110+(i+.5)*(VH-130)/g.n]:[(i+.5)*VW/g.n,100+(VH-100)*.76]}},
 adim(g,dt){const Y=this.yer(g);if(g.ara>0){g.ara-=dt;if(g.ara<=0)this.kurTur(g);return}
  for(const p of g.p){const[a,b]=p.ok?Y.g(p.g):Y.a(p.a);if(p.x==null){p.x=a;p.y=b}if(p!==g.tut){p.x=lerp(p.x,a,1-Math.exp(-dt*10));p.y=lerp(p.y,b,1-Math.exp(-dt*10))}}
  if(P.yeni&&P.bas)g.tut=g.p.find(p=>!p.ok&&Math.hypot(P.x-p.x,P.y-p.y)<Y.r*1.35),g.tut&&sfx('tik');
  if(g.tut){const p=g.tut;if(P.bas){p.x=P.x;p.y=P.y}else{g.tut=null;const i=g.p.findIndex(o=>{const[a,b]=Y.g(o.g);return Math.hypot(a-p.x,b-p.y)<Y.r*1.15});if(i>=0){if(g.p[i]===p){p.ok=g.t;sfx('tak');patla(p.x,p.y,['#ffd23f','#fff',RENK[p.k]]);if(g.p.every(q=>q.ok)){g.tur++;if(g.tur>=g.turs)kazan(g,.8);else{g.ara=1;sfx('yildiz')}}}else sfx('olmaz')}}}},
 ciz(g){const Y=this.yer(g),dik=VH>VW;rr(0,0,VW,VH,0,'#ffd76a');dik?rr(VW/2,0,VW/2,VH,0,'#ffc13b'):rr(0,0,VW,100+(VH-100)*.5,0,'#ffc13b');for(const p of g.p){const[a,b]=Y.g(p.g);ci(a,b,Y.r*1.08,'#ffe9b0');koy(parSpr(p.t,p.i,p.k,'#8a5a12'),a,b,Y.r)}
  for(const p of [...g.p].sort((a,b)=>(a===g.tut)-(b===g.tut)))if(p.x!=null)koy(parSpr(p.t,p.i,p.k),p.x,p.y+(p.ok?0:Math.sin(g.t*3+p.a)*4),Y.r*(p===g.tut?1.15:p.ok&&g.t-p.ok<.3?1.2:1),p===g.tut?Math.sin(g.t*8)*.08:0);nokta(g.tur,g.turs);
  if(g.t<7&&!g.dokundu){const p=g.p[0],a=Y.a(p.a),b=Y.g(p.g),t=Math.min(1,(g.t%1.8)/1.3);el_(lerp(a[0],b[0],t)+20,lerp(a[1],b[1],t)+30,1.2)}}};

/* ===== 5. Fabrika ===== */
K.fabrika={ad:'Fabrika',biter:'',
 kur(g){g.tip=g.b%3;g.n=g.tip===2?2:Math.min([2,3,4][g.yas],2+(g.b/8|0));g.kutu=karistir([0,1,2,3],g.r).slice(0,g.n);if(g.tip===2)g.kutu=[0,1];g.ister=6+Math.round(6*g.z);g.say=0;g.e=[];g.ne=.1;g.v=(52+55*g.z)*[.75,1,1.15][g.yas];g.anlat=['Oyuncakları aynı renkli kutuya koy!','Aynı şekilli kutuya koy!','Büyükleri büyük kutuya, küçükleri küçük kutuya koy!'][g.tip]},
 bant:()=>VH>VW?VH*.4:VH*.44,
 kut(g,i){const w=Math.min(VW/g.n-16,190),b=g.tip===2&&g.kutu[i]===0?.7:1;return{x:(i+.5)*VW/g.n,y:VH-24,w:w*b,h:Math.min(150,VH*.25)*b}},
 adim(g,dt){const Y=this.bant();g.ne-=dt;if(g.ne<=0&&g.e.length<7){g.ne=Math.max(1.1,150/g.v);const d=g.kutu[g.r()*g.n|0];g.e.push({d,x:-50,y:Y-34,c:g.tip===0?d:g.r()*6|0,s:g.tip===1?d:g.r()*4|0,r:g.tip===2?(d?44:21):32})}
  for(const e of g.e)if(e!==g.tut){if(e.git!=null){const k=this.kut(g,e.git);e.x=lerp(e.x,k.x,1-Math.exp(-dt*12));e.y+=dt*520;if(e.y>k.y-30)e.bit=1}else{const t=Y-e.r-2;if(Math.abs(e.y-t)>2)e.y=lerp(e.y,t,1-Math.exp(-dt*9));e.x+=g.v*dt;if(e.x>VW+60)e.x=-60}}
  if(P.yeni&&P.bas){let u=100;for(const e of g.e)if(e.git==null){const m=Math.hypot(P.x-e.x,P.y-e.y);if(m<u){u=m;g.tut=e}}if(g.tut)sfx('tik')}
  if(g.tut){const e=g.tut;if(P.bas){e.x=P.x;e.y=P.y}else{g.tut=null;if(e.y>Y+30){const i=sinir(Math.floor(e.x/(VW/g.n)),0,g.n-1);if(g.kutu[i]===e.d){e.git=i;g.say++;sfx('tak');patla(e.x,e.y,[BR[e.c][0],'#fff'],9);soyle(SAYI[g.say]||'');if(g.say>=g.ister)kazan(g,.7)}else{sfx('olmaz');g.sal={i,t:.5}}}}}
  if(g.sal&&(g.sal.t-=dt)<=0)g.sal=null;g.e=g.e.filter(e=>!e.bit)},
 ciz(g){zemin('#ffe9c9','#ffd6a3');const Y=this.bant();for(let i=0;i<Math.ceil(VW/200);i++){at(100+i*200,Y*.42,g.t*(i%2?-.6:.6),1,()=>{for(let j=0;j<8;j++)at(0,0,j*TAU/8,1,()=>rr(-10,-66,20,26,4,'#f4b978'));ci(0,0,48,'#f4b978');ci(0,0,17,'#ffe9c9')})}
  rr(0,Y,VW,34,0,'#4a5568');for(let x=-60+(g.t*g.v)%60;x<VW+60;x+=60)rr(x,Y+4,8,26,3,'#66788c');rr(0,Y+34,VW,12,0,'#2d3748');for(let x=40;x<VW;x+=110)ci(x,Y+42,12,'#8d9db0');
  for(let i=0;i<g.n;i++){const k=this.kut(g,i),d=g.kutu[i],x=k.x+(g.sal?.i===i?Math.sin(g.sal.t*40)*8:0),c=g.tip===0?BR[d][0]:g.tip===1?'#25a5a0':'#a56eff';rr(x-k.w/2,k.y-k.h,k.w,k.h,14,c);rr(x-k.w/2-7,k.y-k.h,k.w+14,24,10,mix(c,-.25));if(g.tip===1)sekil(d,x,k.y-k.h/2+12,k.h*.27,'#fff');else{eye(x-k.w*.17,k.y-k.h*.55,k.h*.11);eye(x+k.w*.17,k.y-k.h*.55,k.h*.11);smile(x,k.y-k.h*.4,k.h*.14,4)}}
  for(const e of g.e){const r=e.r*(e===g.tut?1.15:1);sekil(e.s,e.x,e.y+3,r,mix(BR[e.c][0],-.25));sekil(e.s,e.x,e.y,r,BR[e.c][0]);ci(e.x-r*.22,e.y,r*.1,INK);ci(e.x+r*.22,e.y,r*.1,INK);smile(e.x,e.y+r*.1,r*.2,Math.max(2,r*.08))}
  nokta(g.say,g.ister);const e=g.e.find(e=>e.git==null&&e.x>40);if(g.t<9&&!g.dokundu&&e){const k=this.kut(g,g.kutu.indexOf(e.d)),t=Math.min(1,(g.t%2)/1.4);el_(lerp(e.x,k.x,t)+18,lerp(e.y,k.y-k.h,t)+26,1.2)}}};

/* ===== 6. Yakala ===== */
const MEYVE=[['Elmaları',(x,y)=>{ci(x-9,y,20,'#e8412f');ci(x+9,y,20,'#e8412f');ln([x,y-16,x+4,y-30],5,'#a96a30');el(x+15,y-27,11,6,'#5dbb46',-.4);ci(x-15,y-7,5,'#ffffff88')}],['Muzları',(x,y)=>{arc(x,y-20,28,.25,2.7,17,'#ffd23f');ci(x+27,y-13,6,'#7a5230')}],['Çilekleri',(x,y)=>{X.beginPath();X.moveTo(x-25,y-12);X.quadraticCurveTo(x,y-30,x+25,y-12);X.quadraticCurveTo(x+20,y+20,x,y+28);X.quadraticCurveTo(x-20,y+20,x-25,y-12);X.fillStyle='#ff4f6d';X.fill();for(const[a,b]of[[-10,-4],[8,-6],[0,8],[-8,14],[11,8]])ci(x+a,y+b,2.5,'#ffe08a');po([x-18,y-18,x,y-34,x+18,y-18,x,y-10],'#5dbb46')}],['Üzümleri',(x,y)=>{for(const[a,b]of[[-14,-10],[0,-12],[14,-10],[-8,3],[8,3],[0,15]])ci(x+a,y+b,10,'#8a4fe0');ln([x,y-20,x,y-34],5,'#a96a30')}],['Portakalları',(x,y)=>{ci(x,y,25,'#ff8a3c');ci(x-8,y-9,6,'#ffc08a');el(x+8,y-27,11,6,'#5dbb46',-.3)}]];
K.yakala={ad:'Yakala',biter:'',
 kur(g){g.cok=Math.min(5,1+(g.yas?1:0)+(g.b/5|0));g.hedef=g.b%5;g.tur=[g.hedef,...karistir([0,1,2,3,4].filter(i=>i!==g.hedef),g.r)].slice(0,g.cok);g.ister=5+Math.round(5*g.z);g.say=0;g.x=VW/2;g.e=[];g.ne=.3;g.v=(130+130*g.z)*[.7,.9,1.1][g.yas];g.anlat=MEYVE[g.hedef][0]+' yakala!'},
 adim(g,dt){const k=(TUS.ArrowRight?1:0)-(TUS.ArrowLeft?1:0);if(P.bas)g.hx=P.x;if(k)g.hx=g.x+k*110;const e0=g.x;if(g.hx!=null)g.x=lerp(g.x,sinir(g.hx,60,VW-60),1-Math.exp(-dt*18));g.hiz=(g.x-e0)/dt;g.f=(g.f||0)+(g.x-e0)*.06;
  g.ne-=dt;if(g.ne<=0){g.ne=(1.5-.6*g.z)/Math.max(1,VW/900);g.e.push({d:g.r()<.5?g.hedef:g.tur[g.r()*g.cok|0],x:50+g.r()*(VW-100),y:70,q:g.r()*6})}
  const Y=VH-78-190;for(const e of g.e){if(e.at){e.vy+=700*dt;e.x+=e.at*dt;e.y+=e.vy*dt;continue}e.y+=g.v*dt;if(Math.abs(e.y-Y)<24&&Math.abs(e.x-g.x)<66){if(e.d===g.hedef){e.bit=1;g.say++;g.hop=g.t;sfx('pop');patla(e.x,e.y,['#ffd23f','#fff'],9);soyle(SAYI[g.say]);if(g.say>=g.ister)kazan(g)}else{e.at=e.x<g.x?-190:190;e.vy=-330;sfx('boing')}}}
  g.e=g.e.filter(e=>!e.bit&&e.y<VH+60)},
 ciz(g){const d=g.b/10|0;zemin(['#6fd0f7','#ffb27a','#2b2a6b'][d],['#e9fbe0','#ffe6b5','#8a6fd1'][d]);if(d<2)ci(90,190,44,d?'#ff6b57':'#ffd23f');else{ci(90,190,40,'#fff3b0');for(let i=0;i<30;i++)ci(i*137%VW,i*83%(VH*.6),2,'#fff')}el(VW*.25,VH+20,VW*.6,130,['#8fd16a','#e5a552','#4a4a9c'][d]);el(VW*.8,VH+10,VW*.5,110,['#6cc04a','#d08a3a','#3b3b85'][d]);agac(VW*.08,VH-60,1.5,['#3f9b45','#e07b2f','#2f5f7d'][d]);agac(VW*.94,VH-50,1.7,['#3f9b45','#c9562a','#2f5f7d'][d]);
  const w=VW/3;for(let i=0;i<4;i++)bulut(i*w+Math.sin(g.t*.7+i)*12,64,1.7);for(const e of g.e)at(e.x,e.y,Math.sin(g.t*3+e.q)*.25,1,()=>MEYVE[e.d][1](0,0));
  const y=VH-30,h=g.hop&&g.t-g.hop<.25?-12:0,q=sinir((g.hiz||0)/2600,-.2,.2);el(g.x,y+2,60,10,'#0002');at(g.x,y+h,q,.62,()=>{robot(R,{t:g.t,f:g.f||0,sevinc:0});X.beginPath();X.moveTo(-104,-356);X.lineTo(104,-356);X.lineTo(78,-292);X.lineTo(-78,-292);X.fillStyle='#c98544';X.fill();ln([-104,-356,104,-356],12,'#a96a30');ln([-90,-326,90,-326],5,'#e8b06a');ln([-78,-292,-60,-170],9,'#a96a30');ln([78,-292,60,-170],9,'#a96a30')});
  const m=g.ister,s=m>5?Math.ceil(m/2):m,W=s*26+92,x=VW/2-W/2;rr(x,12,W,70,35,'#13343b');at(x+38,50,0,.85,()=>MEYVE[g.hedef][1](0,0));for(let i=0;i<m;i++)ci(x+86+(i%s)*26,m>s?36+(i/s|0)*24:47,8.5,i<g.say?'#ffd23f':'#ffffff55');if(g.t<5&&!g.dokundu)el_(VW/2+Math.sin(g.t*2.5)*VW*.25,VH-90,1.3)}};
