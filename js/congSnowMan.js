/* v30: congelamento (Boneco de Neve) */
const FZ={m:null,on:0};
function freezePl(t){if(pl.inv>0||pw.i>0||mode!='play')return;if(pw.s>0){pw.s=0;pl.inv=1.5;pl.vy=9;SFX.sh();burst(pl.x,pl.y+.5,pl.z,0x44d4ff,14,5);toast('Escudo quebrou!');return}pl.frz=t;pl.vx=pl.vz=0;pl.dash=0;pl.spin=0;pl.slide=0;sqk(-.3);SFX.hit();shk=Math.max(shk,.3);flash(.25);burst(pl.x,pl.y+.6,pl.z,0xcfeeff,18,6);toast('🧊 Congelado! Toque em pular várias vezes para quebrar o gelo')}
function frzUpd(dt){if(!FZ.m){const g=new T.Group();g.add(new T.Mesh(new T.BoxGeometry(1.2,1.5,1.2),new T.MeshLambertMaterial({color:0x9fe4ff,transparent:true,opacity:.5,emissive:0x2a6a8a,depthWrite:false})));for(const[x,y,z,s]of[[.5,.78,.3,.26],[-.46,.74,-.34,.22],[.1,.86,-.5,.2],[-.2,.82,.5,.24]]){const c=new T.Mesh(new T.ConeGeometry(.14,.5,4),new T.MeshLambertMaterial({color:0xdff6ff,emissive:0x4a8aaa}));c.position.set(x,y,z);c.scale.setScalar(s*4);g.add(c)}g.visible=false;S.add(g);FZ.m=g}
 const on=pl.frz>0&&mode=='play';if(on){FZ.m.visible=true;FZ.m.position.set(pl.x,pl.y+.7,pl.z);FZ.m.rotation.y=Math.sin(tm*40)*.03*(pl.frz<.6?3:1);FZ.m.visible=pl.frz>.6||((tm*14|0)&1)==0}
 if(FZ.on&&!on){FZ.m.visible=false;if(mode=='play'){SFX.boom&&SFX.boom();burst(pl.x,pl.y+.7,pl.z,0xdff6ff,22,8);burst(pl.x,pl.y+.5,pl.z,0x7ad8ff,12,6);shock(pl.x,pl.y+.2,pl.z,1.3);pl.inv=Math.max(pl.inv,1)}}else if(!on)FZ.m.visible=false;FZ.on=on}
function tryDash(){if(mode!='play'||ACD.dig>0||pl.dash>0||pl.dcd>0||pl.climb>0||pl.frz>0||pl.trp)return;if(pw.d>0){toast('🚫 Dash bloqueado!');return}
if(!pl.ground){if(!pl.jmp){toast('Pule antes de usar o dash no ar!');return}if(pl.ad)return;pl.ad=true}
const k=keys,f=(k.KeyW?1:0)-(k.KeyS?1:0)+joy.y,sd=(k.KeyD?1:0)-(k.KeyA?1:0)+joy.x,mx=-Math.sin(cy)*f+Math.cos(cy)*sd,mz=-Math.cos(cy)*f-Math.sin(cy)*sd;
pl.df=(mx||mz)?Math.atan2(mx,mz):pl.face;pl.face=pl.df;pl.dash=.35;pl.dsz=1;pl.dzv=1;pl.dgc=0;pl.rc=0;dmAdd('dash');pl.dcd=pl.dcs=7*tB('dcd');pl.dwh=0;pl.dh=0;pl.dsh=1;pl.slide=0;pl.bt=.2;
if(!pl.ground)pl.vy=Math.max(Math.min(pl.vy,2.5),-1.5);
SFX.dash();sqk(-.4);shk=Math.max(shk,.12);shock(pl.x,pl.y+.2,pl.z,.5);burst(pl.x,pl.y+.2,pl.z,0xfff2a0,8,5)}
function lerpA(a,b,t){let d=((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return a+d*t}
function anim(st,t,sT,mv,tt=tatu){let by=0,lp=0,la=0,sy=1,rx=0,ry=0,rz=0,lb=0,hx=0;const w=Math.sin;
if(st=='idle'){by=w(t*2.2)*.015;sy=1+w(t*2.2)*.025;hx=w(t*.9)*.15}
else if(st=='walk'){lp=t*11;la=.7;by=Math.abs(w(t*11))*.05;rz=w(t*11)*.06}
else if(st=='run'){lp=t*18;la=1;by=Math.abs(w(t*18))*.07;rx=.25;rz=w(t*18)*.08;sy=1+w(t*36)*.04}
else if(st=='jump'){lb=-.5;sy=1.04;rx=-.1}else if(st=='fall'){lb=.6;la=w(t*20)*.3;sy=.95;rx=.2}
else if(st=='land'){sy=.9;lb=.4}else if(st=='slide'){sy=.72;rx=-.35;lb=.8}
else if(st=='climb'){rx=-.7;lp=t*20;la=1;by=.1}else if(st=='wall'){rx=-.3;lb=.8;rz=.15}
else if(st=='cheer'){by=Math.abs(w(sT*7))*.55;ry=sT*8;lb=-.5;sy=1+.1*w(sT*14)}
else if(st=='dance'){by=Math.abs(w(sT*8))*.2;rz=w(sT*8)*.2;rx=-.5;ry=w(sT*4)*.7+(mv?Math.min(1,Math.max(0,sT-1.8))*Math.PI*2:0);sy=1+.05*w(sT*16);hx=w(sT*8)*.35;lp=sT*8;la=.9}
else if(st=='out'){rz=-Math.PI/2;by=.58+w(t*1.4)*.012;sy=1+w(t*1.4)*.02;lb=.5;la=.04;lp=t*1.1;hx=.35}else if(st=='double'){rx=-Math.min(1,sT/.32)*Math.PI*2;lb=1.2;sy=.85}else if(st=='dead'){const dd=pl.dd,fl=!dd||dd.fell||dd.go;if(fl){lp=sT*26;la=1.5;rz=w(sT*11)*.3;rx=-.2;hx=-.5;sy=1.05}else{lb=-.9;sy=1.14;hx=-.3;rz=w(sT*60)*.04}}
else if(st=='hurt'){lp=sT*30;la=1.4;rz=w(sT*12)*.22;rx=-.15;hx=-.4;sy=1.05;by=Math.abs(w(sT*10))*.12}else if(st=='spin'){const p=Math.min(1,sT/.55),e2=1-Math.pow(1-p,2);ry=e2*Math.PI*4;rx=-.12;rz=.22*Math.sin(p*Math.PI);lb=-1.1;la=0;sy=1-.1*Math.sin(p*Math.PI);by=Math.sin(p*Math.PI)*.12;hx=-.35}else if(st=='cp'){const p=Math.min(1,sT/.8);by=Math.sin(p*Math.PI)*.35;rx=-p*Math.PI*2;lb=-.5;sy=1+.06*Math.sin(p*Math.PI)} else if(st=='pu0'){const q=Math.min(1,sT/.3);if(sT<.3){sy=1-.3*q;lb=.8;rx=-.2*q}else{rx=.6;lp=sT*42;la=1.3;by=Math.abs(w(sT*30))*.08;sy=1.08}}
else if(st=='pu1'){by=Math.abs(w(sT*6))*.16;ry=sT*5;sy=1+.12*w(sT*10);rz=w(sT*18)*.06;lb=-.6;hx=-.3}
else if(st=='pu2'){const p=Math.min(1,sT/1);by=Math.abs(w(p*Math.PI*3))*.6;if(p>.66)rx=-((p-.66)/.34)*Math.PI*2;lb=-.5;sy=1+.08*w(p*Math.PI*6)}
else if(st=='pu3'){rz=w(sT*32)*.14;rx=-.25;lb=.8;sy=1+.05*w(sT*20);by=.05;hx=-.3}
else if(st=='pu4'){const p=Math.min(1,sT);by=w(p*Math.PI)*.65;rx=w(sT*4)*.5;rz=Math.cos(sT*3)*.4;ry=sT*3;lp=sT*3;la=.6;sy=1.04}
else if(st=='pu5'){by=Math.abs(w(sT*9))*.42;ry=sT*10;sy=1+.1*w(sT*18);lb=-.6;hx=-.3}
if(tt===tatu)sy*=1+SQ.s+(mode=='play'&&!pl.ground&&st!='climb'?Math.min(.16,Math.abs(pl.vy)*.009):0);const b=tt.body;b.position.y=by;b.scale.set(1/Math.sqrt(sy),sy,1/Math.sqrt(sy));b.rotation.set(rx,ry,rz);
[0,Math.PI,Math.PI,0].forEach((ph,i)=>tt.lg[i].rotation.x=w(lp+ph)*la+lb);if(st=='dance')[0,1].forEach(i=>tt.lg[i].rotation.x=-1.7+w(sT*9+i*Math.PI)*.6);tt.head.rotation.x=.25+hx+(st=='run'?.1:0);tt.ears.forEach((e,i)=>{e.rotation.z=(i?-1:1)*(.3+w(t*3+i)*.06);e.rotation.x=-.3-(st=='run'||st=='fall'?.4:0)});{const kk=st=='run'||st=='dance'?12:2.5,am=st=='dance'?.7:.3;tt.tail.rotation.y=w(t*kk)*am;if(tt.ts){tt.ts[0].rotation.y=w(t*kk-.9)*am*.8;tt.ts[1].rotation.y=w(t*kk-1.8)*am}if(tt.lids){const bl=((t+tt.bo)%3.4)>3.28?1:.01;tt.lids[0].visible=tt.lids[1].visible=bl>.5}}if(st=='spin'){tt.tail.rotation.x=-.05;tt.tail.rotation.y=0;tt.tail.scale.z=1.4;tt.ears.forEach(e=>{e.rotation.x=-.9})}else tt.tail.scale.z=1}
