'use strict';
const $=i=>document.getElementById(i);
const oku=(k,d)=>{try{return JSON.parse(localStorage.getItem('robotAtolyesi.'+k))??d}catch{return d}},yaz=(k,v)=>{try{localStorage.setItem('robotAtolyesi.'+k,JSON.stringify(v))}catch{}};
const ILK={bas:1,govde:5,kol:3,bacak:1,tepe:1,renk:6};let R=oku('robot',{...ILK}),YAS=oku('yas',1),SES=oku('ses',true),BITEN=oku('biten',{}),DOST=oku('dost',[]);
let G=null,kim='',ekran='ev',tur='bas',OL=1,kodYuk=0,zaman=0,sonT=0;
/* ses */
let AC;function ac(){if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch{}if(AC?.state==='suspended')AC.resume()}
function nota(f,t,s,tip='sine',v=.18,f2){if(!AC||!SES)return;const o=AC.createOscillator(),k=AC.createGain(),z=AC.currentTime+t;o.type=tip;o.frequency.setValueAtTime(f,z);if(f2)o.frequency.exponentialRampToValueAtTime(f2,z+s);k.gain.setValueAtTime(v,z);k.gain.exponentialRampToValueAtTime(.001,z+s);o.connect(k).connect(AC.destination);o.start(z);o.stop(z+s)}
function sfx(n){({yildiz:()=>[660,880,1320].forEach((f,i)=>nota(f,i*.08,.25)),carp:()=>nota(200,0,.3,'triangle',.3,70),zip:()=>nota(300,0,.25,'sine',.2,700),boing:()=>{nota(180,0,.18,'sine',.3,600);nota(600,.15,.2,'sine',.2,300)},kalkan:()=>nota(400,0,.5,'sine',.18,1200),pat:()=>nota(900,0,.1,'square',.12,150),olmaz:()=>{nota(320,0,.16,'sine',.2);nota(260,.16,.22,'sine',.2)},kay:()=>nota(420,0,.09,'sine',.12,560),pop:()=>nota(500,0,.12,'sine',.22,1100),tik:()=>nota(620,0,.07,'sine',.14),tak:()=>{nota(240,0,.08,'square',.1);nota(720,.07,.14,'sine',.16)},kazan:()=>[523,659,784,1047,784,1047].forEach((f,i)=>nota(f,i*.13,.3,'triangle',.22))})[n]?.()}
// Konuşma dokunuşu bekletmesin: kısa süre sonra söylenir, üst üste gelenlerden yalnızca sonuncusu okunur.
let SES_TR=null,sozler=0,sozT=0;function sesBul(){const a=window.speechSynthesis?.getVoices()||[];sozler=a.length;SES_TR=a.find(v=>v.lang.toLowerCase().startsWith('tr'))||null}sesBul();if(window.speechSynthesis)speechSynthesis.onvoiceschanged=sesBul;
function sus(){clearTimeout(sozT);if(window.speechSynthesis&&(speechSynthesis.speaking||speechSynthesis.pending))speechSynthesis.cancel()}
function soyle(m){if(!SES||!m||!window.speechSynthesis)return;clearTimeout(sozT);sozT=setTimeout(()=>{if(sozler&&!SES_TR)return;sus();const u=new SpeechSynthesisUtterance(m);u.lang='tr-TR';if(SES_TR)u.voice=SES_TR;u.rate=.95;u.pitch=1.15;speechSynthesis.speak(u)},70)}
/* simgeler */
const S=(p,k='#13343b')=>`<svg viewBox="0 0 48 48" fill="none" stroke="${k}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const OK=[S('<path d="M24 42V8M8 24 24 8l16 16"/>','#fff'),S('<path d="M6 24h34M24 8l16 16-16 16"/>','#fff'),S('<path d="M24 6v34M8 24l16 16 16-16"/>','#fff'),S('<path d="M42 24H8M24 8 8 24l16 16"/>','#fff')],OKR=['#ff6b57','#3f8efc','#a56eff','#ff8a3c'];
const OYNAT=S('<path d="M14 8v32l28-16z" fill="#fff"/>','#fff'),SIL=S('<path d="M18 10h24v28H18L6 24zM25 19l10 10M35 19 25 29"/>','#13343b');
$('geri').innerHTML=S('<path d="M8 24 24 9l16 15M13 22v18h22V22"/>');
$('tam').innerHTML=S('<path d="M6 17V6h11M31 6h11v11M42 31v11H31M17 42H6V31"/>');
$('zar').innerHTML=S('<rect x="6" y="6" width="36" height="36" rx="8"/><path d="M16 16h.1M32 32h.1M24 24h.1M32 16h.1M16 32h.1"/>');
$('tekrar').innerHTML=S('<path d="M40 24a16 16 0 1 1-5-11.500M37 4v10H27"/>');$('sonraki').innerHTML=S('<path d="M16 8v32l26-16z" fill="#13343b"/>');
$('anahtar').innerHTML=S('<path d="M30 8a10 10 0 0 0-8 14L7 37l5 5 15-15a10 10 0 0 0 14-9l-7 5-6-6 5-7z" fill="#fff"/>','#fff');
$('yildizlar').innerHTML='<svg viewBox="0 0 48 48"><path d="m24 4 6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z" fill="#ffd23f"/></svg>'.repeat(3);
const sesSimge=()=>$('ses').innerHTML=S('<path d="M6 18v12h8l12 9V9l-12 9z" fill="#13343b"/>'+(SES?'<path d="M34 17a10 10 0 0 1 0 14"/>':'<path d="m34 19 9 10M43 19l-9 10"/>'));sesSimge();
/* tuval */
// Cihaz yavaşsa çözünürlük kendiliğinden düşer, dokunma akıcı kalır.
let KALITE=2,yavas=0,hizli=0;function kaliteAyar(ms){if(ms>200||document.hidden)return;if(ms>25){hizli=0;if(++yavas>9&&KALITE>.75){KALITE=Math.max(.75,Math.min(KALITE,devicePixelRatio||1)*.75);yavas=-6}}else{yavas=Math.max(0,yavas-.5)}}
function hazir(c){const w=c.clientWidth,h=c.clientHeight,d=Math.min(KALITE,devicePixelRatio||1),W=Math.round(w*d),H=Math.round(h*d);if(c.width!==W||c.height!==H){c.width=W;c.height=H}X=c.getContext('2d');X.setTransform(d,0,0,d,0,0);X.clearRect(0,0,w,h);return[w,h]}
function resim(c,w,h,fn){c.width=w*2;c.height=h*2;const e=X;X=c.getContext('2d');X.setTransform(2,0,0,2,0,0);fn();X=e}
const MRK={bas:[0,-48,.62],govde:[0,-52,.62],kol:[0,42,.72],bacak:[0,37,.62],tepe:[0,-26,.95]};
function parcaRes(c,t,i){resim(c,100,100,()=>{if(t==='renk'){ci(50,50,32,RENK[i]);el(38,38,9,6,'#ffffff99',-.6);return}const m=MRK[t],k=RENK[R.renk],k2=RENK[(R.renk+2)%8];at(50-m[0]*m[2],50-m[1]*m[2],0,m[2],()=>t==='bas'||t==='govde'?DEPO[t][i](k,mix(k,-.28),mix(k,.45),false):DEPO[t][i](k2,mix(k2,-.28),0))})}
/* ekranlar */
function goster(e){ekran=e;for(const i of['ev','atolye','harita','arkadas'])$(i).hidden=i!==e;$('kod').hidden=!(e==='oyun'&&kim==='kod');$('kutla').hidden=true;$('geri').hidden=e==='ev';$('sifirla').hidden=e!=='ev';$('onay').hidden=true;$('tam').hidden=e==='atolye'||(e==='oyun'&&innerWidth<700)||!document.documentElement.requestFullscreen;$('zar').hidden=e!=='atolye';if(e!=='oyun')G=null;parca.length=0;kodYuk=$('kod').hidden?0:$('kod').offsetHeight;if(e==='ev')evKur()}
function evKur(){$('yas').innerHTML=['3-4','4-5','5-6'].map((a,i)=>`<button aria-pressed="${i===YAS}" data-y="${i}">${a}</button>`).join('');albumDugme()}
$('yas').onclick=e=>{const b=e.target.closest('button');if(!b)return;YAS=+b.dataset.y;yaz('yas',YAS);sfx('tik');evKur();kartKur();kartlar(1);soyle(['üç dört yaş','dört beş yaş','beş altı yaş'][YAS])};
const SIRA=['uzay','oda','labirent','yaris','balon','kod','yika','es','kablo','golge','fabrika','yakala','boya','kule','noktalar','fark','tren'];
function kartKur(){const a=SIRA.filter(k=>k!=='boya'&&(YAS===2||!BUYUK.has(k)));$('kartlar').className=YAS===2?'cok':'';$('kartlar').innerHTML=[...a,'boya'].map(k=>`<button data-k="${k}"><canvas></canvas><span>${K[k].ad}</span></button>`).join('')}kartKur();
let kartAn='';function kartlar(zorla){const an=JSON.stringify(R)+YAS;if(!zorla&&an===kartAn)return;kartAn=an;for(const b of $('kartlar').children){const k=b.dataset.k;if(k==='boya'){b.className='genis';boyaKart(b.firstChild);continue}const V=[VW,VH,kodYuk,OL];VW=500;VH=400;kodYuk=0;OL=1;const g=yeni(k,k==='labirent'?6:k==='balon'?0:3,1);g.t=9;g.dokundu=1;g.yildiz=k==='kod'?0:1;
  if(k==='uzay')g.e=[{n:'yildiz',x:330,y:170,r:44},{n:'kaya',x:420,y:300,r:42,q:1},{n:'ufo',x:410,y:90}];if(k==='oda'){g.h=90;g.x=170;g.e=[{n:'kup',x:260,f:1},{n:'yildiz',x:370,h:180,r:40}]}if(k==='yaris'){g.x=250;g.e=[{n:'yildiz',s:1,y:140},{n:'rakip',s:0,y:210,f:4,rb:{bas:4,govde:2,kol:1,bacak:2,tepe:0,renk:4}}]}if(k==='balon'){g.e=[[110,190,0,0],[390,170,1,1],[250,200,2,2],[130,330,3,3],[400,320,0,0]].map(a=>({x:a[0],y:a[1],r:56,d:a[2],f:a[3]}))}
  onizle(k,g);resim(b.firstChild,250,200,()=>{X.scale(.5,.5);K[k].ciz(g)});[VW,VH,kodYuk,OL]=V}}
$('kartlar').onclick=e=>{const b=e.target.closest('button');if(!b)return;sfx('tik');kim=b.dataset.k;harita()};
function harita(){goster('harita');const s=BITEN[kim+YAS]||[];let ilk=[...Array(30).keys()].find(i=>!s.includes(i))??0;$('bolumler').innerHTML=Array.from({length:30},(_,i)=>`<button data-b="${i}" class="${s.includes(i)?'tamam':''} ${i===ilk?'sira':''}" aria-label="Bölüm ${i+1}">${i+1}</button>`).join('')}
$('bolumler').onclick=e=>{const b=e.target.closest('button');if(b){sfx('tik');basla(+b.dataset.b)}};
function yeni(k,b,yas){const g={k,b,yas,z:b/29,t:0,r:rng(SIRA.indexOf(k)*9973+b*131+yas*7919+17),yildiz:0,dok:0,kalkan:0,eksik:0,sars:0,biter:K[k].biter,anlat:K[k].anlat};K[k].kur(g);return g}
function basla(b){parmak=null;DALGA.length=0;goster('oyun');olc();G=yeni(kim,b,YAS);P.bas=P.yeni=false;kodYuk=$('kod').hidden?0:$('kod').offsetHeight;soyle(G.anlat)}
// bekle: son hareketin animasyonu tamamlansın diye kutlamadan önceki süre
function kazan(g,bekle){if(g.bitti)return;if(bekle){g.kz??=bekle;return}g.bitti=1;if(g!==G)return;sfx('kazan');soyle(['Aferin!','Harika!','Süper!','Çok güzel!'][g.b%4]);const a=kim+YAS,s=BITEN[a]=BITEN[a]||[];if(!s.includes(g.b))s.push(g.b);hediyeHazirla();yaz('biten',BITEN);for(let i=0;i<6;i++)setTimeout(()=>patla(VW*(.15+Math.random()*.7),VH*(.2+Math.random()*.3),RENK,20),i*180);setTimeout(()=>{if(G===g){$('kutla').hidden=false;kutlaZ=performance.now()}},700)}
$('sonraki').onclick=()=>{sfx('tik');G.b>=29?harita():basla(G.b+1)};$('tekrar').onclick=()=>{sfx('tik');basla(G.b)};
$('geri').onclick=()=>{sfx('tik');sus();ekran==='oyun'?harita():goster('ev');if(ekran==='ev')kartlar()};
$('ses').onclick=()=>{SES=!SES;yaz('ses',SES);sesSimge();if(!SES)sus();else sfx('tik')};
$('tam').onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})};
/* sıfırlama: ilerleme, arkadaşlar ve robot; yaş ve ses ayarı kalır */
$('sifirla').innerHTML=S('<path d="M8 14h32M19 14V7h10v7M13 14l2 27h18l2-27M21 22v11M27 22v11" stroke-width="5"/>');
$('sifirla').onclick=()=>{sfx('tik');$('onay').hidden=false;$('vazgec').focus()};
const onayKapat=()=>{$('onay').hidden=true;$('sifirla').focus()};
$('vazgec').onclick=()=>{sfx('tik');onayKapat()};$('onay').onclick=e=>{if(e.target===$('onay'))onayKapat()};
$('evet').onclick=()=>{BITEN={};DOST.length=0;R={...ILK};yaz('biten',BITEN);yaz('dost',DOST);yaz('robot',R);sfx('tak');onayKapat();evKur();kartlar()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('onay').hidden)onayKapat()});
/* hediye ve albüm */
let hed=null;
function kutuCiz(c){resim(c,100,100,()=>{rr(16,44,68,48,8,'#ff6b57');rr(10,32,80,20,7,'#e8412f');rr(43,32,14,60,0,'#ffd23f');arc(38,24,10,0,TAU,7,'#ffd23f');arc(62,24,10,0,TAU,7,'#ffd23f')})}
const dostCiz=(c,i,golge)=>resim(c,100,100,()=>koy(arkSpr(i,golge),50,50,50));
function hediyeHazirla(){const kal=[...Array(36).keys()].filter(i=>!DOST.includes(i));hed=kal.length?kal[Math.random()*kal.length|0]:null;const b=$('hediye');b.hidden=hed==null;b.className='';if(hed==null)return;DOST.push(hed);yaz('dost',DOST);kutuCiz(b.firstChild)}
$('hediye').onclick=()=>{const b=$('hediye');if(!b.className){b.className='acik';dostCiz(b.firstChild,hed);sfx('kazan');soyle('Yeni bir arkadaş!');const r=b.getBoundingClientRect();for(let i=0;i<3;i++)patla((r.x+r.width/2)/OL,(r.y-60)/OL,RENK,16)}else sfx('boing')};
function albumDugme(){const b=$('album');dostCiz(b.firstChild,DOST.at(-1)??0,DOST.length?'':'#c98f00');b.lastChild.textContent=DOST.length;b.lastChild.hidden=!DOST.length}
$('album').onclick=()=>{sfx('tik');goster('arkadas');soyle('Robot arkadaşların!');$('raf').innerHTML=ARK.map((_,i)=>`<button data-i="${i}" class="${DOST.includes(i)?'var':''}" aria-label="Arkadaş ${i+1}"><canvas></canvas></button>`).join('');[...$('raf').children].forEach((b,i)=>dostCiz(b.firstChild,i,DOST.includes(i)?'':'#0a6b69'))};
$('raf').onclick=e=>{const b=e.target.closest('.var');if(!b)return;const i=+b.dataset.i;b.classList.remove('dans');void b.offsetWidth;b.classList.add('dans');[0,4,7,12].forEach((n,j)=>nota(262*2**((n+i%8)/12),j*.13,.2,['sine','triangle','square'][i%3],i%3===2?.07:.2))};
$('sahne').onpointerdown=()=>{takildi=zaman;sfx(Math.random()<.5?'boing':'zip');soyle(['Hihihi!','Merhaba!','Gıdıklandım!','Yaşasın!'][Math.random()*4|0])};
function onizle(k,g){if(k==='kule'){g.w=150;g.st=[0,18,-14,6].map((x,i)=>({x:250+x,c:i,t:0}));g.cam=40;g.faz=.5}if(k==='noktalar')g.i=3;if(k==='tren'){g.gel=0;g.tur=1}if(k==='yika'){g.a=13;for(const m of g.m)if(m.x>5)m.c=0}if(k==='es')g.kart.forEach((a,i)=>a.d=a.h=i%3?1:0);if(k==='golge'){const Y=K.golge.yer(g);for(const p of g.p)[p.x,p.y]=Y.a(p.a)}if(k==='fabrika'){g.t=9;g.e=[0,1,2,3].map(i=>({d:g.kutu[i%g.n],x:80+i*115,y:K.fabrika.bant()-34,c:g.tip?i:g.kutu[i%g.n],s:i,r:32}))}if(k==='yakala')g.e=[{d:0,x:130,y:180,q:0},{d:3,x:250,y:130,q:1},{d:4,x:380,y:200,q:2}]}
function boyaKart(c){if(c.width===960)return;resim(c,480,96,()=>{rr(0,0,480,96,0,'#ffb3cf');for(let i=0;i<6;i++){const g=sayfa(ARK[i*5+2],0);bolgele(g,1);const p=['bas','govde','kol','bacak','tepe'];at(42+i*79,91,0,.235,()=>sayfaCiz(g,b=>{const n=p.indexOf(b.split(':')[0]);return n<i?BOYA[(n*3+i*2+(b.endsWith('d')?1:0))%8][0]:null}))}for(let i=0;i<5;i++)kalem(82+i*79,68,.42,BOYA[[0,2,3,5,6][i]][0])})}
/* arka plan müziği: neşeli, kısık, kendi kendine dönen ezgi */
const EZGI=[[0,4,7,12,7,4,9,7],[9,12,16,12,9,12,7,4],[5,9,12,17,12,9,7,5],[7,11,14,11,7,5,4,2]];let mzA=0,mzT=0;
function muzikCal(){if(!AC||AC.state!=='running'||!SES||document.hidden)return mzT=0;const s=AC.currentTime,hz=ekran==='oyun'?.21:.26;if(mzT<s)mzT=s+.05;while(mzT<s+.25){const o=mzA>>3&3,i=mzA&7,tur=mzA>>5&1,g=mzT-s;if(!(tur&&i%3===1))nota(392*2**((EZGI[o][tur?7-i:i])/12),g,.22,'triangle',.028);if(i%4===0)nota(98*2**([0,9,5,7][o]/12),g,.35,'sine',.07);if(i%4===2)nota(1800,g,.03,'square',.008);mzA++;mzT+=hz}}
/* atölye */
$('yap').onclick=()=>{sfx('tik');goster('atolye');atolye();soyle('Parçaları seç, robotunu yap!')};
const TAD={bas:'Baş',govde:'Gövde',kol:'Kol',bacak:'Bacak',tepe:'Tepe',renk:'Renk'};
function atolye(){$('sekme').innerHTML=TUR.map(t=>`<button data-t="${t}" aria-label="${TAD[t]}" aria-pressed="${t===tur}"><canvas></canvas></button>`).join('');[...$('sekme').children].forEach(b=>parcaRes(b.firstChild,b.dataset.t,R[b.dataset.t]));
 $('tepsi').innerHTML=DEPO[tur].map((_,i)=>`<button data-i="${i}" aria-label="${TAD[tur]} ${i+1}" aria-pressed="${R[tur]===i}"><canvas></canvas></button>`).join('');[...$('tepsi').children].forEach((b,i)=>parcaRes(b.firstChild,tur,i))}
$('sekme').onclick=e=>{const b=e.target.closest('button');if(!b)return;tur=b.dataset.t;sfx('tik');soyle(TAD[tur]);atolye()};
let takildi=0;function tak(i){R[tur]=i;yaz('robot',R);sfx('tak');takildi=zaman;atolye()}
$('tepsi').onclick=e=>{const b=e.target.closest('button');if(b&&e.detail===0)tak(+b.dataset.i)}; // klavye
$('tepsi').onpointerdown=e=>{const b=e.target.closest('button');if(!b)return;ac();const i=+b.dataset.i,h=document.createElement('canvas');h.className='hayalet';parcaRes(h,tur,i);let u=0;const kon=a=>{h.style.left=a.clientX+'px';h.style.top=a.clientY+'px'};kon(e);
 const m=a=>{if(a.pointerId!==e.pointerId)return;if(!u&&Math.hypot(a.clientX-e.clientX,a.clientY-e.clientY)>8){u=1;document.body.append(h)}kon(a)},bit=a=>{if(a.pointerId!==e.pointerId)return;removeEventListener('pointermove',m);removeEventListener('pointerup',bit);removeEventListener('pointercancel',bit);h.remove();if(a.type==='pointerup'&&(!u||a.clientY<$('masa').getBoundingClientRect().top))tak(i)};
 addEventListener('pointermove',m);addEventListener('pointerup',bit);addEventListener('pointercancel',bit)};
$('zar').onclick=()=>{for(const t of TUR)R[t]=Math.random()*DEPO[t].length|0;yaz('robot',R);sfx('tak');takildi=zaman;atolye()};
/* kod paneli */
function kodCiz(g){const ip=K.kod.ipucu(g);$('sira').innerHTML=Array.from({length:Math.max(g.sira.length+(g.sira.length<g.en?1:0),3)},(_,i)=>i<g.sira.length?`<i class="${g.cal===i?'on':''}" style="background:${OKR[g.sira[i]]}">${OK[g.sira[i]]}</i>`:'<i class="bos"></i>').join('');
 $('oklar').innerHTML=[3,0,2,1].map(k=>`<button data-o="${k}" class="${ip===k?'ipucu':''}" style="background:${OKR[k]}" aria-label="${['Yukarı','Sağa','Aşağı','Sola'][k]}">${OK[k]}</button>`).join('')+`<button data-o="4" class="${ip===4?'ipucu':''}" style="background:#fff" aria-label="Son oku sil">${SIL}</button><button data-o="5" class="${ip===5?'ipucu':''}" style="background:#3f9b45" aria-label="Çalıştır">${OYNAT}</button>`;kodYuk=$('kod').hidden?0:$('kod').offsetHeight}
$('oklar').onclick=e=>{const b=e.target.closest('button'),g=G;if(!b||!g||g.k!=='kod'||g.cal>=0||g.bitti)return;const o=+b.dataset.o;if(o<4){if(g.sira.length>=g.en)return sfx('olmaz');g.sira.push(o);sfx('tik');soyle(['yukarı','sağa','aşağı','sola'][o])}else if(o===4){g.sira.pop();sfx('kay')}else return K.kod.calistir(g);kodCiz(g)};
/* giriş */
function olc(){const w=innerWidth,h=innerHeight;OL=Math.min(w/480,h/600);if(h<480)OL=h/460;VW=w/OL;VH=h/OL}
const C=$('c'),kn=e=>{P.x=e.clientX/OL;P.y=e.clientY/OL};
let parmak=null;const DALGA=[];
// Dokunuş ekran yenilenmesini beklemez: oyun o anda bir adım işletilir, böylece ses ve tepki hemen gelir.
// Son dokunan parmak geçerlidir; ekranda duran avuç ya da ikinci parmak oyunu kesmez.
C.onpointerdown=e=>{e.preventDefault();ac();if(!G)return;parmak=e.pointerId;kn(e);P.bas=P.yeni=true;G.dokundu=1;DALGA.push([P.x,P.y,performance.now()]);try{C.setPointerCapture(e.pointerId)}catch{}adim(.001)};
C.onpointermove=e=>{if(e.pointerId===parmak&&P.bas)kn(e)};
C.onpointerup=C.onpointercancel=e=>{if(e.pointerId!==parmak)return;if(P.bas&&e.type==='pointerup'){kn(e);adim(.001)}parmak=null;P.bas=false;adim(.001)};
// Düğmeler parmak değer değmez çalışır; parmak kaysa da sayılır. Tam ekran ve sıfırlama onayı normal tıklama ister.
const NORMAL='#tam,#evet,#tepsi button';let kutlaZ=0;
addEventListener('pointerdown',e=>{const b=e.target.closest?.('button');if(!b||b.matches(NORMAL)||e.button>0)return;ac();if(b.closest('#kutla')&&performance.now()-kutlaZ<350)return;b.classList.add('basili');setTimeout(()=>b.classList.remove('basili'),140);b.click()});
addEventListener('click',e=>{const b=e.target.closest?.('button');if(b&&e.isTrusted&&e.detail>0&&!b.matches(NORMAL)){e.stopPropagation();e.preventDefault()}},true);
for(const o of['pointerup','touchend','click'])addEventListener(o,ac,true);
addEventListener('pointerdown',ac,true);
addEventListener('keydown',e=>{TUS[e.code]=1;if(!e.repeat){if(e.code==='ArrowLeft')TUS._sol=1;if(e.code==='ArrowRight')TUS._sag=1}if(G){G.dokundu=1;if(e.code.startsWith('Arrow')||e.code==='Space'&&kim!=='kod')e.preventDefault()}});addEventListener('keyup',e=>TUS[e.code]=0);addEventListener('blur',()=>{for(const k in TUS)TUS[k]=0;P.bas=false});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('resize',()=>{olc();kodYuk=$('kod').hidden?0:$('kod').offsetHeight;if(G&&G.k==='labirent'&&!G.bitti&&(G.C>G.S)!==(VW>VH)&&!G.yildiz)G=yeni(kim,G.b,YAS)});
/* döngü */
function sahne(c,o){const[w,h]=hazir(c),s=Math.min(w/250,h/345);at(w/2,h-14*s,0,1,()=>{el(0,2,85*s,10*s,'#0003');X.scale(s*(o.b||1),s*(2-(o.b||1)));robot(R,{t:zaman,...o})})}
function duvar(){const[w,h]=hazir(C);rr(0,0,w,h,0,'#12a5a0');for(let y=20;y<h;y+=34)for(let x=20;x<w;x+=34)ci(x,y,2.6,'#0f8f8c')}
function adim(dt){if(!G)return;G.t+=dt;sureler(G,dt);if(G.kz>0){P.bas=P.yeni=false;if((G.kz-=dt)<=0){G.kz=0;kazan(G)}}if(!G.bitti)K[G.k].adim(G,dt);P.yeni=false}
function ciz(dt){if(G){hazir(C);X.scale(OL,OL);if(G.sars>0)X.translate(Math.sin(G.t*70)*7*G.sars*3,0);K[G.k].ciz(G);parcalar(dt);for(let i=DALGA.length;i--;){const[x,y,z]=DALGA[i],u=(performance.now()-z)/280;if(u>=1)DALGA.splice(i,1);else{X.globalAlpha=1-u;arc(x,y,14+u*30,0,TAU,5,'#fff');X.globalAlpha=1}}if(!$('kutla').hidden)sahne($('kutlaRobot'),{sevinc:1,f:zaman*8})}
 else{duvar();if(ekran==='ev')sahne($('evRobot'),{kol:Math.sin(zaman*4)*.4});if(ekran==='atolye'){const a=zaman-takildi;sahne($('yapRobot'),a<.6?{b:1+Math.sin(a*18)*.08*(1-a/.6),sevinc:1}:{})}}}
function don(ms){if(sonT)kaliteAyar(ms-sonT);muzikCal();const dt=Math.min(.04,(ms-sonT)/1000||0);sonT=ms;zaman+=dt;adim(dt);ciz(dt);requestAnimationFrame(don)}
olc();goster('ev');kartlar();document.fonts?.ready.then(()=>{if(ekran==='ev')kartlar(1)});requestAnimationFrame(don);
