/* ---------- áudio ---------- */
let AC,NB,MG;const au=()=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createDynamicsCompressor();MG.connect(AC.destination);NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){}return AC};
function tone(f,d,ty='square',v=.15,sl=0,dl=0,mus){const a=au();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t0=a.currentTime+dl;o.type=ty;o.frequency.setValueAtTime(f,t0);if(sl)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+sl),t0+d);g.gain.setValueAtTime(Math.max(.0002,v*(mus?save.mus:save.sfx)),t0);g.gain.exponentialRampToValueAtTime(.0002,t0+d);o.connect(g);g.connect(MG);o.start(t0);o.stop(t0+d)}
function nz(d,v=.1,fc=2000,ty='bandpass',dl=0,mus){const a=au();if(!a)return;const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain(),t0=a.currentTime+dl;s.buffer=NB;f.type=ty;f.frequency.value=fc;g.gain.setValueAtTime(Math.max(.0002,v*(mus?save.mus:save.sfx)),t0);g.gain.exponentialRampToValueAtTime(.0002,t0+d);s.connect(f);f.connect(g);g.connect(MG);s.start(t0,Math.random());s.stop(t0+d)}
const SFX={jump:()=>{tone(300,.16,'square',.1,320);nz(.08,.05,3000,'highpass')},dj:()=>{tone(480,.18,'square',.1,420);tone(720,.12,'triangle',.07,300,.04)},wj:()=>{tone(380,.14,'square',.1,260);nz(.1,.08,1500)},land:()=>{tone(90,.12,'triangle',.3,-40);nz(.1,.12,400,'lowpass')},step:()=>nz(.04,.06,900+Math.random()*500),slide:()=>nz(.35,.1,1200),
apple:()=>{tone(660,.1,'square',.14);tone(880,.12,'square',.14,0,.08);tone(1320,.22,'square',.12,0,.16)},hurt:()=>{tone(220,.5,'sawtooth',.2,-170);nz(.25,.15,600)},stomp:()=>{tone(160,.14,'square',.2,160);nz(.08,.1,800)},en:()=>tone(110,.2,'sawtooth',.08,60),
spin:()=>{nz(.32,.14,1800,'bandpass');tone(240,.3,'sawtooth',.07,420);tone(520,.22,'triangle',.06,-300,.05)},win:()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,.25,'square',.14,0,i*.12)),ui:()=>tone(520,.07,'square',.08),pu:()=>[392,523,659,784,1047].forEach((f,i)=>tone(f,.12,'square',.1,0,i*.05)),sh:()=>{nz(.3,.2,2500,'highpass');tone(800,.25,'sawtooth',.1,-600)},boom:()=>{nz(.8,.55,450,'lowpass');nz(.3,.4,2400,'bandpass');tone(120,.6,'sine',.55,-90);tone(70,.8,'sawtooth',.18,-40);nz(.5,.2,5000,'highpass',.03)},hit:()=>{tone(260,.2,'square',.16,-200);nz(.14,.2,1500);tone(900,.25,'triangle',.08,-700,.02)},port:()=>[523,784,1047,1568].forEach((f,i)=>tone(f,.3,'triangle',.14,0,i*.08))};
Object.assign(SFX,{coin:()=>{tone(988,.07,'square',.1);tone(1319,.16,'square',.1,0,.06)},dash:()=>{nz(.28,.3,1600,'bandpass');tone(200,.25,'sawtooth',.1,800);tone(900,.1,'square',.05,-400,.05)},pop:()=>{tone(500,.12,'triangle',.12,500);nz(.06,.08,3000,'highpass')},warn:()=>{tone(330,.7,'sawtooth',.07,260);tone(660,.15,'square',.05,0,.5)},spike:()=>{nz(.22,.3,3500,'highpass');tone(600,.22,'square',.1,-450);tone(90,.2,'sine',.25,-40)}});
/* música: 3 temas — dia (rápido e animado), tarde (praiana), noite (cantiga de ninar) */
const ROOT=[0,7,9,5],CHD=[[0,4,7],[-1,2,7],[0,4,9],[0,5,9]],N=null,
MA=[[12,N,16,N,19,N,16,12,N,16,19,N,24,N,19,N],[19,N,23,N,26,N,23,19,N,23,19,N,14,N,19,N],[21,N,24,N,28,N,24,21,N,24,28,N,24,N,21,N],[17,N,21,N,24,N,21,17,19,N,17,N,16,N,12,N]],
MB=[[16,N,16,19,N,16,N,12,16,N,19,N,24,24,N,N],[23,N,23,26,N,23,N,19,23,N,26,N,31,31,N,N],[24,N,24,28,N,24,N,21,24,N,28,N,33,N,28,N],[24,N,21,N,17,N,21,24,28,N,24,N,17,N,N,N]],
MBE=[[N,16,N,19,N,21,19,N,16,N,12,N,16,N,N,N],[N,17,N,21,N,24,21,N,19,N,17,N,21,N,N,N],[N,19,N,24,N,26,24,N,21,N,19,N,16,N,19,N],[N,19,N,23,N,26,23,N,19,N,14,N,19,N,N,N],[N,16,N,19,N,24,N,19,21,N,19,N,16,N,12,N],[N,17,N,21,N,24,N,26,24,N,21,N,17,N,N,N],[N,19,N,23,N,26,N,28,26,N,23,N,19,N,14,N],[24,N,N,19,N,N,16,N,N,12,N,N,N,N,N,N]],
BER=[0,5,0,7,0,5,7,0],BEC=[[0,4,7],[5,9,12],[0,4,7],[7,11,14],[0,4,7],[5,9,12],[7,11,14],[0,4,9]],
ML=[[9,N,N,N,12,N,14,N,12,N,N,N],[14,N,N,N,17,N,N,N,14,N,12,N],[10,N,N,N,14,N,17,N,14,N,N,N],[12,N,N,N,16,N,N,N,12,N,N,N],[9,N,N,N,12,N,14,N,17,N,N,N],[14,N,12,N,10,N,9,N,N,N,N,N],[12,N,N,N,10,N,N,N,7,N,9,N],[5,N,N,N,9,N,N,N,5,N,N,N]],
LR=[5,2,10,0,5,2,0,5],LC=[[5,9,12],[2,5,9],[10,14,17],[0,4,7],[5,9,12],[2,5,9],[0,4,7,10],[5,9,12]];
let nx=0,stp=0,TH=0,SD=60/152/4;const F=n=>261.63*2**(n/12),THS=[{bpm:152,n:16},{bpm:106,n:16},{bpm:72,n:12},{bpm:58,n:12},{bpm:128,n:16},{bpm:92,n:16},{bpm:60,n:16},{bpm:112,n:16},{bpm:84,n:16},{bpm:58,n:16},{bpm:124,n:16},{bpm:90,n:16},{bpm:66,n:16},{bpm:172,n:16},{bpm:176,n:16},{bpm:152,n:16}];let RM=0;
function thIdx(lv,bio,race){if(TM)return 14;if(race)return 13;const t=(((lv-1)%3)+3)%3;return bio&&bio!=5?4+((bio==4?3:bio)-1)*3+t:t}
const LM=[[12,null,15,12,null,19,null,15,17,null,15,null,12,null,10,null],[12,null,15,null,19,null,22,null,20,19,null,15,null,19,null,null],[15,null,12,null,8,null,12,null,15,null,20,null,19,null,15,null],[17,null,14,null,10,null,14,null,17,null,22,null,17,null,14,null],[19,null,15,null,12,null,15,19,22,null,19,null,24,null,22,null],[12,null,15,null,19,null,24,null,22,null,19,null,15,null,19,null],[13,null,17,null,20,null,25,null,24,null,20,null,17,null,13,null],[19,null,23,null,26,null,23,null,20,null,23,null,26,null,31,31]];
function musM(s,bar,dl){const b=bar&7,B=!!(TM&&TT&&(TT.boss||(KB&&KB.on))),R=[0,0,8,10,0,0,1,7][b],ro=-20+R,P=(n,d,ty,v,sl)=>tone(F(n),d,ty,v,sl||0,dl,1),Z=(d,v,fc,ty)=>nz(d,v,fc,ty,dl,1);
 const gal=b&1||b>=4;
 if(s%2==0||(gal&&s%4==3)||(B&&s%4==1)){tone(125,.09,'sine',s%4==0?.34:.26,-95,dl,1);Z(.03,.1,3500,'highpass')}
 if(s==4||s==12){Z(.18,.22,1900,'bandpass');tone(200,.1,'triangle',.16,-90,dl,1)}
 if((b==3||b==7)&&s>=12&&s%2){Z(.09,.14,2300,'bandpass');tone(170,.08,'triangle',.1,-60,dl,1)}
 if(s==0&&(b==0||b==4||B)){Z(.9,.11,7000,'highpass')}
 if(s%2==0)Z(.035,.045,9500,'highpass');
 if(s==10&&b%2==1)Z(.12,.06,6500,'highpass');
 const fill=(b==3||b==7)&&s>=12&&s%4!=0;
 if(!fill&&[0,2,3].includes(s%4)){const ac=s%8==0,v=ac?.062:.045,d=SD*(ac?1.5:.8);P(ro,d,'sawtooth',v);P(ro+7,d,'sawtooth',v*.8);P(ro+12,d,'square',v*.5);P(ro+19,d,'sawtooth',v*.3)}
 if(s%2==0)P(ro-12+12,SD*1.6,'triangle',.16);
 const m=LM[b][s];if(m!=null){P(4+m,SD*(B?1.2:1.7),'sawtooth',.05);P(4+m+12,SD*1.4,'square',.018);if(B||b>=4)P(4+m+7,SD*1.3,'sawtooth',.026)}
 if(s==0&&b%2==0)P(ro+24,SD*6,'sawtooth',.016)}

function setTheme(i){i=i>=0&&i<=15?i:((i%3)+3)%3;if(i==TH&&stp>0)return;TH=i;stp=0;nx=0;SD=60/THS[i].bpm/4}
function mus0(s,bar,dl){const b4=bar&3,sec=(stp>>7)&1,m=((bar>>2)?MB:MA)[b4][s],ch=CHD[b4];
if(m!=null){tone(F(m),SD*1.8,'square',.04,0,dl,1);if(sec)tone(F(m-12),SD*1.8,'triangle',.06,0,dl,1)}
if([0,3,6,8,11,14].includes(s))tone(F(ROOT[b4]-24)*(s==6||s==14?2:1),SD*2,'triangle',.17,0,dl,1);
if(s%4==2)ch.forEach(n=>tone(F(n),SD*1.5,'square',.016,0,dl,1));
if(sec||bar>3)tone(F(ch[s%3]+12)*(s%6<3?1:2),SD*.9,'triangle',.03,0,dl,1);
if([0,4,8,10,12].includes(s))tone(150,.12,'sine',.38,-110,dl,1);
if(s==4||s==12||(b4==3&&s>=12))nz(.12,.12,1800,'bandpass',dl,1);
if(s%2==0)nz(s==14?.12:.03,.05,8000,'highpass',dl,1);if(s==0&&bar%4==0)tone(F(24),SD*.6,'triangle',.03,0,dl,1)}
function mus1(s,bar,dl){const m=MBE[bar][s],r=BER[bar],ch=BEC[bar];
if(m!=null){tone(F(m),SD*3.2,'triangle',.085,0,dl,1);tone(F(m+12),SD*1.2,'sine',.045,0,dl,1);tone(F(m-12),SD*.6,'sine',.03,0,dl,1)}
if([0,6,8,14].includes(s))tone(F(r-24+(s==6||s==14?7:0)),SD*2.6,'sine',.24,0,dl,1);
if(s==2||s==6||s==10||s==14)ch.forEach((n,i)=>tone(F(n),SD*1.1,'triangle',.022,0,dl+i*.012,1));
if(s%2==0)nz(.05,.045,7000,'highpass',dl+(s%4==2?SD*.22:0),1);
if(s==0||s==8)tone(110,.13,'sine',.3,-70,dl,1);if(s==3||s==10||s==14)tone(320,.08,'sine',.16,-130,dl,1);
if(s==0&&bar%2==0)nz(.95,.05,500,'lowpass',dl,1)}
function mus2(s,bar,dl){const m=ML[bar][s],r=LR[bar]-12,ch=LC[bar];
if(m!=null){tone(F(m+12),SD*5,'sine',.11,0,dl,1);tone(F(m+24),SD*2.2,'sine',.035,0,dl,1)}
if(s==0){tone(F(r),SD*10,'sine',.17,0,dl,1);ch.forEach(n=>tone(F(n),SD*11,'triangle',.016,0,dl,1))}if(s==6)tone(F(r+7),SD*5,'sine',.07,0,dl,1);
if(bar==7&&s>=6&&s%2==0)tone(F(24+[0,4,7,12][(s-6)/2|0]),SD*3,'sine',.04,0,dl,1)}
const ORD=[0,1,0,3,2,1,0,3],BK=[0,2,2,-3],
BMEL=[[[7,N,12,N,11,9,7,N,9,N,5,N,7,N,N,N],[7,N,12,N,11,9,7,N,9,N,14,N,12,N,N,N],[16,N,16,14,12,N,14,N,11,N,9,7,9,N,N,N],[12,N,9,N,5,N,9,N,7,N,N,N,0,N,N,N]],
 [[0,N,4,N,7,N,11,N,9,N,6,N,7,N,N,N],[2,N,6,N,9,N,14,N,11,N,9,N,6,N,4,N],[4,N,7,N,11,N,16,N,14,N,11,N,9,N,N,N],[7,N,6,N,4,N,2,N,0,N,N,N,N,N,N,N]],
 [[7,N,8,7,N,5,N,4,N,5,N,N,1,N,0,N],[0,N,1,N,4,N,5,N,4,N,1,N,0,N,N,N],[10,N,8,N,7,N,5,8,7,N,4,N,5,N,N,N],[7,8,7,N,5,N,4,N,1,N,0,N,0,N,N,N]],
 [[12,N,15,12,N,17,N,15,12,N,10,N,12,N,N,N],[10,N,12,10,N,7,N,10,12,N,15,N,12,N,N,N],[17,N,15,17,N,19,N,17,15,N,12,N,15,N,10,N],[12,N,N,12,15,N,19,N,24,N,22,N,19,N,N,N]]],
BCH=[[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],[[0,4,7,11],[2,6,9,13],[4,7,11],[0,4,7]],[[0,7],[1,8],[0,4,7],[0,7]],[[0,3,7],[-4,0,3],[-2,2,5],[7,11,14]]];
function musB(k,v,s,bar,dl){const o=ORD[bar],m=BMEL[k][o][s],ch=BCH[k][o],K=BK[k],ro=K+ch[0]-24,P=(n,d,ty,vol,sl)=>tone(F(n),d,ty,vol,sl||0,dl,1);
 if(k==0){
  if(v==0){if(m!=null){P(K+m+12,SD*1.6,'sine',.07);P(K+m+24,SD*.8,'sine',.035);P(K+m,SD*1.2,'triangle',.03)}if(s%2==0)nz(.05,.04,9000,'highpass',dl,1);if(s==0||s==8)P(ro,SD*3,'triangle',.16);if(s==4||s==12)P(ro+7,SD*2,'triangle',.1);if(s==0||s==8)tone(120,.1,'sine',.25,-80,dl,1);if(s%4==2)ch.forEach(n=>P(K+n,SD*1.4,'triangle',.016))}
  else if(v==1){if(m!=null){P(K+m+12,SD*2.4,'triangle',.08);P(K+m+24,SD*1.2,'sine',.03)}if(s%2==0)P(K+ch[(s>>1)%ch.length]+12,SD*1.6,'sine',.032);if(s==0)P(ro,SD*7,'sine',.2);if(s==8)P(ro+7,SD*5,'sine',.12);if(s%4==0)nz(.08,.03,8000,'highpass',dl,1)}
  else{if(m!=null&&s%2==0){P(K+m+24,SD*5,'sine',.08);P(K+m+12,SD*3,'triangle',.02)}if(s==0){ch.forEach(n=>P(K+n,SD*14,'sine',.03));P(ro,SD*14,'sine',.14)}}}
 else if(k==1){
  if(v==0){if(m!=null){P(K+m+12,SD*2.2,'triangle',.07);P(K+m+24,SD,'sine',.03)}P(K+ch[(s>>1)%ch.length]+12*(1+((s>>3)&1)),SD*1.2,'sine',.028);if(s==0||s==8)P(ro,SD*3,'sine',.2);if(s==5||s==13)tone(260+((bar*37)%200),.14,'sine',.1,520,dl,1);if(s==15&&(bar&1))tone(1400,.5,'sine',.025,600,dl,1)}
  else if(v==1){if(m!=null){P(K+m+12,SD*3,'triangle',.07);P(K+m,SD*2,'sine',.05)}if(s==0)ch.forEach(n=>P(K+n,SD*15,'triangle',.02));if(s%4==0)P(ro+(s&8?7:0),SD*3.5,'sine',.16);if(s==10)tone(300,.14,'sine',.09,500,dl,1)}
  else{if(m!=null&&s%4==0)P(K+m+24,SD*6,'sine',.07);if(s==0){P(ro,SD*16,'sine',.17);P(ro+7,SD*16,'sine',.06)}if(Math.random()<.14)tone(1800+Math.random()*1400,.3,'sine',.02,300,dl,1);if(s==8)tone(220,.2,'sine',.08,360,dl,1)}}
 else if(k==2){
  if(v==0){if(m!=null){P(K+m+12,SD*1.3,'triangle',.07);P(K+m+12,SD*.8,'square',.018);if(s%4==0)P(K+m+13,SD*.3,'triangle',.03)}if(s==0)P(K-24,SD*16,'triangle',.12);if(s==0||s==6||s==10)tone(130,.14,'sine',.34,-90,dl,1);if(s==4||s==8||s==12||s==14)nz(.04,.11,3200,'bandpass',dl,1);if(s==2)nz(.03,.05,6000,'highpass',dl,1)}
  else if(v==1){if(m!=null){P(K+m+12,SD*3.2,'sine',.1);P(K+m+24,SD*1.4,'sine',.02)}if(s==0)P(K-24,SD*16,'triangle',.12);if(s==0||s==8)tone(110,.2,'sine',.3,-70,dl,1);if(s%2==0)nz(.05,.03,7000,'highpass',dl,1);if(s==12)nz(.05,.08,2600,'bandpass',dl,1)}
  else{if(m!=null&&s%2==0)P(K+m+12,SD*5,'sine',.09);if(s==0)P(K-24,SD*16,'sine',.14);if(s==0&&(bar&1)==0)tone(3000,.7,'sine',.014,0,dl,1);if(s==8)tone(100,.3,'sine',.2,-60,dl,1)}}
 else{
  if(m!=null){P(K+m+12,SD*1.2,'square',.04);if(bar>3)P(K+m+24,SD*.6,'square',.016)}if(s%4==0)tone(120,.1,'sine',.4,-90,dl,1);if(s==4||s==12)nz(.12,.14,1800,'bandpass',dl,1);nz(.02,.04,8000,'highpass',dl,1);
  P(ro+(s%4==2?12:0),SD*.9,'sawtooth',.075);if(s%2==1)P(K+ch[(s>>1)%ch.length]+12,SD*.6,'square',.016);if(s==0&&bar%4==0)P(K+24,SD*1.5,'triangle',.03)}}
const SR3=[-3,-7,-10,-8,-3,-7,-10,-3],SC3=[[0,3,7],[0,4,7],[0,3,7],[0,4,8],[0,3,7],[0,4,7],[0,3,7],[0,3,7]],
SM=[[21,N,N,N,N,N,19,N,N,N,16,N],[17,N,N,N,N,N,16,N,14,N,N,N],[14,N,N,N,17,N,N,N,16,N,14,N],[12,N,N,N,11,N,N,N,N,N,N,N],[21,N,N,N,N,N,24,N,23,N,21,N],[24,N,N,N,21,N,N,N,17,N,N,N],[17,N,N,N,16,N,14,N,12,N,N,N],[11,N,N,N,12,N,N,N,9,N,N,N]];
function mus3(s,bar,dl){const m=SM[bar][s],r=SR3[bar]-12,ch=SC3[bar];
if(m!=null){tone(F(m-12),SD*5,'triangle',.12,0,dl,1);tone(F(m),SD*2.5,'sine',.03,0,dl,1);tone(F(m-24),SD*5,'sine',.04,0,dl,1)}
if(s==0){tone(F(r),SD*11,'sine',.2,0,dl,1);ch.forEach(n=>tone(F(SR3[bar]+n),SD*11,'triangle',.022,0,dl,1))}if(s==6)tone(F(r+7),SD*5,'sine',.08,0,dl,1)}
var WMU=0,MSF=1;setInterval(()=>{const a=AC;if(!a||a.state!='running'||save.mus<=0||WMU>a.currentTime){nx=0;return}if(!nx||nx<a.currentTime)nx=a.currentTime+.05;const th=THS[TH];if(!(typeof RIV!='undefined'&&RIV.on&&!RIV.fin&&mode=='play'&&L&&L.sec))MSF=1;SD=60/th.bpm/4/MSF;
while(nx<a.currentTime+.25){const dl=nx-a.currentTime,s=stp%th.n,bar=((stp/th.n)|0)&7;if(TH==15)musCave(s,bar,dl);else if(TH==14)musM(s,bar,dl);else if(TH<4)[mus0,mus1,mus2,mus3][TH](s,bar,dl);else musB(((TH-4)/3)|0,(TH-4)%3,s,bar,dl);nx+=SD;stp++}},100);
Object.assign(SFX,{dead:()=>{tone(740,.12,'square',.12);tone(880,.1,'square',.1,0,.1);tone(660,.9,'square',.12,-560,.2);nz(.15,.1,900,'lowpass')},over:()=>[392,330,277,208].forEach((f,i)=>tone(f,.9,'triangle',.18,-20,i*.55)),combo:()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>tone(f,.25,'square',.12,0,i*.08));[1047,1319,1568,2093].forEach((f,i)=>tone(f,.5,'triangle',.1,0,.5+i*.07))},tick:(k=0)=>tone(700+k*45,.05,'square',.07)});
let resShown=0,rDone=0,goOn=0,goRaf=0,goT0=0,rTm=[];
function deadUpd(dt){const d=pl.dd;if(!d)return;d.t+=dt;pl.face=lerpA(pl.face,cy,Math.min(1,12*dt));pl.vx=pl.vz=pl.vy=0;
 if(d.fell){d.vy-=32*dt;pl.y+=d.vy*dt}else if(d.t>.45){if(!d.go){d.go=1;d.vy=13;SFX.dead();burst(pl.x,pl.y+.5,pl.z,0xffffff,10,4)}d.vy-=32*dt;pl.y+=d.vy*dt}}
function star(g,x,y,r,rot){g.beginPath();for(let i=0;i<10;i++){const a=rot+i*Math.PI/5-Math.PI/2,rr=i&1?r*.45:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.closePath();g.fill()}
function drawFaint(g,t){const a=Math.min(1,t/1.4),sk=SK[save.skin]||SK[0],bb=sk.b[0],ss=sk.s[0],kk=sk.k[0],br=Math.sin(t*1.4)*2.5;
g.clearRect(0,0,960,540);g.fillStyle='#000';g.fillRect(0,0,960,540);g.globalAlpha=a;
const sp=g.createLinearGradient(0,0,0,430);sp.addColorStop(0,'rgba(170,190,225,0)');sp.addColorStop(1,'rgba(170,190,225,.2)');g.fillStyle=sp;g.beginPath();g.moveTo(410,0);g.lineTo(550,0);g.lineTo(860,440);g.lineTo(100,440);g.closePath();g.fill();
const fl=g.createRadialGradient(480,430,10,480,430,380);fl.addColorStop(0,'rgba(150,165,200,.3)');fl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=fl;g.beginPath();g.ellipse(480,430,380,70,0,0,7);g.fill();
g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.ellipse(480,432,250,30,0,0,7);g.fill();
g.save();g.translate(480,410);
g.fillStyle=kk;g.beginPath();g.ellipse(-210,-14,36,17,.35,0,7);g.fill();g.fillStyle=bb;g.beginPath();g.ellipse(-228,-22,18,10,.35,0,7);g.fill();
g.fillStyle=ss;g.beginPath();g.ellipse(0,-40,190,86,0,0,7);g.fill();g.save();g.beginPath();g.ellipse(0,-40,190,86,0,0,7);g.clip();g.fillStyle=kk;for(let i=-3;i<=3;i++){g.beginPath();g.ellipse(i*54,-30,13,100,i*.12,0,7);g.fill()}g.restore();
g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.ellipse(-30,-86,130,18,-.05,0,7);g.fill();
g.fillStyle='#e9dcb4';g.beginPath();g.ellipse(0,-66+br*.2,152,52+br,0,0,7);g.fill();g.fillStyle='rgba(120,90,40,.16)';g.beginPath();g.ellipse(0,-58,110,22,0,0,7);g.fill();
for(const[x,an,ph]of[[-98,-.34,0],[-34,-.12,1],[36,.12,2],[100,.34,3]]){const sw=Math.sin(t*1.1+ph)*.04;g.save();g.translate(x,-92);g.rotate(an+sw);g.fillStyle=bb;g.beginPath();g.roundRect(-15,-88,30,96,14);g.fill();g.fillStyle=kk;g.beginPath();g.roundRect(-18,-100,36,26,12);g.fill();g.fillStyle='#161616';for(const c of[-9,0,9]){g.beginPath();g.arc(c,-102,3.2,0,7);g.fill()}g.restore()}
g.save();g.translate(236,-34);g.rotate(.12);
g.fillStyle=bb;g.beginPath();g.ellipse(0,0,74,60,0,0,7);g.fill();g.fillStyle=ss;g.beginPath();g.ellipse(-8,-44,64,24,0,0,7);g.fill();
g.fillStyle=bb;for(const s of[-1,1]){g.beginPath();g.ellipse(s*56,-52,20,26,s*.4,0,7);g.fill();g.fillStyle='#e89a8a';g.beginPath();g.ellipse(s*56,-50,10,14,s*.4,0,7);g.fill();g.fillStyle=bb}
g.fillStyle='#e9dcb4';g.beginPath();g.ellipse(0,22,44,32,0,0,7);g.fill();g.fillStyle='#161616';g.beginPath();g.ellipse(0,8,13,9,0,0,7);g.fill();
g.fillStyle='#e87a8a';g.beginPath();g.roundRect(-9,34,18,30+Math.sin(t*1.4)*2,9);g.fill();g.strokeStyle='#161616';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(-14,38);g.lineTo(14,38);g.stroke();
g.strokeStyle='#161616';g.lineWidth=6;for(const s of[-1,1]){const ex=s*30,ey=-14;g.beginPath();g.moveTo(ex-10,ey-10);g.lineTo(ex+10,ey+10);g.moveTo(ex+10,ey-10);g.lineTo(ex-10,ey+10);g.stroke()}
g.fillStyle='#e89a8a';g.globalAlpha=a*.5;for(const s of[-1,1]){g.beginPath();g.ellipse(s*50,12,10,6,0,0,7);g.fill()}g.globalAlpha=a;
g.restore();g.restore();
g.fillStyle='#ffe66b';for(let i=0;i<4;i++){const an=t*2.2+i*Math.PI/2;star(g,716+Math.cos(an)*92,288+Math.sin(an)*20+Math.sin(t*3+i)*4,9+i%2*3,t*2+i)}
g.globalAlpha=1}
function gameOver(){goOn=1;if(RM&&!SEC.cat){save.rmax=Math.max(save.rmax|0,save.rlvl);save.rlvl=1}save.shoes=0;save.chal=0;save.lgd=0;CHL.on=0;SHPEND=0;store();RUNHOLE=0;HOLEQ=0;RUNLV=0;vfRun();pl.pa=null;if(TM&&!TT.solo&&TT.w>(save.tbest||0)){save.tbest=TT.w;store()}$('go').querySelector('.gs').textContent=(TM?(TT.solo?'O chefão foi forte demais!':'Você caiu na rodada '+TT.w+'!'):'')||(RM&&RS.why)||({fall:'Essa queda foi grande demais!',mon:'Seu casco não te salvou da surra!',trap:'Você nem viu chegando!'}[pl.dd&&pl.dd.k]||'O Tonny Tatu desmaiou...');const g=$('go');g.classList.remove('hide','on');void g.offsetWidth;g.classList.add('on');$('hud').classList.add('hide');setTheme(3);SFX.over();goBuild();const f=$('gof');f.style.transition='opacity 1s';f.style.opacity=1;GO.on=0;clearTimeout(GO.to);GO.to=setTimeout(()=>{if(!goOn)return;GO.on=1;GO.t=0;goReset();f.style.transition='opacity 1.3s';f.style.opacity=0},1000);document.exitPointerLock&&document.exitPointerLock()}
function goClose(){clearTimeout(GO.to);GO.on=0;$('go').style.background='';{const f=$('gof');f.style.transition='none';f.style.opacity=0}$('go').classList.add('hide');$('go').classList.remove('on');goOn=0}
function goRetry(){goClose();lives=3;$('hud').classList.remove('hide');SFX.ui();startLevel(L.lv,seed);lock()}
function goLobby(){goClose();lives=3;SFX.ui();toLobby()}
function confetti(){const c=$('rcf'),g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const P=[];for(let i=0;i<150;i++)P.push({x:innerWidth/2+(Math.random()-.5)*200,y:innerHeight*.4,vx:(Math.random()-.5)*16,vy:-Math.random()*16-4,r:Math.random()*6,s:5+Math.random()*7,c:['#ffd23f','#ff5a4a','#66ff77','#6ec6ff','#f09ac8'][i%5]});let t=0;const lp=()=>{t+=1/60;g.clearRect(0,0,c.width,c.height);for(const p of P){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.r+=.2;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);g.restore()}if(t<4)requestAnimationFrame(lp);else g.clearRect(0,0,c.width,c.height)};lp()}
function showRes(){if(!RM&&!TM&&!inTut)RUNLV++;const co=[...gotC].filter(k=>k.startsWith(L.seed+':')).length,tc=(L.co||[]).length,en=Gs.en.filter(e=>e.t!=5&&e.t!=6),ek=en.filter(e=>!e.alive).length,ea=en.length,ap=apples,at=Gs.ap.length,perfect=(tc>0||ea>0)&&co>=tc&&ek>=ea;
 $('rlv').textContent=L.lv;$('res').querySelector('h2').firstChild.textContent=RM?'CORRE, TATU! · FASE ':'FASE ';$('r_apl').textContent=RM?'Tempo':'Maçãs';$('icRA').style.display=RM?'none':'';$('rcombo').classList.add('hide');$('rtag').classList.add('hide');$('rtag').innerHTML='';$('rbt').classList.add('hide');for(const k of['ap','co','en']){const r=$('r_'+k);r.textContent='';r.parentNode.classList.remove('on','full')}$('res').classList.remove('hide');rDone=0;rTm.forEach(clearTimeout);rTm=[];
 const rows=[['ap',ap,at],['co',co,tc],['en',ek,ea]];let dl=500;
 rows.forEach(([k,v,t],i)=>{const row=$('r_'+k).parentNode;if(RM&&k=='ap'){rTm.push(setTimeout(()=>{row.classList.add('on');$('r_ap').textContent=fmtT(RS.fin)+' / '+fmtT(RS.t0||180);SFX.pop();if(RS.fin<120)row.classList.add('full')},dl));dl+=900;return}rTm.push(setTimeout(()=>{row.classList.add('on');let n=0;const tk=setInterval(()=>{if(n<v){n++;SFX.tick(n)}$('r_'+k).textContent=n+'/'+t;if(n>=v){clearInterval(tk);if(v>=t&&t>0){row.classList.add('full');SFX.pop()}}},v>12?35:80);rTm.push(tk)},dl));dl+=700+Math.min(v,14)*80});
 rTm.push(setTimeout(()=>{rDone=1;if(!perfect||SEC.res){const tg=[];if(SEC.res=='w')tg.push(['pa','🏆 Venceu o Liggy Ligeiro!'],['ri','🛡 Armadura de ferro + 👟 +25% de velocidade!']);else if(SEC.res=='l')tg.push(['hu','💪 O Liggy Ligeiro venceu: treine as pernas!']);if(ea>0&&ek==0)tg.push(['pa','🕊 Pacifista!']);if(tc>0&&co==0)tg.push(['hu','🌱 Humilde!']);if(tc>0&&co>=tc&&ek<ea)tg.push(['ri','💰 Ricasso!']);if(ea>0&&ek>=ea&&co<tc)tg.push(['ex','💀 Exterminador!']);if(!RM&&!TM&&RUNLV>=5&&ea>0&&ek>=ea&&!RUNHOLE&&!HOLEQ){RUNHOLE=1;HOLEQ=1;tg.push(['ex','🐇 Uma toca misteriosa vai aparecer!'])}if(tg.length){const bx=$('rtag');bx.innerHTML=tg.map(([c,t])=>'<b class="'+c+'">'+t+'</b>').join('');bx.classList.remove('hide');SFX.pop()}}if(perfect&&!RM&&!TM&&RUNLV>=5&&ea>0&&!RUNHOLE&&!HOLEQ){RUNHOLE=1;HOLEQ=1;toast('🐇 Uma toca misteriosa vai aparecer na próxima fase!',1)}if(perfect){$('rcombo').classList.remove('hide');SFX.combo();confetti();save.coins+=10;store();hud()}rTm.push(setTimeout(()=>$('rbt').classList.remove('hide'),perfect?900:100))},dl+200))}
function resSkip(){}
const EX={on:0,t:0,b:0,st:0,nl:1,nf:0};
function resNext(){if(!rDone||EX.on)return;rTm.forEach(clearTimeout);$('res').classList.add('hide');SFX.ui();exitStart()}
function exitStart(){const pg=Gs.pg.g.position;Object.assign(EX,{on:1,t:0,b:0,st:0,nl:L.lv+1,px:pg.x,py:pg.y,pz:pg.z,x0:pl.x,y0:pl.y,z0:pl.z,s:1,rx:0});SFX.port&&SFX.port()}
function exitUpd(dt){EX.t+=dt;const t=EX.t,pg=Gs.pg,gl=Math.min(1,t/.5),ps=1+gl*.3+(t>1.05&&t<1.45?Math.sin((t-1.05)/.4*Math.PI)*.35:0);pg.g.scale.setScalar(ps);pg.disc.material.opacity=.6+.35*gl;pg.ring.material.color.set(t>1.05?0xffffff:0x66ff77);
 if(t<1.5&&Math.random()<.5)burst(EX.px+(Math.random()-.5)*1.6,EX.py+(Math.random()-.5)*1.6,EX.pz+(Math.random()-.5)*.4,[0x66ff77,0xffffff,0xffe66b][(Math.random()*3)|0],1,2.5);
 if(t>=.3&&t<1.1){if(!EX.b){EX.b=1;sqk(-.3);burst(pl.x,pl.y+.2,pl.z,0xffffff,8,3.5);shock(pl.x,pl.y+.15,pl.z,.8);SFX.dj&&SFX.dj()}const u=(t-.3)/.8,e=u*u*(3-2*u);pl.x=EX.x0+(EX.px-EX.x0)*e;pl.z=EX.z0+(EX.pz-EX.z0)*e;pl.y=EX.y0+(EX.py-.35-EX.y0)*e+Math.sin(u*Math.PI)*1.3;EX.s=1;EX.rx=-u*Math.PI*4}
 else if(t>=1.1&&t<1.45){EX.s=Math.max(0,1-(t-1.1)/.25);if(!EX.st){EX.st=1;SFX.win&&SFX.win();flash(1);for(const c of[0xffffff,0xffe66b,0x66ff77,0x6ec6ff])burst(EX.px,EX.py,EX.pz,c,20,9);shock(EX.px,EX.py,EX.pz,1.6);shock(EX.px,EX.py,EX.pz,2.6);shk=Math.max(shk,.3)}pl.x=EX.px;pl.y=EX.py-.35;pl.z=EX.pz}
 else if(t>=1.45){EX.b=0;tatu.g.visible=false}
 if(t>=1.5&&!EX.f1){EX.f1=1;const f=$('gof');f.style.transition='opacity .55s';f.style.opacity=1}
 if(t>=2.15){EX.on=0;EX.f1=0;EX.b=0;EX.nf=1;startLevel(EX.nl);EX.nf=0;const f=$('gof');f.style.transition='opacity 1s';f.style.opacity=0}}