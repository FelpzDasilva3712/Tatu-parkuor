/* ataque em área do espinhoso verde: aviso 1.4s, disparo, ciclo exato de 10s */
const SR=3.4,SCD=10,SPG=new T.ConeGeometry(.16,.9,4),SPM=new T.MeshBasicMaterial({color:0x8dff3a});
function initSpk(e){const SRx=TM?SR*1.55:SR;const f=new T.Group(),disc=new T.Mesh(new T.CircleGeometry(SRx,32),new T.MeshBasicMaterial({color:0xb8ff4a,transparent:true,opacity:.3,depthWrite:false,side:2})),ring=new T.Mesh(new T.RingGeometry(SRx-.14,SRx,40),new T.MeshBasicMaterial({color:0xffe14a,transparent:true,opacity:.9,depthWrite:false,side:2}));
disc.rotation.x=ring.rotation.x=-Math.PI/2;disc.position.y=.05;ring.position.y=.06;f.add(disc,ring);e.sp=[];e.fl=[];for(let i=0;i<12;i++){const gr=new T.Group(),mm=new T.Mesh(SPG,SPM);mm.rotation.z=-Math.PI/2;gr.add(mm);gr.visible=false;f.add(gr);e.fl.push(gr)}
for(let i=0;i<16;i++){const gr=new T.Group(),m=new T.Mesh(SPG,SPM);m.rotation.z=-Math.PI/2;m.position.set(.5,.35,0);gr.rotation.y=i/16*Math.PI*2;gr.add(m);f.add(gr);e.sp.push(m)}
f.visible=false;f.position.set(e.x,e.y,e.z);lvG.add(f);e.fx=f;e.disc=disc;e.ring=ring;e.ac=2+Math.random()*4;e.ph=0}
function spkHit(e){if(pw.s>0){pw.s=0;pl.inv=1;SFX.sh();burst(pl.x,pl.y+.5,pl.z,0x44d4ff,14,5);toast('🛡 Escudo bloqueou os espinhos!');return}
pw.d=10*(1-PB.spk);pl.ball=0;pl.rush=0;pl.vy=Math.max(pl.vy,6);pl.dash=0;sqk(-.4);shk=Math.max(shk,.35);SFX.hit();burst(pl.x,pl.y+.5,pl.z,0x8dff3a,16,6);toast('☠ Espinhos! 10s: lento, pulo baixo, sem dash, giro, pisão e wall jump')}
function spk(e,dt){const SRx=TM?SR*1.55:SR;e.ac+=dt;const ex=e.x+(e.bx||0),ez=e.z+(e.bz||0);e.fx.position.set(ex,e.y,ez);const W=1.4,near=Math.hypot(pl.x-ex,pl.z-ez)<30;
if(e.ph==0&&e.ac>=SCD-W){e.ph=1;e.fx.visible=true;for(const m of e.sp)m.visible=false;if(near)SFX.warn()}
if(e.ph==1){const u=Math.min(1,(e.ac-(SCD-W))/W),k=Math.sin(e.ac*(20+u*30))*.05*u;e.disc.scale.setScalar(.1+.9*u);e.disc.material.opacity=.15+.25*u;e.ring.material.opacity=Math.sin(e.ac*(14+u*20))>0?.95:.5;e.g.scale.set(1+.1*u+k,1+.04*u,1+.1*u+k);e.g.userData.sk.scale.setScalar(1+.3*u);
 if(e.ac>=SCD){e.ph=2;e.ft=0;e.hit=0;e.ac=0;for(const m of e.sp)m.visible=true;e.disc.scale.setScalar(1);e.g.scale.set(.95,1.1,.95);e.g.userData.sk.scale.setScalar(1);if(near){SFX.spike();shk=Math.max(shk,.3)}burst(e.x,e.y+.4,e.z,0x8dff3a,10,7)}}
else if(e.ph==2){const t=e.ft+=dt,o=.14,h=.22,r=.3,x=t<o?t/o:t<o+h?1:Math.max(0,1-(t-o-h)/r),q=Math.max(0,1-t*4);
 for(const m of e.sp){m.position.x=.9+(SRx-1.35)*x;m.visible=x>.02}e.disc.material.opacity=.1+.4*x;e.g.scale.set(1-.05*q,1+.1*q,1-.05*q);
 if(t<o+h&&!e.hit&&pl.y<e.y+.9&&pl.y+pl.h>e.y&&Math.hypot(pl.x-ex,pl.z-ez)<.9+(SRx-.9)*x+.2){e.hit=1;spkHit(e)}
 if(t>=o+h+r){e.ph=0;e.fx.visible=false;e.g.scale.set(1,1,1)}}}
