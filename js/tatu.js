/* ---------- tatu ---------- */
const SK=[{n:'Verde Folha',u:1,b:['#6cae3e','#76ba48','#62a036'],s:['#3f7d2c','#4a8c33','#37701f'],k:['#2c5a1f','#336625']},{n:'Musgo',u:1,b:['#5d8f55','#689a5f','#528549'],s:['#34603a','#3d6e44'],k:['#244a2a','#2b5532']},
{n:'Menta',u:2,b:['#7fdcae','#8de6ba','#70cf9f'],s:['#3fa37a','#48b085'],k:['#2e8562','#359470']},{n:'Limão',u:3,b:['#b8de3c','#c4ea48','#a8cf30'],s:['#7a9b1f','#86a826'],k:['#5d7a14','#688720']},
{n:'Turquesa',u:5,b:['#3fb9b0','#4cc7bd','#35a9a1'],s:['#1f7f7a','#268a85'],k:['#16605c','#1b6c68']},{n:'Dourado',u:7,b:['#d9b73a','#e6c447','#c9a82f'],s:['#9a7a1a','#a8862a'],k:['#735a10','#7f6516']},
{n:'Rosa Chiclete',u:4,b:['#f09ac8','#f7a8d2','#e68ab9'],s:['#b8588c','#c4649a'],k:['#8c3a68','#984474']},{n:'Uva',u:6,b:['#9a6fd8','#a67ae2','#8c62c9'],s:['#5e3aa0','#6a44ae'],k:['#46287c','#502f88']},
{n:'Laranja',u:8,b:['#f09a3a','#f8a846','#e28a2c'],s:['#b0601a','#bc6c22'],k:['#85450f','#8f4d14']},{n:'Gelo',u:10,b:['#a8e4f5','#b8ecfa','#98d8ec'],s:['#5aa8c8','#66b4d4'],k:['#3a84a4','#4490b0']},
{n:'Fogo',u:12,b:['#e8503a','#f05e48','#d84430'],s:['#a02a1a','#ac3222'],k:['#781a0e','#842014']},{n:'Noturno',u:14,b:['#4a4f66','#555a72','#40455a'],s:['#262a3c','#2e3246'],k:['#171a28','#1e2132']},
{n:'Arco-íris',u:16,b:['#ff5b5b','#ffb84d','#f5ee5a','#6ee06e','#58b8ff','#b07aff'],s:['#7a3a9a','#3a6ab0','#2f8f4a'],k:['#222','#333']},
{n:'Casco Dourado',vf:1,get u(){return save.vfg?1:99999},b:['#6cae3e','#76ba48','#62a036'],s:['#e8c03a','#f4d558','#d9ac2a'],k:['#a8801a','#b78c20']}];
const mats={skin:M(),shell:M(),band:M(),pink:cm(0xe89a8a),belly:cm(0xe8d8b0),cl:cm(0xf1e6d0),dk:cm(0x161616),wh:cm(0xffffff)};
function applySkin(i){const s=SK[i];for(const k of['skin','shell','band'])if(mats[k].map)mats[k].map.dispose();mats.skin.map=tex(s.b);mats.shell.map=tex(s.s);mats.band.map=tex(s.k);for(const k of['skin','shell','band'])mats[k].needsUpdate=true}applySkin(save.skin);
const GM=mats;
/* junta as caixas de cada parte (por material) numa única malha: mais detalhe com poucas chamadas de desenho */
function mergeBoxes(list,mat){let np=0,ni=0;for(const e of list){np+=e.geometry.attributes.position.count;ni+=e.geometry.index.count}
const P=new Float32Array(np*3),Nn=new Float32Array(np*3),U=new Float32Array(np*2),I=new Uint16Array(ni);let po=0,io=0;
for(const e of list){const g=e.geometry,pa=g.attributes.position.array,na=g.attributes.normal.array,ua=g.attributes.uv.array,ia=g.index.array,n=g.attributes.position.count,c=Math.cos(e.rotation.z),s=Math.sin(e.rotation.z),ex=e.position.x,ey=e.position.y,ez=e.position.z;
for(let i=0;i<n;i++){const x=pa[i*3],y=pa[i*3+1],z=pa[i*3+2],nx=na[i*3],ny=na[i*3+1],o=po+i;P[o*3]=x*c-y*s+ex;P[o*3+1]=x*s+y*c+ey;P[o*3+2]=z+ez;Nn[o*3]=nx*c-ny*s;Nn[o*3+1]=nx*s+ny*c;Nn[o*3+2]=na[i*3+2];U[o*2]=ua[i*2];U[o*2+1]=ua[i*2+1]}
for(let i=0;i<ia.length;i++)I[io+i]=ia[i]+po;po+=n;io+=ia.length}
const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Nn,3));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setIndex(new T.BufferAttribute(I,1));const m=new T.Mesh(g,mat);m.castShadow=m.receiveShadow=true;return m}
function buildTatu(MM){const mats=MM?Object.assign({},GM,MM):GM;const g=new T.Group(),body=new T.Group();g.add(body);const pend=[],lids=[],PU=mats.dk.clone();
const bx=(w,h,d,m,x,y,z,p,ns,rz)=>{const e=box(w,h,d,m);e.position.set(x,y,z);if(rz)e.rotation.z=rz;pend.push([p||body,m,e]);return e};
const fin=()=>{const gs=new Map();for(const[p,m,e]of pend){if(!gs.has(p))gs.set(p,new Map());const mm=gs.get(p);if(!mm.has(m))mm.set(m,[]);mm.get(m).push(e)}
for(const[p,mm]of gs)for(const[m,l]of mm){const ok=l.every(e=>e.geometry.index&&e.geometry.attributes.position&&e.geometry.attributes.position.array&&e.rotation.x===0&&e.rotation.y===0);if(ok)p.add(mergeBoxes(l,m));else l.forEach(e=>p.add(e))}};
bx(1,.62,1.4,mats.skin,0,.66,0);bx(.74,.1,1.1,mats.belly,0,.36,0,0,1);for(const z of[-.45,-.15,.15,.45])bx(.76,.05,.12,mats.band,0,.345,z,0,1);
bx(1.06,.34,1.46,mats.shell,0,.92,0);bx(.9,.16,1.3,mats.shell,0,1.15,0);
for(const z of[-.55,-.3,-.05,.2,.45]){bx(1.12,.4,.09,mats.band,0,.94,z);for(const x of[-.25,.25])bx(.16,.06,.14,mats.shell,x,1.25,z+.1,0,1);bx(.2,.05,.12,mats.cl,0,1.24,z+.1,0,1);for(const s of[-1,1])bx(.1,.1,.18,mats.cl,.58*s,.82,z+.1,0,1)}
const head=new T.Group();head.position.set(0,.5,.8);body.add(head);bx(.56,.5,.6,mats.skin,0,0,0,head);bx(.6,.12,.44,mats.shell,0,.28,-.08,head);bx(.3,.24,.4,mats.skin,0,-.1,.4,head);bx(.22,.18,.12,mats.skin,0,-.1,.64,head);bx(.2,.16,.1,mats.pink,0,-.08,.7,head,1);bx(.62,.12,.3,mats.band,0,-.24,-.12,head);bx(.16,.03,.05,mats.dk,0,-.19,.6,head,1);
for(const s of[-1,1]){bx(.21,.26,.1,mats.dk,.2*s,.08,.292,head,1);bx(.16,.2,.1,PU,.2*s,.08,.3,head,1);bx(.06,.07,.04,mats.wh,.22*s,.14,.36,head,1);bx(.03,.03,.04,mats.wh,.18*s,.04,.36,head,1);bx(.08,.1,.06,mats.pink,.27*s,-.08,.24,head,1);bx(.05,.05,.04,mats.dk,.05*s,-.01,.77,head,1);bx(.18,.04,.08,mats.dk,.2*s,.22,.31,head,1,.15*s);
 const lid=box(.19,.23,.17,mats.skin);lid.position.set(.2*s,.08,.335);lid.visible=false;head.add(lid);lids.push(lid)}
const ears=[-1,1].map(s=>{const e=new T.Group();e.position.set(.3*s,.28,-.05);head.add(e);bx(.1,.34,.22,mats.skin,0,.15,0,e);bx(.04,.24,.14,mats.pink,.03*s,.15,.02,e,1);bx(.12,.05,.24,mats.shell,0,.33,0,e,1);return e});
const lg=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([x,z])=>{const l=new T.Group();l.position.set(.34*x,.34,.5*z);body.add(l);bx(.28,.3,.28,mats.skin,0,-.15,0,l);bx(.3,.08,.3,mats.band,0,-.03,0,l);bx(.3,.08,.34,mats.pink,0,-.3,.03,l,1);for(const c of[-.09,0,.09]){bx(.06,.06,.1,mats.cl,c,-.3,.24,l,1);bx(.04,.04,.06,mats.cl,c,-.32,.31,l,1)}return l});
const tail=new T.Group();tail.position.set(0,.6,-.72);body.add(tail);bx(.26,.24,.34,mats.skin,0,0,-.17,tail);bx(.3,.28,.07,mats.band,0,0,-.2,tail,1);
const t2=new T.Group();t2.position.set(0,0,-.34);tail.add(t2);bx(.2,.2,.3,mats.skin,0,0,-.15,t2);bx(.24,.24,.06,mats.band,0,0,-.17,t2,1);
const t3=new T.Group();t3.position.set(0,0,-.3);t2.add(t3);bx(.14,.14,.3,mats.skin,0,0,-.15,t3);bx(.1,.1,.14,mats.shell,0,0,-.34,t3,1);tail.rotation.x=.4;fin();g.scale.setScalar(.8);return{g,body,head,ears,lg,tail,lids,ts:[t2,t3],pu:PU,bo:Math.random()*3}}
const NMC={},NMM={};
function nsk(i){return NMC[i]||(NMC[i]=(q=>({b:tex(q.b),s:tex(q.s),k:tex(q.k)}))(SK[i]))}
function mkNpc(r){const a=(r()*(SK.length-1))|0,b=(r()*(SK.length-1))|0,key=a+'-'+b,MM=NMM[key]||(NMM[key]={skin:M(nsk(a).b),shell:M(nsk(b).s),band:M(nsk(a).k)}),nt=buildTatu(MM),h=nt.head,PL=[0xd8433a,0x3f9ae8,0xffd23f,0x8a4fd0,0xf09ac8,0x222222],c=PL[(r()*PL.length)|0],q=(w,hh,d,col,x,y,z)=>{const e=box(w,hh,d,cm(col));e.position.set(x,y,z);e.castShadow=false;h.add(e)},k=(r()*7)|0;
if(k==1){q(.62,.14,.64,c,0,.32,-.05);q(.5,.05,.3,c,0,.27,.32)}else if(k==2){q(.7,.06,.7,0x222222,0,.3,-.05);q(.42,.4,.42,0x222222,0,.52,-.05);q(.44,.08,.44,c,0,.36,-.05)}else if(k==3){q(.14,.14,.14,0xffd23f,.2,.34,.1);q(.3,.06,.3,0xff6b8a,.2,.3,.1)}else if(k==4)q(.62,.12,.1,0x111111,0,.1,.34);else if(k==5)q(.66,.16,.66,c,0,-.22,-.05);else if(k==6){q(.6,.1,.6,c,0,.3,-.05);q(.1,.3,.1,0xffffff,0,.5,-.05)}
nt.g.traverse(o=>o.castShadow=false);return nt}
const tatu=buildTatu();S.add(tatu.g);const ballR=new T.Group(),ballM=new T.Group();ballM.add(ballR);{const a=box(.62,.62,.62,mats.shell),b=box(.62,.62,.62,mats.band);b.rotation.set(.785,.785,0);ballR.add(a,b)}ballM.visible=false;S.add(ballM);
/* squash & stretch: mola amortecida (s>0 estica, s<0 achata; volume conservado em anim) */
const SQ={s:0,v:0},_t1=new T.Vector3(),_t2=new T.Vector3();
function sqk(s){SQ.s=s;SQ.v=0}
function sqUpd(dt){dt=Math.min(dt,.033);SQ.v+=(-260*SQ.s-15*SQ.v)*dt;SQ.s+=SQ.v*dt}
function shock(x,y,z,s){const g=RG.find(q=>q.l<=0);if(g){g.l=.5;g.s=s;g.m.position.set(x,y,z);g.m.visible=true}}
const MET=[];{const mg=new T.SphereGeometry(.55,6,5);for(let i=0;i<4;i++){const g=new T.Group(),c=new T.Mesh(mg,new T.MeshBasicMaterial({color:0xff7a1a})),o=box(.9,.9,.9,cm(0x3a2a24)),rg=new T.Mesh(new T.CircleGeometry(1.5,20),new T.MeshBasicMaterial({color:0xff3a1a,transparent:true,opacity:.35,depthWrite:false,side:2}));rg.rotation.x=-Math.PI/2;o.castShadow=false;g.add(o,c);g.visible=false;rg.visible=false;S.add(g,rg);MET.push({g,rg,s:0,t:0,x:0,y:0,z:0})}}
let metT=4;
function volOff(){for(const m of MET){m.s=0;m.g.visible=false;m.rg.visible=false}metT=4}
function volUpd(dt){if(!L||L.bio!=4)return;
 for(const m of MET){if(!m.s)continue;m.t+=dt;const k=Math.min(1,m.t/1.2);m.g.position.set(m.x,m.y+.6+22*(1-k*k),m.z);m.g.rotation.x+=dt*5;m.g.rotation.z+=dt*3;m.rg.material.opacity=.2+.25*Math.sin(m.t*14)*(.4+k*.6);m.rg.scale.setScalar(.7+k*.4);if(Math.random()<.6)burst(m.x,m.y+.6+22*(1-k*k)+.4,m.z,0xff8a2a,1,1.2);
  if(m.t>=1.2){m.s=0;m.g.visible=false;m.rg.visible=false;boom(m.x,m.y+.4,m.z,0xff7a1a,.9);shock(m.x,m.y+.2,m.z,2.2);SFX.land();shk=Math.max(shk,.5*Math.max(.3,1-Math.hypot(pl.x-m.x,pl.z-m.z)/16));if(mode=='play'&&Math.hypot(pl.x-m.x,pl.z-m.z)<1.6&&pl.y<m.y+1.4&&pl.y+pl.h>m.y)hurt()}}
 if(mode!='play')return;metT-=dt;if(metT>0)return;metT=(RM?2.4:3.2)+Math.random()*2.2;
 const c=L.P.filter(p=>!p.tr&&Math.abs(p.x-pl.x)<16&&Math.abs(p.z-pl.z)<16&&Math.abs(p.top-pl.y)<7),m=MET.find(q=>!q.s);if(!c.length||!m)return;const p=c[(Math.random()*c.length)|0];let x=p.x+(Math.random()-.5)*(p.w-1),z=p.z+(Math.random()-.5)*(p.d-1);
 if(Math.abs(pl.y-p.top)<2&&Math.abs(pl.x-p.x)<p.w/2&&Math.abs(pl.z-p.z)<p.d/2&&Math.random()<.5){x=Math.max(p.x-p.w/2+.5,Math.min(p.x+p.w/2-.5,pl.x+pl.vx*.3));z=Math.max(p.z-p.d/2+.5,Math.min(p.z+p.d/2-.5,pl.z+pl.vz*.3))}
 m.s=1;m.t=0;m.x=x;m.z=z;m.y=p.top;m.g.visible=true;m.rg.visible=true;m.rg.position.set(x,p.top+.07,z);if(Math.hypot(pl.x-x,pl.z-z)<12)SFX.warn()}
const dbi=new T.Mesh(new T.OctahedronGeometry(.17),new T.MeshBasicMaterial({color:0x8dff3a}));dbi.visible=false;S.add(dbi);
