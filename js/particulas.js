/* ---------- partículas ---------- */
const PT=[];for(let i=0;i<140;i++){const m=new T.Mesh(new T.BoxGeometry(.16,.16,.16),new T.MeshBasicMaterial());m.visible=false;S.add(m);PT.push({m,l:0,v:new T.Vector3()})}
function burst(x,y,z,c,n=10,sp=4,sz=1){let k=0;for(const p of PT)if(p.l<=0&&k<n){k++;p.sz=sz;p.l=.7;p.m.visible=true;p.m.material.color.set(c);p.m.position.set(x,y,z);p.v.set((Math.random()-.5)*sp,Math.random()*sp,(Math.random()-.5)*sp)}}
function parts(dt){for(const p of PT)if(p.l>0){p.l-=dt;p.v.y-=9*dt;p.m.position.addScaledVector(p.v,dt);p.m.scale.setScalar(Math.max(.01,p.l/.7)*(p.sz||1));if(p.l<=0)p.m.visible=false}}
