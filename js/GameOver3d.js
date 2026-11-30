/* ---------- GAME OVER 3D ---------- */
const GO={on:0,t:0,s:null,to:0};
function goBuild(){if(GO.s)return;const s=GO.s=new T.Scene();s.background=new T.Color(0x04060d);GO.FY=-1.35;GO.c=new T.PerspectiveCamera(40,innerWidth/innerHeight,.1,80);
GO.am=new T.AmbientLight(0x5a6888,.8);GO.dl=new T.DirectionalLight(0xc4d2f4,1.15);GO.dl.position.set(-2,7,5);s.add(GO.am,GO.dl);
const bm=(c,o)=>{const m=new T.MeshBasicMaterial({color:c});if(o!=null){m.transparent=true;m.opacity=o;m.depthWrite=false}return m};
GO.cone=new T.Mesh(new T.ConeGeometry(3.4,13,4,1,true),bm(0xaabce0,.09));GO.cone.material.side=T.DoubleSide;GO.cone.position.set(0,2.2,0);GO.cone.rotation.y=Math.PI/4;s.add(GO.cone);
GO.cn2=new T.Mesh(new T.ConeGeometry(1.7,13,4,1,true),bm(0xdde8ff,.07));GO.cn2.material.side=T.DoubleSide;GO.cn2.position.set(0,2.2,0);GO.cn2.rotation.y=Math.PI/4;s.add(GO.cn2);
const stM=new T.MeshLambertMaterial({color:0x2a3248}),stM2=new T.MeshLambertMaterial({color:0x3a4562});
GO.fl=new T.Mesh(new T.CylinderGeometry(2.4,2.55,.16,28),stM);GO.fl.position.set(0,GO.FY-.08,0);s.add(GO.fl);
{const t2=new T.Mesh(new T.CylinderGeometry(2.8,2.9,.2,28),stM2);t2.position.set(0,GO.FY-.28,0);s.add(t2);for(let i=0;i<16;i++){const a=i/16*6.283,b=new T.Mesh(new T.BoxGeometry(.22,.1,.22),bm(i%2?0xffd23f:0x8fb4ff,.8));b.position.set(Math.cos(a)*2.5,GO.FY+.03,Math.sin(a)*2.5);b.rotation.y=-a;s.add(b)}}
GO.gl=new T.Mesh(new T.CircleGeometry(2.1,28),bm(0xaabce0,.14));GO.gl.rotation.x=-Math.PI/2;GO.gl.position.y=GO.FY+.01;s.add(GO.gl);
GO.dc=[1.9,1.45,.95].map((r,i)=>{const m=new T.Mesh(new T.TorusGeometry(r,.02,4,40),bm(i==1?0xffd23f:0x9fb8ee,.45));m.rotation.x=Math.PI/2;m.position.y=GO.FY+.02;s.add(m);return m});
GO.sh=new T.Mesh(new T.CircleGeometry(.8,18),bm(0x000000,.45));GO.sh.rotation.x=-Math.PI/2;GO.sh.position.y=GO.FY+.015;s.add(GO.sh);
GO.ball=new T.Group();GO.br=new T.Group();{const a=box(.62,.62,.62,mats.shell),b=box(.62,.62,.62,mats.band);b.rotation.set(.785,.785,0);GO.br.add(a,b)}GO.ball.add(GO.br);GO.ball.scale.setScalar(2.1);s.add(GO.ball);
GO.tt=buildTatu();GO.tt.g.visible=false;s.add(GO.tt.g);
GO.sp=[];for(let i=0;i<30;i++){const m=new T.Mesh(new T.BoxGeometry(.04,.5+Math.random()*.7,.04),bm(0xaabce0,.35));m.position.set((Math.random()-.5)*7,(Math.random()-.5)*8,(Math.random()-.5)*3-1);m.userData.v=2+Math.random()*3;s.add(m);GO.sp.push(m)}
GO.tw=[];for(let i=0;i<36;i++){const m=new T.Mesh(new T.OctahedronGeometry(.05+Math.random()*.06),bm(0xdfe8ff,.6));m.position.set((Math.random()-.5)*20,(Math.random()-.2)*10,-6-Math.random()*5);m.userData.p=Math.random()*6;s.add(m);GO.tw.push(m)}
const stc=[0xffe66b,0x7ad0ff,0xff8fd0,0xb6f06a,0xffa030];GO.st=stc.map(c=>{const m=new T.Mesh(new T.OctahedronGeometry(.11),bm(c));m.visible=false;s.add(m);return m});
GO.du=[];for(let i=0;i<16;i++){const m=new T.Mesh(new T.BoxGeometry(.14,.14,.14),bm(0xd9c9a0,.8));m.visible=false;s.add(m);GO.du.push({m,l:0,v:new T.Vector3()})}
GO.rg=[0,1].map(()=>{const m=new T.Mesh(new T.TorusGeometry(1,.05,4,32),bm(0xffffff,.8));m.rotation.x=Math.PI/2;m.visible=false;s.add(m);return{m,l:0}});
GO.sb=[];for(let i=0;i<10;i++){const m=new T.Mesh(new T.OctahedronGeometry(.1),bm(stc[i%5]));m.visible=false;s.add(m);GO.sb.push({m,l:0,v:new T.Vector3()})}
GO.zz=[0,1,2].map(i=>{const g=new T.Group(),mm=bm(0xcfe4ff,.9),b1=new T.Mesh(new T.BoxGeometry(.36,.07,.04),mm),b2=new T.Mesh(new T.BoxGeometry(.36,.07,.04),mm),b3=new T.Mesh(new T.BoxGeometry(.07,.46,.04),mm);b1.position.y=.2;b2.position.y=-.2;b3.rotation.z=.8;g.add(b1,b2,b3);g.visible=false;s.add(g);return{g,mm,o:i/3}});
GO.lf=[];for(let i=0;i<10;i++){const m=new T.Mesh(new T.BoxGeometry(.16,.03,.1),bm(i%2?0x4aa03d:0xb6d84a,.9));m.visible=false;m.userData={x:(Math.random()-.5)*4,z:(Math.random()-.5)*3-.5,p:Math.random()*6,t:Math.random()*5};s.add(m);GO.lf.push(m)}
goReset()}
function goReset(){GO.by=3.9;GO.bv=0;GO.nb=0;GO.ph=0;GO.tp=0;GO.sq=0;if(GO.ball){GO.ball.visible=true;GO.ball.scale.setScalar(2.1);GO.ball.position.set(0,GO.by,0)}if(GO.tt)GO.tt.g.visible=false;(GO.st||[]).forEach(m=>m.visible=false);(GO.du||[]).forEach(d=>{d.m.visible=false;d.l=0});(GO.rg||[]).forEach(d=>{d.m.visible=false;d.l=0});(GO.sb||[]).forEach(d=>{d.m.visible=false;d.l=0});(GO.zz||[]).forEach(z=>z.g.visible=false);(GO.lf||[]).forEach(m=>m.visible=false)}
function goImpact(big){const FY=GO.FY;GO.sq=1;shk=Math.max(shk,.2);GO.rg.forEach((r,i)=>{r.l=.9+i*.15;r.m.visible=true;r.m.position.set(0,FY+.03,0);r.d=i});for(const d of GO.du){d.l=.7;d.m.visible=true;const q=Math.random()*6.283,sp=1.5+Math.random()*2.2;d.m.position.set(0,FY+.12,0);d.v.set(Math.cos(q)*sp,1.2+Math.random()*1.6,Math.sin(q)*sp*.6)}if(big)for(const d of GO.sb){d.l=1.1;d.m.visible=true;const q=Math.random()*6.283;d.m.position.set(0,FY+.5,0);d.v.set(Math.cos(q)*2.4,3+Math.random()*2.5,Math.sin(q)*1.6)}}
function goUpd(dt){GO.t+=dt;const t=GO.t,a=Math.min(1,t/1.4),FY=GO.FY,R0=.66,YAW=.9;GO.am.intensity=.8*a;GO.dl.intensity=1.15*a;GO.cone.material.opacity=.09*a;GO.cn2.material.opacity=.07*a;
 if(GO.ph==0){GO.bv-=17*dt;GO.by+=GO.bv*dt;if(GO.by<FY+R0){GO.by=FY+R0;if(GO.bv<-3){GO.bv=-GO.bv*.4;GO.nb++;try{SFX.land()}catch(e){}if(GO.nb==1)goImpact(1)}else GO.bv=0}
  const q=Math.max(0,GO.sq);GO.sq=Math.max(0,GO.sq-dt*4);const st=1+Math.min(.18,Math.max(0,-GO.bv)*.012);
  GO.ball.scale.set(2.1*(1+.28*q)/Math.sqrt(st),2.1*(1-.35*q)*st,2.1*(1+.28*q)/Math.sqrt(st));GO.ball.position.set(0,GO.by-(.35*q*.66),0);GO.br.rotation.x-=dt*(GO.bv==0?1.5:9);GO.ball.rotation.z=.25;GO.ball.rotation.y=.5;
  if(GO.nb>=1&&GO.bv==0){GO.ph=1;GO.tp=t;goImpact(0)}}
 if(GO.ph>=1){const u=Math.min(1,(t-GO.tp)/.45),tt=GO.tt,k=.2+.8*u;GO.ball.scale.setScalar(Math.max(.01,2.1*(1-u)));GO.ball.visible=u<1;tt.g.visible=true;tt.g.scale.setScalar(.8*k);tt.g.rotation.set(0,YAW,Math.PI);tt.g.position.set(0,FY+1.0*k,0);
  tt.lids.forEach(l=>l.visible=true);
  if(u>=1)GO.ph=2;
  if(GO.ph==2){const b=Math.sin(t*1.6);tt.g.position.y=FY+1.0+b*.012;tt.body.scale.y=1+b*.025;tt.lg.forEach((l,i)=>{l.rotation.x=Math.sin(t*1.3+i*1.7)*.14;l.rotation.z=Math.sin(t*.9+i)*.06});tt.tail.rotation.y=Math.sin(t*.8)*.25;tt.head.rotation.x=Math.sin(t*.7)*.05;
   GO.st.forEach((m,i)=>{m.visible=true;const q=t*2.2+i*1.2566;m.position.set(.5+Math.cos(q)*.55,FY+1.2+Math.sin(t*3+i)*.06,.4+Math.sin(q)*.3);m.rotation.y=q*2;m.rotation.z=.6;m.scale.setScalar(.8+.3*Math.sin(t*5+i))});
   GO.zz.forEach(z=>{const c=((t*.35+z.o)%1),g=z.g;g.visible=true;g.position.set(.1+c*.9+Math.sin(c*8)*.06,FY+1.35+c*1.5,-.2);g.scale.setScalar(.45+c*.7);g.rotation.z=Math.sin(c*6)*.2;z.mm.opacity=Math.sin(c*Math.PI)*.9});
   GO.lf.forEach(m=>{const d=m.userData;d.t+=dt;if(d.t>6)d.t=0;const c=d.t/6;m.visible=true;m.position.set(d.x+Math.sin(d.t*1.6+d.p)*.5,FY+3.6-c*4.9,d.z);m.rotation.set(d.t*2,d.t*1.4,d.t*3);if(m.position.y<FY+.04){m.position.y=FY+.04;m.rotation.set(0,d.p,0)}})}}
 for(const d of GO.du){if(d.l>0){d.l-=dt;d.v.y-=6*dt;d.m.position.addScaledVector(d.v,dt);d.m.material.opacity=Math.max(0,d.l/.7)*.8;if(d.l<=0)d.m.visible=false}}
 for(const d of GO.sb){if(d.l>0){d.l-=dt;d.v.y-=7*dt;d.m.position.addScaledVector(d.v,dt);d.m.rotation.y+=dt*6;d.m.material.opacity=Math.min(1,d.l);if(d.l<=0)d.m.visible=false}}
 for(const r of GO.rg){if(r.l>0){r.l-=dt;const k=1-r.l/(1+r.d*.15);r.m.scale.setScalar(.3+k*3.2);r.m.material.opacity=Math.max(0,r.l)*.8;if(r.l<=0)r.m.visible=false}}
 GO.dc.forEach((m,i)=>{m.material.opacity=.3+.2*Math.sin(t*2+i*1.3)});GO.sh.scale.setScalar(Math.max(.2,1.2-Math.max(0,GO.by-FY-R0)*.25));GO.sh.visible=GO.ph==0||GO.ph==2;GO.sh.scale.x*=GO.ph==2?1.5:1;
 for(const m of GO.sp){m.position.y+=m.userData.v*dt;if(m.position.y>4.4)m.position.y=-4.4;m.material.opacity=.35*a}
 for(const m of GO.tw){m.material.opacity=.25+.5*Math.abs(Math.sin(t*1.5+m.userData.p));m.rotation.y+=dt}
 const cm2=GO.c,asp=innerWidth/innerHeight;if(Math.abs(cm2.aspect-asp)>.001){cm2.aspect=asp;cm2.updateProjectionMatrix()}const push=GO.ph==2?Math.min(1,(t-GO.tp-.6)/2.5):0,dz0=asp<1?10:6.2,sw=GO.ph==2?Math.sin(t*.35)*.55:0;cm2.position.set(sw,.15+push*.2,dz0-push*.7+(GO.ph==0?Math.max(0,1-t/1.2)*.5:0));cm2.lookAt(new T.Vector3(0,-.1,0))}
