'use strict';
// Boyama: robot parçalarının çizim komutları kaydedilir, her parça dokunulabilir bir bölgeye dönüşür.
const BOYA=[['#e8412f','kırmızı'],['#ff8a3c','turuncu'],['#ffd23f','sarı'],['#5dbb46','yeşil'],['#25c4c0','turkuaz'],['#3f8efc','mavi'],['#a56eff','mor'],['#ff8fc7','pembe'],['#a96a30','kahverengi'],['#8d9db0','gri']];
const ROL={'#010101':'k','#020202':'d','#030303':'l'},KK=['#010101','#020202','#030303'],SABIT=new Set(['#fff','#fffbe0','#eef3f5','#dff6f2','#fff6dd',INK,'#12363f']);
const OLC=document.createElement('canvas').getContext('2d');
function kaydet(ciz){ // X yerine geçen kayıt tuvali
 const L=[];let m=new DOMMatrix(),klip=null,yol=null,parca='';const yig=[];
 const ekle=(tip,renk,w)=>{const p=new Path2D();p.addPath(yol,m);L.push({tip,p,renk,w:w*Math.hypot(m.a,m.b),klip,parca})};
 const T={save(){yig.push([m,klip])},restore(){[m,klip]=yig.pop()},translate(x,y){m=m.translate(x,y)},rotate(a){m=m.rotate(a*180/Math.PI)},scale(x,y){m=m.scale(x,y??x)},beginPath(){yol=new Path2D()},
  fill(){ekle('f',T.fillStyle,0)},stroke(){ekle('s',T.strokeStyle,T.lineWidth)},clip(){klip=new Path2D();klip.addPath(yol,m)}};
 for(const f of['moveTo','lineTo','closePath','arc','ellipse','roundRect','quadraticCurveTo','bezierCurveTo'])T[f]=(...a)=>yol[f](...a);
 const e=X;X=T;try{ciz(a=>parca=a)}finally{X=e}return L}
const SUS=[
 ['gunes',()=>at(-128,-318,0,1,()=>{for(let i=0;i<8;i++){const a=i*TAU/8;ln([Math.cos(a)*32,Math.sin(a)*32,Math.cos(a)*42,Math.sin(a)*42],8,KK[1])}ci(0,0,27,KK[0])})],
 ['top',()=>{ci(134,-26,27,KK[0]);rr(107,-33,54,14,6,KK[1])}],
 ['cicek',()=>{ln([-138,0,-138,-44],8,KK[1]);for(let i=0;i<5;i++){const a=i*TAU/5-1.57;ci(-138+Math.cos(a)*17,-58+Math.sin(a)*17,13,KK[0])}ci(-138,-58,10,KK[2])}],
 ['bulut',()=>at(118,-318,0,.62,()=>{ci(-34,0,27,KK[0]);ci(34,0,25,KK[0]);ci(0,-16,34,KK[0]);rr(-40,-6,80,32,14,KK[0])})],
 ['kelebek',()=>at(-140,-196,.2,1,()=>{el(-14,-10,15,18,KK[0]);el(14,-10,15,18,KK[0]);el(-11,14,11,13,KK[1]);el(11,14,11,13,KK[1]);ln([0,-20,0,22],7,INK)})],
 ['yildiz',()=>star(140,-206,24,KK[0])]];
function sayfa(r,sus){return kaydet(ad=>{const[k,d,l]=KK;
 at(0,0,0,.92,()=>{ad('bacak');at(0,-74,0,1,()=>BAC[r.bacak](k,d,0));ad('kol');for(const s of[-1,1]){X.save();X.translate(s*52,-150);X.scale(s,1);X.rotate(-.42);KOL[r.kol](k,d);X.restore()}
 ad('govde');at(0,-72,0,1,()=>GOV[r.govde](k,d,l));rr(-14,-188,28,16,5,d);ad('tepe');at(0,-184+ustY[r.bas]+6,0,1,()=>TEP[r.tepe](k,d,.35));ad('bas');at(0,-184,0,1,()=>BAS[r.bas](k,d,l,false))});
 for(const[a,f]of SUS.slice(0,sus)){ad(a);f()}})}
const boyanir=s=>!SABIT.has(s.renk)&&s.renk.length===7;
const vur=(L,x,y)=>vurS(L,x,y)?.b;
function vurS(L,x,y){for(let i=L.length;i--;){const s=L[i];if(!s.b)continue;if(s.klip&&!OLC.isPointInPath(s.klip,x,y))continue;if(s.tip==='f'){if(OLC.isPointInPath(s.p,x,y))return s}else{OLC.lineWidth=s.w+4;OLC.lineCap=OLC.lineJoin='round';if(OLC.isPointInStroke(s.p,x,y))return s}}return null}
function bolgele(L,yas){
 const W=90,H=104,iz=[]; // her noktada en üstteki şekil bir kez bulunur
 const kur=()=>{const ad=[],say=new Map();if(!iz.length)for(let j=0;j<H;j++)for(let i=0;i<W;i++)iz.push(vurS(L,i*4-178,j*4-390));for(const s of iz){const b=s?.b||null;ad.push(b);if(b)say.set(b,(say.get(b)||0)+1)}
  const u=new Float32Array(W*H);for(const yon of[1,-1])for(let q=0;q<W*H;q++){const c=yon>0?q:W*H-1-q;if(!ad[c])continue;let m=yon>0?99:u[c];for(const o of[-yon,-yon*W]){const n=c+o;m=Math.min(m,ad[n]===ad[c]?u[n]+1:1)}u[c]=m}
  const en=new Map();u.forEach((v,c)=>{const b=ad[c];if(b&&(!en.has(b)||v>en.get(b)[0]))en.set(b,[v,c%W*4-178,(c/W|0)*4-390])});return{say,en}};
 for(const s of L)s.b=boyanir(s)?s.parca+(yas?':'+(ROL[s.renk]||s.renk):''):null;
 // Küçük ve ince yerler aynı parçanın büyük bölgesine katılır.
 let o=kur();const buyuk={};for(const s of L)if(s.b){const n=o.say.get(s.b)||0;if(!buyuk[s.parca]||n>buyuk[s.parca][1])buyuk[s.parca]=[s.b,n]}
 const alt=[0,70,34][yas],ince=[0,4,3][yas];for(const s of L)if(s.b&&((o.say.get(s.b)||0)<alt||(o.en.get(s.b)?.[0]||0)<ince))s.b2=buyuk[s.parca][0];for(const s of L)if(s.b2)s.b=s.b2;
 o=kur();for(const s of L)if(s.b&&!o.say.has(s.b))s.b=null;
 // Aynı bölgede kalan gölge ve ışık tonları korunur.
 const ana={};for(const s of L)if(s.b){const r=ROL[s.renk]||'f';(ana[s.b]??=new Set).add(r)}for(const s of L)if(s.b){const r=ROL[s.renk]||'f';s.ton=ana[s.b].size>1?{k:0,d:-.24,l:.4,f:.3}[r]:0}
 return[...o.say.keys()].map(b=>({b,x:o.en.get(b)[1],y:o.en.get(b)[2],v:o.en.get(b)[0]}))}
function sayfaCiz(L,renk){for(const s of L){const c=s.b?renk(s.b):null,f=s.b?(c?(s.ton?mix(c,s.ton):c):'#fff'):boyanir(s)?'#fff':s.renk;X.save();if(s.klip)X.clip(s.klip);X.lineJoin=X.lineCap='round';
 if(s.tip==='f'){X.fillStyle=f;X.fill(s.p);if(f!==INK&&f!=='#12363f'&&f.length<8){X.lineWidth=3;X.strokeStyle=INK;X.stroke(s.p)}}else{if(f!==INK){X.lineWidth=s.w+5;X.strokeStyle=INK;X.stroke(s.p)}X.lineWidth=s.w;X.strokeStyle=f;X.stroke(s.p)}X.restore()}}
function kalem(x,y,s,k,no){at(x,y,0,s,()=>{po([-9,-34,9,-34,0,-54],mix(k,-.2));po([-19,-14,19,-14,9,-36,-9,-36],k);rr(-21,-16,42,62,6,k);rr(-21,-4,42,30,0,mix(k,.55));rr(12,-16,9,62,[0,6,6,0],'#0000001f');if(no){X.font='800 26px "Baloo 2","Trebuchet MS",sans-serif';X.textAlign='center';X.textBaseline='middle';X.fillStyle=INK;X.fillText(no,0,12)}})}
K.boya={ad:'Boya',biter:'',
 kur(g){const r=g.r;g.tip=g.b/10|0;const z=g.b%10/9;g.rb={bas:(g.b+g.yas*3)%8,govde:(g.b*3+1+(g.b/8|0))%8,kol:g.b%6,bacak:(g.b*5+2)%6,tepe:(g.b+(g.b/6|0))%6};
  g.sus=Math.min(6,Math.round((g.tip===0?1:.7)*z*[3,4,6][g.yas])+(g.tip?1:0));g.L=sayfa(g.rb,g.sus);g.bol=bolgele(g.L,g.yas);g.renk={};g.sal=[-1,-9];
  if(g.tip){const n=Math.min(g.bol.length,[3,4,6][g.yas]+(z>.6?1:0)),h=karistir([...BOYA.keys()],r).slice(0,n+(g.tip===1?1:0));g.hed={};karistir([...g.bol],r).forEach((b,i)=>g.hed[b.b]=h[i%n]);g.pal=(g.tip===2?h:[...h]).sort((a,b)=>a-b)}else g.pal=[...BOYA.keys()];
  g.sec=null;g.anlat=['Bir kalem seç, robotu istediğin gibi boya!','Örneğe bak, robotu aynı renklere boya!','Sayılara bak, aynı sayılı kalemle boya!'][g.tip]},
 yer(g){const n=g.pal.length,dik=VH>VW,sut=dik&&n>5?Math.ceil(n/2):n,sat=Math.ceil(n/sut),ka=Math.min((VW-20)/sut,92),kh=Math.min(112,ka*1.45,VH*.2),ph=kh*sat+16,orn=g.tip===1,ust=dik&&orn?250:86,s=Math.min((VW-24)/356,(VH-ust-ph-14)/392),px=VW/2,py=ust+(VH-ust-ph-14-392*s)/2+376*s;
  return{s,px,py,ph,kalem:i=>{const st=i/sut|0,bu=st===sat-1?n-sut*st:sut;return{x:VW/2+(i%sut-(bu-1)/2)*ka,y:VH-ph+8+kh*(st+.54),w:ka,h:kh}},or:dik?{x:VW/2,y:238,s:.4}:(()=>{const a=VH-ph-96,o=Math.min(.75,(VW/2-178*s-30)/368,a/404);return{x:(VW/2-178*s)/2,y:84+a/2+180*o,s:o}})(),ok:dik?{x:px+130*s,y:py-10}:{x:VW-(VW/2-178*s)/2,y:py-190*s}}},
 adim(g,dt){if(!P.yeni)return;const Y=this.yer(g);
  if(!g.tip&&g.tam&&Math.hypot(P.x-Y.ok.x,P.y-Y.ok.y)<56)return kazan(g,1.3);
  if(P.y>VH-Y.ph){for(let i=0;i<g.pal.length;i++){const k=Y.kalem(i);if(Math.abs(P.x-k.x)<k.w/2&&Math.abs(P.y-k.y)<k.h/2){g.sec=g.pal[i];sfx('tik');soyle((g.tip===2?SAYI[i+1]+', ':'')+BOYA[g.sec][1])}}return}
  const x=(P.x-Y.px)/Y.s,y=(P.y-Y.py)/Y.s;let b=vur(g.L,x,y);for(let q=7;!b&&q<=22;q+=5)for(let a=0;a<8&&!b;a++)b=vur(g.L,x+Math.cos(a*TAU/8)*q,y+Math.sin(a*TAU/8)*q);if(!b)return;
  if(g.sec==null){g.sal=[-2,g.t];return sfx('olmaz')}
  if(g.tip&&g.renk[b]!==undefined)return;
  if(g.tip&&g.hed[b]!==g.sec){g.sal=[g.hed[b],g.t];sfx('olmaz');return}
  g.renk[b]=g.sec;g.son=[b,g.t];sfx('pop');patla(P.x,P.y,[BOYA[g.sec][0],'#fff'],10);
  if(g.bol.every(o=>g.renk[o.b]!==undefined)){if(g.tip)kazan(g,1.5);else if(!g.tam){g.tam=1;sfx('yildiz');soyle('Çok güzel oldu! Bitince yeşil düğmeye bas.')}}},
 ciz(g){const Y=this.yer(g),{s,px,py}=Y,dans=g.bitti||g.kz>0;rr(0,0,VW,VH,0,['#7ed0f0','#ffb3cf','#b9a5f5'][g.tip]);for(let i=0;i<26;i++)ci(i*157%VW,i*223%VH,13+i%3*7,'#ffffff30');
  rr(px-178*s+5,py-376*s+7,356*s,392*s,20*s,'#0002');rr(px-178*s,py-376*s,356*s,392*s,20*s,'#fff');
  at(px,py-(dans?Math.abs(Math.sin(g.t*8))*10*s:0),dans?Math.sin(g.t*8)*.03:0,s,()=>{const ton=b=>g.renk[b]===undefined?null:g.son&&g.son[0]===b&&g.t-g.son[1]<.18?mix(BOYA[g.renk[b]][0],.5):BOYA[g.renk[b]][0];sayfaCiz(g.L,ton);
   if(g.tip===2)for(const o of g.bol)if(g.renk[o.b]===undefined){const q=sinir(o.v*3.4,11,17);ci(o.x,o.y,q,'#ffffffe6');X.font=`800 ${q*1.7}px "Baloo 2","Trebuchet MS",sans-serif`;X.textAlign='center';X.textBaseline='middle';X.fillStyle=INK;X.fillText(g.pal.indexOf(g.hed[o.b])+1,o.x,o.y+q*.1)}});
  if(g.tip===1){const o=Y.or;at(o.x,o.y,0,o.s,()=>{rr(-184,-382,368,404,26,'#13343b');rr(-176,-374,352,388,20,'#fff');sayfaCiz(g.L,b=>BOYA[g.hed[b]][0])})}
  rr(0,VH-Y.ph,VW,Y.ph,0,'#ffe9b8');rr(0,VH-Y.ph-7,VW,8,0,'#e8a33d');g.pal.forEach((c,i)=>{const k=Y.kalem(i),se=g.sec===c,sl=(g.sal[0]===c||g.sal[0]===-2)&&g.t-g.sal[1]<.9,q=k.h/118;if(se)rr(k.x-k.w*.46,k.y-k.h*.48,k.w*.92,k.h*.96,14,'#fff');kalem(k.x,k.y+3-(se?5:0)-(sl?Math.abs(Math.sin((g.t-g.sal[1])*12))*16:0),q*(se?1.12:1),BOYA[c][0],g.tip===2?i+1:0)});
  if(!g.tip&&g.tam&&!dans){const o=Y.ok,q=1+Math.sin(g.t*6)*.07;ci(o.x,o.y+5,46*q,'#2c7032');ci(o.x,o.y,46*q,'#3f9b45');ln([o.x-19,o.y+1,o.x-5,o.y+16,o.x+21,o.y-15],11,'#fff')}
  if(g.sec==null&&g.t>.6){const k=Y.kalem(0);el_(k.x+12+Math.abs(Math.sin(g.t*4))*8,k.y+14,1.1)}else if(!Object.keys(g.renk).length&&!g.tip){const o=g.bol[0];el_(px+o.x*s+14,py+o.y*s+22+Math.abs(Math.sin(g.t*5))*10,1.1)}}};
