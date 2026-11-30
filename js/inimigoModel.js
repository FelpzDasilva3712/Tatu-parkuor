function wrapI(g){const w=new T.Group();while(g.children.length)w.add(g.children[0]);g.add(w);w.position.y=.55;w.children.forEach(c=>c.position.y-=.55);g.userData.ib=w}
function mkPur(){const g=new T.Group(),ib=new T.Group(),bd=new T.Group(),bb=new T.Group(),u=g.userData,m=EM[1],dm=cm(0x4a2a80),lt=cm(0xe6c8ff),cr=cm(0xf1e4cf),dk=mats.dk,wh=mats.wh,pk=mats.pink;
g.add(ib);ib.position.y=.55;ib.add(bd);bd.position.y=-.55;bd.scale.setScalar(.88);bd.add(bb);u.ib=ib;u.bb=bb;u.l=[];u.ll=[];u.ey=[];u.ear=[];u.br=[];u.spk=[];
const A=(o,x,y,z,p,rz)=>{o.position.set(x,y,z);if(rz)o.rotation.z=rz;(p||bb).add(o);return o};
A(box(1.2,.8,1.5,m),0,.75,0);A(box(1.26,.3,1.4,dm),0,.52,0);A(box(.9,.1,1.2,cr),0,.34,.05);A(box(1.3,.12,1.2,dm),0,1.12,-.05);
for(const z of[-.45,0,.45])A(box(1.24,.1,.16,dm),0,.9,z);
for(const sx of[-1,1])for(const sz of[-1,1]){const l=new T.Group();A(l,.45*sx,.4,.5*sz,bd);A(box(.36,.42,.36,m),0,-.2,0,l);A(box(.4,.1,.44,dm),0,-.38,.04,l);for(const c of[-.11,0,.11])A(box(.06,.07,.14,lt),c,-.38,.28,l);u.ll.push(l)}
const hd=new T.Group();A(hd,0,.9,.82);u.hd=hd;A(box(.86,.7,.76,m),0,0,0,hd);A(box(.5,.4,.5,cr),0,-.13,.5,hd);u.nose=A(box(.24,.17,.12,pk),0,-.04,.78,hd);u.mo=A(box(.4,.07,.06,dk),0,-.3,.78,hd);
for(const s of[-1,1]){const ew=A(box(.2,.24,.12,wh),.22*s,.12,.4,hd),ep=A(box(.12,.16,.08,dk),.22*s,.1,.46,hd);u.ey.push(ew,ep);u.br.push(A(box(.3,.1,.1,dk),.22*s,.3,.42,hd,.62*s));
 const ear=new T.Group();A(ear,.34*s,.38,-.1,hd);A(box(.16,.4,.14,m),0,.15,0,ear);A(box(.1,.24,.1,pk),0,.12,.05,ear);ear.rotation.z=-.22*s;u.ear.push(ear);
 A(box(.07,.18,.07,cr),.14*s,-.36,.7,hd);A(box(.1,.12,.12,pk),.4*s,-.1,.3,hd)}
const sk=new T.Group();A(sk,0,1.15,-.05);u.sk=sk;
for(let i=0;i<7;i++){const k=A(new T.Mesh(CG,i%2?dm:m),0,0,(i-3)*.2,sk);k.scale.set(1.5,2.1-Math.abs(i-3)*.18,1.5);u.spk.push([k,k.scale.y]);if(i%2==0)A(new T.Mesh(CG,lt),0,.5,(i-3)*.2,sk).scale.setScalar(.6)}
for(const s of[-1,1])for(let i=0;i<5;i++){const k=A(new T.Mesh(CG,(i&1)?m:dm),.3*s,-.02,(i-2)*.28,sk);k.scale.set(1.3,1.3+(i%2)*.35,1.3);k.rotation.z=-.22*s;u.spk.push([k,k.scale.y])}
const tl=new T.Group();A(tl,0,.85,-.75);u.tl=tl;A(box(.3,.3,.5,m),0,0,-.2,tl);A(box(.2,.2,.45,dm),0,.02,-.6,tl);const tk=A(new T.Mesh(CG,lt),0,.08,-1,tl);tk.rotation.x=-1.5;tk.scale.setScalar(1.3);return g}
function purAnim(e,dt){const u=e.g.userData,ph=e.ph|0;if(e.sd===undefined)e.sd=Math.random()*9;const t=e.tm+e.sd,px=e.px===undefined?e.x:e.px,pz=e.pz===undefined?e.z:e.pz,sp=dt>0?Math.hypot(e.x-px,e.z-pz)/dt:0;e.px=e.x;e.pz=e.z;
e.sv=(e.sv||0)+((ph==0?Math.min(1,sp/2.2):0)-(e.sv||0))*Math.min(1,10*dt);e.aa=(e.aa||0)+(((ph>0)||e.al?1:0)-(e.aa||0))*Math.min(1,6*dt);
const sv=e.sv,aa=e.aa,gt=e.gt=(e.gt||0)+dt*(5+sv*9);
u.ll.forEach((l,i)=>l.rotation.x=Math.sin(gt+((i==0||i==3)?0:Math.PI))*.75*sv+Math.sin(t*1.7+i)*.025*(1-sv));
u.bb.position.y=Math.abs(Math.sin(gt))*.075*sv+Math.sin(t*2.3)*.018*(1-sv);u.bb.rotation.x=.07*aa*sv+Math.sin(t*2.3)*.012;u.bb.rotation.z=Math.sin(gt)*.04*sv;
u.hd.rotation.x=.14*aa+Math.sin(t*1.5)*.04;u.hd.rotation.y=(1-sv)*Math.sin(t*.8)*.18;
u.tl.rotation.y=Math.sin(t*(2.6+sv*5))*(.3+.25*sv);u.tl.rotation.x=-.15*sv-.1*aa;
u.ear.forEach((r,i)=>{const s=i?1:-1;r.rotation.z=-(.22+.3*aa+Math.max(0,Math.sin(t*.7+i*2)-.6)*.3*(1-aa))*s;r.rotation.x=-.25*aa});
u.sk.scale.setScalar(1+Math.sin(t*2)*.03+.07*aa);u.sk.rotation.z=Math.sin(gt*2)*.03*sv;
const bl=(t%3.3)>3.18?.1:1-.25*aa;u.ey.forEach(o=>o.scale.y+=(bl-o.scale.y)*Math.min(1,30*dt));
 const w=e.wt||0,sc=ph==1&&w<.32;
 u.spk.forEach(([k,by],n)=>{k.scale.y=by*(1+Math.sin(t*1.8+n*.7)*.05+aa*(.2+Math.sin(t*10+n*1.3)*.06)+(ph==1?Math.sin(t*44+n)*.1:0))});
 u.nose.scale.y=1+Math.max(0,Math.sin(t*3.1)-.78)*1.6+aa*.1;u.nose.scale.x=1+Math.max(0,Math.sin(t*3.1)-.78)*.5;
 u.br.forEach((b,i)=>{b.rotation.z=(.62+.4*aa)*(i?1:-1);b.position.y=.3-.05*aa});
 u.mo.scale.x=1+aa*.35;u.mo.scale.y=1+aa*.6;
 if(sc){u.ll[1].rotation.x=-.9-Math.sin(t*26)*.6;u.ll[3].rotation.x=-.9+Math.sin(t*26)*.6;u.bb.position.y-=.1*(w/.32);u.bb.rotation.z=Math.sin(t*50)*.05;u.hd.rotation.x+=.3*(w/.32);e.dst=(e.dst||0)-dt;if(e.dst<=0){e.dst=.07;burst(e.x+Math.sin(e.fa)*.55,e.y+.1,e.z+Math.cos(e.fa)*.55,0xcbb8e0,2,2.2)}}
 if(ph==3&&w<.45){const q=1-w/.45;u.hd.rotation.z=Math.sin(t*16)*.3*q;u.hd.rotation.x=.2*q;e.dz=(e.dz||0)-dt;if(e.dz<=0){e.dz=.14;burst(e.x+Math.sin(t*9)*.35,e.y+1.35,e.z+Math.cos(t*9)*.35,0xffe66b,1,.6)}}else u.hd.rotation.z=0}
function grnAnim(e,dt){const SRx=TM?SR*1.55:SR,u=e.g.userData,t=e.tm,ph=e.ph|0,W=1.4,rt=Math.min(1,dt*(ph==2?34:ph==1?7:5));
const wsp=Math.hypot(e.x-(e.lx==null?e.x:e.lx),e.z-(e.lz==null?e.z:e.lz))/Math.max(dt,1e-4);e.lx=e.x;e.lz=e.z;e.wsp=(e.wsp||0)+((TM&&ph==0&&e.alive!==false&&wsp>.2&&wsp<6?Math.min(1,wsp/.9):0)-(e.wsp||0))*Math.min(1,dt*7);const w=e.wsp;e.wph=(e.wph||0)+dt*w*4.6;const wsn=Math.sin(e.wph);if(w>.5&&e.wsg!=null&&wsn*e.wsg<0&&Math.hypot(pl.x-e.x,pl.z-e.z)<26){burst(e.x+(Math.random()-.5)*.8,e.y+.05,e.z+(Math.random()-.5)*.8,0xa89870,2,2);if(Math.hypot(pl.x-e.x,pl.z-e.z)<12)shk=Math.max(shk,.06)}e.wsg=wsn;
const inh=ph==1?Math.min(1,Math.max(0,(e.ac-(SCD-W))/W)):0,ei=inh*inh*(3-2*inh);
e.sH=(e.sH||0)+((ph==1?-.8*ei:ph==2?.5:0)-(e.sH||0))*rt;e.sB=(e.sB||0)+((ph==1?-.2*ei:ph==2?.5:0)-(e.sB||0))*rt;
u.hd.rotation.x=.4+e.sH+(ph==1?Math.sin(t*55)*.03*inh:Math.sin(t*1.6)*.05);u.hd.rotation.y=ph==0?Math.sin(t*.7)*.3:u.hd.rotation.y*(1-Math.min(1,6*dt));
u.bd.rotation.x=-.4+e.sB;u.bd.position.y=.35+Math.sin(t*2.1)*.014+inh*.04+w*Math.abs(wsn)*.09;u.bd.rotation.z=w*wsn*.08;u.hd.rotation.x+=w*Math.sin(e.wph*2)*.05;u.hd.rotation.z=w*wsn*-.06;
const cl=(ph==2||(ph==1&&inh>.5)||(t%3.7)>3.58)?.1:1;u.ey.forEach(o=>o.scale.y+=(cl-o.scale.y)*Math.min(1,28*dt));
const mo=ph==2?6:ph==1?1+2.5*ei:1;u.mo.scale.y+=(mo-u.mo.scale.y)*Math.min(1,22*dt);u.no.scale.setScalar(1+Math.sin(t*38)*.12*inh);
u.tl.rotation.y=ph==2?0:Math.sin(t*(2.2+inh*10))*(.3+.3*inh)+w*Math.sin(e.wph+1)*.35;u.tl.rotation.x=ph==2?.5:0;
u.ear.forEach((r,i)=>{const s=i?1:-1;r.rotation.z=-(.25+(ph==2?.5:0)+.2*ei)*s+w*Math.sin(e.wph*2+i*1.7)*.12});
u.ll.forEach((l,i)=>l.rotation.x=(i>1&&ph==0?Math.max(0,Math.sin(t*.9+i*3)-.8)*1.2:0)+(ph==2?-.1:0)+Math.sin(t*1.3+i)*.02+w*Math.sin(e.wph+(i%2?Math.PI:0)+(i>1?Math.PI:0))*.6);
u.sk.rotation.z=ph==0?w*wsn*.06:0;if(ph==0)u.sk.scale.setScalar(1+Math.sin(t*2)*.04);else if(ph==1)u.sk.scale.setScalar(1+.3*inh);else u.sk.scale.setScalar(.5+.5*Math.min(1,e.ft/.6));
if(e.fl){const fu=ph==2?Math.min(1,e.ft/.5):-1,F=x=>2.5*(1-x)*(1-x)+1.2*Math.sin(x*Math.PI)*(1-x)+.15;e.fl.forEach((gr,i)=>{if(fu<0||fu>=1){gr.visible=false;return}const a=i/12*6.2832+.26,r=.5+(SRx-.5)*fu,y=F(fu),f2=Math.min(1,fu+.03),r2=.5+(SRx-.5)*f2;gr.visible=true;gr.position.set(Math.cos(a)*r,y,-Math.sin(a)*r);gr.rotation.set(0,a,Math.atan2(F(f2)-y,r2-r))})}
if(ph==2){if(!e.snz){e.snz=1;const ry=e.g.rotation.y;burst(e.x+Math.sin(ry)*1.9,e.y+2.1,e.z+Math.cos(ry)*1.9,0xdfffa0,12,7);if(mode=='play'&&Math.hypot(pl.x-e.x,pl.z-e.z)<30)pp('ATCHIM!',e.x,e.y+3.4,e.z,'#caff5a')}}else e.snz=0}
function mkGreen(){const g=new T.Group(),ib=new T.Group(),bd=new T.Group(),u=g.userData,m=EM[3],dm=cm(0x1f5a22),lt=cm(0xc8ff5a),cr=cm(0xe8e0b0),dk=mats.dk,wh=mats.wh,pk=mats.pink;
g.add(ib);ib.scale.setScalar(1.45);u.l=[];u.ll=[];u.ey=[];u.ear=[];ib.add(bd);bd.position.set(0,.35,-.55);bd.rotation.x=-.4;u.bd=bd;
const A=(o,x,y,z,p,rz)=>{o.position.set(x,y,z);if(rz)o.rotation.z=rz;(p||bd).add(o);return o};
A(box(1.2,.8,1.5,m),0,.5,.45);A(box(1.26,.3,1.4,dm),0,.2,.45);A(box(.9,.62,.08,cr),0,.5,1.22);A(box(.9,.1,1.2,cr),0,.04,.5);A(box(1.3,.12,1.2,dm),0,.95,.38);
for(const s of[-1,1]){A(box(.46,.55,.8,m),.55*s,.3,-.55,ib);
 const fl=new T.Group();A(fl,.45*s,.93,.25,ib);A(box(.36,.5,.36,m),0,-.25,0,fl);A(box(.32,.45,.32,m),0,-.68,.03,fl);A(box(.42,.1,.5,dm),0,-.9,.1,fl);for(const c of[-.12,0,.12])A(box(.08,.08,.14,cr),c,-.88,.38,fl);u.ll.push(fl)}
for(const s of[-1,1]){const hl=new T.Group();A(hl,.55*s,.1,-.15,ib);A(box(.34,.3,.5,m),0,.1,.1,hl);A(box(.4,.1,.55,dm),0,-.05,.25,hl);for(const c of[-.12,0,.12])A(box(.08,.08,.14,cr),c,-.04,.56,hl);u.ll.push(hl)}
const hd=new T.Group();A(hd,0,.82,1.18);u.hd=hd;A(box(.82,.7,.76,m),0,0,0,hd);A(box(.5,.4,.5,m),0,-.13,.5,hd);A(box(.24,.17,.12,pk),0,-.04,.78,hd);u.no=hd.children[hd.children.length-1];u.mo=A(box(.4,.07,.06,dk),0,-.3,.78,hd);
for(const s of[-1,1]){const ew=A(box(.24,.26,.12,wh),.22*s,.12,.4,hd),ep=A(box(.12,.16,.08,dk),.22*s,.1,.46,hd);u.ey.push(ew,ep);A(box(.34,.08,.1,dk),.22*s,.3,.42,hd,.5*s);
 const ear=new T.Group();A(ear,.34*s,.42,-.1,hd);A(box(.14,.28,.14,m),0,0,0,ear);A(box(.1,.16,.1,pk),0,-.02,.05,ear);ear.rotation.z=-.25*s;u.ear.push(ear);A(box(.1,.12,.12,pk),.4*s,-.1,.3,hd)}
const sk=new T.Group();A(sk,0,.98,.4);u.sk=sk;
for(let r=0;r<4;r++)for(let c=0;c<5;c++){const k=A(new T.Mesh(CG,(r+c)%3?m:dm),(c-2)*.25,0,(r-1.5)*.38,sk);k.scale.set(1.6,1.5+((r+c)%2)*.5,1.6);if(!((r+c)&1))A(new T.Mesh(CG,lt),(c-2)*.25,.3,(r-1.5)*.38,sk).scale.setScalar(.7)}
for(const s of[-1,1])for(let i=0;i<3;i++){const k=A(new T.Mesh(CG,m),.68*s,.78,.4+(i-1)*.42);k.rotation.z=-.9*s;k.scale.setScalar(1.3)}
const tl=new T.Group();A(tl,0,.35,-.4);u.tl=tl;A(box(.3,.3,.5,m),0,0,-.2,tl);A(box(.2,.2,.4,dm),0,-.02,-.55,tl);const tk=A(new T.Mesh(CG,lt),0,.03,-.85,tl);tk.rotation.x=-1.4;tk.scale.setScalar(1.2);return g}
function mkNew(t){if(t>=17)return mkSea(t);const g=new T.Group(),u=g.userData,m=EM[t],dk=mats.dk,wh=mats.wh;u.l=[];
const a=(o,x,y,z,p,rz)=>{o.position.set(x,y,z);if(rz)o.rotation.z=rz;(p||g).add(o);return o},eye=(p,x,y,z,s)=>{a(box(.2*s,.22*s,.1,wh),x,y,z,p);a(box(.1*s,.12*s,.06,dk),x,y-.02,z+.05,p)};
if(t==7){const pot=cm(0x9a4f2e),pot2=cm(0xc56a3e),soil=cm(0x4a2c18),st=cm(0x3f9a3a),st2=cm(0x2d7a30),pt=cm(0xff5a8a),pt2=cm(0xff9ec0),yl=cm(0xffd23f),br=cm(0x6a3a1a),pl2=cm(0xf4b84a),rd=cm(0x8a1f1a),rd2=cm(0xd0402a),em=new T.MeshBasicMaterial({color:0xffa030}),hd=new T.Group(),sg=new T.Group(),s2=new T.Group(),s3=new T.Group();
 a(box(.84,.14,.84,pot2),0,.07,0);a(box(.78,.36,.78,pot),0,.29,0);a(box(.98,.14,.98,pot2),0,.54,0);a(box(.86,.05,.86,soil),0,.62,0);for(const x of[-.26,0,.26]){a(box(.14,.14,.02,yl),x,.3,.4);a(box(.14,.14,.02,yl),x,.3,-.4)}
 a(sg,0,.62,0);u.sg=sg;a(box(.17,.44,.17,st),0,.22,0,sg);a(s2,0,.42,0,sg);s2.rotation.z=-.14;a(box(.15,.44,.15,st),0,.22,0,s2);a(s3,0,.42,0,s2);s3.rotation.z=.22;a(box(.14,.38,.14,st2),0,.19,0,s3);
 for(const s of[-1,1]){a(box(.52,.07,.26,st2),.34*s,.22,.04,sg,.5*s);a(box(.44,.02,.05,st),.36*s,.24,.04,sg,.5*s);a(box(.3,.06,.2,st),.22*s,.18,.02,s2,.4*s)}for(let i=0;i<3;i++){a(box(.05,.1,.05,rd),.09,.12+i*.14,.08,sg);a(box(.05,.1,.05,rd),-.09,.2+i*.14,-.08,sg)}
 a(hd,0,.46,0,s3);u.hd=hd;
 for(let i=0;i<10;i++){const q=i/10*6.283;a(box(.3,.52,.1,i%2?pt:pt2),Math.cos(q)*.64,Math.sin(q)*.64,-.14,hd,q-1.5708)}for(let i=0;i<8;i++){const q=(i+.5)/8*6.283;a(box(.24,.4,.1,i%2?pt2:pt),Math.cos(q)*.5,Math.sin(q)*.5,-.06,hd,q-1.5708)}
 a(box(.86,.86,.26,br),0,0,0,hd);a(box(.7,.7,.06,pl2),0,0,.15,hd);for(const[x,y]of[[-.3,.3],[.3,.3],[-.3,-.3],[.3,-.3]])a(box(.06,.06,.03,br),x,y,.19,hd);
 eye(hd,-.2,.14,.2,1);eye(hd,.2,.14,.2,1);for(const s of[-1,1])a(box(.28,.06,.06,dk),.2*s,.31,.22,hd,.4*s);a(box(.1,.06,.04,pt2),-.33,-.02,.19,hd);a(box(.1,.06,.04,pt2),.33,-.02,.19,hd);
 a(box(.38,.38,.4,rd),0,-.13,.38,hd);a(box(.5,.5,.1,rd2),0,-.13,.62,hd);a(box(.3,.3,.04,dk),0,-.13,.68,hd);u.em=a(box(.2,.2,.04,em),0,-.13,.7,hd)}
else if(t==8){const bl=cm(0xd8fbff),dm=cm(0x1d8a9a),lt=cm(0x5fd8e6),rd=cm(0xd62a2f),rd2=cm(0xff5a5a),pk=cm(0xff9ab0);
a(box(1,.5,.86,m),0,.42,0);a(box(.84,.3,.74,lt),0,.7,-.04);a(box(.7,.1,.7,bl),0,.18,.06);a(box(.66,.34,.1,bl),0,.4,.43);for(const[x,z,w]of[[-.24,-.12,.2],[.2,-.2,.24],[.02,.08,.16],[-.1,-.3,.14]])a(box(w,.06,w,dm),x,.87,z);
a(box(.86,.4,.6,m),0,.86,.3);a(box(.7,.08,.5,lt),0,1.08,.3);a(box(.62,.05,.06,dk),0,.74,.62);for(const s of[-1,1]){a(box(.1,.1,.05,pk),.37*s,.8,.61);a(box(.3,.26,.3,m),.28*s,1.1,.34);eye(null,.28*s,1.12,.51,1.3);a(box(.3,.07,.08,dk),.28*s,1.31,.47,null,.3*s);a(box(.05,.05,.05,dk),.12*s,.78,.62)}
a(box(.9,.14,.64,rd),0,.97,.3);a(box(.9,.04,.66,rd2),0,1.03,.3);a(box(.12,.12,.06,rd2),-.3,.97,.63);a(box(.12,.12,.06,rd2),.3,.97,.63);a(box(.22,.22,.18,rd),0,.97,-.04);a(box(.14,.42,.06,rd),-.1,.76,-.1,null,.5);a(box(.14,.36,.06,rd),.13,.8,-.12,null,-.4);a(box(.14,.06,.07,rd2),-.2,.56,-.1,null,.5);a(box(.14,.06,.07,rd2),.22,.64,-.12,null,-.4);
for(const s of[-1,1]){a(box(.16,.34,.16,m),.5*s,.32,.4);a(box(.2,.07,.12,dm),.5*s,.14,.5);for(const k of[-1,0,1])a(box(.05,.05,.07,lt),(.5+k*.07)*s,.12,.58);
a(box(.36,.5,.52,m),.62*s,.42,-.14);a(box(.3,.16,.5,lt),.62*s,.64,-.1);a(box(.26,.12,.62,m),.64*s,.14,.14);a(box(.44,.1,.44,dm),.64*s,.06,.44);for(const k of[-1,0,1])a(box(.1,.08,.14,lt),(.64+k*.12)*s,.06,.72);a(box(.12,.04,.5,dm),.64*s,.2,.1)}}
else if(t==10){const wt=cm(0xf4f4f4),cr=cm(0xe3ecf5),og=cm(0xff9a2a),og2=cm(0xe8801a),rd=cm(0xe8503a),bl2=cm(0x3f6ab0),pk2=cm(0xffa8c0),dk2=cm(0x1c2436),sn=cm(0xffffff),bd=new T.Group();a(bd,0,0,0);u.bd=bd;u.ey=[];
 a(box(.86,.3,.64,m),0,.28,0,bd);a(box(.96,.5,.72,m),0,.65,0,bd);a(box(.8,.34,.62,m),0,1.0,0,bd);
 a(box(.5,.28,.12,cr),0,.3,.33,bd);a(box(.62,.5,.12,wt),0,.65,.37,bd);a(box(.46,.32,.12,cr),0,1.0,.33,bd);
 a(box(.34,.12,.34,dk2),0,.2,-.46,bd).rotation.x=.3;a(box(.2,.1,.2,dk2),0,.3,-.62,bd);
 u.fl=[-1,1].map(s=>{const f=new T.Group();a(f,.56*s,.95,0,bd);a(box(.16,.3,.34,m),.04*s,-.12,0,f);a(box(.14,.3,.3,dk2),.07*s,-.38,.02,f);a(box(.12,.1,.26,m),.08*s,-.56,.04,f);return f});
 u.ft=[-1,1].map(s=>{const f=new T.Group();a(f,.24*s,.08,.08,bd);a(box(.3,.1,.34,og),0,0,.06,f);for(const x of[-.09,0,.09])a(box(.07,.07,.12,og2),x,-.01,.26,f);return f});
 a(box(.98,.14,.74,rd),0,1.2,0,bd);for(const x of[-.3,0,.3])a(box(.1,.15,.76,wt),x,1.2,0,bd);
 const sc=new T.Group();a(sc,.32,1.16,.38,bd);u.sc=sc;a(box(.16,.5,.08,rd),0,-.25,0,sc);a(box(.17,.07,.09,wt),0,-.34,0,sc);a(box(.16,.06,.1,rd),0,-.5,0,sc);
 const hd=new T.Group();a(hd,0,1.5,.04,bd);u.hd=hd;a(box(.7,.54,.6,m),0,0,0,hd);a(box(.72,.12,.62,dk2),0,.28,0,hd);a(box(.5,.36,.12,wt),0,-.02,.31,hd);
 for(const s of[-1,1]){const ew=a(box(.18,.2,.1,wh),.17*s,.06,.38,hd),ep=a(box(.09,.12,.06,dk),.17*s,.04,.43,hd);a(box(.04,.04,.04,wh),.19*s,.09,.46,hd);u.ey.push(ew,ep);a(box(.22,.06,.08,dk2),.17*s,.2,.38,hd,.4*s);a(box(.12,.09,.05,pk2),.29*s,-.08,.34,hd)}
 a(box(.24,.1,.32,og),0,-.05,.5,hd);const bk=new T.Group();a(bk,0,-.1,.4,hd);u.bk=bk;a(box(.2,.06,.24,og2),0,0,.1,bk);
 a(box(.74,.16,.64,bl2),0,.35,0,hd);a(box(.76,.07,.66,wt),0,.28,0,hd);a(box(.6,.12,.5,bl2),0,.47,0,hd);a(box(.16,.16,.16,wt),0,.6,0,hd);
 u.md=a(box(.9,.34,.5,sn),0,.14,.85);u.mr=[-1,1].map(s=>a(box(.3,.22,.9,sn),.62*s,.1,.3));u.md.visible=false;u.mr.forEach(q=>q.visible=false)}
else if(t==11){const lg=cm(0xb8ec7a),dg=cm(0x4f8a2e),bl=cm(0xeaf4b4),sp=cm(0x3a6e22),pk=cm(0xe85a7a),pk2=cm(0xf49aae),gd=cm(0xffd23a),wb=cm(0x8fd05a),sac=cm(0xf2d27a),bd=new T.Group(),hd=new T.Group(),jw=new T.Group(),tg=new T.Group(),tp=new T.Group();a(bd,0,0,0);u.bd=bd;u.hl=[];u.ey=[];u.ld=[];
 a(box(1.0,.5,.9,m),0,.42,0,bd);a(box(.86,.16,.8,dg),0,.7,-.02,bd);a(box(.72,.3,.72,bl),0,.26,.08,bd);a(box(.62,.1,.62,lg),0,.1,0,bd);a(box(.07,.04,.7,lg),-.13,.79,0,bd);a(box(.07,.04,.7,lg),.13,.79,0,bd);
 for(const[x,z,w]of[[-.27,-.14,.2],[.22,.06,.22],[-.04,-.32,.16],[.3,-.26,.14],[-.3,.22,.12],[.02,.2,.12]])a(box(w,.06,w,sp),x,.8,z,bd);
 for(const[x,z]of[[-.4,.02],[.42,-.1],[.1,-.4],[-.14,.32],[.32,.3]])a(box(.1,.1,.1,lg),x,.72,z,bd);
 a(hd,0,.58,.42,bd);u.hd=hd;a(box(.88,.4,.56,m),0,0,0,hd);a(box(.82,.1,.5,dg),0,.2,0,hd);a(box(.72,.16,.1,lg),0,-.04,.3,hd);
 u.th=a(box(.46,.2,.3,sac),0,-.24,.12,hd);a(box(.36,.05,.24,cm(0xe0b85a)),0,-.3,.12,hd);
 for(const s of[-1,1]){const eg=new T.Group();a(eg,.3*s,.3,.08,hd);u.ey.push(eg);a(box(.32,.3,.32,m),0,0,0,eg);a(box(.24,.24,.12,gd),0,.02,.18,eg);a(box(.07,.2,.06,dk),0,.02,.25,eg);a(box(.05,.05,.04,wh),.05*s,.09,.27,eg);a(box(.34,.04,.34,sp),0,-.15,0,eg);const ld=a(box(.36,.16,.36,dg),0,.12,0,eg);u.ld.push(ld);
  a(box(.06,.05,.06,dk),.12*s,.14,.3,hd);a(box(.14,.1,.04,pk2),.4*s,-.06,.2,hd)}
 a(jw,0,-.12,.18,hd);u.jaw=jw;a(box(.72,.1,.46,m),0,0,.08,jw);a(box(.62,.06,.4,pk),0,.06,.08,jw);a(box(.44,.08,.1,pk2),0,.05,.3,jw);
 a(tg,0,-.1,.3,hd);u.tg=tg;{const tb=box(.15,.1,1,cm(0xe85a7a));tb.position.z=.5;tg.add(tb)}tg.scale.z=.001;
 u.tip=a(tp,0,-.1,.3,hd);a(box(.28,.2,.28,cm(0xff7a9a)),0,0,0,tp);a(box(.1,.1,.1,wh),.07,.07,.14,tp);tp.visible=false;
 for(const s of[-1,1]){a(box(.2,.46,.22,m),.4*s,.22,.38,bd);a(box(.14,.1,.14,dg),.4*s,.5,.38,bd);a(box(.28,.08,.3,wb),.4*s,.04,.5,bd);for(let i=-1;i<=1;i++)a(box(.06,.06,.16,lg),(.4+i*.09)*s,.04,.68,bd);
  const hl=new T.Group();a(hl,.54*s,.34,-.18,bd);u.hl.push(hl);a(box(.34,.52,.6,m),0,0,0,hl);a(box(.36,.1,.4,dg),0,.28,.04,hl);a(box(.2,.2,.62,sp),.04*s,.0,-.04,hl);a(box(.2,.1,.5,lg),0,-.24,.22,hl);a(box(.34,.06,.34,wb),0,-.3,.5,hl);for(let i=-1;i<=1;i++)a(box(.07,.06,.22,lg),i*.12,-.3,.7,hl)}}
else if(t==13){const lv2=new T.MeshLambertMaterial({color:0xff6a1a,emissive:0xff4a10,emissiveIntensity:.8}),lv3=new T.MeshBasicMaterial({color:0xffd24a}),dkb=cm(0x241e1c),rk2=cm(0x504640),rk3=cm(0x3a322e),rk4=cm(0x6a5c52),bd=new T.Group(),ar=[new T.Group(),new T.Group()],hd=new T.Group();a(bd,0,0,0);u.bd=bd;u.gm=lv2;u.ar=ar;u.lg=[];u.fl=[];u.hd=hd;
 for(const s of[-1,1]){const lg=new T.Group();a(lg,.34*s,.82,0,bd);u.lg.push(lg);a(box(.5,.5,.52,m),0,-.28,0,lg);a(box(.56,.14,.58,rk2),0,-.02,0,lg);a(box(.3,.08,.04,lv2),0,-.26,.28,lg);a(box(.44,.34,.48,rk3),0,-.6,.03,lg);a(box(.58,.16,.72,dkb),0,-.74,.1,lg);for(const x of[-.19,0,.19])a(box(.12,.1,.12,lv2),x,-.74,.46,lg);a(box(.1,.3,.04,lv2),.14*s,-.55,-.22,lg,.15*s)}
 a(box(1.04,.3,.72,dkb),0,.94,0,bd);a(box(1.0,.07,.76,lv2),0,1.1,0,bd);for(const x of[-.3,0,.3])a(box(.16,.16,.1,rk4),x,.94,.37,bd);
 a(box(1.26,.5,.84,m),0,1.38,0,bd);a(box(1.54,.58,.94,rk2),0,1.86,0,bd);a(box(1.34,.12,.9,rk4),0,2.2,0,bd);a(box(1.6,.07,.96,dkb),0,1.58,0,bd);
 a(box(.54,.54,.12,dkb),0,1.82,.5,bd);u.core=a(box(.36,.36,.1,lv3),0,1.82,.57,bd);a(box(.56,.05,.14,dkb),0,1.82,.58,bd);a(box(.05,.56,.14,dkb),0,1.82,.58,bd);
 for(const[x,y,rz,h]of[[-.5,1.4,.35,.5],[.46,1.34,-.3,.42],[-.2,2.0,-.25,.34],[.52,1.96,.3,.36],[-.55,1.9,-.4,.3]]){a(box(.07,h,.06,lv2),x,y,.44,bd,rz);a(box(.07,h*.8,.06,lv2),x*-.8,y-.1,-.44,bd,-rz)}
 for(const[x,y]of[[-.6,1.4],[.62,1.5],[-.3,2.0],[.3,1.26]])a(box(.22,.2,.12,rk3),x,y,.45,bd);
 for(const s of[-1,1]){a(box(.66,.52,.76,rk2),1.04*s,2.04,0,bd);a(box(.74,.1,.84,lv2),1.04*s,1.78,0,bd);a(box(.5,.12,.6,rk4),1.04*s,2.34,0,bd);const k=a(new T.Mesh(CG,dkb),1.04*s,2.62,0,bd);k.scale.set(1.5,2.2,1.5);const k2=a(new T.Mesh(CG,dkb),1.3*s,2.4,.2,bd);k2.scale.set(1,1.4,1);k2.rotation.z=-.6*s;const k3=a(new T.Mesh(CG,dkb),1.3*s,2.4,-.2,bd);k3.scale.set(1,1.4,1);k3.rotation.z=-.6*s}
 for(let i=0;i<2;i++){const s=i?1:-1,G=ar[i];G.position.set(1.06*s,1.9,0);bd.add(G);a(box(.42,.62,.44,m),0,-.36,0,G);a(box(.36,.1,.36,lv2),0,-.74,0,G);a(box(.54,.62,.56,rk2),0,-1.1,0,G);a(box(.6,.08,.6,dkb),0,-.82,0,G);a(box(.68,.5,.64,rk3),0,-1.62,0,G);for(const x of[-.22,0,.22])a(box(.16,.16,.16,rk4),x,-1.46,.34,G);for(const x of[-.2,.2]){a(box(.08,.26,.08,lv2),x,-1.98,.2,G)}a(box(.4,.08,.04,lv2),0,-1.3,.33,G)}
 a(hd,0,2.46,.06,bd);a(box(.64,.5,.58,m),0,0,0,hd);a(box(.72,.12,.64,dkb),0,.2,.04,hd);a(box(.54,.14,.46,rk3),0,-.24,.06,hd);for(const x of[-.18,-.06,.06,.18])a(box(.07,.1,.05,lv2),x,-.15,.33,hd);
 for(const s of[-1,1]){a(box(.2,.1,.06,lv3),.16*s,.05,.31,hd,-.35*s);a(box(.26,.06,.07,dkb),.16*s,.14,.32,hd,-.35*s);a(box(.14,.3,.14,dkb),.28*s,.36,-.02,hd,-.3*s);a(box(.1,.26,.1,dkb),.4*s,.62,-.02,hd,-.6*s);const hn=new T.Mesh(CG,rk4);hn.position.set(.5*s,.84,-.02);hn.rotation.z=-.9*s;hn.scale.set(1,1.6,1);hd.add(hn)}
 for(const[x,h]of[[-.14,.3],[0,.46],[.14,.28]]){const f=a(box(.14,h,.14,lv2),x,.38+h/2,-.12,hd);u.fl.push(f)}
 for(const s of[-1,1]){a(box(.22,.44,.22,dkb),.4*s,2.36,-.52,bd);a(box(.26,.08,.26,lv2),.4*s,2.6,-.52,bd)}
 a(box(.9,.5,.2,rk3),0,1.8,-.5,bd);for(const x of[-.3,0,.3])a(box(.08,.4,.06,lv2),x,1.8,-.62,bd)}
else if(t==14){const A=(o,x,y,z,p,rx,ry,rz)=>{o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;(p||g).add(o);return o},
 lv2=new T.MeshLambertMaterial({color:0xff6a1a,emissive:0xff4a10,emissiveIntensity:.8}),tip=new T.MeshBasicMaterial({color:0xffd24a}),dk2=cm(0x2a1a14),bl=cm(0xffd9a0),m2=cm(0xc8381a),gr1=cm(0xff5a4a),gr2=cm(0xffa890),tt=cm(0xfff4e0),gold=new T.MeshBasicMaterial({color:0xffc21a}),
 bd=new T.Group(),hd=new T.Group(),jw=new T.Group(),tl=new T.Group();A(bd,0,0,0);u.bd=bd;u.gm=lv2;u.hd=hd;u.jw=jw;u.tl=tl;u.sp=[];u.ts=[];u.lg=[];u.ey=[];u.gl=[[],[]];u.cr=[];
 /* corpo: cadeia de segmentos para ondular */
 let par=bd,pz=.3;for(let i=0;i<4;i++){const s=new T.Group();A(s,0,i==0?.34:0,i==0?.3:-.27,par);u.sp.push(s);const w=.58-i*.04,hh2=.32-i*.025;
  A(box(w,hh2,.34,m),0,0,0,s);A(box(w*.6,.05,.28,dk2),0,hh2/2+.01,0,s);A(box(w*.9,.07,.3,bl),0,-hh2/2-.02,0,s);
  for(const sx of[-1,1]){A(box(.06,.1,.12,lv2),sx*(w/2+.01),.02,0,s);A(box(.05,.05,.1,dk2),sx*(w/2+.01),-.08,0,s)}
  const k=new T.Mesh(CG,dk2);A(k,0,hh2/2+.08,0,s);k.scale.set(.55,.6,.55);const kt=A(box(.05,.05,.05,tip),0,hh2/2+.16,0,s);u.cr.push(kt);par=s}
 /* cauda */
 A(tl,0,0,-.2,par);let tp=tl;for(let i=0;i<4;i++){const s=new T.Group();if(i)A(s,0,0,-.24,tp);else s.position.set(0,0,0),tp.add(s);u.ts.push(s);const w=.3-i*.05;A(box(w,w*.85,.28,m),0,-.02*i,-.12,s);A(box(w*.6,.04,.22,i%2?dk2:m2),0,w*.43-.02*i,-.12,s);A(box(w*.9,.05,.24,bl),0,-w*.42-.02*i,-.12,s);tp=s}
 {const f=new T.Mesh(CG,lv2);A(f,0,0,-.34,tp,-1.5708);f.scale.set(.9,1.5,.9);const f2=new T.Mesh(CG,tip);A(f2,0,0,-.3,tp,-1.5708);f2.scale.set(.5,.9,.5);u.tf=[f,f2]}
 /* cabeça */
 A(hd,0,.02,.26,u.sp[0]);A(box(.54,.24,.42,m),0,0,.12,hd);A(box(.34,.04,.3,dk2),0,.14,.1,hd);A(box(.42,.17,.26,m),0,-.02,.4,hd);A(box(.36,.04,.1,m2),0,.08,.52,hd);A(box(.5,.06,.2,m2),0,.13,.28,hd);
 for(const s of[-1,1]){A(box(.05,.05,.05,lv2),.07*s,.04,.55,hd);A(box(.03,.05,.03,tt),.1*s,-.08,.52,hd);const ey=new T.Group();A(ey,.21*s,.17,.12,hd);u.ey.push(ey);A(box(.17,.15,.17,m2),0,0,0,ey);A(box(.12,.12,.06,gold),0,.0,.085,ey);A(box(.035,.1,.04,dk2),0,0,.12,ey);A(box(.2,.05,.2,dk2),0,.1,-.01,ey,0,0,.25*s)}
 A(jw,0,-.1,.14,hd);A(box(.44,.07,.4,m2),0,0,.2,jw);A(box(.34,.04,.3,bl),0,.04,.22,jw);for(const s of[-1,1])A(box(.03,.04,.03,tt),.1*s,.06,.38,jw);
 u.mo=A(box(.28,.06,.3,lv2),0,-.03,.34,hd);
 for(const s of[-1,1]){for(let i=0;i<3;i++){const gp=new T.Group();A(gp,.3*s,.04+i*.02,.02,hd);u.gl[s<0?0:1].push({g:gp,r:i});A(box(.26,.035,.09,i==1?gr1:gr2),.13*s,0,0,gp);A(box(.1,.035,.1,gr1),.3*s,0,0,gp);A(box(.04,.04,.04,tip),.37*s,0,0,gp);gp.rotation.z=(.35-i*.35);gp.userData.bz=gp.rotation.z}}
 /* pernas */
 for(const[x,z,sp2]of[[-.3,.3,0],[.3,.3,1],[-.28,-.3,2],[.28,-.3,3]]){const s=x<0?-1:1,l=new T.Group();A(l,x,.18,z,sp2<2?u.sp[0]:u.sp[2]);l.position.y=-.1;u.lg.push(l);A(box(.15,.12,.2,m),s*.09,0,0,l);A(box(.12,.2,.12,m2),s*.16,-.12,0,l);A(box(.22,.05,.24,dk2),s*.18,-.24,.04,l);for(const tx of[-.07,0,.07])A(box(.04,.04,.1,dk2),s*.18+tx,-.24,.2,l);A(box(.06,.06,.06,lv2),s*.24,-.02,0,l)}
 hd.userData.pz=hd.position.z;
 u.cf=t=>{const c=t%6.4,ph=c>3.2&&c<3.9?1:c>=3.9&&c<4.3?2:0,wt=ph==1?c-3.2:ph==2?c-3.9:0;salAnim({g,tm:t,x:0,y:0,z:0,ph,wt,mvOv:ph?0:1.1,cat:1},.016)}}
else if(t==15){const sn=m,sn2=cm(0xdfe9f5),cl=cm(0x20242e),og=cm(0xff8a1f),og2=cm(0xe06a10),rd=cm(0xd8433a),rd2=cm(0x9a2a2a),bu=cm(0x3f6ab0),bu2=cm(0x8fb8f0),br=cm(0x5a3a1c),ice=new T.MeshBasicMaterial({color:0x9fe8ff}),bd=new T.Group();a(bd,0,0,0);u.bd=bd;
 a(box(.84,.16,.84,sn2),0,.08,0,bd);a(box(1.06,.4,1.06,sn),0,.36,0,bd);a(box(.86,.14,.86,sn2),0,.63,0,bd);a(box(.62,.12,.62,sn2),0,.76,0,bd);a(box(.84,.32,.84,sn),0,.98,0,bd);a(box(.62,.12,.62,sn2),0,1.2,0,bd);
 for(let i=0;i<3;i++)a(box(.11,.11,.06,cl),0,.86+i*.16,.43,bd);a(box(.16,.12,.1,sn2),.3,.3,.54,bd);a(box(.12,.1,.08,sn2),-.34,.46,.54,bd);
 a(box(.92,.14,.92,rd),0,1.32,0,bd);a(box(.94,.05,.94,rd2),0,1.38,0,bd);const sc=new T.Group();a(sc,.3,1.3,.47,bd);u.sc=sc;a(box(.2,.5,.08,rd),0,-.25,0,sc);a(box(.21,.07,.09,rd2),0,-.1,0,sc);a(box(.2,.07,.09,rd2),0,-.36,0,sc);
 const hd=new T.Group();a(hd,0,1.68,0,bd);u.hd=hd;a(box(.66,.46,.64,sn),0,0,0,hd);a(box(.52,.1,.52,sn2),0,-.26,0,hd);a(box(.5,.1,.5,sn2),0,.27,0,hd);u.ey=[];
 for(const s of[-1,1]){u.ey.push(a(box(.15,.14,.06,ice),.15*s,.06,.33,hd));a(box(.2,.05,.05,cl),.15*s,.18,.33,hd,.4*s)}
 a(box(.1,.1,.2,og),0,-.04,.42,hd);a(box(.07,.07,.2,og2),0,-.04,.58,hd);for(let i=-2;i<=2;i++)a(box(.06,.06,.05,cl),i*.08,-.15-(Math.abs(i)==2?0:.03),.33,hd);
 a(box(.7,.18,.68,bu),0,.36,0,hd);a(box(.72,.07,.7,bu2),0,.28,0,hd);a(box(.52,.12,.5,bu),0,.5,0,hd);a(box(.18,.18,.18,sn2),0,.65,0,hd);
 u.ar=[-1,1].map(s=>{const g2=new T.Group();a(g2,.5*s,1.0,0,bd);a(box(.7,.07,.07,br),.35*s,0,0,g2);a(box(.2,.05,.05,br),.68*s,.08,0,g2,.7*s);a(box(.18,.05,.05,br),.68*s,-.08,0,g2,-.7*s);g2.rotation.z=-.6*s;return g2});
 u.hb=a(box(.42,.42,.42,sn),0,2.7,0,bd);for(const[x,y,z]of[[.22,.14,.22],[-.2,-.12,.22],[.12,.2,-.2]])a(box(.12,.12,.12,ice),x,y,z,u.hb);u.hb.visible=false}
else if(t==16){const sh=cm(0xa86a2a),hi=cm(0xf2d896),mo=cm(0x4a1410),tt=cm(0xfff6e0),sd=cm(0xe6c27a),sd2=cm(0xc9a05a),wm=new T.Group();a(wm,0,0,0);u.wm=wm;u.sg=[];
 for(let i=0;i<5;i++){const w=1.04-i*.06,gr=new T.Group();a(gr,0,.2+i*.34,0,wm);a(box(w,.32,w,m),0,0,0,gr);a(box(w+.07,.08,w+.07,i%2?sh:hi),0,.17,0,gr);for(const[x,z]of[[1,1],[-1,1]])a(box(.14,.2,.1,sh),x*w*.5,0,z*w*.5,gr);const k=a(new T.Mesh(CG,sh),0,.12,-w/2-.04,gr);k.rotation.x=-1.2;k.scale.set(.7,.8,.7);u.sg.push(gr)}
 const hd=new T.Group();a(hd,0,1.98,.05,wm);u.hd=hd;hd.rotation.x=.3;a(box(.8,.55,.8,m),0,0,0,hd);a(box(.86,.1,.86,hi),0,.3,0,hd);a(box(.8,.1,.12,sh),0,.2,.4,hd);
 a(box(.56,.34,.1,mo),0,-.02,.42,hd);for(let i=0;i<4;i++)a(box(.09,.14,.08,tt),-.21+i*.14,.14,.46,hd);
 const jw=new T.Group();a(jw,0,-.2,.38,hd);u.jw=jw;a(box(.6,.14,.42,m),0,-.07,0,jw);a(box(.5,.06,.3,mo),0,.0,.02,jw);for(let i=0;i<4;i++)a(box(.09,.12,.08,tt),-.21+i*.14,.04,.2,jw);
 u.ey=[];for(const s of[-1,1]){a(box(.16,.16,.08,wh),.3*s,.2,.38,hd);u.ey.push(a(box(.08,.1,.06,dk),.3*s,.19,.43,hd));(u.vbr=u.vbr||[]).push(a(box(.2,.05,.06,dk),.3*s,.34,.38,hd,-.3*s))}
 u.ho=a(box(1.9,.05,1.9,sd2),0,.03,0);u.ho.visible=false;for(let i=0;i<8;i++){const q=i/8*6.283;a(box(.2,.12,.2,i%2?sd:sd2),Math.cos(q)*.95,.07,Math.sin(q)*.95,u.ho.parent)}
 wm.visible=false;const md=new T.Group();a(md,0,0,0);u.md=md;a(box(.74,.16,.74,sd),0,.08,0,md);a(box(.44,.16,.44,sd2),0,.22,0,md);a(box(.16,.12,.16,hi),.14,.34,.05,md);a(box(.1,.1,.1,sh),-.12,.14,.4,md);a(box(.1,.08,.1,hi),.3,.1,-.28,md)}
else if(t==12){const dk2=cm(0x5a3414),sh=cm(0x9a5a22),hi=cm(0xf2cc78),rd=cm(0xff5a2a),gw=new T.MeshLambertMaterial({color:0xff6a2a,emissive:0xff3a10,emissiveIntensity:.7}),bd=new T.Group();a(bd,0,0,0);u.bd=bd;
 a(box(.92,.3,.9,m),0,.4,.3,bd);a(box(.72,.14,.7,sh),0,.62,.3,bd);a(box(.2,.1,.74,hi),0,.7,.3,bd);a(box(.5,.08,.5,hi),0,.67,.3,bd);for(const s of[-1,1]){a(box(.1,.1,.1,dk2),.14*s,.76,.5,bd);a(box(.04,.04,.04,mats.wh),.15*s,.8,.55,bd);a(box(.06,.06,.06,dk2),.34*s,.6,.62,bd);a(box(.06,.06,.06,dk2),.38*s,.58,.46,bd)}
 for(let i=0;i<4;i++){const w=.86-i*.1;a(box(w,.26,.24,m),0,.38,-.12-i*.25,bd);a(box(w-.1,.12,.2,i%2?sh:hi),0,.54,-.12-i*.25,bd);a(box(w+.04,.06,.06,dk2),0,.32,-.24-i*.25,bd)}
 for(let i=0;i<5;i++){const k=a(new T.Mesh(CG,sh),((i%2)-.5)*.34,.78,.1-i*.2,bd);k.scale.set(.7,.7,.7)}
 a(box(.5,.16,.3,dk2),0,.34,.78,bd);a(box(.3,.08,.1,rd),0,.3,.9,bd);
 for(const s of[-1,1]){a(box(.16,.16,.5,m),.4*s,.38,.95,bd);a(box(.2,.2,.14,sh),.42*s,.4,.72,bd);const cl=new T.Group();a(cl,.5*s,.42,1.3,bd);a(box(.34,.22,.36,m),0,0,0,cl);a(box(.38,.08,.3,hi),0,.13,0,cl);a(box(.12,.16,.4,sh),.1*s,0,.34,cl);a(box(.1,.12,.36,dk2),-.1*s,0,.32,cl);a(box(.06,.1,.12,hi),.1*s,0,.56,cl);u.cl=(u.cl||[]).concat(cl);
  for(const z of[.4,.15,-.1,-.35]){const l=new T.Group();a(l,.5*s,.3,z+.1,bd);a(box(.44,.09,.09,m),.22*s,0,0,l);a(box(.09,.34,.09,sh),.44*s,-.14,0,l);a(box(.14,.06,.14,dk2),.46*s,-.32,.02,l);u.l.push(l)}}
 const t1=new T.Group();a(t1,0,.5,-.5,bd);u.t1=t1;a(box(.28,.28,.4,m),0,0,-.2,t1);a(box(.32,.1,.12,sh),0,0,-.08,t1);a(box(.1,.1,.3,hi),0,.16,-.2,t1);const t2=new T.Group();a(t2,0,0,-.4,t1);u.t2=t2;a(box(.24,.24,.4,m),0,0,-.2,t2);a(box(.28,.1,.12,sh),0,0,-.08,t2);const t3=new T.Group();a(t3,0,0,-.4,t2);u.t3=t3;a(box(.22,.22,.4,m),0,0,-.2,t3);a(box(.26,.1,.12,sh),0,0,-.08,t3);a(box(.3,.3,.28,gw),0,0,-.52,t3);a(new T.Mesh(CG,dk2),0,0,-.8,t3).rotation.x=-1.57;t1.rotation.x=.8;t2.rotation.x=.9;t3.rotation.x=.9}
else{const A=(o,x,y,z,p,rx,ry,rz)=>{o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(ry)o.rotation.y=ry;if(rz)o.rotation.z=rz;(p||g).add(o);return o},
 sk1=cm(0xa9b968),sk2=cm(0x86994a),sk3=cm(0xcfdc8c),bel=cm(0xf0e2b0),bel2=cm(0xd8c48a),sh1=cm(0x4f8a3c),sh2=cm(0x3d6f30),sh3=cm(0x78b455),pl=cm(0xc9a45c),pl2=cm(0xe6c883),rim=cm(0x6a4a28),rim2=cm(0x8a6232),bone=cm(0xf4ecd0),bk=cm(0x23261c),pk=cm(0xff9a9a),moss=cm(0x6fbf4a),moss2=cm(0x4a9a36),cap=cm(0xe8503a),glw=new T.MeshBasicMaterial({color:0xffb23a}),
 bd=new T.Group(),sk=new T.Group(),gl=new T.Group(),hd=new T.Group(),hh=new T.Group(),tl=new T.Group(),t2=new T.Group();A(bd,0,0,0);u.bd=bd;u.sk=sk;u.gl=gl;u.hd=hd;u.hh=hh;u.tl=tl;u.t2=t2;u.lg=[];u.ey=[];
 /* plastron e borda */
 A(box(1.0,.1,1.1,bel),0,.2,0,bd);A(box(1.08,.05,1.18,bel2),0,.15,0,bd);A(box(1.34,.14,1.34,rim),0,.36,0,bd);
 for(const[x,z]of[[.64,.64],[-.64,.64],[.64,-.64],[-.64,-.64],[0,.68],[0,-.68],[.68,0],[-.68,0]])A(box(.14,.1,.14,rim2),x*.97,.36,z*.97,bd);
 /* carapaça em camadas com placas */
 A(box(1.2,.2,1.2,sh1),0,.52,0,bd);for(const s of[-1,1])for(let i=-1;i<=1;i++){A(box(.06,.15,.3,i%2?pl:pl2),.61*s,.52,i*.36,bd);A(box(.3,.15,.06,i%2?pl2:pl),i*.36,.52,.61*s,bd)}
 A(box(1.0,.18,1.0,sh2),0,.7,0,bd);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){if(i==1&&j==-1)continue;A(box(.27,.05,.27,(i+j)%2?pl:pl2),i*.31,.8,j*.31,bd)}
 A(box(.74,.16,.74,sh1),0,.86,0,bd);for(const[x,z]of[[.19,.19],[-.19,.19],[.19,-.19],[-.19,-.19]])A(box(.28,.05,.28,(x*z>0)?pl2:pl),x,.95,z,bd);
 A(box(.42,.1,.42,sh3),0,.99,0,bd);A(box(.24,.05,.24,pl2),0,1.05,0,bd);
 /* musgo e cogumelo */
 A(box(.22,.07,.22,moss),.31,.86,-.31,bd);A(box(.12,.08,.12,moss2),.36,.9,-.26,bd);A(box(.1,.06,.1,moss2),.25,.9,-.37,bd);A(box(.08,.13,.08,bone),.3,.95,-.28,bd);A(box(.22,.07,.22,cap),.3,1.03,-.28,bd);A(box(.06,.03,.06,bone),.35,1.07,-.28,bd);A(box(.05,.03,.05,bone),.25,1.07,-.3,bd);
 /* espinhos (aparecem no casco) e brilho da borda */
 A(sk,0,.95,0,bd);for(let i=0;i<6;i++){const q=i/6*6.283,k=new T.Mesh(CG,bone);A(k,Math.cos(q)*.5,.05,Math.sin(q)*.5,sk,Math.sin(q)*.5,0,-Math.cos(q)*.5);k.scale.set(.8,.95,.8)}{const k=new T.Mesh(CG,bone);A(k,0,.12,0,sk);k.scale.set(1.1,1.5,1.1)}
 for(const s of[-1,1]){const k=new T.Mesh(CG,bone);A(k,.7*s,-.45,0,sk,0,0,-1.2*s);k.scale.set(.8,.9,.8);const k2=new T.Mesh(CG,bone);A(k2,0,-.45,.7*s,sk,1.2*s,0,0);k2.scale.set(.8,.9,.8)}
 A(gl,0,.44,0,bd);A(box(1.38,.04,.04,glw),0,0,.68,gl);A(box(1.38,.04,.04,glw),0,0,-.68,gl);A(box(.04,.04,1.38,glw),.68,0,0,gl);A(box(.04,.04,1.38,glw),-.68,0,0,gl);
 /* pescoço e cabeça */
 A(hd,0,.4,.5,bd);A(box(.34,.3,.4,sk1),0,.04,.2,hd);A(box(.28,.06,.34,sk3),0,-.12,.2,hd);A(box(.3,.05,.36,sk2),0,.2,.2,hd);A(hh,0,.1,.5,hd);
 A(box(.46,.38,.46,sk1),0,0,0,hh);A(box(.3,.06,.34,sk2),0,.21,0,hh);A(box(.3,.2,.24,sk1),0,-.07,.32,hh);A(box(.3,.1,.06,sk3),0,-.1,.46,hh);A(box(.34,.06,.3,sk3),0,-.2,.28,hh);
 A(box(.05,.05,.04,bk),-.08,0,.46,hh);A(box(.05,.05,.04,bk),.08,0,.46,hh);A(box(.28,.03,.06,bk),0,-.15,.44,hh);A(box(.03,.04,.06,bk),-.15,-.13,.44,hh);A(box(.03,.04,.06,bk),.15,-.13,.44,hh);
 for(const s of[-1,1]){A(box(.09,.06,.03,pk),.22*s,-.05,.24,hh);const ey=new T.Group();A(ey,.24*s,.08,.12,hh);u.ey.push(ey);A(box(.16,.18,.12,mats.wh),0,0,0,ey);A(box(.09,.13,.06,bk),.01*s,-.01,.05,ey);A(box(.035,.035,.03,mats.wh),.03*s,.03,.09,ey);}
 for(const s of[-1,1]){A(box(.2,.06,.15,sk2),.24*s,.2,.12,hh,0,0,-.3*s)}
 /* pernas com garras */
 for(const[x,z]of[[-.5,.38],[.5,.38],[-.5,-.38],[.5,-.38]]){const l=new T.Group();A(l,x,.28,z,bd);u.lg.push(l);A(box(.3,.3,.32,sk1),0,-.08,0,l);A(box(.34,.1,.42,sk2),0,-.26,.04,l);for(const cx of[-.1,0,.1])A(box(.06,.05,.1,bone),cx,-.29,.27,l);A(box(.22,.06,.26,sk3),0,.08,0,l)}
 /* cauda */
 A(tl,0,.3,-.62,bd);A(box(.22,.2,.3,sk1),0,0,-.15,tl);A(box(.14,.06,.2,sk2),0,.1,-.15,tl);A(t2,0,0,-.3,tl);A(box(.16,.16,.26,sk1),0,0,-.13,t2);A(box(.1,.1,.16,sk2),0,0,-.3,t2);
 sk.scale.setScalar(.01);gl.scale.setScalar(.01);
 u.cf=t=>{const sv=Math.max(0,Math.min(1,Math.sin(t*.9)*2.2));turAnim({g,tm:t,x:0,y:0,z:0,sv,mvOv:1.5*(1-sv),cat:1},.016)}}
if(t==7){}
else if(t==8){const wt2=cm(0xffffff);for(let i=0;i<4;i++){const k=a(new T.Mesh(CG,cm(0xd8fbff)),(i%2-.5)*.4,.78,-.1-(i>>1)*.3);k.scale.setScalar(.8)}a(box(.9,.1,.5,cm(0xe8503a)),0,.78,.28);a(box(.2,.2,.2,wt2),0,.4,-.5)}

return g}
