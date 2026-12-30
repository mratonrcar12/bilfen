'use strict';
// Çizim yardımcıları ve robot parçaları. Bütün çizimler bu oyun için yapıldı.
let X; const TAU=Math.PI*2;
const INK='#13343b';
function rr(x,y,w,h,r,f){X.beginPath();X.roundRect(x,y,w,h,r);X.fillStyle=f;X.fill()}
function ci(x,y,r,f){X.beginPath();X.arc(x,y,r,0,TAU);X.fillStyle=f;X.fill()}
function el(x,y,a,b,f,q=0){X.beginPath();X.ellipse(x,y,a,b,q,0,TAU);X.fillStyle=f;X.fill()}
function po(p,f){X.beginPath();for(let i=0;i<p.length;i+=2)X.lineTo(p[i],p[i+1]);X.closePath();X.fillStyle=f;X.fill()}
function ln(p,w,f){X.beginPath();for(let i=0;i<p.length;i+=2)X.lineTo(p[i],p[i+1]);X.lineWidth=w;X.strokeStyle=f;X.lineCap=X.lineJoin='round';X.stroke()}
function arc(x,y,r,a,b,w,f){X.beginPath();X.arc(x,y,r,a,b);X.lineWidth=w;X.strokeStyle=f;X.lineCap='round';X.stroke()}
function at(x,y,q,s,fn){X.save();X.translate(x,y);X.rotate(q);X.scale(s,s);fn();X.restore()}
function star(x,y,r,f='#ffd23f',q=0){const p=[];for(let i=0;i<10;i++){const a=q-Math.PI/2+i*Math.PI/5,k=i%2?r*.5:r;p.push(x+Math.cos(a)*k,y+Math.sin(a)*k)}X.lineJoin='round';po(p,f);ln([...p,p[0],p[1]],r*.22,f)}
function eye(x,y,r,b){ci(x,y,r,'#fff');if(b)ln([x-r*.6,y,x+r*.6,y],r*.25,INK);else{ci(x+r*.12,y+r*.05,r*.52,INK);ci(x+r*.3,y-r*.2,r*.18,'#fff')}}
function smile(x,y,r,w=5){arc(x,y,r,.25,Math.PI-.25,w,INK)}
const MIX=new Map();const mix=(h,k)=>{const an=h+k;let v=MIX.get(an);if(!v){if(MIX.size>4000)MIX.clear();MIX.set(an,v=mix0(h,k))}return v};
const mix0=(h,k)=>{const n=parseInt(h.slice(1),16),t=k<0?0:255,a=Math.abs(k);return'#'+[16,8,0].map(s=>{const v=n>>s&255;return Math.round(v+(t-v)*a).toString(16).padStart(2,'0')}).join('')};
const RENK=['#ff6b57','#3f8efc','#ffd23f','#7ac74f','#a56eff','#ff8fc7','#25c4c0','#8d9db0'];
// k: ana renk, d: gölge, l: ışık, b: göz kırpma
const BAS=[
 (k,d,l,b)=>{rr(-52,-84,104,84,42,k);rr(-52,-30,104,30,[0,0,40,40],d);rr(-40,-66,80,46,23,'#12363f');eye(-17,-44,14,b);eye(17,-44,14,b);el(-30,-74,14,5,l,-.5);ln([-14,-10,14,-10],5,l)},
 (k,d,l,b)=>{rr(-58,-88,116,88,16,k);rr(38,-88,20,88,[0,16,16,0],d);rr(-48,-78,82,68,12,'#dff6f2');eye(-24,-52,13,b);eye(10,-52,13,b);smile(-7,-38,18);ci(48,-66,6,l);ci(48,-46,6,l)},
 (k,d,l,b)=>{po([44,-44,84,-74,90,-62,56,-16],d);arc(-54,-40,24,Math.PI*.5,Math.PI*1.5,10,d);el(0,-40,56,42,k);el(0,-14,44,14,d);rr(-34,-84,68,12,6,d);eye(-20,-44,15,b);eye(20,-44,15,b);smile(0,-30,14)},
 (k,d,l,b)=>{ci(0,-58,46,'#fff3b0');ci(-14,-74,12,'#fffbe0');arc(0,-90,9,.2,Math.PI-.2,4,'#ffb020');eye(-17,-58,13,b);eye(17,-58,13,b);smile(0,-46,14);rr(-24,-18,48,18,5,k);ln([-22,-9,22,-9],4,d)},
 (k,d,l,b)=>{X.beginPath();X.arc(0,-36,54,Math.PI,0);X.lineTo(54,0);X.lineTo(-54,0);X.fillStyle=k;X.fill();rr(-54,-14,108,14,4,d);eye(0,-44,28,b);el(-34,-64,10,5,l,-.8)},
 (k,d,l,b)=>{po([-52,-54,-46,-104,-12,-76],k);po([52,-54,46,-104,12,-76],k);po([-44,-70,-41,-90,-26,-76],'#ffd9e4');po([44,-70,41,-90,26,-76],'#ffd9e4');rr(-54,-80,108,80,30,k);rr(-54,-22,108,22,[0,0,28,28],d);eye(-22,-48,14,b);eye(22,-48,14,b);po([-6,-32,6,-32,0,-25],INK);ln([-30,-22,-56,-26],3,INK);ln([30,-22,56,-26],3,INK);ln([-30,-17,-54,-14],3,INK);ln([30,-17,54,-14],3,INK)},
 (k,d,l,b)=>{rr(-72,-52,144,14,7,d);rr(-50,-80,100,80,[8,8,20,20],k);rr(28,-80,22,80,[0,8,20,0],d);rr(-56,-92,112,14,7,l);ci(0,-98,9,d);eye(-20,-48,14,b);eye(20,-48,14,b);smile(0,-32,16)},
 (k,d,l,b)=>{ci(0,-46,50,'#c9f1ff');X.save();X.beginPath();X.arc(0,-46,50,0,TAU);X.clip();rr(-60,-52,120,70,0,'#5cc8f2');X.restore();el(4,-40,24,15,'#ff8a3c');po([-16,-40,-36,-54,-36,-26],'#ff8a3c');eye(14,-44,8,b);ci(-20,-66,5,'#ffffffaa');ci(26,-64,4,'#ffffffaa');rr(-28,-8,56,10,5,k)}
];
const GOV=[
 (k,d,l)=>{rr(-56,-104,112,104,24,k);rr(-56,-26,112,26,[0,0,24,24],d);ci(0,-60,26,'#fff');arc(0,-60,17,Math.PI,TAU,6,'#7ac74f');ln([0,-60,10,-72],5,'#ff6b57')},
 (k,d,l)=>{rr(-54,-106,108,106,14,k);rr(-54,-106,108,24,[14,14,0,0],l);ci(-38,-94,6,'#ff6b57');ci(-22,-94,6,'#ffd23f');ci(0,-42,34,'#fff');ci(0,-42,26,'#5cc8f2');el(-6,-34,14,8,'#ffd23f',.5);el(8,-48,12,7,'#ff8fc7',-.6)},
 (k,d,l)=>{rr(-46,-104,92,104,8,k);rr(26,-104,20,104,[0,8,8,0],d);for(const y of[-88,-20])rr(-50,y,100,8,4,l);rr(-30,-70,52,40,8,'#fff');star(-4,-49,14,'#ff6b57')},
 (k,d,l)=>{X.beginPath();X.moveTo(-42,-104);X.quadraticCurveTo(-68,-52,-42,0);X.lineTo(42,0);X.quadraticCurveTo(68,-52,42,-104);X.fillStyle=k;X.fill();rr(-52,-88,104,12,4,d);rr(-52,-28,104,12,4,d);ci(0,-52,10,l)},
 (k,d,l)=>{ci(0,-52,56,k);ci(0,-52,44,'#fff');for(let i=0;i<12;i++){const a=i*TAU/12;ci(Math.cos(a)*36,-52+Math.sin(a)*36,i%3?2.5:5,d)}ln([0,-52,0,-78],6,INK);ln([0,-52,17,-44],6,'#ff6b57');ci(0,-52,5,INK)},
 (k,d,l)=>{el(0,-52,58,54,k);el(0,-16,42,16,d);at(0,-54,0,1,()=>{X.beginPath();X.moveTo(0,24);X.bezierCurveTo(-46,-6,-24,-36,0,-14);X.bezierCurveTo(24,-36,46,-6,0,24);X.fillStyle='#fff';X.fill()})},
 (k,d,l)=>{rr(-56,-98,112,92,14,k);el(0,-98,56,12,'#fff6dd');for(let x=-48;x<48;x+=32)ln([x,-84,x+16,-18,x+32,-84],5,'#ffd23f');rr(-58,-16,116,16,8,d)},
 (k,d,l)=>{rr(-60,-100,120,100,18,k);ci(-26,-40,24,d);ci(-26,-40,14,'#fff');rr(8,-88,42,24,6,'#dff6f2');ln([14,-76,44,-76],3,'#ff6b57');for(let i=0;i<3;i++)rr(10,-50+i*14,38,7,3,d);ci(-26,-40,5,INK)}
];
function yay(x1,y1,x2,y2,f,n=6,w=9){const p=[x1,y1],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1;for(let i=0;i<n;i++){const t=(i+.5)/n,s=i%2?w:-w;p.push(x1+dx*t-dy/L*s,y1+dy*t+dx/L*s)}p.push(x2,y2);ln(p,6,f)}
// kollar: omuz (0,0), aşağı doğru
const KOL=[
 (k,d)=>{yay(0,0,0,52,d);arc(0,68,15,-1.2,4.3,9,k)},
 (k,d)=>{ln([0,0,0,48],12,d);el(0,66,13,19,'#dbe4ea');el(0,68,8,13,'#b8c6cf')},
 (k,d)=>{ln([0,0,0,44],12,d);arc(0,66,17,Math.PI,TAU,12,'#e8412f');ln([-17,66,-17,80],12,'#e8412f');ln([17,66,17,80],12,'#e8412f');ln([-17,82,-17,86],12,'#eef3f5');ln([17,82,17,86],12,'#eef3f5')},
 (k,d)=>{for(let i=0;i<5;i++)ln([0,i*11,0,i*11+5],15,i%2?'#fff':k);rr(-16,52,32,28,13,'#fff');ln([-16,64,-22,56],9,'#fff')},
 (k,d)=>{ln([0,0,0,50],12,d);rr(-17,48,34,14,5,'#c98544');for(let i=-13;i<=13;i+=6.5)ln([i,62,i*1.2,82],5,k)},
 (k,d)=>{ln([0,0,0,50],13,'#aebcc6');arc(0,68,14,2.1,7.3,11,'#aebcc6')}
];
// bacaklar: kalça y=0, taban y=74 ; f = adım fazı
const BAC=[
 (k,d,f)=>{for(const s of[-1,1]){const u=Math.max(0,Math.sin(f)*s)*14;ln([s*24,0,s*24,48-u],15,d);rr(s*24-16,48-u,38,26,[12,14,6,6],k)}},
 (k,d,f)=>{for(const s of[-1,1]){const u=Math.max(0,Math.sin(f)*s)*16;yay(s*24,0,s*24,60-u,d,7,11);rr(s*24-20,60-u,40,14,7,k)}},
 (k,d,f)=>{rr(-60,28,120,46,23,INK);for(let i=-1;i<2;i++){ci(i*36,51,16,k);ln([i*36-9*Math.cos(f),51-9*Math.sin(f),i*36+9*Math.cos(f),51+9*Math.sin(f)],4,d)}rr(-34,0,68,30,6,d)},
 (k,d,f)=>{for(const s of[-1,1]){rr(s*26-17,0,34,46,[8,8,14,14],k);rr(s*26-13,42,26,8,3,d);const h=20+6*Math.sin(f*3+s);po([s*26-11,50,s*26+11,50,s*26,54+h],'#ffb020');po([s*26-5,50,s*26+5,50,s*26,50+h*.6],'#fff3b0')}},
 (k,d,f)=>{for(const s of[-1,1]){const u=Math.max(0,Math.sin(f)*s)*14;ln([s*20,0,s*20,64-u],9,'#ffa62b');ln([s*20,64-u,s*20+20,72-u],9,'#ffa62b');ln([s*20,64-u,s*20,72-u],9,'#ffa62b');ln([s*20,64-u,s*20-16,72-u],9,'#ffa62b')}rr(-36,-4,72,16,8,k)},
 (k,d,f)=>{for(const s of[-1,1]){const u=Math.sin(f)*s*8;ln([s*22,0,s*22+u,42],14,d);rr(s*22+u-18,38,42,22,[10,12,4,4],k);ci(s*22+u-8,66,8,INK);ci(s*22+u+14,66,8,INK);ci(s*22+u-8,66,3,'#fff');ci(s*22+u+14,66,3,'#fff')}}
];
const TEP=[
 (k,d,t)=>{ln([0,0,0,-30],6,d);ci(0,-36,10,k);ci(-3,-39,3,'#fff')},
 (k,d,t)=>{ln([0,0,0,-26],6,d);const w=38*Math.cos(t*14);el(w/2,-28,Math.abs(w/2)+2,6,k);el(-w/2,-28,Math.abs(w/2)+2,6,k);ci(0,-28,6,INK)},
 (k,d,t)=>{ln([0,0,0,-24],6,'#3f9b45');for(let i=0;i<6;i++){const a=i*TAU/6+t*.4;ci(Math.cos(a)*13,-38+Math.sin(a)*13,9,k)}ci(0,-38,8,'#ffd23f')},
 (k,d,t)=>{po([-24,2,24,2,0,-50],k);ln([-15,-12,15,-12],5,'#fff');ln([-8,-28,8,-28],5,'#fff');ci(0,-52,8,'#ffd23f')},
 (k,d,t)=>{po([-32,2,-38,-34,-17,-18,0,-42,17,-18,38,-34,32,2],'#ffd23f');ci(0,-6,6,k);ci(-19,-6,4,k);ci(19,-6,4,k)},
 (k,d,t)=>{ln([0,0,0,-44],5,d);X.beginPath();X.arc(0,-34,44,Math.PI,0);X.fillStyle=k;X.fill();X.beginPath();X.ellipse(0,-34,16,44,0,Math.PI,0);X.fillStyle='#fff';X.fill()}
];
const DEPO={bas:BAS,govde:GOV,kol:KOL,bacak:BAC,tepe:TEP,renk:RENK};
const TUR=['bas','govde','kol','bacak','tepe','renk'];
const ustY=[-88,-90,-86,-104,-90,-80,-104,-96];
// Taban (0,0). Yaklaşık boy 300 birim.
function robot(r,o={}){
 const t=o.t||0,f=o.f||0,k=RENK[r.renk],d=mix(k,-.28),l=mix(k,.45),k2=RENK[(r.renk+2)%8],d2=mix(k2,-.28);
 const m=o.eksik||0,b=(t%3.2)<.12,z=Math.sin(t*3)*2,kol=o.kol??Math.sin(t*3)*.12;
 if(m<3)at(0,-74,0,1,()=>BAC[r.bacak](k2,d2,f)); else at(0,-74,0,1,()=>ln([0,0,0,30],16,d2));
 for(const s of[-1,1]){if(s<0&&m>1)continue;X.save();X.translate(s*52,-150+z);X.scale(s,1);X.rotate(-(o.sevinc?2.4+Math.sin(t*12)*.25:.35+kol*s));KOL[r.kol](k2,d2);X.restore()}
 at(0,-72+z,0,1,()=>GOV[r.govde](k,d,l));
 rr(-14,-188+z,28,16,5,d2);
 at(0,-184+z*1.5,Math.sin(t*2)*.03,1,()=>{if(m<1)at(0,ustY[r.bas]+6,0,1,()=>TEP[r.tepe](k2,d2,t));BAS[r.bas](k,d,l,b)});
}
