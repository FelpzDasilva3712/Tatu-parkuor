/* ===== v44: GROUND POUND ===== */
const gpRing=new T.Mesh(new T.TorusGeometry(1,.07,4,32),new T.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.6,depthWrite:false})),gpRing2=new T.Mesh(new T.TorusGeometry(.55,.05,4,24),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7,depthWrite:false})),
 gpTr=new T.Mesh(new T.BoxGeometry(.8,5,.8),new T.MeshBasicMaterial({color:0xfff2a0,transparent:true,opacity:.28,depthWrite:false})),gpTr2=new T.Mesh(new T.BoxGeometry(.4,8,.4),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.22,depthWrite:false}));
gpRing.rotation.x=gpRing2.rotation.x=Math.PI/2;for(const o of[gpRing,gpRing2,gpTr,gpTr2]){o.visible=false;S.add(o)}
function gpGround(){let g=-1e3;for(const b of L.B)if(pl.x>b.x0-.3&&pl.x<b.x1+.3&&pl.z>b.z0-.3&&pl.z<b.z1+.3&&b.y1<=pl.y+.2&&b.y1>g)g=b.y1;return g}
function gpTry(edge,dt){pl.gpc=(pl.gpc||0)-dt;if(edge&&pw.d>0&&mode=='play'&&!pl.ground&&!(pl.gpc>0)){toast('🚫 Pisão bloqueado pelos espinhos!',0);pl.gpc=.6;return}if(!edge||mode!='play'||ACD.dig>0||pl.gp>0||pl.gpc>0||pl.ground||pl.climb>0||pl.dash>0||pl.rush>0||pl.ball||pl.frz>0||pl.spin>0||pl.wall>0||pl.hurt>0||pl.dsl>0||(pl.fl&&pl.fl.t>0)||IN.t>0||(L&&L.hole&&pl.hole))return;
 if(pl.y-gpGround()<1)return;
 pl.gp=1;pl.gpT=.2;pl.vx*=.15;pl.vz*=.15;pl.slide=0;sqk(.2);SFX.dj()}
function gpPhys(dt){if(!(pl.gp>0))return;if(mode!='play'||pl.climb>0||pl.frz>0){pl.gp=0;return}
 if(pl.gp==2&&pl.vy>.5){gpLand(1);return}
 if(pl.gp==1){pl.vx=pl.vz=0;pl.gpT-=dt;if(pl.gpT<=0){pl.gp=2;pl.gpT=0;SFX.spin&&SFX.spin()}}
 else if(pl.gp==2){pl.vx=pl.vz=0;pl.inv=Math.max(pl.inv,.12)}
 else{pl.vx=pl.vz=0;pl.gpT-=dt;if(pl.gpT<=0){pl.gp=0;pl.gpc=.2}}}
function gpVy(){if(pl.gp==1)pl.vy=1.3;else if(pl.gp==2)pl.vy=-34}
function gpPost(){if(pl.gp==2&&pl.ground)gpLand(0)}
function gpHit(e,nx,nz,dm){dm=dm==null?1:dm;if(e.kb>0)return 0;if(e.hp==null)e.hp=EHP[e.t];if(hardE(e)){e.kb=.6;SFX.hit();burst(e.x,e.y+e.h*.6,e.z,0xffffff,8,4);return 1}
 if(pw.k>0)e.hp=0;else e.hp-=dm*acdDm();
 if(e.hp<=0.001){e.alive=false;e.fly={v:new T.Vector3(nx*15,11,nz*15),r:new T.Vector3((Math.random()-.5)*16,(Math.random()-.5)*20,(Math.random()-.5)*16),t:0};e.sq=0;SFX.hit();boom(e.x,e.y+.5,e.z,EC[e.t][0],.45);if(L)L.kills=(L.kills||0);return 2}
 scare(e,nx,nz);e.kb=.6;burst(e.x,e.y+e.h*.6,e.z,0xff5a3a,10,5);boom(e.x,e.y+e.h*.6,e.z,0xff9a3a,.35);return 1}
function gpBtn(){if(!Gs||!Gs.pz)return;for(const q of Gs.pz){const z=q.z;if(Math.abs(pl.x-z.bx)<1.05&&Math.abs(pl.z-z.bz)<1.05&&Math.abs(pl.y-z.by)<.9)q.gpr=1}}
function gpLand(bn){pl.gp=3;pl.gpT=.26;pl.vx=pl.vz=0;pl.vy=bn?9:0;pl.inv=Math.max(pl.inv,.4);gpBtn();
 const R0=4.6,x=pl.x,y=pl.y,z=pl.z;shk=Math.max(shk,.3);sqk(-.4);SFX.land();SFX.hit();
 shock(x,y+.15,z,1.3);boom(x,y+.3,z,0xffd23f,.4);
 burst(x,y+.2,z,0xd9c9a0,16,6,.45);burst(x,y+.3,z,0xffffff,6,5,.4);
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2;burst(x+Math.cos(a)*1.3,y+.15,z+Math.sin(a)*1.3,i%2?0xd9c9a0:0xb9a77a,1,3,.45)}
 const nuse=(pl.gpt>0?(pl.gpn||0):0)+1;pl.gpn=nuse;pl.gpt=3;const dmg=Math.pow(.25,nuse-1);if(nuse>1)toast('💥 Pisão em sequência x'+nuse+': só '+(Math.round(dmg*10000)/100)+'% do dano!',0);
 try{kbGP(x,y,z)}catch(er){}try{seaGP(x,y,z)}catch(er){}
 let k=0,n=0;for(const e of Gs.en){if(!e.alive||!RK[e.t]||(e.t==16&&!e.ex))continue;const dx=e.x+(e.bx||0)-x,dz=e.z+(e.bz||0)-z,d=Math.hypot(dx,dz);if(d>R0||e.y>y+2.4||e.y+e.h<y-.8)continue;let nx=dx/(d||1),nz=dz/(d||1);if(d<.05){const a=Math.random()*6.283;nx=Math.sin(a);nz=Math.cos(a)}const r=gpHit(e,nx,nz,dmg);if(r){n++;if(r==2)k++}}
 if(k)toast('💥 Ground Pound! '+k+(k>1?' monstros voaram':' monstro voou')+' longe!');else if(n)toast('💥 Ground Pound!')}
function gpBall(dt){const g=pl.gp;let sx=1,sy=1,oy=0,sp=10;
 if(g==1){const u=1-Math.max(0,pl.gpT)/.2;sp=12+36*u;sy=1-.24*Math.sin(u*Math.PI*.5);sx=1+.14*u;oy=.14*Math.sin(u*Math.PI)}
 else if(g==2){sp=48;sx=.78;sy=1.4}
 else{const u=Math.max(0,pl.gpT)/.26;sp=10*u;sx=1+.6*u;sy=1-.5*u;oy=-.12*u}
 ballM.position.set(pl.x,pl.y+.35+oy,pl.z);ballM.rotation.y=pl.face;ballM.scale.set(sx,sy,sx);ballR.rotation.x+=dt*sp;
 }
function gpFx(dt){if(mode!='play'&&pl.gp>0)pl.gp=0;const on=mode=='play'&&(pl.gp==1||pl.gp==2);
 if(!on){gpRing.visible=gpRing2.visible=gpTr.visible=gpTr2.visible=false;return}
 const gy=gpGround();if(gy>-900){const h=Math.max(0,pl.y-gy),s=.9+Math.min(2.4,h*.22);gpRing.visible=true;gpRing2.visible=false;gpRing.position.set(pl.x,gy+.07,pl.z);gpRing2.position.set(pl.x,gy+.08,pl.z);gpRing.scale.setScalar(s*(1+.06*Math.sin(tm*20)));gpRing2.scale.setScalar(s*.8);gpRing.rotation.z+=dt*3;gpRing.material.opacity=.3+.2*(1-Math.min(1,h/12))}else gpRing.visible=gpRing2.visible=false;
 }
function spinDmg(e,nx,nz){if(e.kb>0)return;if(e.hp==null)e.hp=EHP[e.t];e.hp-=(pw.k>0?1:.5)*acdDm();pl.inv=Math.max(pl.inv,.2);if(e.hp<=0)slay(e,nx,nz);else{scare(e,nx,nz,12,.5);e.par=.5;e.kb=.5;SFX.hit();burst(e.x,e.y+e.h*.6,e.z,0xffe66b,8,4);boom(e.x,e.y+e.h*.6,e.z,0xffd23f,.3);toast('Rabada! O monstro se assustou')}}
function dzk(){return 1}
function dashGrow(){if(!(pl.dash>0)||pl.rush>0||pl.dwh)return;pl.dwh=1;pl.dcd=Math.min(pl.dcd,3.5);pl.dcs=Math.min(pl.dcs||0,3.5);burst(pl.x+Math.sin(pl.df)*.8,pl.y+.6,pl.z+Math.cos(pl.df)*.8,0xd9c9a0,10,5);shk=Math.max(shk,.15);toast('💥 Bateu na parede! Dash recarrega em 3,5s',0)}
function dashRedir(e){if(!(pl.dash>0)||pl.rush>0||(pl.rc||0)>=4)return 0;let b=null,bd=1e9;for(const o of Gs.en){if(o===e||!o.alive||!RK[o.t]||(o.t==16&&!o.ex)||o.kb>0)continue;if(Math.abs(o.y-pl.y)>5)continue;const d=Math.hypot(o.x+(o.bx||0)-pl.x,o.z+(o.bz||0)-pl.z);if(d<bd){bd=d;b=o}}
 if(!b||bd>18)return 0;if(b.t==3||b.sp){toast('🌵 O inimigo mais próximo tem espinhos! Sem redirecionar.',0);return 0}
 pl.df=Math.atan2(b.x+(b.bx||0)-pl.x,b.z+(b.bz||0)-pl.z);pl.face=pl.df;pl.dash=Math.max(.35,Math.min(.8,bd/16+.2));e.kb=.6;pl.inv=Math.max(pl.inv,1);pl.vy=Math.max(pl.vy,b.y>pl.y+.5?5:1.5);pl.lock=0;pl.rc=(pl.rc||0)+1;burst(pl.x,pl.y+.5,pl.z,0xffffff,8,5);shock(pl.x,pl.y+.2,pl.z,1+pl.rc*.2);try{SFX.dash()}catch(e){}toast('🎯 Ricochete '+pl.rc+'/4! Mais rápido, mas com '+Math.round(100/Math.pow(2,pl.rc))+'% do dano',0);return 1}
function dashCombo(){if(!(pl.dash>0))return;pl.dcb=(pl.dcb||0)+1;pl.dcd=Math.min(pl.dcd,.5);pl.dcs=Math.min(pl.dcs||0,.5);pl.dh=1;pl.dct=4;if(pl.dcb>1)toast('⚡ Combo x'+pl.dcb+'! Dash recarrega em 0,5s')}
function dashOk(e){if(pl.rush>0||pw.i>0)return true;if(e.kb>0)return false;if(e.hp==null)e.hp=EHP[e.t];dashCombo();pl.inv=Math.max(pl.inv,1);if(pw.k>0)e.hp=0;else e.hp-=Math.pow(.5,pl.rc||0)*acdDm();if(e.hp<=0.001)return true;scare(e,Math.sin(pl.df),Math.cos(pl.df));dashRedir(e)||knock(e);pl.inv=Math.max(pl.inv,1);burst(e.x,e.y+e.h*.6,e.z,0xff5a3a,10,5);boom(e.x,e.y+e.h*.6,e.z,0xff9a3a,.35);toast('Acertou! Faltam '+(Math.round(e.hp*100)/100)+' de vida'+((pl.rc||0)?' (dano '+Math.round(100/Math.pow(2,pl.rc))+'%)':''),0);return false}
function knock(e){const dsh=pl.dash>0||pl.rush>0;let dx,dz;if(dsh){if(pl.dash>0&&pl.df!=null){dx=-Math.sin(pl.df);dz=-Math.cos(pl.df)}else{const sp=Math.hypot(pl.vx,pl.vz);if(sp>.5){dx=-pl.vx/sp;dz=-pl.vz/sp}else{dx=-Math.sin(pl.face);dz=-Math.cos(pl.face)}}}else{dx=pl.x-e.x;dz=pl.z-e.z;const d=Math.hypot(dx,dz)||1;dx/=d;dz/=d}pl.dash=.02;pl.vx=dx*6.5;pl.vz=dz*6.5;pl.vy=Math.max(pl.vy,3.6);pl.lock=.15;e.kb=.6;sqk(-.3);shk=Math.max(shk,.25);SFX.hit();boom((pl.x+e.x)/2,pl.y+.5,(pl.z+e.z)/2,0xffd23f,.4)}
function shoot(e,oy=1.5,sp=8){const q=PJ.find(k=>k.l<=0);if(!q)return;const dx=pl.x-e.x,dy=pl.y+.5-(e.y+oy),dz=pl.z-e.z,d=Math.hypot(dx,dy,dz)||1;q.l=3;q.m.visible=true;q.m.position.set(e.x,e.y+oy,e.z);q.v.set(dx/d*sp,dy/d*sp,dz/d*sp);SFX.shot();burst(e.x,e.y+oy,e.z,0xff8a2a,5,3)}
function prj(dt){for(const q of PJ){if(q.l<=0)continue;q.l-=dt;const P=q.m.position;P.addScaledVector(q.v,dt);q.m.rotation.x+=dt*8;
if(q.l<=0||L.B.some(b=>!b.off&&P.x>b.x0&&P.x<b.x1&&P.y>b.y0&&P.y<b.y1&&P.z>b.z0&&P.z<b.z1)){q.l=0;q.m.visible=false;burst(P.x,P.y,P.z,0xff8a2a,5,3);continue}
if(mode=='play'&&Math.hypot(P.x-pl.x,P.z-pl.z)<.55&&P.y>pl.y-.1&&P.y<pl.y+pl.h+.1){q.l=0;q.m.visible=false;burst(P.x,P.y,P.z,0xff8a2a,8,4);if(pl.dash>0||pl.rush>0){SFX.hit();boom(P.x,P.y,P.z,0xffd23f,.3)}else hurt('mon')}}}
