'use strict';
// Yalnızca 5-6 yaş seçiliyken görünen oyunlar.
const BUYUK=new Set(['kule','noktalar','fark','tren']);

/* ===== Kule: sallanan bloğu tam zamanında bırak ===== */
K.kule={ad:'Kule',anlat:'Ekrana dokun, bloğu bırak. Yüksek bir kule yap!',biter:'',
 kur(g){g.ist=4+Math.round(9*g.z);g.w=Math.min(190,VW*.42)-55*g.z;g.hz=1.25+1.35*g.z;g.st=[];g.cam=0;g.faz=g.r()*6;g.dus=null;g.kac=[]},
 H:62,taban:()=>VH-70,
 sal(g){return VW/2+Math.sin(g.faz)*Math.min(VW/2-g.w/2-12,250)},
 adim(g,dt){g.faz+=dt*g.hz;const T=this.taban(),H=this.H,ust=T-g.st.length*H+g.cam;g.cam=lerp(g.cam,Math.max(0,(g.st.length+(g.kz>0?2:0))*H-(T-340)),1-Math.exp(-dt*4));
  for(const k of g.kac){k.vy+=1300*dt;k.y+=k.vy*dt;k.x+=k.vx*dt;k.q+=k.vx*.012*dt}g.kac=g.kac.filter(k=>k.y<VH+200);
  if(g.kz>0)return;
  if(P.yeni&&!g.dus&&!(g.ara>0)||TUS.Space&&!g.dus&&!(g.ara>0)){g.dus={x:this.sal(g),y:150,vy:260};sfx('kay')}
  if(g.ara>0)g.ara-=dt;
  if(g.dus){const d=g.dus;d.vy+=1500*dt;d.y+=d.vy*dt;if(d.y+H>=ust){const s=g.st.at(-1),f=s?d.x-s.x:0,c=g.st.length%8;g.dus=null;g.ara=.12;
    if(!s||Math.abs(f)<g.w*.6){const tam=s&&Math.abs(f)<g.w*.11;g.st.push({x:tam?s.x:d.x,c,t:g.t});if(tam){g.tam=g.t;g.seri=(g.seri||0)+1;sfx('yildiz');patla(d.x,ust,['#ffd23f','#fff'],18);if(g.seri>1)soyle('Tam üstüne!')}else{g.seri=0;sfx('tak');patla(d.x,ust,['#ffffffcc'],7)}
     if(g.st.length>=g.ist)kazan(g,2)}
    else{g.kac.push({x:d.x,y:ust-H,vx:f>0?170:-170,vy:-120,q:0,c});g.seri=0;sfx('boing');soyle('Bir daha!')}}}},
 blok(x,y,w,c,q=0){const k=RENK[c],H=this.H;at(x,y+H/2,q,1,()=>{rr(-w/2,-H/2,w,H-3,10,mix(k,-.25));rr(-w/2,-H/2,w,H-14,10,k);const n=Math.max(2,Math.round(w/52)),a=w/n;for(let i=0;i<n;i++){const u=-w/2+a*(i+.5);rr(u-14,-H/2+10,28,28,8,'#fff');if((i+c)%n===0){eye(u-6,-H/2+22,5);eye(u+6,-H/2+22,5)}else{rr(u-10,-H/2+14,20,20,5,'#bfe9ff')}}})},
 ciz(g){const d=g.b/10|0;zemin(['#5cc3f5','#ff8f6b','#1b1464'][d],['#e6f7ff','#ffe0a3','#6a4bc0'][d]);if(d===2)for(let i=0;i<50;i++)ci(i*137%VW,(i*89+g.cam*.2)%VH,1+i%3,'#ffffffb0');else for(let i=0;i<6;i++)bulut((i*260+g.t*10)%(VW+300)-150,((i*190+g.cam*.45)%(VH+200))-60,.8+i%3*.25);ci(VW-80,130+g.cam*.1,40,d===2?'#fff3b0':'#ffd23f');
  const T=this.taban()+g.cam,H=this.H;for(let i=0;i<Math.ceil(VW/90)+1;i++){const h=90+i*67%120;rr(i*90-20,T-h+20,80,h+60,8,['#9bd3ee','#f0a06a','#3d2f94'][d]);for(let j=0;j<h/34-1;j++)for(let q=0;q<2;q++)rr(i*90-6+q*30,T-h+34+j*32,16,16,3,'#ffffff55')}rr(0,T,VW,VH*2,0,['#6cc04a','#c9823a','#4a4a9c'][d]);rr(VW/2-g.w*.75,T-6,g.w*1.5,14,7,'#66788c');
  g.st.forEach((s,i)=>{const u=g.t-s.t,b=u<.25?Math.sin(u/.25*Math.PI)*5:0;this.blok(s.x,T-(i+1)*H+b,g.w,s.c)});
  const son=g.st.at(-1);if(g.kz>0||g.bitti){const x=son.x,y=T-g.st.length*H;ln([x+g.w*.3,y,x+g.w*.3,y-100],7,'#fff');po([x+g.w*.3,y-100,x+g.w*.3+50,y-82,x+g.w*.3,y-62],'#ff6b57');at(x-8,y-Math.abs(Math.sin(g.t*8))*22,0,.42,()=>robot(R,{t:g.t,sevinc:1}))}
  for(const k of g.kac)this.blok(k.x,k.y,g.w,k.c,k.q);
  if(!(g.kz>0||g.bitti)){const x=g.dus?g.dus.x:this.sal(g);if(!g.dus){ln([VW/2,-20,x,120],6,INK);arc(x,132,13,-1.5,3.4,7,INK);if(!(g.ara>0))this.blok(x,150,g.w,g.st.length%8)}else{ln([VW/2,-20,this.sal(g),120],6,INK);this.blok(g.dus.x,g.dus.y,g.w,g.st.length%8)}}
  const h=Math.min(250,VH*.4),x=VW-34,y=VH*.5-h/2;rr(x-13,y,26,h,13,'#0005');rr(x-13,y+h*(1-g.st.length/g.ist),26,Math.max(0.1,h*g.st.length/g.ist),13,'#ffd23f');star(x,y-6,17);
  if(g.t<6&&!g.st.length&&!g.dus)el_(VW/2+20,VH*.62+Math.abs(Math.sin(g.t*4))*24,1.4)}};

/* ===== Noktalar: sayıları sırayla birleştir ===== */
const cember=(n,f)=>Array.from({length:n},(_,i)=>{const a=i*TAU/n-Math.PI/2,r=f(i,a);return[50+Math.cos(a)*r,50+Math.sin(a)*r]}).flat();
// ad, renk, yüz [x,y,büyüklük], noktalar
const SEKIL=[
 ['Uçurtma','#a56eff',[50,42,1],[50,5,84,40,50,95,16,40]],
 ['Ev','#ff6b57',[50,60,1.1],[50,8,92,42,80,92,20,92,8,42]],
 ['Elmas','#25c4c0',[50,44,1.1],[25,16,75,16,95,42,50,92,5,42]],
 ['Tekne','#3f8efc',[50,75,.8],[45,6,84,56,96,62,80,92,20,92,4,62,45,56]],
 ['Mantar','#e8412f',[50,34,.9],[50,6,93,44,63,50,67,93,33,93,37,50,7,44]],
 ['Taç','#ffd23f',[50,68,.9],[6,22,29,50,50,10,71,50,94,22,85,88,15,88]],
 ['Balık','#ff8a3c',[33,46,.8],[6,50,34,18,72,44,95,18,95,82,72,56,34,82]],
 ['Kedi','#8d9db0',[50,54,1.2],[12,8,36,27,64,27,88,8,93,55,72,90,28,90,7,55]],
 ['Araba','#5dbb46',[52,58,.9],[4,78,6,52,27,46,38,20,68,20,80,46,96,54,96,78]],
 ['Roket','#ff6b57',[50,42,.8],[50,4,69,28,69,62,90,90,62,80,50,96,38,80,10,90,31,62,31,28]],
 ['Balina','#3f8efc',[27,50,.9],[5,52,20,27,55,24,76,48,80,26,96,16,95,44,86,70,60,86,22,80]],
 ['Yıldız','#ffd23f',[50,50,1],cember(10,i=>i%2?20:46)],
 ['Ağaç','#5dbb46',[50,58,.8],[50,4,79,38,64,38,91,75,59,75,59,96,41,96,41,75,9,75,36,38,21,38]],
 ['Kalp','#ff8fc7',[50,44,1.2],[50,28,64,12,84,12,96,30,90,52,72,74,50,94,28,74,10,52,4,30,16,12,36,12]],
 ['Kelebek','#a56eff',[50,46,.6],[50,28,76,6,96,26,73,49,90,78,64,90,50,68,36,90,10,78,27,49,4,26,24,6]],
 ['Uçak','#25c4c0',[24,49,.6],[4,50,36,38,52,6,66,6,60,40,82,40,94,22,94,78,82,60,60,60,66,94,52,94,36,62]],
 ['Şato','#8d9db0',[50,53,.9],[8,95,8,16,24,16,24,34,38,34,38,16,62,16,62,34,76,34,76,16,92,16,92,95,64,95,64,72,36,72,36,95]],
 ['Çiçek','#ff8fc7',[50,50,1.1],cember(16,i=>i%2?29:47)],
 ['Dinozor','#5dbb46',[25,21,.55],[8,22,24,6,40,18,38,44,56,37,76,50,97,42,87,72,77,78,77,96,63,96,61,80,43,80,41,96,27,96,26,62,22,38,8,35]],
 ['Robot','#25c4c0',[50,30,.9],[43,3,57,3,57,14,80,14,80,45,62,45,62,54,94,54,94,69,75,69,75,96,57,96,57,82,43,82,43,96,25,96,25,69,6,69,6,54,38,54,38,45,20,45,20,14,43,14]]];
K.noktalar={ad:'Noktalar',biter:'',
 kur(g){const i=g.b<20?g.b:g.b-10;g.ters=g.b>=20;g.sek=SEKIL[i];const p=[];for(let j=0;j<g.sek[3].length;j+=2)p.push([g.sek[3][j],g.sek[3][j+1]]);g.p=p;g.i=0;let m=99;for(let a=0;a<p.length;a++)for(let b=0;b<a;b++)m=Math.min(m,Math.hypot(p[a][0]-p[b][0],p[a][1]-p[b][1]));g.ara=m;
  g.anlat=g.ters?'Büyük sayıdan başla, geriye doğru birleştir!':'Birden başla, sayıları sırayla birleştir!'},
 yer(g){const s=Math.min((VW-50)/100,(VH-150)/100);return{s,x:VW/2-50*s,y:100+(VH-126-100*s)/2,r:sinir(g.ara*s*.45,12,25)}},
 adim(g,dt){if(g.kz>0||!(P.bas||P.yeni))return;const Y=this.yer(g),q=i=>[Y.x+g.p[i][0]*Y.s,Y.y+g.p[i][1]*Y.s],n=g.p.length,[x,y]=q(g.i%n);
  if(Math.hypot(P.x-x,P.y-y)<Y.r+20){patla(x,y,[g.sek[1],'#fff'],7);nota(330*2**(g.i/12),0,.22,'triangle',.25);const no=g.ters?n-g.i:g.i+1;g.i++;g.bek=g.t;if(no<11)soyle(SAYI[no]);else soyle(String(no));if(g.i>=n){sfx('yildiz');soyle(g.sek[0]+'!');g.son=g.t;kazan(g,2.2)}}
  else if(P.yeni){const w=g.p.findIndex((_,i)=>i>=g.i&&Math.hypot(P.x-q(i)[0],P.y-q(i)[1])<Y.r+8);if(w>=0){g.sal=[w,g.t];sfx('olmaz')}}},
 ciz(g){rr(0,0,VW,VH,0,'#2f6b57');for(let i=0;i<14;i++)el(i*211%VW,i*157%VH,90,34,'#ffffff08',i);rr(0,VH-16,VW,16,0,'#a96a30');const Y=this.yer(g),s=Y.s,q=i=>[Y.x+g.p[i][0]*s,Y.y+g.p[i][1]*s],n=g.p.length,tam=g.i>=n;
  if(tam){const u=Math.min(1,(g.t-g.son)*3),hop=Math.abs(Math.sin(g.t*6))*8*u;at(0,-hop,0,1,()=>{const p=g.p.flatMap((_,i)=>q(i));X.globalAlpha=u;po(p,g.sek[1]);X.globalAlpha=1;ln([...p,p[0],p[1]],9,'#fff');const[a,b,c]=g.sek[2],x=Y.x+a*s,y=Y.y+b*s,k=c*s/2.9;X.globalAlpha=u;eye(x-17*k,y,13*k);eye(x+17*k,y,13*k);smile(x,y+8*k,13*k,4*k);X.globalAlpha=1})}
  else{if(g.i>1)ln(g.p.slice(0,g.i).flatMap((_,i)=>q(i)),8,'#fff');if(g.i&&P.bas)ln([...q(g.i-1),P.x,P.y],5,'#ffffff66');
   X.textAlign='center';X.textBaseline='middle';for(let i=n;i--;){const w=g.sal&&g.sal[0]===i&&g.t-g.sal[1]<.4?Math.sin((g.t-g.sal[1])*50)*5:0,[x,y]=q(i),sir=i===g.i,ip=sir&&(i<1||g.t-(g.bek||0)>5),r=Y.r*(ip?1.12+Math.sin(g.t*7)*.1:1);ci(x+w,y,r,i<g.i?g.sek[1]:'#fff');if(ip)arc(x,y,r+6,0,TAU,4,'#ffd23f');X.font=`800 ${r*(n>9?1.05:1.25)}px "Baloo 2","Trebuchet MS",sans-serif`;X.fillStyle=i<g.i?'#fff':INK;X.fillText(g.ters?n-i:i+1,x+w,y+r*.08)}
   if(!g.i&&g.t<9){const[x,y]=q(0);el_(x+22,y+30+Math.abs(Math.sin(g.t*5))*10,1.1)}}}};

/* ===== Fark Bul ===== */
const SUSF=[c=>{for(let i=0;i<8;i++){const a=i*TAU/8;ln([Math.cos(a)*28,Math.sin(a)*28,Math.cos(a)*38,Math.sin(a)*38],7,c)}ci(0,0,24,c);eye(-8,-3,6);eye(8,-3,6)},
 c=>{ci(-24,4,20,c);ci(24,4,18,c);ci(0,-8,26,c);rr(-34,4,68,20,10,c)},
 c=>{ln([0,6,0,40],7,'#3f9b45');for(let i=0;i<6;i++){const a=i*TAU/6;ci(Math.cos(a)*15,-6+Math.sin(a)*15,11,c)}ci(0,-6,9,'#fff3b0')},
 c=>{ci(0,0,30,c);rr(-29,-6,58,12,3,'#fff');star(0,0,13,'#fff')},
 c=>{el(0,-8,24,29,c);po([-6,22,6,22,0,14],mix(c,-.25));ln([0,22,-5,36,4,46],3,INK);el(-9,-18,5,9,'#ffffff99',.4)},
 c=>{rr(-9,4,18,34,6,'#fff6dd');X.beginPath();X.arc(0,8,33,Math.PI,0);X.fillStyle=c;X.fill();ci(-14,-6,6,'#fff');ci(10,-12,7,'#fff')},
 c=>{rr(-26,-6,52,42,4,c);po([-36,-4,36,-4,0,-38],mix(c,-.3));rr(-8,12,16,24,3,'#fff3b0')},
 c=>{el(-13,-9,14,17,c,-.3);el(13,-9,14,17,c,.3);el(-10,13,10,12,mix(c,.35));el(10,13,10,12,mix(c,.35));ln([0,-18,0,20],7,INK)}];
const FY=[[-142,-318],[142,-318],[-146,-190],[146,-190],[-138,-46],[138,-46]],FP={tepe:[0,-292],bas:[0,-226],govde:[0,-124],kol:[84,-92],bacak:[0,-36]};
K.fark={ad:'Fark Bul',anlat:'İki resim aynı değil! Farklı yerlere dokun!',biter:'',
 kur(g){const r=g.r,n=1+Math.min(5,Math.floor(g.b/5)),m=Math.min(6,3+Math.floor(g.b/6));g.A={...ARK[r()*36|0]};g.B={...g.A};const cins=karistir([...SUSF.keys()],r);g.sus=karistir([...FY.keys()],r).slice(0,m).map((y,i)=>{const c=r()*8|0;return{y,k:cins[i],a:c,b:c}});
  const parca=karistir(['tepe','bas','govde','kol','bacak'],r),su=karistir([...g.sus],r);g.f=[];for(let i=0;i<n;i++){if((i%2===0||!su.length)&&parca.length){const t=parca.pop(),L=DEPO[t].length;g.B[t]=(g.A[t]+1+(r()*(L-1)|0))%L;g.f.push({x:FP[t][0],y:FP[t][1],t,ok:0})}else{const s=su.pop();if(r()<.45)s[r()<.5?'a':'b']=null;else s.b=(s.a+[2,3,5][r()*3|0])%8;g.f.push({x:FY[s.y][0],y:FY[s.y][1],ok:0})}}},
 yer(g){const dik=VH>VW,s=dik?Math.min((VW-24)/372,(VH-120)/2/392):Math.min((VW-36)/2/372,(VH-104)/392);return{s,p:dik?[[VW/2,88+378*s],[VW/2,VH-10-14*s]]:[[VW/2-190*s,VH-14-14*s],[VW/2+190*s,VH-14-14*s]]}},
 adim(g,dt){g.bek=(g.bek||0)+dt;if(!P.yeni||g.kz>0)return;const Y=this.yer(g);let en=null,u=62;for(const[a,b]of Y.p){const x=(P.x-a)/Y.s,y=(P.y-b)/Y.s;if(Math.abs(x)>186||y>14||y<-378)continue;for(const f of g.f){let m=Math.hypot(x-f.x,y-f.y);if(f.t==='kol')m=Math.min(m,Math.hypot(x+84,y+92));if(m<u){u=m;en=f}}}
  if(en&&!en.ok){en.ok=g.t;g.bek=0;sfx('yildiz');patla(P.x,P.y,['#ffd23f','#fff','#ff6b57']);const n=g.f.filter(f=>f.ok).length;if(n===g.f.length)kazan(g,1.3);else soyle(SAYI[n])}else if(!en){sfx('olmaz');g.iz=[P.x,P.y,g.t]}},
 ciz(g){const T=g.b/10|0,Y=this.yer(g);rr(0,0,VW,VH,0,['#7b5cd6','#e8743b','#16808a'][T]);for(let i=0;i<20;i++)star(i*173%VW,i*211%VH,12,'#ffffff16');
  Y.p.forEach(([a,b],j)=>at(a,b,0,Y.s,()=>{rr(-190,-382,380,400,24,'#fff');X.save();X.beginPath();X.roundRect(-182,-374,364,384,18);X.clip();rr(-182,-374,364,384,0,['#c9ecff','#ffe7b8','#dcd3ff'][T]);el(-90,20,200,70,['#8fd16a','#f0b765','#a898ea'][T]);el(110,26,190,64,['#6cc04a','#e09a3f','#8a78d8'][T]);X.restore();
   for(const s of g.sus){const c=j?s.b:s.a;if(c!=null)at(...FY[s.y],0,1,()=>SUSF[s.k](RENK[c]))}robot(j?g.B:g.A,{t:.5});
   for(const f of g.f)if(f.ok){const u=Math.min(1,(g.t-f.ok)*4);for(const s of f.t==='kol'?[1,-1]:[1])arc(f.x*s,f.y,f.t==='kol'?38:46,-1.57,-1.57+TAU*u,8,'#e8412f')}}));
  if(g.iz&&g.t-g.iz[2]<.5){const[x,y]=g.iz;ln([x-13,y-13,x+13,y+13],7,'#8d9db0');ln([x+13,y-13,x-13,y+13],7,'#8d9db0')}
  nokta(g.f.filter(f=>f.ok).length,g.f.length);const f=g.f.find(f=>!f.ok),bas=g.b===0&&g.t<7&&g.t>2;if(f&&(g.bek>14||bas)){const[a,b]=Y.p[1];el_(a+f.x*Y.s+14,b+f.y*Y.s+22+Math.abs(Math.sin(g.t*5))*10,1.1)}}};

/* ===== Tren: örüntüyü tamamla ===== */
const ORUNTU=['AB','AAB','ABB','ABC','AABB','ABCB','ABBC','AABC','ABAC','ABCD'];
K.tren={ad:'Tren',anlat:'Sıraya bak. Boş vagona hangisi gelecek?',biter:'',
 kur(g){g.tur=0;g.turs=g.b<8?2:3;this.kurTur(g)},
 kurTur(g){const r=g.r,o=ORUNTU[Math.min(9,Math.floor(g.b/3.2)+(r()*2|0))],L=o.length,cesit=new Set(o).size,tip=[0,1,2,3][(g.b+g.tur)%4],kar=karistir([0,1,2,3,4],r),ren=karistir([0,1,2,3,4],r),dost=karistir([...Array(8).keys()],r),sek=r()*4|0,ayni=r()*6|0;
  // tip 0: renk, 1: şekil, 2: meyve, 3: robot
  const es=i=>tip===0?{s:sek,c:ren[i]}:tip===1?{s:kar.filter(k=>k<4)[i%4],c:ayni}:tip===2?{m:kar[i]}:{a:dost[i]};
  g.n=Math.min(9,Math.max(L*2+1,6+(g.b/12|0)));g.v=Array.from({length:g.n},(_,i)=>({h:o.charCodeAt(i%L)-65,bos:0}));const bosluk=1+(g.b>=9?1:0)+(g.b>=20?1:0),aday=g.b<9?[g.n-1]:karistir([...Array(g.n-L).keys()].map(i=>i+L),r).slice(0,bosluk);for(const i of aday)g.v[i].bos=1;
  const sec=[...Array(cesit).keys()];if(sec.length<4)sec.push(sec.length);if(sec.length<3)sec.push(sec.length);g.sec=karistir(sec,r);g.es=es;g.git=0;g.gel=1;g.bek=0},
 yer(g){const kol=VH>VW?5:10,n=g.n+1,sat=Math.ceil(n/kol),c=Math.min(kol,n),b=Math.min((VW-16)/c,130,(VH-290)/sat/1.35),ox=(VW-b*c)/2,ust=96+Math.max(0,(VH-96-170-sat*b*1.4)/2);return{b,v:i=>({x:ox+(i%kol+.5)*b,y:ust+((i/kol|0)+1)*b*1.4-b*.18}),sat,kol,s:i=>{const w=Math.min(130,(VW-20)/g.sec.length);return{x:VW/2+(i-(g.sec.length-1)/2)*w,y:VH-78,r:Math.min(56,w*.45)}}}},
 yuk(g,h,x,y,r){const e=g.es(h);if(e.a!=null)koy(arkSpr(e.a),x,y,r);else if(e.m!=null)at(x,y,0,r/34,()=>MEYVE[e.m][1](0,3));else{sekil(e.s,x,y+r*.07,r*.78,mix(BR[e.c][0],-.25));sekil(e.s,x,y,r*.78,BR[e.c][0])}},
 adim(g,dt){if(g.gel>0)g.gel=Math.max(0,g.gel-dt*2.2);g.bek+=dt;if(g.git){g.git+=dt;if(g.git>2.1&&!(g.kz>0)&&!g.bitti)this.kurTur(g);return}if(!P.yeni||g.gel>.5)return;const Y=this.yer(g);
  g.sec.forEach((h,i)=>{const s=Y.s(i);if(Math.hypot(P.x-s.x,P.y-s.y)>s.r+8)return;const j=g.v.findIndex(v=>v.bos),v=g.v[j];if(v?.h===h){v.bos=0;v.t=g.t;v.x0=s.x;v.y0=s.y;g.bek=0;g.hata=0;sfx('tak');if(!g.v.some(v=>v.bos)){g.git=.01;g.tur++;setTimeout(()=>[0,.18,.36].forEach(t=>nota(520,t,.14,'square',.1)),350);soyle('Çuf çuf!');if(g.tur>=g.turs)kazan(g,2)}}else{g.sal=[i,g.t];g.hata=(g.hata||0)+1;sfx('olmaz')}})},
 ciz(g){const d=g.b/10|0;zemin(['#7ed0f0','#ffb27a','#2b2a6b'][d],['#e9fbe0','#ffe9c0','#8a6fd1'][d]);for(let i=0;i<5;i++)bulut((i*270+g.t*9)%(VW+300)-150,120+i%2*46,.7);const Y=this.yer(g),b=Y.b;el(VW*.2,VH*.62,VW*.45,110,['#a5dd84','#f2c078','#5a4cab'][d]);el(VW*.8,VH*.64,VW*.5,120,['#8fd16a','#e5a552','#4a3d98'][d]);rr(0,VH*.64,VW,VH,0,['#8fd16a','#e5a552','#4a3d98'][d]);
  for(let s=0;s<Y.sat;s++){const y=Y.v(s*Y.kol).y+b*.17;for(let x=8;x<VW;x+=34)rr(x,y-2,13,14,2,'#a96a30');rr(0,y-3,VW,6,0,'#66788c')}
  const kay=g.git?-Math.pow(Math.max(0,g.git-.5),2)*VW*.9:g.gel*g.gel*VW,sar=Math.sin(g.t*(kay?30:0))*1.5,ilk=g.v.findIndex(v=>v.bos);
  const tek=(x,y)=>{ci(x,y,b*.13,INK);ci(x,y,b*.05,'#fff')};
  {const p=Y.v(0),x=p.x+kay,y=p.y+sar;at(x,y,0,b/100,()=>{rr(-42,-52,60,42,12,'#e8412f');rr(8,-84,40,74,8,'#e8412f');rr(2,-92,52,12,6,'#a8241b');rr(16,-74,24,24,5,'#c9f1ff');rr(-34,-78,18,30,4,'#13343b');rr(-39,-84,28,10,4,'#13343b');eye(-26,-34,8);smile(-26,-24,8,3);rr(-46,-14,96,12,5,'#13343b')});tek(x-b*.24,y);tek(x+b*.28,y);for(let i=0;i<3;i++){const u=(g.t*.7+i/3)%1;X.globalAlpha=1-u;ci(x-b*.25+u*30,y-b*(.88+u*.45),b*(.07+u*.1),'#fff');X.globalAlpha=1}}
  g.v.forEach((v,i)=>{const p=Y.v(i+1),x=p.x+kay,y=p.y+sar,k=RENK[(i*3+1)%8];ln([x-b*.5,y-b*.1,x+b*.5,y-b*.1],b*.05,INK);let ux=x,uy=y-b*.62;if(!v.bos){const t=v.t?Math.min(1,(g.t-v.t)*4):1;if(t<1){ux=lerp(v.x0,x,t);uy=lerp(v.y0,uy,t)-Math.sin(t*3.14)*50}this.yuk(g,v.h,ux,uy,b*.36)}else{const q=i===ilk?1+Math.sin(g.t*6)*.07:1;rr(x-b*.32*q,y-b*(.62+.32*q),b*.64*q,b*.64*q,b*.14,'#ffffffcc');X.font=`800 ${b*.5*q}px "Baloo 2","Trebuchet MS",sans-serif`;X.textAlign='center';X.textBaseline='middle';X.fillStyle=i===ilk?'#e8412f':'#8d9db0';X.fillText('?',x,y-b*.58)}
   rr(x-b*.42,y-b*.28,b*.84,b*.26,b*.06,k);rr(x-b*.42,y-b*.1,b*.84,b*.08,b*.03,mix(k,-.25));tek(x-b*.23,y);tek(x+b*.23,y)});
  rr(0,VH-150,VW,150,0,'#ffe9b8');rr(0,VH-156,VW,8,0,'#e8a33d');g.sec.forEach((h,i)=>{const s=Y.s(i),w=g.sal&&g.sal[0]===i&&g.t-g.sal[1]<.4?Math.sin((g.t-g.sal[1])*50)*6:0,ip=ilk>=0&&h===g.v[ilk].h&&((g.b===0&&!g.tur&&g.t>3)||g.hata>1||g.bek>14);ci(s.x+w,s.y+5,s.r,'#d9a24a');ci(s.x+w,s.y,s.r,'#fff');if(ip)arc(s.x,s.y,s.r,0,TAU,6,'#ff6b57');this.yuk(g,h,s.x+w,s.y,s.r*.7);if(ip)el_(s.x+22,s.y+24+Math.abs(Math.sin(g.t*5))*10,1.1)});nokta(g.tur,g.turs)}};
