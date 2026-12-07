/* ===== Seedtide portfolio demo: a pretend server inside the page =====
   Pasted at the end of the game's own script block by tools/build-demo.py, so it can see the game's state.
   The real server checks every change and rolls the random drops. Here the same rules run in memory, and
   features that need other players (friends, market, trading, guilds, photos) say they are in the full game. */
const DEMO={sid:0,drops:{},chest:{},plants:{},tut:false,daily:false};
const demoSay=t=>{if(!(navigator.userActivation&&navigator.userActivation.isActive))return;const el=document.getElementById('toast');if(!el)return;el.textContent=t;el.hidden=false;clearTimeout(el._t);el._t=setTimeout(()=>el.hidden=true,3200)};
const demoRand=()=>Math.random();
function demoChipValue(r){const x=demoRand(),k=1+(r||1)*.08;return x<.004*k?100:x<.025*k?50:x<.09*k?10:x<.28*k?5:1}
function demoDrop(i,n,k){const d='d'+(++DEMO.sid);DEMO.drops[d]={i,n,k};return{d,i,n}}
function demoWaiting(k){for(const d in DEMO.drops)if(DEMO.drops[d].k===k)return true;return false}
// look at the tile before the game changes it (the game updates itself first, then tells the server)
{const _ecoOp=ecoOp;ecoOp=function(op,cb){try{const k=op.x+','+op.y;
  if(op.a=='break'){op._d={t:get(op.x,op.y)||'',b:getB(op.x,op.y)||'',pl:DEMO.plants[k]||null};delete DEMO.plants[k]}
  else if(op.a=='place'&&plants[k])DEMO.plants[k]=Object.assign({},plants[k]);
  else if(op.a=='buy')op._d={any:!!op.any}}catch(e){}
 return _ecoOp(op,cb)}}
function demoOp(o){const ok=(x)=>Object.assign({ok:true},x||{}),no=err=>({ok:false,err}),k=o.x+','+o.y,d=o._d||{};
 switch(o.a){
  case 'break':{
   if(d.pl){const pl=d.pl,out=[];if(now()-pl.t>=growT(pl.of)-2){out.push(demoDrop(pl.of,1+Math.floor(demoRand()*4)));if(IT[pl.of].k!='wear'&&IT[pl.of+'_seed']&&demoRand()<.5)out.push(demoDrop(pl.of+'_seed',1))}return ok({drops:out})}
   const t=d.t||d.b;if(!t||!IT[t])return ok({drops:[]});if(BAGBACK[t])return ok({back:BAGBACK[t],to:'bag'});
   let pS=IT[t+'_seed']?DROP.seed:0,pB=IT[t].r>0?DROP.block:0;if(demoWaiting(k))pS=pB=0;const r=demoRand(),out=[];
   if(r<pS)out.push(demoDrop(t+'_seed',1,k));else if(r<pS+pB)out.push(demoDrop(t,1,k));else if(r<pS+pB+DROP.gem)out.push(demoDrop('chip',demoChipValue(IT[t].r||0),k));
   return ok({drops:out})}
  case 'pickup':delete DEMO.drops[o.d];return ok();
  case 'buy':{const w=o.what;if(!d.any)return ok(); // the Mist Maker page pays by itself
   if(w=='guild'||w=='landdeed'||w=='stall'||w=='yardseal'){demoSay('Groves, stalls and guilds are in the full game');return no('demo')}
   if(w=='bagup'){if(bagSlots>=BAG_MAX)return no('bag is full size');const p=bagUpPrice();if(gems<p)return no('not enough chips');gems-=p;return ok({price:p,slots:bagSlots+BAG_STEP})}
   const p=(w=='mistmaker'?VEIL_PRICE:SHOP[w]);if(!p||!IT[w])return no('not for sale');if(!bagRoom(w))return no('bag full');if(gems<p)return no('not enough chips');
   gems-=p;inv[w]=(inv[w]||0)+1;return ok({price:p,slots:bagSlots})}
  case 'drop':{const n=o.n|0,id=o.id;if(!IT[id]||n<1||(inv[id]||0)<n)return no('not in bag');const t=get(o.x,o.y)||'',comb=!!(IT[t]&&IT[t].combiner)&&!t.endsWith('_shut');
   if(t=='chest'||t.endsWith('_shut'))return no('shut');const into=comb||t=='chest_open';if(!into&&t&&!IT[t].open)return no('blocked');
   const g=ground[k]||{};if(!g[id]&&Object.keys(g).length>=(into&&t!='chest_open'?4:20))return no('full');if((g[id]||0)+n>200)return no('stack full');
   inv[id]-=n;return ok({into})}
  case 'grab':{const t=get(o.x,o.y)||'';if(t=='chest'||t.endsWith('_shut'))return no('shut');const g=Object.assign({},ground[k]||{}),got={};
   for(const id in g){if(!IT[id]){delete g[id];continue}if(o.id&&o.id!==id)continue;const n=Math.min(g[id],bagFits(id));if(n<1)continue;inv[id]=(inv[id]||0)+n;got[id]=n;if(n<g[id])g[id]-=n;else delete g[id]}
   return Object.keys(got).length?ok({got,left:g}):no(Object.keys(g).length?'bag full':'nothing')}
  case 'toggle':{const t=get(o.x,o.y)||'';if(IT[t]&&IT[t].combiner&&!t.endsWith('_shut')&&COMBINE[t]){const have=ground[k]||{},hk=Object.keys(have).sort().join();
    for(const m of COMBINE[t]){if(Object.keys(m.in).sort().join()===hk&&Object.keys(m.in).every(id=>have[id]===m.in[id]))return ok({made:m.out})}return ok({made:null})}return ok()}
  case 'trash':{const n=o.n|0;if(!IT[o.id]||n<1||(inv[o.id]||0)<n)return no('not in bag');if(o.recycle)return no('not supporter');inv[o.id]-=n;return ok({roots:0})}
  case 'chest_get':return ok({chest:Object.assign({},DEMO.chest),log:[]});
  case 'chest_take':{const id=o.id,have=DEMO.chest[id]|0;let n=Math.min(have,Math.max(1,o.n|0));if(have<1)return no('not in chest');
   if(id=='chip'){gems+=n}else{if(!bagRoom(id))return no(inv[id]>0?'stack full':'bag full');n=Math.min(n,bagFits(id));inv[id]=(inv[id]||0)+n}
   DEMO.chest[id]=have-n;if(!DEMO.chest[id])delete DEMO.chest[id];return ok({n})}
  case 'chest_put':{const id=o.id,have=inv[id]|0,n=Math.min(have,Math.max(1,o.n|0));if(have<1)return no('not in bag');inv[id]=have-n;DEMO.chest[id]=(DEMO.chest[id]||0)+n;return ok({n})}
  case 'tutorial':{if(DEMO.tut)return ok({paid:0});DEMO.tut=true;gems+=100;return ok({paid:100})}
  case 'daily':{if(DEMO.daily)return ok({paid:0,day:1,already:true});DEMO.daily=true;gems+=20;return ok({paid:20,day:1})}
  case 'name':{const n=String(o.n||'').trim().replace(/\s+/g,' ');if(!/^[\p{L}\p{N}_\- ]{2,14}$/u.test(n))return no('bad name');if(o.a=='name'&&inv.namechange>0&&window.BY_PLAYER.picked)inv.namechange--;return ok({name:n})}
  case 'title':return ok({title:o.title||''});
  case 'yard_go':case 'yard_new':case 'seal_place':case 'seal_take':demoSay('Moving between groves is in the full game');return no('demo');
  case 'dev_give':case 'dev_empty':case 'dev_reset':case 'dev_unlimited':return no('demo');
  default:return ok(); // place, chicken, egg, hatch, displays, outfits, chat, achievements and the rest: the game already did it
 }}
function demoState(){return{chips:gems,max_chips:CHIP_CAP,inv:Object.assign({},inv),broke,placed,xp,ach:ach.slice(),slots:bagSlots,shop:shopP,yard_slot:0,yards_owned:1,supporter:false,titles:[],title:'',t:Date.now()/1000,
 yard:{fg,bg,plants,displays,mannequins,eggs,keeps,ground,pass:{},chickens:chickens.length},daily:{on:true,ready:!DEMO.daily,day:1,pays:[20,25,30,35,40,45,50],next:3600},tutorial:DEMO.tut,tutorial_reward:100}}
const DEMO_FULL={'/api/yards/':'Other groves','/api/guild/':'Guilds','/api/bm/':'The Black Market','/api/stall/':'Market stalls','/api/wander':'The Wandering Stall','/api/trade/':'Trading','/api/posts/':'Photos','/api/pay/':'The Root shop','/api/profile/':'Profile pictures','/api/chat/':'Reports'};
window.byApi=async(url,body)=>{await new Promise(r=>setTimeout(r,30));
 if(url=='/api/eco/act'){const results=(body.ops||[]).map(o=>{try{return demoOp(o)}catch(e){console.warn('demo op',o.a,e);return{ok:false,err:'error'}}});
  return{results,chips:gems,inv:Object.assign({},inv),slots:results.reduce((s,r)=>r.slots||s,bagSlots),xp,broke,placed,t:Date.now()/1000}}
 if(url=='/api/eco/state')return demoState();
 const f=Object.keys(DEMO_FULL).find(p=>url.startsWith(p));demoSay((f?DEMO_FULL[f]:'This')+' need'+(f&&!DEMO_FULL[f].endsWith('s')?'s':'')+' the full game with an account');
 throw Object.assign(new Error('not in the demo'),{code:'not_permitted'})};
// a small starter kit, so a visitor can build right away
{const kit={dirt_seed:3,stone_seed:2,door:1,sign:1};for(const id in kit)if(IT[id]&&!(inv[id]>0))inv[id]=kit[id];gems=Math.max(gems,50);try{ui();bar()}catch(e){}}
window.seedtideDemo={state:demoState};
