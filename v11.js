// VERSION 11 (27.12.2026, Roni). Loads after index.html's own script and after script.js.
// ===== 1. no energy any more. Food is something you bring to people =====
useEnergy=()=>true;energyTick=()=>{};
{const i=SHOP_CAMERA.findIndex(x=>x.id==='charm');if(i>=0)SHOP_CAMERA.splice(i,1);const f=SHOP_CAMERA.findIndex(x=>x.id==='film');if(f>=0)SHOP_CAMERA.splice(f,1)}
giftsOwned=function(){return SHOP_GIFTS.filter(g=>g.id!=='gift_party').concat(SHOP_FOOD).filter(g=>(S.inv[g.id]||0)>0)};
shopFood=function(){const m=modal(`<div class="panel shop"><div class="mh"><div style="flex:1"><h2>The Smokehouse</h2>${heartsHTML('miri')}</div><div class="chip">${coinTxt(S.coins)}</div></div><p>${SCRIPT.martha}</p>
 ${SHOP_FOOD.map(it=>`<div class="acc"><div style="flex:1"><b>${it.name}</b><small style="display:block;color:var(--ink2)">${it.desc}${S.inv[it.id]?` You have ${S.inv[it.id]}.`:''}</small></div><button class="btn sm" data-buy="${it.id}">${coinTxt(it.price)}</button></div>`).join('')}
 <button class="btn ghost" id="sX">Leave</button></div>`);speak('miri',SCRIPT.martha);
 $$('[data-buy]',m).forEach(b=>b.onclick=()=>{const it=SHOP_FOOD.find(i=>i.id===b.dataset.buy);if(!spend(it.price,it.name))return;S.inv[it.id]=(S.inv[it.id]||0)+1;save();refreshHUD();snd('coin');toast(`${it.name} is in your bag`);shopFood()});$('#sX').onclick=()=>{stopSpeak();closeModal()}};
{const f=roomItem;roomItem=function(room,id){if(id==='chair'){snd('tap');return bokehSay(S.ch===0?"Her chair. Under a sheet. I sit on it anyway.":"Her chair. It still has the shape of her. And some of my hair.")}return f(room,id)}}
Object.values(ROOMS).forEach(R=>(R.props||[]).forEach(p=>{if(p.label==='Buy food (energy)')p.label='Look at the food'}));

// ===== 2. one photo in a walk, and only things that can really be recognised on the street =====
Object.assign(TASKS.plant,{p:'Photograph a tree or a plant',fb:'something green',cls:['potted plant'],hue:[62,172,42,.2,.14]});
Object.assign(TASKS.animal,{p:'Photograph something red',fb:'something red',cls:[],hue:[346,374]});
Object.assign(TASKS.seat,{fb:'a place to sit'});
{const f=AR.hue;AR.hue=function(F,h){if(h.length<3)return f.call(this,F,h);let n=0,sx=0,sy=0;const{w,h:H,d}=F;for(let y=2;y<H;y+=2)for(let x=2;x<w;x+=2){const i=(y*w+x)*4,r=d[i],g=d[i+1],b=d[i+2],M=Math.max(r,g,b),c=M-Math.min(r,g,b);if(M<h[2]||c<M*h[3])continue;let q=M===r?60*((g-b)/c):M===g?120+60*((b-r)/c):240+60*((r-g)/c);if(q<0)q+=360;if(q>=h[0]&&q<=h[1]){n++;sx+=x;sy+=y}}const k=n*4/(w*H);return k>h[4]?{x:sx/n/w,y:sy/n/H,r:clamp(Math.sqrt(k)/2.2,.12,.4),k}:null}}
BOARD_REQUESTS.forEach(r=>{r.n=1;const T1={r_round:'Something round for Rosie\'s window',r_seat:'Find a bench and sit with Bokeh',r_cup:'Something yellow for Martha',r_wheels:'Wheels for Milo\'s cart',r_plant:'A calm tree for the museum',r_animal:'Something red for Biscuit'};r.title=T1[r.id]||r.title});
// what happens on the way, besides the one photo: Bokeh talks. Nothing else stops you
fillerStations=function(n){const pool=SCRIPT.nora.concat(SCRIPT.fillers||[]).sort(()=>Math.random()-.5);return Array.from({length:Math.min(n,pool.length)},(_,i)=>({t:'memory',line:pool[i]}))};
const PHOTO_POOL=['plant','seat','wheels','cup','bird'];
{const f=AR.press;AR.press=function(){if(this.mode==='find'&&this.live&&!this.aim&&!$('#arR').classList.contains('on')){snd('no');$('#arH').textContent=this.hasGyro()?'Not here yet. Turn towards the arrow':'Not here yet. Drag towards the arrow';return}return f.call(this)}}

// ===== 3. sounds: no more yowling =====
{const f=Snd.play;Snd.play=function(n,...a){if(n==='meow')return;return f.call(this,n,...a)}}

// ===== 4. a closed area is closed all the way round =====
const Zones={m:{},
 make(){const G=ISLE.grid,nx=G.nx,nz=G.nz,N=nx*nz,ok=ISLE.ok,id=(x,z)=>Math.floor((x-G.x0)/G.c)*nz+Math.floor((z-G.z0)/G.c);const at=(x,z)=>{const p=ISLE.reach(x,z);return id(p[0],p[1])};
  const goal={wren:PLACE.camera[2],silas:PLACE.petunia[2],museum:PLACE.post[2],dot:PLACE.hall[2],marina:PLACE.pier[2],holt:PLACE.clockshop[2],bell:[-36,-39]};
  const walk=(s)=>{const D=new Float32Array(N).fill(1e9),B=[[s]];D[s]=0;const st=[[1,1],[-1,1],[nz,1],[-nz,1],[nz+1,1.414],[nz-1,1.414],[-nz+1,1.414],[-nz-1,1.414]];for(let b=0;b<B.length;b++){const q=B[b];if(!q)continue;for(let i=0;i<q.length;i++){const c=q[i];if(D[c]<b*.5-1e-3)continue;for(const[o,w]of st){const e=c+o;if(e<0||e>=N||!ok[e])continue;const d=D[c]+w;if(d<D[e]-1e-4){D[e]=d;const k=Math.floor(d*2);(B[k]=B[k]||[]).push(e)}}}}return D};
  for(const k in AREAS){const E=walk(at(...goal[k])),e=E[at(...AREAS[k].at)],M=new Uint8Array(N);for(let i=0;i<N;i++)if(ok[i]&&E[i]<e-1)M[i]=1;
   for(const[a,b,r]of AREAS[k].z)for(let x=a-r;x<=a+r;x+=G.c*.9)for(let z=b-r;z<=b+r;z+=G.c*.9)if(Math.hypot(x-a,z-b)<r){const i=id(x,z);if(i>=0&&i<N)M[i]=1}
   this.m[k]=M;this.fence(k,M,id)}},
 at(k,x,z){const M=this.m[k];if(!M)return false;const G=ISLE.grid;return!!M[Math.floor((x-G.x0)/G.c)*G.nz+Math.floor((z-G.z0)/G.c)]},
 // a low rope between posts, so you can see where it is closed
 fence(k,M,id){const G=ISLE.grid,nz=G.nz,P=[];const[ax,az]=AREAS[k].at;for(let i=1;i<G.nx-1;i++)for(let j=1;j<nz-1;j++){const c=i*nz+j;if(!M[c]||!ISLE.ok[c])continue;let e=0;for(const o of[1,-1,nz,-nz])if(ISLE.ok[c+o]&&!M[c+o])e=1;if(!e)continue;const x=G.x0+(i+.5)*G.c,z=G.z0+(j+.5)*G.c;if(Math.hypot(x-ax,z-az)<2.6)continue;P.push([x,z])}
  const Q=[];P.forEach(p=>{if(Q.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>2.1))Q.push(p)});const L=[];const used={};
  Q.forEach(([x,z],i)=>{const y=th(x,z);L.push([S1.box(),'#7d5c4e',[x,y+.38,z],[.1,.86,.1],[0,i*.7,0]]);L.push([S1.box(),'#c9a27e',[x,y+.82,z],[.14,.06,.14],[0,i*.7,0],0]);
   Q.map((q,j)=>[Math.hypot(q[0]-x,q[1]-z),j]).filter(q=>q[1]!==i&&q[0]<3.5).sort((a,b)=>a[0]-b[0]).slice(0,2).forEach(([d,j])=>{const u=Math.min(i,j)+'_'+Math.max(i,j);if(used[u])return;used[u]=1;const q=Q[j],y2=th(...q),dx=q[0]-x,dz=q[1]-z;L.push([S1.box(),'#e2d3bd',[(x+q[0])/2,(y+y2)/2+.66,(z+q[1])/2],[.045,.045,Math.hypot(d,y2-y)],[-Math.atan2(y2-y,d),Math.atan2(dx,dz),0],0])})});
  if(!L.length)return;const g=new T.Group();g.add(MK(L));g.visible=false;World.town.add(g);(this.g=this.g||{})[k]=g},
 tick(){for(const k in this.g||{})this.g[k].visible=!areaOpen(k)}};
{const f=World.build3;World.build3=function(){const r=f.call(this);try{Zones.make()}catch(e){console.error('zones',e)}return r}}
// people you cannot walk through, the ones that just stand there too
const ambAt=()=>AMB.map(q=>q.xz).filter(Boolean);
World.walkable=function(x,z){if(!ISLE.grid)return false;if(!ISLE.grid.free(x,z))return false;for(const k in AREAS)if(!areaOpen(k)&&Zones.at(k,x,z)&&!Zones.at(k,this.p.x,this.p.z)){if(!this.room&&Math.hypot(x-this.p.x,z-this.p.z)<.5)this._shut=k;return false}
 for(const[a,b]of ambAt()){const d=Math.hypot(x-a,z-b);if(d<.5&&d<Math.hypot(this.p.x-a,this.p.z-b))return false}return true};
{const f=World.tickAll;let said=0;World.tickAll=function(dt,t){this._shut=null;const r=f.call(this,dt,t);Zones.tick();if(this._shut&&this.p.spd>.2&&!modalOpen()&&!this.room&&performance.now()-said>9000&&!(this.near&&this.near.type==='gate')){said=performance.now();worldBubble('bokeh',one11(["Rope. Somebody closed this side. Let's find the gate.","Not this way yet. I'm not climbing. I could. I'm not."]))}return r}}
{const f=World.step;World.step=function(P,...a){const x=P.x,z=P.z,out=P===this.p&&!this.room,r=f.call(this,P,...a);if(out)for(const k in AREAS)if(!areaOpen(k)&&Zones.at(k,P.x,P.z)&&!Zones.at(k,x,z)){P.x=x;P.z=z;P.spd*=.5;this._shut=k;break}return r}}
const one11=a=>a[Math.floor(Math.random()*a.length)];

// ===== 5. Biscuit, Theo and Claire have a place of their own and nobody pushes them =====
{const fix={biscuit:[7.1,-2.9,-.5],theo:[10.7,-15.7,-.3]};AMB.forEach(q=>{if(fix[q.id]){q.after=q.follow;delete q.follow;const[x,z,a]=fix[q.id];q.at=[x,z];q.a=a}});
 const i=AMB.findIndex(q=>q.id==='claire');if(i>=0)AMB.splice(i,1);NPCS.claire=NPCS.claire||{};Object.assign(NPCS.claire,{name:'Claire Holt',role:'The market stall'});BANTER.claire=SCRIPT.claire;BIO.claire="Runs the market stall. Fruit, flowers, and the calmest voice in town. The baby is due in March.";
 if(!NPC_AT.some(n=>n.id==='claire'))NPC_AT.push({id:'claire',at:[6.6,-15.9],from:0});
 const f=World.placeNPCs;World.placeNPCs=function(){const r=f.call(this);AMB.forEach(q=>{const on=!q.after||this.npcs&&this.npcs.some(n=>n.id===q.after);q.xz=on&&ISLE.ok?ISLE.reach(...q.at):null;q.hide=!on});return r}}

// ===== 6. the camera: trees between you and her become see-through; the shadow moves with her on every frame =====
{const f=World.tickAll;World.tickAll=function(dt,t){const c=this.cam,l=this.lk,on=c&&l&&!this.room&&this.isle&&this.zoom<30;U.uCut.value=on?1:0;if(on){U.uCamP.value.set(...c);const k=this._tc?l:[this.p.x,0,this.p.z];U.uHero.value.set(k[0],this._tc?l[1]-1.05:this.p.y,k[2])}const r=f.call(this,dt,t);U.uCut.value=0;return r}}
// talking to Bokeh: you look at him with her eyes, so she is not in the way
{const f=World.drawBokeh;World.drawBokeh=function(P,c,vp,dt){const r=f.call(this,P,c,vp,dt);if(this.talkTo==='bokeh'&&modalOpen()&&this.hero&&!this.walkCam){this.hero.root.visible=false;if(this.blobs[0])this.blobs[0].visible=false}return r}}
{const f=World.init;World.init=function(){const had=this.boot3,r=f.call(this);if(!had&&this.sun&&TOUCH){const s=this.sun.shadow,c=s.camera;c.left=c.bottom=-19;c.right=c.top=19;c.updateProjectionMatrix();s.mapSize.set(1024,1024)}return r}}
{const f=World.shadowAt;World.shadowAt=function(x,y,z){if(!TOUCH)return f.call(this,x,y,z);if(!this._ax){this._ax=new T.Vector3(0,1,0).cross(this.sunD).normalize();this._ay=this.sunD.clone().cross(this._ax).normalize()}const px=38/1024,v=this._sv=this._sv||new T.Vector3();v.set(x,y,z);const a=v.dot(this._ax),b=v.dot(this._ay),d=v.dot(this.sunD);v.set(0,0,0).addScaledVector(this._ax,Math.round(a/px)*px).addScaledVector(this._ay,Math.round(b/px)*px).addScaledVector(this.sunD,d);this.sun.target.position.copy(v);this.sun.position.copy(v).addScaledVector(this.sunD,80);this.sun.target.updateMatrixWorld();this.R3.shadowMap.needsUpdate=true}}

// ===== 7. a hand on the door before you go in =====
{const f=World.goIn;World.goIn=function(b){if(this.tr||this.doorT)return;const P=this.p;P.a=Math.atan2(b.x-P.x,b.z-P.z);P.spd=0;this.doorT=.55;snd('door');setTimeout(()=>{this.doorT=0;if(this.room||modalOpen())return;f.call(this,b)},520)}
 const h=World.heroAnim;World.heroAnim=function(sp){if(this.doorT&&this.hero&&this.hero.cl.Receive){Chars.play(this.hero,'Receive',.12,2.2);return}return h.call(this,sp)};
 const s=World.stick;World.stick=function(){return this.doorT?[0,0]:s.call(this)}}

// ===== 8. what you buy: say where it went =====
{const f=spend;spend=function(p,n){const r=f(p,n);if(r&&Tab.on)setTimeout(()=>toast(Tab.tab==='home'?`${n}: already in your house`:Tab.tab==='clothes'?`${n}: in your wardrobe`:`${n}: in your bag`),60);return r}}

// ===== 9. Bokeh: two things to ask =====
bokehChat=function(){const go=(t,o)=>{modal(`<div class="panel talk convo"><div class="mh"><div style="flex:1"><h2>Bokeh</h2></div>${sayBtn('bokeh',t)}</div><p>${t}</p><div class="replies">${o.map((q,k)=>`<button class="reply" data-k="${k}">${q[0]}</button>`).join('')}</div></div>`,true);speak('bokeh',t);$$('.convo .reply').forEach(b=>b.onclick=()=>{snd('tap');stopSpeak();o[+b.dataset.k][1]()})};
 const bye=["See you",()=>closeModal()],fish=()=>(S.inv.muffin||0)>0;const why=i=>go(SCRIPT.why[i],i<2?[["Go on",()=>why(i+1)]]:[bye]);
 const chat=()=>{if(!S.seen.why11){S.seen.why11=1;save();return why(0)}go(one11(SCRIPT.nora),[bye])};
 go(one11(["Yes?","I was asleep. Go ahead.","What did you do?"]),[["What now?",()=>go(hintText(),[bye])],fish()?["I brought you salmon",()=>{S.inv.muffin--;save();go(one11(SCRIPT.bokehFed),[["Tell me about Nora",()=>go(one11(SCRIPT.nora),[bye])]])}]:["Talk to me",chat]])};

// ===== 10. nothing gives Simon away before stage 8 =====
{const f=worldBubble;worldBubble=function(who,t){return f(who,S.ch<7&&!S.end&&SCRIPT.early[t]||t)}}

// ===== 11. for testing: the whole town at once =====
function openAll(){S.areas=S.areas||{};for(const k in AREAS)S.areas[k]=1;Object.assign(S.q,{box:1,milo1:1,rosie1:1,silas1:1,attic:1});S.seen.bk_meet=1;Object.assign(S.lens,{none:1,hidden:1,echo:1});S.items=S.items||{};S.items.camera=1;S.coins+=500;save();refreshHUD();toast('Everything is open. "Start over" takes you back');World._npcCh=null;go('sWorld')}

// ===== 12. the walk screens =====
const flag=`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21V4M6 5c4-2 8 2 12 0v9c-4 2-8-2-12 0"/></svg>`;
R.sStory=(def)=>{if(!def){go('sWorld');return}const main=def.kind==='main'||def.kind==='replay',ch=main?def.ch:S.ch,block=main?walkBlock(CHAPTERS[def.ch].walks[def.wi]):null;
 const base=Math.max(5,Math.round(def.goal/M_PER_MIN)),free=def.kind==='free'&&!def.req,min=free?5:base,max=def.final?base:Math.max(base+30,def.kind==='free'?90:base*2);let mins=base;
 const kind=def.kind==='main'?(def.final?'The last walk':'Story, stage '+(def.ch+1)):def.kind==='replay'?'Again':def.req?'For '+NPCS[def.intro[0]].name:'Just walking',I=def.intro;
 $('#sStory').innerHTML=`<div class="wk"><div class="wkArt">${storySceneCh(ch)}</div><button class="wkBack" id="sBack" aria-label="Back">${ic('back')}</button><div class="wkB"><small class="wkK">${kind}</small><h1>${esc(def.title)}</h1><div class="wkI"><span class="pf">${npcSVG(I[0])}</span><p>${I[1]}</p></div>
 ${def.final?'':`<div class="wkS"><span>How long?</span><b id="slV"></b></div><input type="range" id="slR" min="${min}" max="${max}" step="5" value="${mins}">`}<div class="wkN" id="sMeta"></div>${block?`<p class="wkX">${block}</p>`:''}<button class="btn" id="sGo" ${block?'disabled':''}>${block?'Not yet':'Start'}</button></div></div>`;
 const calc=()=>({goal:mins*M_PER_MIN,rw:def.req?def.reward+(mins-base):def.kind==='free'?Math.round(mins*1.5):def.reward+Math.round((mins-base)*1.2)});
 const upd=()=>{const c=calc(),v=$('#slV');if(v)v.textContent=mins+' min';$('#sMeta').innerHTML=`<span><b>${c.goal}</b>meters</span><span><b>${c.rw}</b>coins</span><span><b>1</b>photo</span>`};upd();const sl=$('#slR');if(sl)sl.oninput=()=>{mins=+sl.value;upd()};speak(I[0],I[1]);$('#sBack').onclick=()=>{snd('tap');go('sWorld')};
 if(!block)$('#sGo').onclick=()=>{const c=calc();snd('ok');let st=def.stations.slice();if(free||def.req){const k=def.req?(def.reqObj||BOARD_REQUESTS.find(x=>x.id===def.req)).task:one11(PHOTO_POOL);st=fillerStations(Math.max(1,Math.round(mins/8)));st.splice(Math.ceil(st.length/2),0,{t:'task',one:1,task:k,line:TASKS[k].p+'. Whenever you see one.'})}else st=withFillers(st,c.goal,def.goal);S.lastWalk={mins};save();Walk.start(Object.assign({},def,{goal:c.goal,reward:c.rw,stations:st,mins}))}};
// found something, or finished: one clean page
const reveal=(o,cb)=>{modal(`<div class="rv11"><div class="rvP">${o.pic}</div><h2>${o.t}</h2><p>${o.p||''}</p>${o.c?`<small>+${o.c} coins</small>`:''}<button class="btn" id="rv11">${o.b}</button></div>`,true);$('#rv11').onclick=()=>{stopSpeak();closeModal();cb()}};
Walk.stationDone=function(r){const p=this.pending;if(r.clue&&!S.clues.includes(r.clue))S.clues.push(r.clue);const c=p&&p.t==='find'?10:5;this.coins+=c;this.shot=r.photo||this.shot;save();snd('magic');confetti('#ffe08a',30);speak('bokeh',r.text);reveal({pic:r.photo?`<div class="polaroid"><img src="${r.photo}"></div>`:`<div class="shard">${clueSVG((CLUES[r.clue]||{}).icon||'poster')}</div>`,t:r.title.replace(/^Found: (.)/,(m,a)=>a.toUpperCase()),p:r.text,c,b:'Keep walking'},()=>this.next())};
Walk.complete=function(){const d=this.def,[who,txt]=d.end;snd('magic');this.coins+=d.reward;if(d.clue&&!S.clues.includes(d.clue))S.clues.push(d.clue);S.lastClue=d.clue||null;speak(who,txt);reveal({pic:d.clue?`<div class="shard">${clueSVG(CLUES[d.clue].icon)}</div>`:`<div class="pf big">${npcSVG(who)}</div>`,t:d.clue?CLUES[d.clue].name:NPCS[who].name,p:txt,b:'Home'},()=>this.finish(true))};
{const f=Walk.start;Walk.start=function(d){this.shot=null;S.lastClue=null;return f.call(this,d)}}
R.sEnd=(rec,after)=>{const cl=CLUES[S.lastClue],need=stageInfo();$('#sEnd').innerHTML=`<div class="wk"><div class="wkArt">${storySceneCh(S.ch)}</div><div class="wkB end"><h1 class="wkD">${rec.ok?'Done!':'Good enough for today'}</h1><p>${esc(rec.title)}</p><div class="wkN got"><span><i>${sparkle()}</i><b>+${rec.c}</b>coins</span>${cl?`<span><i>${clueSVG(cl.icon)}</i><b>${cl.name}</b>new clue</span>`:''}${Walk.shot?`<span><i><img src="${Walk.shot}" alt=""></i><b>Your photo</b>in the album</span>`:''}</div>
 <div class="wkN"><span><b>${fmtT(rec.t)}</b>time</span><span><b>${rec.m.toLocaleString('en')}</b>meters</span><span><b>${rec.steps.toLocaleString('en')}</b>steps</span></div>${need&&!S.end&&need.need?`<div class="wkBar"><i style="width:${Math.round(need.min/need.need*100)}%"></i></div><small>Stage ${S.ch+1}: ${need.min} of ${need.need} minutes walked</small>`:''}<button class="btn" id="eGo">Back to town</button><button class="wkL" id="eMore">Keep walking</button></div></div>`;
 const out=()=>{if(after==='final'){S.wi=0;playEnding();return true}};$('#eGo').onclick=()=>{snd('tap');if(!out())go('sWorld')};$('#eMore').onclick=()=>{snd('tap');if(!out())openFreeSetup(10)}};
{const f=Walk.setPause;Walk.setPause=function(v){f.call(this,v);const b=$('#bStop');if(b&&!b.dataset.f){b.dataset.f=1;b.innerHTML=flag}}}
Walk.marks=function(){const n=this.st.length;$('#pMarks').innerHTML=this.st.map((s,i)=>s.t==='find'||s.t==='task'?`<span class="pm" style="left:${(i+1)/(n+1)*100}%"></span>`:'').join('')};

// ===== 13. the look: only speech has a background. The rest is a line or text on the world =====
{const ul=c=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 8' preserveAspectRatio='none'%3E%3Cpath d='M2 4.5C14 2 22 6.5 33 4S50 3 58 4.5' fill='none' stroke='%23${c}' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E")`;
const css=document.createElement('style');css.textContent=`
.btn,.btn.green,.btn.sm,.tbB,.tbB.g,#arR #arK,#arR button,#arF #arGo,#wLook{background:${ul('e1a238')} center calc(100% - 7px)/min(64px,60%) 8px no-repeat!important;color:var(--ink);box-shadow:none!important;border-radius:0;font-family:var(--fh);font-weight:800;min-height:52px;padding-bottom:14px}
.btn.ghost,#arR #arA{background-image:${ul('9a92b8')}!important}.btn:disabled{opacity:.5;background:none!important}.btn.sm{font-size:17px;min-height:48px}.tbB{max-width:170px}
#arR button,#arF #arGo,#wLook{color:#fdf7ec!important}#wLook{filter:drop-shadow(0 1px 5px rgba(42,38,55,.8));font-size:22px!important}#arR #arA{color:#d5cfe6!important}
.wAct,#wAct{background:${ul('e1a238')} 60% calc(100% - 3px)/70px 8px no-repeat!important;color:#fdf7ec!important;filter:var(--ds)!important;font-size:23px!important;padding:4px 6px 14px!important;border-radius:0!important}.wAct .pf{display:none!important}.wAct>span{margin:0!important}
#wFilm{display:none!important}#wBub{left:12px!important;right:12px!important;width:auto!important;max-width:none!important}
#modal:has(.panel.talk){background:linear-gradient(rgba(42,38,55,0) 45%,rgba(42,38,55,.88))!important}
#modal .panel.talk{background:none!important;padding:0 4px 6px!important;display:block}#modal .panel.talk .mh{background:#f8f2e9;border-radius:24px 24px 0 0;padding:14px 18px 0;margin:0}#modal .panel.talk .mh h2{font-size:19px;color:#9a5a14}
#modal .panel.talk>p{background:#f8f2e9;border-radius:0 0 24px 24px;padding:4px 18px 18px;margin:0 0 12px!important;font-size:20px!important;line-height:1.35;font-weight:600}
#modal .panel.talk .replies{display:flex;flex-direction:column;gap:2px;align-items:stretch}#modal .panel.talk .reply{background:none!important;color:#fdf7ec;font:800 20px/1.25 var(--fh);text-align:left;padding:10px 8px 10px 30px!important;min-height:50px!important;position:relative;border-radius:0}
#modal .panel.talk .reply:before{content:"";position:absolute;left:8px;top:50%;width:11px;height:11px;margin-top:-6px;background:#e1a238;transform:rotate(45deg);border-radius:2px}#modal .panel.talk .meTag{display:none}
#modal .panel.talk .txt{background:none;border:0;border-bottom:3px solid #e1a238;border-radius:0;color:#fdf7ec;font-size:24px;text-align:center}#modal .panel.talk .btn,#modal .panel.talk .linkb,#modal .panel.talk .pmini{color:#fdf7ec}
#modal .panel.call{background:none!important;color:#fdf7ec}#modal:has(.panel.call),#modal:has(.rv11){background:rgba(56,49,93,.93)!important}#modal .panel.call h2,#modal .panel.call .kicker{color:#fdf7ec}#modal .panel.call p{font-size:21px!important;line-height:1.35;font-weight:600}#modal .panel.call .reply{background:none;color:#fdf7ec;font:800 20px var(--fh);text-align:center;background:${ul('e1a238')} center calc(100% - 2px)/60px 8px no-repeat;padding-bottom:16px;border-radius:0}#modal .panel.call .btn{color:#fdf7ec}
.rv11{width:100%;display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;color:#fdf7ec;padding:20px;animation:rvUp .45s ease-out}@keyframes rvUp{from{opacity:0;transform:translateY(24px)}}.rv11 .btn{color:#fdf7ec;font-size:23px;padding:0 26px 16px;margin-top:12px}.rv11 h2{font:800 30px/1.1 var(--fh)}.rv11 p{font-size:20px;line-height:1.35;max-width:320px;font-weight:600}.rv11 small{font-size:18px;font-weight:700;color:#f3cf86}.rvP .polaroid{width:230px;transform:rotate(-2deg);padding:10px 10px 30px;background:#fdf7ec;border-radius:3px;box-shadow:none}.rvP .polaroid img{width:100%;display:block;border-radius:0}.rvP .shard{width:180px;height:180px}
.wk{position:absolute;inset:0;background:#38315d;color:#fdf7ec;overflow:hidden}.wkArt{position:absolute;left:0;right:0;top:0;height:62%}.wkArt svg,.wkArt img{width:100%;height:100%;object-fit:cover}.wkArt:after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(56,49,93,0) 35%,#38315d 97%)}.wkBack{position:absolute;left:8px;top:calc(8px + var(--st,0px));width:52px;height:52px;display:grid;place-items:center;font-size:28px;color:#fdf7ec;background:none;filter:drop-shadow(0 1px 4px rgba(42,38,55,.7));z-index:2}
.wkB{position:absolute;left:0;right:0;bottom:0;padding:0 24px calc(20px + var(--sb,0px));display:flex;flex-direction:column;gap:12px}.wkB h1{font:800 32px/1.08 var(--fh);color:#fdf7ec}.wkK{color:#f3cf86;font:700 17px var(--fh);margin-bottom:-8px}.wkI{display:flex;gap:12px;align-items:center}.wkI .pf{width:54px;height:54px;border-radius:16px;overflow:hidden;flex:none}.wkI p{font-size:18px;line-height:1.3;font-weight:600}.wkS{display:flex;justify-content:space-between;font:800 19px var(--fh);margin-top:4px}
.wkB input[type=range]{accent-color:#e1a238;width:100%;height:34px;margin:-8px 0 0;background:none}.wkN{display:flex;justify-content:space-around;text-align:center;gap:10px}.wkN span{flex:1;font-size:15px;color:#d5cfe6;font-weight:600;line-height:1.2}.wkN b{display:block;font:800 25px/1.1 var(--fh);color:#fdf7ec}.wkB .btn{color:#fdf7ec;font-size:26px;align-self:center;padding:0 26px 16px;min-height:58px}.wkX{text-align:center;font-weight:700;color:#f3cf86}
.wkB.end{text-align:center;gap:14px}.wkB.end h1{color:#f3cf86;font-size:42px;margin-bottom:-10px}.wkB.end>p{font-size:19px;font-weight:600}.wkB.end>small{font-size:15px;color:#d5cfe6;margin-top:-8px}.wkN.got i{display:grid;place-items:center;width:64px;height:64px;margin:0 auto 6px;font-size:44px}.wkN.got i svg{width:56px;height:56px}.wkN.got i img{width:52px;height:60px;object-fit:cover;border:4px solid #fdf7ec;border-bottom-width:11px;transform:rotate(-3deg)}.wkN.got b{font-size:18px}.wkBar{height:8px;border-radius:9px;background:rgba(253,247,236,.22);overflow:hidden}.wkBar i{display:block;height:100%;background:#e1a238;border-radius:9px}.wkL{color:#d5cfe6;font:700 18px var(--fh);min-height:44px;background:none;margin-top:-6px;text-decoration:underline;text-underline-offset:4px}
#sWalk .rb,#sWalk .rb.big{background:none!important;color:#fdf7ec!important;filter:drop-shadow(0 1px 4px rgba(42,38,55,.75));font-size:34px}#sWalk .rb.big{font-size:46px}#sWalk .rb svg{width:1em;height:1em}#sWalk .wBot{background:linear-gradient(rgba(42,38,55,0),rgba(42,38,55,.6))}#sWalk #pMarks{display:block!important}#sWalk #pMarks .pm{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;background:#fdf7ec;transform:rotate(45deg);border-radius:3px;font-size:0}
#wDemo{background:none;color:#fdf7ec;box-shadow:none;font:800 16px var(--fh);min-height:44px;filter:drop-shadow(0 1px 4px rgba(42,38,55,.7))}#wDemo.on{color:#f3cf86}
`;document.head.appendChild(css)}

// ===== 14. the first minutes are one clear line: Bokeh, the box, Milo, Rosie, and then the walk =====
{const f=World.goOut;World.goOut=function(){if(S.room==='home'&&S.ch===0&&!S.q.box&&!this.tr){const P=this.rp,m=this.room.r3.mat;P.z=Math.min(P.z,m[1]-1.5);P.spd=0;if(performance.now()-(this._bx||0)>3500){this._bx=performance.now();worldBubble('bokeh',S.seen.bk_meet?"The box first. On the table.":"Leaving already? You haven't even said hello.")}return}return f.call(this)}}
{const f=updWalkBtn;updWalkBtn=function(){f();const b=$('#wWalk');if(b)b.style.visibility=S.ch===0&&!S.q.rosie1&&!S.end?'hidden':''}}
{const f=completeQuest;completeQuest=function(id){const r=f(id);updWalkBtn();return r}}
playDiary=function(cb){let i=0;const step=()=>{const[who,t]=DIARY[i],last=i===DIARY.length-1;modal(`<div class="rv11 dy">${who==='grandma'?`<div class="dyP"><p>${esc(t)}</p></div>`:`<div class="rvP"><div class="pf big">${npcSVG('bokeh')}</div></div><p>${esc(t)}</p>`}<button class="btn" id="dyN">${last?'Close the diary':i===DIARY.length-2?'The next page is...':'Turn the page'}</button></div>`,true);speak(who,t);$('#dyN').onclick=()=>{snd('tap');stopSpeak();if(last){closeModal();cb&&cb()}else{i++;step()}}};step()};
{const c=document.createElement('style');c.textContent=`.dyP{background:#f8f2e9;color:#2a2637;padding:34px 26px 40px;width:min(100%,340px);transform:rotate(-1.2deg);clip-path:polygon(0 1%,100% 0,99% 98%,82% 99.4%,60% 97.8%,38% 99.6%,17% 98%,1% 99.5%)}.dyP p{font:600 29px/1.22 Caveat,cursive!important;text-align:left;max-width:none}#wName{display:none}`;document.head.appendChild(c)}
