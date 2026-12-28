// VERSION 13 (28.12.2026, Kai). Loads after v12.js. The street map was also changed inside v12.js (search "mapPin13").
// ===== 1. no more shaking: what stands still gets its shadow once, and people have a soft round shadow that moves exactly with them =====
if(TOUCH){
 const soft=new T.MeshBasicMaterial({color:'#2a2150',transparent:true,opacity:.26,depthWrite:false}),mine=new WeakSet();
 // a person never catches or throws a painted shadow: that shadow was one picture late, and this is what flickered on her
 const quiet=m=>{if(!m||mine.has(m))return;mine.add(m);m.root.traverse(o=>{if(o.isMesh||o.isSkinnedMesh){Object.defineProperty(o,'castShadow',{get:()=>false,set(){}});o.receiveShadow=false}})};
 {const f=World.pose;World.pose=function(m,x,y,z,a,dt){quiet(m);const r=f.call(this,m,x,y,z,a,dt);if(m.root.visible&&m.root.parent){let b=m.b13;if(!b){b=m.b13=new T.Mesh(this.blobG,soft);b.renderOrder=2}if(b.parent!==m.root.parent)m.root.parent.add(b);b.visible=curScr!=='sWalk'||(Walk.view||0)===0;const s=(m===this.cat||m===Chars.src.Biscuit?.62:1);b.position.set(x,y+.03,z);b.scale.setScalar(s);b._f=this.t}return r}}
 const sweep=()=>{for(const n in Chars.src){const b=Chars.src[n].b13;if(b&&(!Chars.src[n].root.visible||b._f!==World.t))b.visible=false}};
 // the shadow picture is painted again only after a few steps, and always on the same grid, so its edges stand still
 const hook=()=>{const R=World.R3;if(!R||R.k13)return;R.k13=1;const g=R.render.bind(R);let key='',room='',n=0;R.render=(s,c)=>{sweep();
   if(World.film)return g(s,c);let k=null,sun=null;
   if(s===Trail.sc&&Trail.sun){const q=Math.round(Trail.s/3)*3;k='t'+q;sun=Trail.sun;const x=Trail.cx(q),y=Trail.h(x,q);sun.target.position.set(x,y,-(q+7));sun.position.copy(sun.target.position).addScaledVector(World.sunD,45)}
   else if(s===World.sc&&World.room){const mv=(World.room.R.props||[]).some(p=>p.op&&p.op.v!==p.op.to);k='r'+S.room+(mv?++n:0)+World.room.r3.key}
   else if(s===World.sc&&World.sunD){const P=World.cine?{x:World.cine.look[0],y:World.cine.look[1],z:World.cine.look[2]}:World.p,q=v=>Math.round(v/3)*3;k='w'+q(P.x)+','+q(P.z)+(World.dr?'d'+(++n>>2):'')+(World._l?'':'x');sun=World.sun;const x=q(P.x),z=q(P.z),y=th(x,z);sun.target.position.set(x,y,z);sun.position.copy(sun.target.position).addScaledVector(World.sunD,80)}
   if(k!=null){if(sun)sun.target.updateMatrixWorld();if(k!==key){key=k;R._sc=null;R.shadowMap.needsUpdate=true}else R.shadowMap.needsUpdate=false}
   g(s,c)}};
 {const f=World.enter;World.enter=function(){const r=f.apply(this,arguments);hook();return r}}
 const hk=setInterval(()=>{if(World.R3){hook();clearInterval(hk)}},300);
 // sharpness changes rarely, and never twice in a row
 {const f=GFX.set;let last=0;GFX.set=function(i){const now=performance.now();if(this.auto13&&now-last<12000)return;last=now;return f.call(this,i)};const t=GFX.tick;GFX.tick=function(ms){this.auto13=1;try{return t.call(this,ms)}finally{this.auto13=0}}}
}

// ===== 2. a walk is a walk: an even pace, one movement at a time =====
const Pace={v:0,run:0,dt:.016,
 target(){const W=Walk,now=performance.now();if(!W.on||W.paused)return 0;const spm=W.spm||0;this.m=(this.m==null?spm:this.m)+(spm-this.m)*.03;const alive=W.lastMove&&now-W.lastMove<3200;if(!alive){this.run=0;return 0}const m=Math.max(this.m,55);if(m>150)this.run=1;else if(m<130)this.run=0;return this.run?3.9:1.25+clamp((m-55)/90,0,1)*.75}};
{const f=Trail.tick;Trail.tick=function(dt){Pace.dt+=(clamp(dt,.004,.05)-Pace.dt)*.12;const d=Pace.dt,t=Pace.target();Pace.v+=(t-Pace.v)*Math.min(1,d*1.8);if(Pace.v<.05&&!t)Pace.v=0;const k=Walk.speed;Walk.speed=Pace.v;this.v0=Pace.v;const r=f.call(this,d);Walk.speed=k;return r}}
{const f=Walk.start;Walk.start=function(d){Pace.v=0;Pace.m=null;Pace.run=0;return f.call(this,d)}}
// walking and running have a gap between them, so she never flips back and forth
{const f=World.heroAnim;World.heroAnim=function(sp){if(sp>=.3){const run=this._run13?sp>2.9:sp>3.5;this._run13=run;sp=run?Math.max(sp,3.45):Math.min(sp,3.35)}else this._run13=0;return f.call(this,sp)}}

// ===== 3. saving does not stop the picture any more: the photos are kept apart, and the rest is written when there is a free moment =====
{const AK=KEY+'_album';try{const a=JSON.parse(localStorage.getItem(AK)||'null');if(a&&a.length&&!(S.album||[]).length)S.album=a}catch(e){}
 let sig=null,wait=0;const asig=()=>(S.album||[]).length+':'+((S.album||[])[0]||{}).d;
 const write=()=>{wait=0;if(window.NOSAVE)return;try{const al=S.album;S.album=[];let j;try{j=JSON.stringify(S)}finally{S.album=al}localStorage.setItem(KEY,j);const q=asig();if(q!==sig){localStorage.setItem(AK,JSON.stringify(al||[]));sig=q}}catch(e){if(S.album.length>3){S.album.splice(-4);sig=null;setTimeout(save,50)}}};
 const idle=window.requestIdleCallback?f=>requestIdleCallback(f,{timeout:1500}):f=>setTimeout(f,300);
 save=function(){if(wait)return;wait=1;idle(write)};addEventListener('pagehide',write);document.addEventListener('visibilitychange',()=>{if(document.hidden)write()})}

// ===== 4. the action sits on the thing itself =====
{const at=new T.Vector3();const spot=n=>{const W=World;if(!n)return null;const R=W.room;
  if(n.type==='npc'){const id=n.n.id;if(id==='bokeh'&&W.bk)return[W.bk[0],W.bk[1]+1.02,W.bk[2]];const q=R?R.R.keeper&&R.R.keeper.id===id?{x:R.R.keeper.x,y:0,z:R.R.keeper.z,s:1}:null:n.n;if(!q||q.x==null)return null;return[q.x,(q.y||0)+(id==='twins'?1.62:2.08),q.z]}
  if(n.type==='item'){const p=n.p;return[p.x,clamp((p.y==null?.8:p.y)+.42,.7,2.1),p.z]}
  if(n.type==='door')return[n.dr.x,1.9,n.dr.z];if(n.type==='exit'&&R)return[R.r3.mat[0],.35,R.r3.mat[1]];
  if(n.type==='bld'){const[x,z]=doorPos(n.b);return[x,th(x,z)+2.15,z]}if(n.type==='gate'){const[x,z]=AREAS[n.d].at;return[x,th(x,z)+1.9,z]}
  if(n.type==='stairs'){const q=n.l.startsWith('Down')?ISLE.st:ISLE.sb;return q&&[q[0],th(...q)+1.5,q[1]]}if(n.type==='lantern')return null;return null};
 const words=n=>n.type==='npc'?NPCS[n.n.id].name:null;
 const put=()=>{const b=$('#wAct');if(!b||curScr!=='sWorld')return;const W=World,n=W.near;if(b.parentNode.id!=='sWorld')$('#sWorld').appendChild(b);if(!n||!b.classList.contains('on')||modalOpen()||W.film||W.dr){b.style.visibility='hidden';return}
  if(n.type==='lantern'){b.style.visibility='hidden';return}
  const p=spot(n);let x=W.W/2,y=W.H*.6;const c=W.cam3;if(p){at.set(...p).project(c);if(at.z<1){x=(at.x+1)/2*W.W;y=(1-at.y)/2*W.H}}const w=b.offsetWidth/2+10,h=b.offsetHeight;x=clamp(x,w,W.W-w);y=clamp(y,150+h,W.H-215);
  if(b._k!==W.nearKey){b._k=W.nearKey;b._x=x;b._y=y}else{b._x+=(x-b._x)*.35;b._y+=(y-b._y)*.35}b.style.transform=`translate(${b._x.toFixed(1)}px,${b._y.toFixed(1)}px) translate(-50%,-100%)`;b.style.visibility='visible'};
 {const f=World.tickAll;World.tickAll=function(dt,t){const r=f.call(this,dt,t);put();
   // the name is already on the button, no need to write it twice
   const n=this.near,id=n&&n.type==='npc'&&!this.room?this.npcs.indexOf(n.n):-1;if(this._nm!==id){this._nm=id;$$('#wLabels .wl.npc').forEach(e=>e.classList.toggle('nm13',+e.dataset.n===id))}return r}}
 // the way down to the marina can be seen from far away
 {const f=World.labels;World.labels=function(){f.call(this);this._nm=null;const el=$('#wLabels');if(el&&!this.room&&areaOpen('marina'))el.insertAdjacentHTML('beforeend','<div class="wl por" data-m="1">Steps to the marina</div>')};
  const g=World.updLabels;World.updLabels=function(VP,P){const m=$('#wLabels [data-m]');if(m){const q0=ISLE.st;const near=q0&&Math.hypot(P.x-q0[0],P.z-q0[1]),q=q0&&near>2.6&&near<24&&this.proj(VP,q0[0],th(...q0)+2.4,q0[1]);m.removeAttribute('data-a');if(q&&q[1]>90&&q[0]>-80&&q[0]<this.W+80){m.style.cssText=`transform:translate(${q[0]}px,${q[1]}px) translate(-50%,-100%);opacity:${clamp((24-near)/5,0,1)}`}else m.style.display='none';m.classList.remove('wl');}const r=g.call(this,VP,P);if(m)m.classList.add('wl');return r}}}

// ===== 5. what can be pressed looks like something you press. No more lines underneath =====
{const c=document.createElement('style');c.textContent=`
#wAct.wAct{position:absolute!important;left:0;top:0;right:auto!important;bottom:auto!important;margin:0!important;z-index:6;animation:none!important;min-height:44px!important;padding:8px 18px!important;border-radius:24px!important;background:rgba(42,38,55,.82)!important;color:#fdf7ec!important;font:800 18px/1.15 var(--fh)!important;filter:none!important;text-shadow:none!important;white-space:nowrap;max-width:none!important;visibility:hidden;will-change:transform}
#wAct.wAct .ic{margin:0 2px 0 -4px!important;width:20px;height:20px;color:#f3cf86}
.nm13{display:none!important}
.btn,.btn.green,.btn.sm,.tbB,.tbB.g,#arR #arK,#arR button,#arF #arGo,#wLook{background:#f8f2e9!important;color:#2a2637!important;border-radius:30px!important;padding:13px 30px!important;min-height:54px;text-shadow:none!important;filter:none!important}
.btn.ghost,#arR #arA,#modal .btn.ghost{background:rgba(253,247,236,.16)!important;color:#fdf7ec!important}
#modal .panel:not(.talk):not(.call) .btn{background:#38315d!important;color:#fdf7ec!important}
.wkL{text-decoration:none!important;padding:10px 22px;border-radius:24px;background:rgba(253,247,236,.14)!important}
#modal .panel.call .reply,#modal .panel.talk .reply{background:rgba(42,38,55,.82)!important;color:#fdf7ec!important;border-radius:24px!important;margin-top:8px;padding:12px 18px 12px 38px!important;min-height:50px!important}#modal .panel.talk .reply:before{left:16px}#modal .panel.call .reply{padding:12px 18px!important}
#sWorld #wWalk.wWalk{background:#f8f2e9!important;color:#2a2637!important;border-radius:30px;padding:11px 22px 11px 16px;filter:none!important;text-shadow:none!important}#sWorld #wWalk .ic{color:#a8642a}
#sInv .bgA{background:#f8f2e9!important;color:#38315d!important;border:0!important;border-radius:28px;padding:13px 28px!important;margin-top:20px}#sInv .bgA.s{padding:10px 20px!important}#sInv .bgA.q{background:rgba(253,247,236,.14)!important;color:#fdf7ec!important}
#confetti i.sp13{position:absolute;width:var(--z);height:var(--z);border-radius:50%;background:radial-gradient(circle,#fffaf0 0 18%,var(--c) 38%,transparent 72%);animation:sp13 var(--d) ease-out var(--w) both;box-shadow:none;transform:none}
@keyframes sp13{0%{opacity:0;transform:translate(0,0) scale(.4)}18%{opacity:1}100%{opacity:0;transform:translate(var(--x),var(--y)) scale(1)}}`;document.head.appendChild(c)}

// ===== 6. sparks of light in the colours of the crystals, instead of paper =====
confetti=function(color,n=40){const c=$('#confetti');if(!c)return;const C=['#dd8aa3','#f3cf86','#86c4b2','#a3b9d6','#c9bfee'];n=Math.min(26,Math.round(n/3)+8);for(let i=0;i<n;i++){const e=document.createElement('i');e.className='sp13';const a=Math.random();e.style.cssText=`left:${8+Math.random()*84}%;top:${48+Math.random()*44}%;--c:${C[i%5]};--z:${14+a*20}px;--x:${(Math.random()-.5)*70}px;--y:${-140-Math.random()*260}px;--d:${2.2+Math.random()*1.8}s;--w:${Math.random()*.7}s`;c.appendChild(e);setTimeout(()=>e.remove(),5000)}};

// ===== 7. one gift and you are friends. No hearts to count =====
{addFr=function(id,n){if(!NPCS[id]||id==='bokeh'||id==='grandma'||n<4)return;const was=hearts(id)>0;S.fr[id]=20;save();if(!was){snd('magic');confetti('#f6a6c1',30);setTimeout(()=>toast(id==='twins'?'June and Theo trust you now':`${NPCS[id].name.split(' ')[0]==='Mayor'?NPCS[id].name:NPCS[id].name.split(' ')[0]} is your friend now`),700);World.rooms3&&World.rooms3.bakery&&id==='miri'&&(World.rooms3.bakery.key='old');checkQuests()}};
 for(const k in S.fr||{})if(S.fr[k]>=4)S.fr[k]=20;
 heartsHTML=id=>hearts(id)>0?'<span class="hearts">♥</span>':'';
 const X={agnesH:'Bring Agnes a small gift',marthaH:'Bring Martha a small gift',kidsH:'Bring June and Theo a small gift',kidsH3:'Get June and Theo to trust you',townH:'Ask Martha to come along',townH2:'Ask Agnes to come along'};CHAPTERS.forEach(c=>(c.quests||[]).forEach(q=>{if(X[q.id])q.text=X[q.id]}));
 // in the last stages friends come when you ask: a talk is enough
 {const f=talk;talk=function(id){const r=f(id);if(S.ch>=8&&(id==='miri'||id==='petunia')&&hearts(id)<3){S.fr[id]=20;save();checkQuests()}return r}}}

// ===== 8. nobody is in two places at once =====
{const out=()=>{const s=new Set((World.npcs||[]).map(n=>n.id));AMB.forEach(q=>{if(!q.hide&&q.xz)s.add(q.id)});return s};World.outside13=out;
 {const f=World.newRoom;World.newRoom=function(id,key){const r=f.call(this,id,key),k=ROOMS[id].keeper;if(k&&!k.w13){const w=k.when;k.when=()=>(!w||w())&&!out().has(k.id);k.w13=1}return r}}
 const all={};for(const k in HOMEALSO)all[k]=HOMEALSO[k].slice();const ID={Claire:'claire',Theo:'theo',Biscuit:'biscuit'};{const f=World.roomTick;World.roomTick=function(dt){const o=out();if(all[S.room])HOMEALSO[S.room]=all[S.room].filter(q=>!o.has(ID[q[0]]));return f.call(this,dt)}}}

// ===== 9. the whole town comes out for the last two stages =====
{const HOME=NPC_AT.map(n=>Object.assign({},n)),ALL=['moss','fennel','miri','zalman','dot','petunia','twins','lou','pim','claire'];
 const f=World.placeNPCs;World.placeNPCs=function(){if(this.isle&&S.ch>=8&&!S.end){if(!this.sq13){this.sq13=1;this.npcs=[];NPC_AT.length=0;ALL.forEach((id,i)=>{const a=-1.25+i*(2.5/(ALL.length-1))+Math.PI,r=i%2?8.4:7.1;NPC_AT.push({id,at:[Math.sin(a)*r,Math.cos(a)*r],from:0})})}this.npcs=NPC_AT.filter(n=>n.at).map(n=>{const o=(this.npcs||[]).find(q=>q.id===n.id);if(o)return o;const[x,z]=ISLE.reach(...n.at);return{id:n.id,x,z,y:th(x,z),a:Math.atan2(-x,-z),m:{s:n.id==='twins'?.74:1}}});this.labels();return}
  if(this.sq13){this.sq13=0;this.npcs=[];NPC_AT.length=0;HOME.forEach(n=>NPC_AT.push(n))}return f.call(this)}}

// ===== 10. the last walk: evening light, and Simon is really running ahead of you =====
{const last=()=>Walk.on&&Walk.def&&(Walk.def.final||Walk.def.kind==='main'&&Walk.def.ch===9);const f=Trail.tick;Trail.tick=function(dt){const on=last()&&!!this.sky;let o=null;
  if(on){o=[U.uTint.value.clone(),U.uLit.value,this.sky.material.uniforms];const u=o[2];if(u&&u.a){o.push([u.a.value.clone(),u.b.value.clone(),u.c.value.clone(),U.uFogC.value.clone()]);u.a.value.set('#4a4690');u.b.value.set('#b0708f');u.c.value.set('#f0a878');U.uFogC.value.set('#c98a96')}U.uTint.value.set('#f3c6b8');U.uLit.value=1;
   const m=Chars.src.Simon;if(m){const p=clamp(Walk.dist()/Walk.def.goal,0,1),gap=lerp(17,4.2,p),run=!Walk.paused;this.simS=this.simS==null?this.s+gap:this.simS;const want=this.s+gap;this.simS+=clamp(want-this.simS,-.5*dt,4.6*dt);this.sim13=m;if(m.root.parent!==this.sc)this.sc.add(m.root)}}else this.simS=null;
  const h=World.pose,self=this;let done=0;World.pose=function(...a){const r=h.apply(this,a);if(on&&!done&&self.sim13&&a[0]===this.hero){done=1;const q=self.simS,m=self.sim13,x=self.cx(q)-.25,y=self.h(x,q)+.03;Chars.play(m,Walk.paused?'Idle':m.cl.Run?'Run':'Walk',.25,1);h.call(this,m,x,y,-q,Math.atan2(self.cx(q+1.5)-self.cx(q-1.5),-3),a[5])}return r};
  try{return f.call(this,dt)}finally{World.pose=h;if(o){U.uTint.value.copy(o[0]);U.uLit.value=o[1];if(o[3]){const u=o[2];u.a.value.copy(o[3][0]);u.b.value.copy(o[3][1]);u.c.value.copy(o[3][2]);U.uFogC.value.copy(o[3][3])}}}}
 const g=Trail.leave;Trail.leave=function(){if(this.sim13){World.sc.add(this.sim13.root);this.sim13=null;this.simS=null}return g.call(this)}}

// ===== 11. the street map: only what you need. You are a small arrow, and the map turns with you =====
function mapPin13(){const g=new T.Group(),disc=(r,c,y)=>{const m=new T.Mesh(new T.CircleGeometry(r,28).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:c,depthTest:false,transparent:true}));m.position.y=y;m.renderOrder=20+y*10;g.add(m)};disc(1.5,'#fdf7ec',.05);disc(1.25,'#5c4fa0',.1);const s=new T.BufferGeometry();s.setAttribute('position',new T.BufferAttribute(new Float32Array([0,0,.95,.68,0,-.7,0,0,-.35,0,0,.95,0,0,-.35,-.68,0,-.7]),3));const m=new T.Mesh(s,new T.MeshBasicMaterial({color:'#f3cf86',side:T.DoubleSide,depthTest:false,transparent:true}));m.position.y=.2;m.renderOrder=30;g.add(m);return g}
{let t=0;setInterval(()=>{if(curScr==='sWalk'&&WMap.pan){if(++t>6){WMap.pan=null;t=0}}else t=0},1000)}

// ===== 12. the camera: steady, on the ground, and it says yes more easily =====
{// the model that recognises things starts loading when the walk starts, not when the camera opens
 const f=Walk.start;Walk.start=function(d){const r=f.call(this,d);AR._hb=0;setTimeout(()=>{try{Detect.load()}catch(e){}},4000);return r};
 // some phones refuse the exact size we ask for. Then ask for less, instead of giving up
 const md=navigator.mediaDevices;if(md&&md.getUserMedia){const g=md.getUserMedia.bind(md);md.getUserMedia=async c=>{try{return await g(c)}catch(e){if(!c.video||e&&(e.name==='NotAllowedError'||e.name==='SecurityError'))throw e;try{return await g({video:{facingMode:'environment'},audio:false})}catch(e2){return g({video:true,audio:false})}}}}
 // the hand shakes, the picture does not
 {const q=AR.quat;AR.quat=function(){const t=q.call(this);if(!this.hasGyro())return t;const n=performance.now(),s=this.sq||(this.sq=t.clone()),a=s.angleTo(t),k=1-Math.exp(-(n-(this.sqt||n))/1000*(a>.12?26:11));if(n===this.sqt)return s;this.sqt=n;return s.slerp(t,a>1?1:k)}}
 // green is every green: grass in the evening too, a hedge far away too
 Object.assign(TASKS.plant,{cls:['potted plant','vase','broccoli'],hue:[52,176,26,.11,.07]});Object.assign(TASKS.animal,{hue:[342,378,50,.38,.012]});if(TASKS.cup.hue)TASKS.cup.hue=[40,64,80,.36,.012];
 Object.assign(TASKS.wheels,{cls:['bicycle','car','motorcycle','bus','truck','train','skateboard','suitcase']});Object.assign(TASKS.seat,{cls:['bench','chair','couch','bed']});
 {const f=AR.hue;AR.hue=function(F,h){if(h[1]>360&&h.length>2){const a=f.call(this,F,[h[0],360,h[2],h[3],h[4]/2]),b=f.call(this,F,[0,h[1]-360,h[2],h[3],h[4]/2]);return a&&b?(a.k>b.k?a:b):a||b}return f.call(this,F,h)}}
 // it was seen a moment ago = it is seen. A shaking hand does not lose it
 {const f=AR.scan;AR.scan=async function(){const was=this.lock;const r=await f.call(this);if(this.lock>was||this.lock>1)this.ok13=performance.now();if(this.det&&this.lock===2)this.lock=3;return r}}
 {const f=AR.shoot;AR.shoot=function(d){if(this.live&&this.mode==='task'&&performance.now()-(this.ok13||0)<2600)this.lock=Math.max(this.lock,3);return f.call(this,d)};const o=AR.open;AR.open=function(m,s){this.ok13=0;this.sq=null;this._hb=0;return o.call(this,m,s)}}
}
// what a clue looks like when it really lies on your street
{const F13=-1.42,glow=c=>{const v=document.createElement('canvas');v.width=v.height=128;const x=v.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,c+'cc');g.addColorStop(.5,c+'44');g.addColorStop(1,c+'00');x.fillStyle=g;x.fillRect(0,0,128,128);const t=new T.CanvasTexture(v);t.colorSpace=T.SRGBColorSpace;return t};let G={};
 const flat=(c,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:G[c]||(G[c]=glow(c)),transparent:true,depthWrite:false}));m.renderOrder=-1;return m};
 const sole=()=>{const g=new T.BufferGeometry(),P=[],I=[];[[.068,.115,-.055],[.05,.06,.125]].forEach(([rx,rz,z])=>{const o=P.length/3;P.push(0,0,z);for(let i=0;i<=20;i++)P.push(Math.cos(i/20*6.2832)*rx,0,z+Math.sin(i/20*6.2832)*rz);for(let i=1;i<=20;i++)I.push(o,o+i,o+i+1)});g.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));g.setIndex(I);return g};
 const paper=(lines)=>{const g=new T.Group();[[0,0,.0],[.34,.12,.5],[-.3,.2,-.7]].slice(0,lines).forEach(([x,z,a],k)=>{const p=THING.t_page();p.scale.setScalar(.46);p.rotation.set(-1.36+k*.05,0,a);p.position.set(x,.035+k*.02,z);g.add(p)});return g};
 const make=(clue)=>{const ic=(CLUES[clue]||{}).icon;const g=new T.Group();let tick=null,c='#f3cf86',dist=2.5;
  if(clue==='footprints'){c='#b9a4ff';const M=[],geo=sole();for(let i=0;i<9;i++){const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:'#d9ccff',transparent:true,opacity:.9,side:T.DoubleSide,depthWrite:false}));m.position.set((i%2?.13:-.13),.012,1.1-i*.46);m.scale.setScalar(1.15);m.rotation.y=(i%2?-.1:.1);g.add(m);const h=flat(c,.62,.8);h.position.copy(m.position);h.position.y=.006;g.add(h);M.push([m,h])}tick=t=>M.forEach(([m,h],i)=>{const v=.45+.55*Math.pow(Math.max(0,Math.sin(t*2.2-i*.55)),2);m.material.opacity=v;h.scale.setScalar(.75+v*.35)});dist=3}
  else if(clue==='echorun'&&Chars.src.Simon){const m=Chars.src.Simon;g.who=m;dist=5.2;tick=(t,dt,o)=>{if(m.root.parent!==AR.sc)AR.sc.add(m.root);m.root.visible=true;Chars.play(m,m.cl.Run?'Run':'Walk',.2);const s=Math.sin(t*.55)*1.05,p=o.g.position,l=Math.hypot(p.x,p.z);const tx=-p.z/l,tz=p.x/l,dir=Math.cos(t*.55)>0?1:-1;World.pose(m,p.x+tx*s,F13,p.z+tz*s,Math.atan2(tx*dir,tz*dir),dt);if(m.b13)m.b13.visible=false}}
  else if(/watch/.test(clue)||ic==='watch'){const w=THING.t_watch();w.scale.setScalar(.7);w.position.y=.28;g.add(w);c='#f6a6c1';tick=t=>{w.rotation.y=Math.sin(t*.8)*.6;w.position.y=.3+Math.sin(t*1.6)*.03}}
  else if(clue==='echo56'||!/page|news|list|clipping/.test(clue+ic)){const w=THING.t_gem();const b=new T.Box3().setFromObject(w),z=b.getSize(new T.Vector3());w.scale.setScalar(.7/Math.max(z.x,z.y,z.z));w.position.y=.42;g.add(w);c='#dd8aa3';tick=t=>{w.rotation.y=t*.5;w.position.y=.42+Math.sin(t*1.5)*.04}}
  else g.add(paper(ic==='page'||clue==='page'?3:1));
  const s=flat('#2a2150',1.25,1.05);s.position.y=.003;if(clue!=='footprints')g.add(s);const h=flat(c,2.1,2.1);h.position.y=.008;if(clue!=='footprints')g.add(h);return{g,tick,dist}};
 {const f=AR.build;AR.build=function(){if(this.mode!=='find'||this.still)return f.call(this);(this.obs||[]).forEach(o=>this.sc.remove(o.g));this.obs=[];this.need=1;const a=this.heading()+(Math.random()<.5?-1:1)*(1.1+Math.random()*.7),q=make(this.st.clue);q.g.position.set(Math.sin(a)*q.dist,F13,-Math.cos(a)*q.dist);q.g.rotation.y=-a;this.sc.add(q.g);this.obs.push({g:q.g,good:true,k:this.st.clue,y:F13,a,wide:.7,tick13:q.tick||(()=>{}),who:q.g.who})}}
 {const f=AR.hint;AR.hint=function(){f.call(this);const n=$('#arH');if(n&&this.mode==='find'){n.textContent=this.st.clue==='echorun'?(this.hasGyro()?'Turn slowly. Somebody ran here':'Drag to look. Somebody ran here'):(this.hasGyro()?'Turn slowly, and look at the ground':'Drag to look around, and look at the ground');$('#arN').textContent=''}}}
 // the clue stays in the picture: you photograph it where it lies
 {const f=AR.pickup;AR.pickup=function(){if(this.mode==='find'&&!$('#arR').classList.contains('on')){const a=this.aim;if(!a)return;this.got=1;snd('coin');haptic([30,30,50]);return this.shoot()}return f.call(this)};const c=AR.close;AR.close=function(){const w=(this.obs||[]).find(o=>o.who);if(w)World.sc.add(w.who.root);return c.call(this)}}
}

// ===== 13. frosted glass: buttons and speech are see-through, and what is behind them goes soft (Riki's references, 28.12) =====
{const c=document.createElement('style');c.textContent=`
:root{--gl:rgba(24,30,46,.2);--gb:blur(12px) brightness(.68) saturate(1.15);--gx:rgba(253,247,236,.34)}
.noblur{--gl:rgba(30,30,50,.66);--gb:none}
#iGo,#wAct.wAct,.btn,.btn.green,.btn.sm,.btn.ghost,#modal .btn.ghost,.tbB,.tbB.g,#arR #arK,#arR #arA,#arR button,#arF #arGo,#wLook,.wkL,#sWorld #wWalk.wWalk,#sInv .bgA,#sInv .bgA.s,#sInv .bgA.q,#modal .panel.talk .reply,#modal .panel.call .reply,#modal .panel:not(.talk):not(.call) .btn{background:var(--gl)!important;color:#fdf7ec!important;-webkit-backdrop-filter:var(--gb);backdrop-filter:var(--gb);border:1px solid var(--gx)!important;box-shadow:none!important;text-shadow:0 1px 5px rgba(20,20,40,.45)!important;border-radius:40px!important}
#iGo{left:50%!important;right:auto!important;width:auto!important;transform:translateX(-50%)!important;padding:12px 46px!important;border-color:rgba(243,207,134,.75)!important}
#sWorld #wWalk.wWalk .ic{color:#f3cf86}
#sWorld #wWalk.wWalk,.btn:not(.ghost):not(.sm),#arR #arK,#arF #arGo{border-color:rgba(243,207,134,.75)!important}
/* paper pages have no picture behind them, so there the glass is purple */
#modal .panel:not(.talk):not(.call) .btn,.tbB,.tbB.g{background:rgba(56,49,93,.86)!important;text-shadow:none!important}
/* speech: one piece of glass */
#modal .panel.talk .mh{background:none!important;position:relative;z-index:1;padding:14px 22px 0!important}
#modal .panel.talk .mh h2{color:#f3cf86!important;text-shadow:0 1px 5px rgba(20,20,40,.45)}
#modal .panel.talk .mh button{background:rgba(253,247,236,.16)!important;color:#fdf7ec!important}
#modal .panel.talk>p{margin-top:-50px!important;padding:54px 22px 20px!important}
#modal .panel.talk>p,.bubble,#wBub.bubble,#bub{background:var(--gl)!important;color:#fdf7ec!important;-webkit-backdrop-filter:var(--gb);backdrop-filter:var(--gb);border:1px solid var(--gx)!important;border-radius:28px!important;box-shadow:none!important;text-shadow:0 1px 5px rgba(20,20,40,.5)}
.bubble p,.bubble .bub-n{color:#fdf7ec!important}.bubble .bub-n{color:#f3cf86!important}
#modal:has(.panel.talk){background:linear-gradient(rgba(42,38,55,0) 60%,rgba(42,38,55,.42))!important}`;document.head.appendChild(c);
 // glass costs the phone some work. On Lighter graphics, or when the phone is slow, it is plain see-through colour
 const low=()=>document.documentElement.classList.toggle('noblur',!!(S.set&&S.set.light)||(GFX.i||0)>=3);low();setInterval(low,1500)}

// ===== 14. nobody appears on top of her: if somebody new stands where she is, she takes a step aside (Roni, 28.12) =====
{const f=World.placeNPCs;World.placeNPCs=function(){const r=f.apply(this,arguments);if(this.isle&&!this.room&&!this.dr&&!this.film&&this.p)for(let k=0;k<4;k++){const P=this.p,n=(this.npcs||[]).find(n=>Math.hypot(n.x-P.x,n.z-P.z)<1);if(!n)break;const a=Math.atan2(P.x-n.x,P.z-n.z)+(k?k*1.7:0),q=ISLE.reach(n.x+Math.sin(a)*1.5,n.z+Math.cos(a)*1.5);P.x=q[0];P.z=q[1];P.y=th(...q);this.cam=this.lk=null}return r}}

// ===== 15. the talk screen: words are words, answers are buttons (Ribi, 28.12, approved from a picture) =====
// No box around the words. A dark soft layer rises from the bottom and always ends just above the name, however long the text is.
// An answer is a see-through light button. It turns full cream while it is pressed.
{const T='#modal#modal#modal .panel.talk',c=document.createElement('style');c.textContent=`
#modal#modal#modal:has(.panel.talk){background:none!important}
${T}{overflow:visible!important;background:none!important;border:0!important;box-shadow:none!important;position:relative;z-index:1;padding:0 6px!important}
${T}::before,${T}::after{content:""!important;display:block!important;position:absolute!important;left:-40px!important;right:-40px!important;top:-44px!important;bottom:-60px!important;width:auto!important;height:auto!important;margin:0!important;border:0!important;border-radius:0!important;transform:none!important;pointer-events:none;z-index:-1!important}
${T}::before{background:none!important;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);-webkit-mask-image:linear-gradient(transparent,#000 64px);mask-image:linear-gradient(transparent,#000 64px)}
.noblur ${T}::before{-webkit-backdrop-filter:none;backdrop-filter:none}
${T}::after{background:linear-gradient(rgba(16,13,24,0),rgba(16,13,24,.62) 60px,rgba(16,13,24,.8) 55%,rgba(16,13,24,.92))!important}
${T} .mh{padding-left:14px!important;border:0!important}
${T}>p{background:none!important;border:0!important;border-radius:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;padding:52px 14px 0!important;font-size:21px!important;line-height:1.36!important;font-weight:500!important;max-height:44vh;overflow:auto}
${T} .say-b{background:none!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
${T} .replies{margin-top:22px!important;gap:10px!important;padding-bottom:10px}
${T} .reply,#modal#modal#modal .panel.call .reply{display:flex!important;align-items:center;justify-content:center;text-align:center!important;background:rgba(253,247,236,.2)!important;color:#fdf7ec!important;border:0!important;border-radius:27px!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;min-height:54px!important;padding:8px 22px 5px!important;margin:0!important;font-size:19px!important;line-height:1.2!important;font-weight:700!important;transition:background .12s,color .12s}
${T} .reply:active,${T} .reply.dn,#modal#modal#modal .panel.call .reply:active,#modal#modal#modal .panel.call .reply.dn{background:#fdf7ec!important;color:#2a2637!important;text-shadow:none!important}
${T} .reply:before{display:none!important}`;document.head.appendChild(c);
 // iPhones only show :active on a button if the page listens to touches; and the full colour stays a moment after a quick tap
 const on=e=>{const b=e.target.closest&&e.target.closest('#modal .reply');if(b)b.classList.add('dn')},off=()=>setTimeout(()=>$$('#modal .reply.dn').forEach(b=>b.classList.remove('dn')),140);
 document.addEventListener('pointerdown',on,{passive:true});['pointerup','pointercancel'].forEach(k=>document.addEventListener(k,off,{passive:true}));document.addEventListener('touchstart',()=>{},{passive:true})}

// ===== 16. the map: never stuck on "couldn't draw the map" (Ribi, 28.12, from her phone) =====
// A broken answer from a map server is cleaned or skipped. If the streets fail, the walk still gets a loop on real roads.
// The player only reads one short line. The technical reason is kept in WMap.why (Bag > Settings > the testing part).
{const why=(w,e)=>{WMap.why=(new Date().toLocaleTimeString()+' '+w+': '+String(e&&e.stack||e).slice(0,420));try{localStorage.setItem('mapWhy',WMap.why)}catch(x){}console.warn('map16',w,e)};try{WMap.why=localStorage.getItem('mapWhy')||''}catch(e){}
 const num=v=>typeof v==='number'&&isFinite(v);
 const fo=WMap.fetchOSM;WMap.fetchOSM=async function(...a){const js=await fo.apply(this,a);const E=(js&&Array.isArray(js.elements)?js.elements:[]).filter(e=>e&&(e.type==='node'?num(e.lat)&&num(e.lon):e.type==='way'&&Array.isArray(e.nodes)&&e.nodes.length>1));if(!E.length)throw new Error('empty');return{elements:E}};
 const mr=WMap.makeRoute;WMap.makeRoute=function(...a){try{const r=mr.apply(this,a);return r&&r.pts&&r.pts.length>2&&r.len>60&&isFinite(r.len)?r:null}catch(e){why('route',e);return null}};
 const pr=WMap.prepare;let fails=0;
 WMap.prepare=async function(goal,opt){const t0=Date.now();let d=null;goal=num(goal)&&goal>0?goal:480;
  try{d=await pr.call(this,goal,opt||{})}catch(e){this.err='Map error: '+e;why('prepare',e)}
  if(!d&&/^Map error/.test(this.err||'')){why('prepare',this.err);
   // second way: only a loop from the router, without the houses
   try{const c=(opt&&opt.coords)||await this.getPos(9000);if(c){const lat=c.latitude,lon=c.longitude,k=Math.cos(lat*Math.PI/180)*111320,R=await this.fetchLoop(lat,lon,goal);this.data={lat0:lat,lon0:lon,k,roads:[{pts:R.pts,w:6}],bld:[],green:[],water:[],pois:[],P:(la,lo)=>[(lo-lon)*k,-(la-lat)*110540],tilesStrong:true};this.route=R;this.tiles={};this.err='';d=this.data}}catch(e){why('loop',e)}}
  if(d){fails=0;return d}
  if(this.err&&!/^Map error/.test(this.err))why('answer',this.err);
  // a second try that fails at once looks like a broken button, so it takes at least a moment
  if(fails++)await new Promise(r=>setTimeout(r,Math.max(0,1500-(Date.now()-t0))));
  return null};
 const c=document.createElement('style');c.textContent=`#doorUI{width:100%}#doorUI #wLoadTxt b{display:block;font:700 21px/1.3 var(--fh);color:#fdf7ec}#doorUI #wLoadTxt small{display:block;font:500 16px/1.35 var(--fh);color:#fdf7ec;opacity:.85;margin-top:4px;text-wrap:balance}
#doorOv:has(#mTry) #doorT{display:none}#doorUI.again #wLoadTxt{display:block!important;font:600 17px var(--fh);color:#fdf7ec}#doorUI.again #wLoadTxt:not(:has(b)) small{display:none}#mExtra{display:none!important}
#doorUI #wLoadBtns{flex-direction:column!important;align-items:stretch;width:100%!important;max-width:320px!important;gap:10px!important;margin:14px auto 0}#doorUI:has(#mTry) #wLoadBtns{animation:none!important;opacity:1!important}
#doorUI #wLoadBtns .btn{width:100%!important;box-sizing:border-box;min-height:54px!important;margin:0!important;padding:8px 18px 5px!important;border:0!important;border-radius:27px!important;box-shadow:none!important;background:rgba(253,247,236,.2)!important;color:#fdf7ec!important;font:700 19px/1.2 var(--fh)!important;white-space:normal;transition:background .12s,color .12s}
#doorUI #wLoadBtns .btn:active{background:#fdf7ec!important;color:#2a2637!important}`;document.head.appendChild(c);
 const tx=$('#wLoadTxt'),bt=$('#wLoadBtns');
 if(tx)new MutationObserver(()=>{const b=tx.querySelector('b');if(!b||!/draw the map/.test(b.textContent))return;const e=WMap.err||'';
  const [a,s]=/blocked\. Allow/.test(e)?['Location is off','Allow it in the browser to walk on your own streets.']:/your location/.test(e)?["Couldn't find where you are",'Turn on location, or step outside.']:["Couldn't load your map",''];
  tx.innerHTML=`<b>${a}</b>${s?`<small>${s}</small>`:''}`;const u=$('#doorUI');if(u)u.classList.add('again')}).observe(tx,{childList:true});
 if(bt)new MutationObserver(()=>{const n=$('#mNo');if(n&&n.textContent!=='Walk without the map')n.textContent='Walk without the map'}).observe(bt,{childList:true});
 {const f=doorOpen;doorOpen=function(){const r=f.apply(this,arguments);const u=$('#doorUI');if(u)u.classList.remove('again');fails=0;return r}}
 {const f=Bag.settings;Bag.settings=function(){return f.call(this).replace('</details>',`${WMap.why?`<div class="kick">Last map problem</div><p style="font:500 12px/1.4 monospace;word-break:break-word;opacity:.8;user-select:text;-webkit-user-select:text">${esc(WMap.why)}</p>`:''}</details>`)}}}

// ===== 17. a message can be flicked away, like a notification (Ribi, 28.12) =====
{const c=document.createElement('style');c.textContent=`#wBub.on,#bub.on,#toast.on{pointer-events:auto!important;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}.flk{transition:translate .22s ease-out,opacity .22s ease-out!important}`;document.head.appendChild(c);
 const flick=(el,close)=>{if(!el)return;let p=null;const put=(x,y,o)=>{el.style.translate=x||y?`${x}px ${y}px`:'';el.style.opacity=o==null?'':o};
  el.addEventListener('pointerdown',e=>{p={x:e.clientX,y:e.clientY,t:performance.now(),dx:0,dy:0};el.classList.remove('flk');try{el.setPointerCapture(e.pointerId)}catch(x){}});
  el.addEventListener('pointermove',e=>{if(!p)return;p.dx=e.clientX-p.x;p.dy=Math.min(0,e.clientY-p.y);if(Math.abs(p.dx)>Math.abs(p.dy))p.dy=0;else p.dx=0;const d=Math.abs(p.dx)+Math.abs(p.dy);if(d>6)put(p.dx,p.dy,Math.max(.15,1-d/260))});
  const up=e=>{if(!p)return;const q=p;p=null;const d=Math.abs(q.dx)+Math.abs(q.dy),v=d/Math.max(1,performance.now()-q.t);if(d<6){put(0,0);return}el.classList.add('flk');el._flk=performance.now();
   if(e.type==='pointerup'&&(d>80||(d>24&&v>.45))){put(Math.sign(q.dx)*440,q.dx?0:-220,0);setTimeout(()=>{close();setTimeout(()=>{el.classList.remove('flk');put(0,0)},260)},200)}else{put(0,0,1);setTimeout(()=>{el.classList.remove('flk');put(0,0)},240)}};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  // letting go after a drag is not a tap
  el.addEventListener('click',e=>{if(performance.now()-(el._flk||-9e9)<350){e.stopImmediatePropagation();e.preventDefault()}},true)};
 flick($('#wBub'),()=>{const b=$('#wBub');clearTimeout(b._t);b.classList.remove('on');stopSpeak()});
 flick($('#bub'),()=>{clearInterval(Walk._ty);clearTimeout(Walk._bt);$('#bub').classList.remove('on');stopSpeak()});
 flick($('#toast'),()=>{const b=$('#toast');clearTimeout(b._t);b.classList.remove('on')})}

// ===== 18. Start over really starts over: leaving the page used to save the old game back (Ribi, 28.12) =====
document.addEventListener('click',e=>{if(!(e.target.closest&&e.target.closest('#rY')))return;window.NOSAVE=1;save=()=>{};try{localStorage.removeItem(KEY);localStorage.removeItem(KEY+'_album')}catch(x){}},true);

// ===== 19. the version number, at the bottom of Settings, so everybody knows which file is live =====
const GAME_VERSION='17';
{const f=Bag.settings;Bag.settings=function(){return f.call(this)+`<p style="margin:26px 0 0;font:600 15px var(--fh);color:#b9b0dc">Version ${GAME_VERSION}</p>`}}

// ===== 20. the sky on a walk (Ribi, 29.12, black sky on her phone) =====
// Inside a house the town's sky is switched off. The walk copied it at that moment, switched off, and it stayed black for every walk after that.
[Trail,Dio].forEach(o=>{const f=o.tick;o.tick=function(){if(this.sky)this.sky.visible=true;const i=this.init;if(!this.ready)this.init=function(){const r=i.apply(this,arguments);if(this.sky)this.sky.visible=true;return r};try{return f.apply(this,arguments)}finally{if(this.init!==i)this.init=i}}});

// ===== 21. the opening film (Kai, version 1) with Grandma's letter over it. FOR NOW: Riki and Ribi did not approve it yet (Ribi, 29.12) =====
// Start > opening.mp4, and on it the words of OPENING and her voice > the house. Without the file, or if it does not start in 8 seconds, the old opening with pictures comes instead.
// To take it out: delete this part, and opening.mp4.
{const HOLD=32.6; // the film waits here, at the house, before it goes dark, until the letter is finished
 const c=document.createElement('style');c.textContent=`#film21{position:absolute;inset:0;z-index:90;background:#1c1930;overflow:hidden;opacity:1;transition:opacity .5s}#film21.off{opacity:0;pointer-events:none}#film21 video{width:100%;height:100%;object-fit:cover;display:block;opacity:0;transition:opacity .4s}#film21.on video{opacity:1}#film21 .opCap{transition:opacity .4s;pointer-events:none}#film21 .opCap:empty{opacity:0}`;document.head.appendChild(c);
 let v=null,seen=0;const get=()=>{if(!v){v=document.createElement('video');v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.disablePictureInPicture=true;v.src='opening.mp4'}return v};
 const voice=()=>{try{if(window.speechSynthesis&&(speechSynthesis.speaking||speechSynthesis.pending))return true}catch(e){}return !!(curAudio&&!curAudio.paused&&!curAudio.ended)};
 const f=go;go=function(id,...a){
  if(id==='sIntro'&&!seen)get();
  if(id!=='sOpening'||seen)return f(id,...a);
  seen=1;const m=get(),o=document.createElement('div');o.id='film21';o.innerHTML='<button class="opSkip">Skip ›</button><div class="opCap"></div>';o.prepend(m);($('#'+curScr)||document.body).parentNode.appendChild(o);
  try{Music.stop(1)}catch(e){}
  const cap=o.querySelector('.opCap');let end=0,t=0,iv=0,i=-1,t0=0,quiet=0,read=0;
  const close=()=>{end=1;clearTimeout(t);clearInterval(iv);document.removeEventListener('visibilitychange',vis);o.classList.add('off');setTimeout(()=>{m.pause();m.removeAttribute('src');m.load();o.remove();v=null},550)};
  const home=()=>{if(end)return;close();stopSpeak();S.onb=1;S.room='home';S.rumour[0]=1;S.av=avDefault();save();f('sWorld')};
  const old=()=>{if(end)return;close();stopSpeak();f(id,...a)};
  const say=()=>{t0=quiet=performance.now();speak('grandma',OPENING[i].t.replace(/\n/g,' '))};
  const line=()=>{i++;
   // the film slows down a little to her pace, so it reaches the house together with the end of the letter
   if(i>0&&i<OPENING.length&&!m.paused){const ms=clamp((performance.now()-t0)/OPENING[i-1].t.length,55,130),need=OPENING.slice(i).reduce((q,x)=>q+Math.max(4800,x.t.length*ms),0)/1000;m.playbackRate=clamp((HOLD-m.currentTime)/need,.72,1)}
   if(i>=OPENING.length){read=1;m.playbackRate=1;cap.innerHTML='';stopSpeak();if(m.ended)home();else if(m.paused&&!document.hidden)m.play().catch(home);return}
   cap.innerHTML=`<p>${esc(OPENING[i].t).replace(/\n/g,'<br>')}</p><div class="opDots">${OPENING.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>`;say()};
  // a line stays until she has really finished saying it, and at least long enough to read it
  const tick=()=>{if(end||document.hidden)return;if(!read&&m.currentTime>=HOLD&&!m.paused)m.pause();if(i<0){if(m.currentTime>.9)line();return}if(read)return;
   const n=performance.now(),L=OPENING[i].t.length;if(voice())quiet=n;if(n-t0>L*120+4000||n-t0>Math.max(4800,L*62)&&n-quiet>500)line()};
  const vis=()=>{if(end)return;if(document.hidden){m.pause();stopSpeak()}else{if(read||m.currentTime<HOLD)m.play().catch(()=>{});if(i>=0&&!read)say()}};
  t=setTimeout(old,8000);document.addEventListener('visibilitychange',vis);
  m.addEventListener('playing',()=>{clearTimeout(t);if(!o.classList.contains('on')){o.classList.add('on');iv=setInterval(tick,100)}});m.addEventListener('ended',()=>{if(read)home()});m.addEventListener('error',old);
  o.querySelector('.opSkip').onclick=e=>{e.stopPropagation();home()};o.onclick=()=>{if(i>=0&&!read)line()};
  if(m.error)return old();m.muted=!S.set.sound;m.volume=S.set.voice?.4:1;m.play().catch(()=>{if(end)return;m.muted=true;m.play().catch(old)})};
 if(!S.onb)get()}
