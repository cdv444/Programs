{
const MEALS=['Breakfast','Lunch','Dinner','Snacks'];
const VIEWS=['today','recipes','train','progress','learn'];
const STARTERS={Breakfast:['Egg','Greek yogurt','Oatmeal','Banana','Buttered toast','Latte'],Lunch:['Turkey sandwich','Side salad','Tuna','Apple','Cottage cheese','Lentil soup'],Dinner:['Chicken breast','White rice','Broccoli','Salmon','Baked potato','Pasta'],Snacks:['Apple','Greek yogurt','Almonds','String cheese','Protein bar','Popcorn']};
const MOVES=Object.values(ROUTINES).flat();

/* ---------- helpers ---------- */
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const n0=n=>Math.round(n).toLocaleString('en-US');
const r1=n=>Math.round(n*10)/10;
const r2=n=>String(Math.round(n*100)/100);
const cals=n=>n0(n)+(Math.round(n)===1?' calorie':' calories');
const many=(n,w,ws)=>n0(n)+' '+(n===1?w:ws||w+'s');
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const num=v=>{v=String(v??'').trim().replace(/,(?=\d{3}\b)/g,'').replace(',','.');return v===''?NaN:Number(v)};
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const day=k=>{const[y,m,d]=k.split('-');return new Date(+y,m-1,+d)};
const shift=(k,n)=>{const d=day(k);d.setDate(d.getDate()+n);return key(d)};
const gap=(a,b)=>Math.round((day(b)-day(a))/864e5);
const today=()=>key(new Date());
const say=(k,o)=>day(k).toLocaleDateString('en-US',o);
const short=k=>say(k,{month:'short',day:'numeric'});
const monday=k=>shift(k,-((day(k).getDay()+6)%7));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const LB=2.2046226;

/* ---------- state ---------- */
const S={view:'today',date:null,q:'',meal:null,mealAt:0,base:{},col:{weights:{},workouts:{},recipes:{}},set:{},over:new Map(),ready:false,mode:null,slow:false,est:null,draft:null,filter:'All',rid:null,made:null,scale:1,routine:null,lifts:{},hand:false};
let sample=null,fresh=null;const waiting=new Set();
const goal=()=>+S.set.goal||2000,pgoal=()=>+S.set.protein||0,units=()=>S.set.units||'us',strTarget=()=>+S.set.strength||2;
const toUnit=kg=>units()==='us'?kg*LB:kg,fromUnit=v=>units()==='us'?v/LB:v,wu=()=>units()==='us'?'lb':'kg';
const wt=kg=>r1(toUnit(kg))+'\u00a0'+wu();
const viewDate=()=>S.date||today();
const autoMeal=()=>{const h=new Date().getHours();return h<11?'Breakfast':h<15?'Lunch':h>=17&&h<22?'Dinner':'Snacks'};
const meal=()=>S.meal&&Date.now()-S.mealAt<36e5?S.meal:autoMeal();
const foodP=new Map(FOODS.map(f=>[f.name.toLowerCase(),f.p]));
const pOf=(p,name)=>p===null||p===undefined||p===''||!Number.isFinite(+p)?foodP.get(String(name).toLowerCase())??null:+p;
const clean=e=>e&&typeof e==='object'&&Number.isFinite(+e.each)&&Number.isFinite(+e.qty)?{id:String(e.id),name:String(e.name||'Food'),unit:String(e.unit||''),qty:+e.qty,each:+e.each,p:pOf(e.p,e.name),meal:MEALS.includes(e.meal)?e.meal:'Snacks',t:+e.t||0}:null;
const kcal=e=>Math.round(e.qty*e.each),prot=e=>e.p===null?0:e.qty*e.p;
function items(k){
  const m={...(S.base[k]?.items||{})};
  for(const o of S.over.values())if(o.col==='days'&&o.k===k)m[o.id]=o.val;
  return Object.values(m).map(clean).filter(Boolean).sort((a,b)=>a.t-b.t||(a.id<b.id?-1:1));
}
function coll(c){
  const m={...S.col[c]};
  for(const o of S.over.values())if(o.col===c)m[o.id]=o.val;
  return Object.entries(m).filter(([,v])=>v).map(([id,v])=>({...v,id}));
}
const sumK=l=>l.reduce((s,e)=>s+kcal(e),0),sumP=l=>l.reduce((s,e)=>s+prot(e),0);
const allDays=()=>[...new Set([...Object.keys(S.base),...[...S.over.values()].filter(o=>o.col==='days').map(o=>o.k)])].filter(k=>items(k).length).sort();
/* a day is judged against the goal it was logged under */
const goalOn=k=>k!==today()&&+S.base[k]?.goal||goal();
const LO=.85,HI=1.05;
const onTarget=k=>{const t=sumK(items(k)),g=goalOn(k);return t>=g*LO&&t<=g*HI};
const weighs=()=>coll('weights').filter(w=>+w.kg>0&&/^\d{4}-\d\d-\d\d$/.test(w.date)).sort((a,b)=>a.date<b.date?-1:1);
const works=()=>coll('workouts').filter(w=>/^\d{4}-\d\d-\d\d$/.test(w.date)).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.t||0)-(b.t||0));

/* ---------- saving: the account's private store when there is one, else this browser ---------- */
const LS='tall-order-v1',COLS=['weights','workouts','recipes'];
let store,openStore;const opened=new Promise(r=>openStore=r);
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function twice(f){try{return await f()}catch(e){if(e?.code!=='unavailable')throw e;await pause(500+Math.random()*700);return f()}}

function localStore(){
  let d={};
  try{const x=JSON.parse(localStorage.getItem(LS));if(x&&x.days)d=x}catch{}
  d.days||={};d.set||=d.goal?{goal:d.goal}:{};d.goals||={};COLS.forEach(c=>d[c]||={});
  const load=()=>{S.base=Object.fromEntries(Object.entries(d.days).map(([k,i])=>[k,{items:i,goal:d.goals[k]}]));COLS.forEach(c=>S.col[c]={...d[c]});S.set={...d.set}};
  const keep=()=>{localStorage.setItem(LS,JSON.stringify(d));load()};
  load();S.mode='local';S.ready=true;S.slow=false;
  return{
    async food(k,id,v,g){const m=d.days[k]||(d.days[k]={});if(v)m[id]=v;else delete m[id];if(g)d.goals[k]=g;keep()},
    async put(c,id,v){if(v)d[c][id]=v;else delete d[c][id];keep()},
    async settings(p){d.set={...d.set,...p,read:{...d.set.read,...p.read}};if(p.goal)d.goal=p.goal;keep()}
  };
}
function dbStore(db,me){
  const root=db.doc('data/users/'+me+'/log'),days=root.collection('days'),set=db.doc('data/users/'+me+'/settings');
  const known=new Set();let chain=Promise.resolve();
  S.mode='db';['days','set',...COLS].forEach(x=>waiting.add(x));
  const slow=setTimeout(()=>{S.slow=true;render()},10000);
  const lost=()=>{clearTimeout(slow);S.slow=true;render()};
  days.orderBy('date','desc').limit(1000).onSnapshot(s=>{
    const b={};
    s.docs.forEach(d=>{const v=d.data();b[d.id]={items:v.items||{},goal:v.goal};if(!s.metadata.fromCache&&!d.metadata.hasPendingWrites)known.add('d/'+d.id)});
    S.base=b;
    if(!s.metadata.fromCache){clearTimeout(slow);S.ready=true;S.slow=false;waiting.delete('days')}else if(s.size)S.ready=true;
    render();
  },lost);
  COLS.forEach(c=>(c==='recipes'?root.collection(c):root.collection(c).orderBy('date','desc')).limit(1000).onSnapshot(s=>{S.col[c]=Object.fromEntries(s.docs.map(d=>[d.id,d.data()]));if(!s.metadata.fromCache)waiting.delete(c);render()},lost));
  set.onSnapshot(s=>{if(!s.metadata.fromCache)waiting.delete('set');if(s.exists){S.set={...s.data()};if(!s.metadata.fromCache&&!s.metadata.hasPendingWrites)known.add('set')}render()},()=>{waiting.delete('set');render()});
  const line=f=>{const p=chain.then(()=>twice(f));chain=p.catch(()=>{});return p};
  /* merge into a document that may not exist yet, without ever replacing one that does */
  const merge=(id,ref,first,patch)=>line(async()=>{
    if(!known.has(id)&&!(await ref.get()).exists)await ref.set(first);else await ref.update(patch);
    known.add(id);
  });
  return{
    food:(k,id,v,g)=>{const x={items:{[id]:v},...(g?{goal:g}:{})};return merge('d/'+k,days.doc(k),{date:k,...x},x)},
    put:(c,id,v)=>line(()=>v?root.collection(c).doc(id).set(v):root.collection(c).doc(id).delete()),
    settings:p=>merge('set',set,p,p)
  };
}
async function connect(){
  if(!window.claude?.use){openStore(store=localStore());render();return}
  const wait=setTimeout(()=>{S.slow=true;render()},10000);
  const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]).catch(()=>[]);
  const me=db&&user?await user.id().catch(()=>null):null;
  clearTimeout(wait);S.slow=false;
  openStore(store=me?dbStore(db,me):localStore());render();
}
async function write(o,go){
  const at=o.col+'/'+(o.k||'')+'/'+o.id;S.over.set(at,o);render();
  try{await go(await opened);return true}
  catch(e){console.error(e);toast(e?.code==='quota_exceeded'?'Your log is full. Delete some old entries, then try again.':'That didn’t save. Check your connection and try again.');return false}
  finally{if(S.over.get(at)===o){S.over.delete(at);render()}}
}
const save=(k,id,val)=>write({col:'days',k,id,val},s=>s.food(k,id,val,k===today()?goal():0));
const put=(col,id,val)=>write({col,id,val},s=>s.put(col,id,val));
async function settings(p){
  const was=S.set;S.set={...was,...p,read:{...was.read,...p.read}};render();
  try{await(await opened).settings(p);return true}catch(e){console.error(e);S.set=was;render();toast('That didn’t save. Check your connection and try again.');return false}
}

/* ---------- toast ---------- */
let toastT;
function toast(msg,acts=[]){
  const t=$('toast');clearTimeout(toastT);t.textContent='';
  const s=document.createElement('span');s.textContent=msg;t.append(s);
  acts.forEach(([l,f])=>{const b=document.createElement('button');b.textContent=l;b.onclick=()=>{t.hidden=true;f()};t.append(b)});
  if(!acts.length)s.style.paddingInlineEnd='10px';
  t.hidden=false;toastT=setTimeout(()=>t.hidden=true,acts.length?7000:4500);
}

/* ---------- logging ---------- */
function add(list,m=meal()){
  const k=viewDate(),now=Date.now(),before=onTarget(k);
  const made=list.map((f,i)=>({id:uid()+i,name:f.name,unit:f.unit||'',qty:f.qty||1,each:f.each,p:f.p??null,meal:m,t:now+i}));
  made.forEach(e=>S.over.set('days/'+k+'/'+e.id,{col:'days',k,id:e.id,val:e}));
  if(!before&&onTarget(k))fresh={k,until:Date.now()+700};
  made.forEach(e=>save(k,e.id,e));
  setQ('');
  const undo=['Undo',()=>made.forEach(e=>save(k,e.id,null))];
  toast(!before&&onTarget(k)?'On target. That’s a full plate on the bar.':'Added '+(made.length>1?made.length+' foods':made[0].name)+', '+n0(sumK(made)),made.length>1?[undo]:[['Edit',()=>openEdit(made[0],k)],undo]);
  if(innerWidth<680){document.activeElement?.blur?.();if(S.view==='today')scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
}
function setQ(v){S.q=v;S.est=null;if($('q').value!==v)$('q').value=v;renderAdd()}

/* ---------- search ---------- */
const stem=w=>w.length>3?w.replace(/(ie|e)?s$/,m=>m==='ies'?'y':m==='es'?'e':''):w;
const words=s=>s.toLowerCase().replace(/[^a-z0-9%&]+/g,' ').trim().split(' ').filter(w=>w&&!['of','with','and','the','a','an'].includes(w)).map(stem);
/* measures: "3 oz chicken" is scaled to the listed serving, "a slice of pizza" just drops the word */
const TSP={cup:48,tbsp:3,tablespoon:3,tsp:1,teaspoon:1},OZ={oz:1,ounce:1,lb:16,pound:16,g:1/28.35,gram:1/28.35};
const MEASURE=/^(cups?|tbsps?|tablespoons?|tsps?|teaspoons?|oz|ounces?|lbs?|pounds?|g|grams?|slices?|pieces?|bowls?|glass(?:es)?|cans?|bottles?|plates?|handfuls?|servings?|bars?|bags?|packs?)\b\.?\s+(?:of\s+)?(?=\S)/i;
const amount=(n,m)=>TSP[m]?['v',n*TSP[m]]:OZ[m]?['w',n*OZ[m]]:null;
const SMALL={a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,half:.5,'½':.5,'¼':.25,'1/2':.5,'1/4':.25,'3/4':.75};
function parse(q){
  let s=q.trim().replace(/\s+/g,' ').replace(/^(\d+(?:\.\d+)?)(g|oz|x|×)\b/i,'$1 $2'),qty=1,cal=null,p=null,per='',m;
  if(m=s.match(/^(.*\S)[\s,]+(\d{1,3})\s*(?:g(?:rams)?\s*)?(?:p|protein)$/i)){p=+m[2];s=m[1]}
  if(m=s.match(/^(\d{1,4})\s*(k?cals?|calories)?$/i))return{name:'Quick calories',raw:'Quick calories',qty,cal:+m[1],p,per};
  if(m=s.match(/^(.*[^\d\s.,/].*?)[\s,]+(\d{1,4})\s*(k?cals?|calories)?$/i)){s=m[1];cal=+m[2]}
  let raw=s;
  if((m=s.match(/^(\d+(?:\.\d+)?) (.+)$/))&&/^(g|grams?|oz|ounces?)\s/i.test(m[2])){qty=+m[1];s=m[2]}
  else if((m=s.match(/^(\S+)\s+(.+)$/))&&SMALL[m[1].toLowerCase()]){qty=SMALL[m[1].toLowerCase()];s=m[2].replace(/^(an?|of)\s+/i,'')}
  else if(m=s.match(/^(\d+(?:\.\d+)?)\s*[x×]?\s+(.+)$/i)){if(+m[1]<=24&&+m[1]>0)qty=+m[1],s=m[2];else if(cal===null)cal=+m[1],raw=s=m[2]}
  if(m=s.match(MEASURE)){per=m[1].toLowerCase();per=per==='glasses'?'glass':per==='glass'?per:per.replace(/s$/,'');s=s.slice(m[0].length)}
  return{name:s,raw,qty,cal,p,per};
}
function servings(p,f){
  const a=amount(p.qty,p.per);if(!a)return p.qty;
  const u=f.unit.match(/^([\d./]+) (\w+)/),n=u&&(u[1].includes('/')?u[1].split('/').reduce((x,y)=>x/y):+u[1]),b=u&&amount(n,u[2]);
  return b&&b[0]===a[0]?Math.max(.05,Math.round(a[1]/b[1]*100)/100):1;
}
function past(){
  const m=new Map();
  allDays().slice(-90).forEach(k=>items(k).forEach(e=>{
    const id=e.name.toLowerCase(),o=m.get(id)||{n:0,meals:{}};
    m.set(id,{name:e.name,unit:e.unit,each:e.each,p:e.p,alt:'',mine:true,qty:e.qty,n:o.n+1,meals:{...o.meals,[e.meal]:(o.meals[e.meal]||0)+1}});
  }));
  return m;
}
const asFood=r=>({name:r.title,unit:'1 serving',each:Math.round(r.kcal),p:Math.round(r.p),alt:''});
function find(name,per){
  const want=words(name);if(!want.length)return{full:[],some:[]};
  const mine=past(),pool=[...mine.values(),...[...FOODS,...book().map(asFood)].filter(f=>!mine.has(f.name.toLowerCase()))];
  const scored=pool.map(f=>{
    const a=words(f.name),b=words(f.alt||'');let hit=0,sc=0;
    want.forEach(w=>{const i=a.findIndex(x=>x.startsWith(w));if(i>=0){hit++;sc+=a[i]===w?6:3;if(!i)sc+=1;if(i===a.length-1)sc+=2.5}else if(b.some(x=>x.startsWith(w))){hit++;sc+=2}});
    return{f,hit,sc:sc-a.length*.8+(f.mine?3+Math.min(f.n,5)*.4:0)+(per&&f.unit.includes(per)?3:0)};
  }).filter(x=>x.hit).sort((x,y)=>y.hit-x.hit||y.sc-x.sc);
  return{full:scored.filter(x=>x.hit===want.length).map(x=>x.f),some:scored.map(x=>x.f)};
}
let hits=[],chips=[];
function buildHits(){
  const p=parse(S.q),r=find(p.name,p.per),out=[];
  if(p.cal!==null)out.push({t:'add',f:{name:cap(p.raw),unit:'',each:p.cal,p:p.p,qty:1}});
  (S.est?.items||[]).forEach(f=>out.push({t:'add',f,by:'Claude’s estimate'}));
  if((S.est?.items||[]).length>1)out.push({t:'all'});
  if(!S.est?.items)(r.full.length?r.full.slice(0,6):p.cal===null?r.some.slice(0,3):[]).forEach(f=>out.push({t:'add',f:{...f,qty:servings(p,f)}}));
  if(p.cal===null&&sample&&S.q.trim().length>2&&!S.est?.items)out.push({t:'ask'});
  if(p.cal===null)out.push({t:'own',name:p.name,qty:p.qty,p:p.p});
  return out;
}
const failed=(e,what)=>e?.code==='rate_limited'?'Too many requests just now. Wait a minute and try again.':`Claude couldn’t ${what}. Try again in a moment.`;
async function ask(){
  const q=S.q.trim(),est=S.est={busy:true};renderAdd();
  try{
    const v=await sample.json('A person is logging food in a calorie and protein diary. Estimate what they typed, assuming typical portions where they gave none.\n\nWhat they typed: '+JSON.stringify(q)+'\n\nReply with only a JSON array, one object per distinct food or drink, at most 8, each like {"name":"Scrambled egg","unit":"1 egg","qty":2,"each":91,"protein":6}. name: short, sentence case. unit: one serving. qty: how many of that serving. each: whole calories in one serving. protein: grams in one serving. If it is not food or drink, reply [].');
    if(S.est!==est)return;
    const list=(Array.isArray(v)?v:[]).filter(f=>f&&f.name&&Number.isFinite(+f.each)).slice(0,8).map(f=>({name:String(f.name).slice(0,80),unit:String(f.unit||'').slice(0,40),qty:clamp(+f.qty||1,.1,99),each:clamp(Math.round(+f.each),0,5000),p:Number.isFinite(+f.protein)?clamp(r1(+f.protein),0,400):null}));
    S.est=list.length?{items:list}:{err:'Claude couldn’t find a food in that. Reword it, or enter the calories yourself.'};
  }catch(e){
    if(S.est!==est)return;
    if(e?.code==='not_granted'){sample=null;S.est=null}else S.est={err:failed(e,'estimate that')};
  }
  renderAdd();
}
/* protein for foods logged before the app tracked it, or typed with calories only */
async function fillProtein(btn){
  const k=viewDate(),l=items(k).filter(e=>e.p===null);if(!l.length||!sample)return;
  btn.disabled=true;btn.textContent='Claude is estimating…';
  try{
    const v=await sample.json('Estimate the grams of protein in ONE serving of each food. Reply with only a JSON array of numbers in the same order.\n\n'+JSON.stringify(l.map(e=>({food:e.name,serving:e.unit||'1',calories:e.each}))));
    if(!Array.isArray(v)||v.length!==l.length)throw{};
    l.forEach((e,i)=>{if(Number.isFinite(+v[i]))save(k,e.id,{...e,p:clamp(r1(+v[i]),0,400)})});
    toast('Protein filled in. These are Claude’s estimates.');
  }catch(e){if(e?.code==='not_granted')sample=null;else toast(failed(e,'estimate that'));render()}
}
function pick(i){
  const h=hits[i];if(!h)return;
  if(h.t==='add')add([h.f]);
  else if(h.t==='all')add(S.est.items);
  else if(h.t==='ask')S.est?.busy||ask();
  else openEdit({name:cap(h.name),unit:'',qty:h.qty,each:'',p:h.p,meal:meal()},viewDate());
}

/* ---------- plan ---------- */
const PACE={us:[[.5,'Half a pound a week'],[1,'1 pound a week'],[1.5,'1.5 pounds a week']],metric:[[.5,'0.25 kg a week'],[1,'0.5 kg a week'],[1.5,'0.7 kg a week']]};
function reckon(x){
  if(!(x.age>0&&x.sex&&x.cm>0&&x.kg>0&&x.to>0))return{todo:true};
  if(x.age<18)return{err:'This calculator is for adults. If you’re under 18, a doctor can help you set a plan that’s safe while you’re growing.'};
  if(x.age>100||x.cm<120||x.cm>230||x.kg<30||x.kg>350||x.to<30||x.to>350)return{err:'One of those numbers looks off. Check your age, height and weights.'};
  const min=18.5*(x.cm/100)**2;
  if(x.to<min)return{err:`At your height, ${wt2(min,x.u)} is the bottom of the healthy range. Choose a goal of at least that.`};
  const burn=(10*x.kg+6.25*x.cm-5*x.age+(x.sex==='m'?5:-161))*x.act,lose=x.to<x.kg-.4,floor=x.sex==='m'?1500:1200;
  const want=lose?Math.min(x.pace,x.kg*LB*.01):0,raw=burn-want*500,cal=Math.round(Math.max(raw,floor)/10)*10;
  const pace=lose?(burn-cal)/500:0,ref=lose?x.to:x.kg,protein=Math.round(Math.min(ref*1.6,cal*.35/4)/5)*5;
  return{cal,protein,burn,lose,pace,floored:lose&&raw<floor,capped:lose&&want<x.pace,weeks:pace>.1?(x.kg-x.to)*LB/pace:0,floor};
}
const wt2=(kg,u)=>u==='us'?Math.ceil(kg*LB)+' lb':Math.ceil(kg*10)/10+' kg';
function planForm(){
  const u=$('uM').checked?'metric':'us',f=v=>u==='us'?v/LB:v;
  return{u,age:num($('gAge').value),sex:$('gSex').value,cm:u==='us'?(num($('gFt').value)*12+(num($('gIn').value)||0))*2.54:num($('gCm').value),kg:f(num($('gNow').value)),to:f(num($('gTo').value)),act:+$('gAct').value,pace:+$('gPace').value,strength:+$('gStr').value};
}
function planUnits(u){
  $(u==='us'?'uUs':'uM').checked=true;
  document.querySelectorAll('[data-u]').forEach(e=>e.hidden=e.dataset.u!==u);
  const w=u==='us'?'lb':'kg',at=$('gPace').value||'1';$('gNowL').textContent='Weight now, '+w;$('gToL').textContent='Goal weight, '+w;
  $('gPace').innerHTML=PACE[u].map(([v,l])=>`<option value="${v}">${l}</option>`).join('');$('gPace').value=at;
}
function planShow(){
  const x=planForm(),r=reckon(x);
  if(r.err)$('gSay').textContent=r.err;
  else if(r.todo)$('gSay').textContent='Fill in the details above and your numbers appear here. Or set them yourself.';
  else{
    if(!S.hand){$('gNum').value=r.cal;$('gPro').value=r.protein}
    const when=new Date(Date.now()+r.weeks*6048e5).toLocaleDateString('en-US',{month:'long',year:'numeric'}),rate=x.u==='us'?r1(r.pace)+' lb':r1(r.pace/LB)+' kg',cal=num($('gNum').value);
    $('gSay').textContent=S.hand&&cal!==r.cal?`Suggested: ${n0(r.cal)} calories and ${r.protein} g protein. You’ve set your own.`:
      !r.lose?`You burn about ${n0(r.burn)} calories a day. Eating at that level holds your weight while you build strength.`:
      `You burn about ${n0(r.burn)} calories a day. ${r.pace<=.1?`The lowest target I’ll suggest, ${n0(r.floor)}, leaves no real gap, so add activity instead of cutting food.`:`This plan loses about ${rate} a week, which puts your goal around ${when}. Loss usually slows as you get lighter.`}${r.floored&&r.pace>.1?` I’ve stopped at ${n0(r.floor)}, because eating less than that needs medical advice.`:r.capped?' I’ve capped the pace at 1% of your weight a week to protect muscle.':''}`;
  }
  return{x,r};
}
function openPlan(){
  const p=S.set.plan||{},u=units(),d=kg=>kg?r1(u==='us'?kg*LB:kg):'',now=trend().at(-1)?.kg||p.kg;
  $('gAge').value=p.age||'';$('gSex').value=p.sex||'';$('gCm').value=p.cm?r1(p.cm):'';
  const inch=p.cm?p.cm/2.54:0;$('gFt').value=inch?Math.floor(Math.round(inch*2)/2/12):'';$('gIn').value=inch?Math.round(inch*2)/2%12:'';
  $('gNow').value=d(now);$('gTo').value=d(p.to);$('gAct').value=p.act||'1.375';$('gStr').value=strTarget();
  planUnits(u);$('gPace').value=p.pace||1;
  S.hand=false;$('gNum').value=goal();$('gPro').value=pgoal()||'';$('gErr').hidden=true;
  planShow();if(!$('plan').open)$('plan').showModal();
}
$('planBtn').onclick=$('start').onclick=openPlan;
$('gForm').oninput=e=>{
  if(e.target.name==='units'){const u=e.target.value,c=(i,f)=>{const v=num($(i).value);if(v)$(i).value=r1(f(v))};
    c('gNow',v=>u==='us'?v*LB:v/LB);c('gTo',v=>u==='us'?v*LB:v/LB);
    if(u==='us'){const i=num($('gCm').value)/2.54;if(i){$('gFt').value=Math.floor(i/12);$('gIn').value=Math.round(i%12*2)/2}}else{const i=num($('gFt').value)*12+(num($('gIn').value)||0);if(i)$('gCm').value=r1(i*2.54)}
    planUnits(u)}
  if(['gNum','gPro'].includes(e.target.id))S.hand=true;
  $('gErr').hidden=true;planShow();
};
$('gForm').onsubmit=async e=>{
  e.preventDefault();
  const{x,r}=planShow(),cal=Math.round(num($('gNum').value)),pro=Math.round(num($('gPro').value)||0);
  const bad=r.err?r.err:!(cal>=1200&&cal<=6000)?'Set calories from 1,200 to 6,000. Eating less than that needs medical advice.':!(pro>=0&&pro<=300)?'Set protein from 0 to 300 grams.':'';
  if(bad){$('gErr').textContent=bad;$('gErr').hidden=false;return}
  $('plan').close();
  const first=!S.set.plan,p={goal:cal,protein:pro,units:x.u,strength:x.strength};
  if(!r.todo)p.plan={age:x.age,sex:x.sex,cm:x.cm,kg:x.kg,to:x.to,act:x.act,pace:x.pace,date:today()};
  if(await settings(p)){
    if(!r.todo&&!weighs().some(w=>w.date===today())&&(first||Math.abs((trend().at(-1)?.kg||0)-x.kg)>.05))put('weights',today(),{date:today(),kg:Math.round(x.kg*100)/100});
    if(items(today()).length)save(today(),items(today())[0].id,items(today())[0]);
    toast(`Plan saved: ${n0(cal)} calories${pro?`, ${pro} g protein`:''} a day.`);
  }
};
$('gNo').onclick=()=>$('plan').close();

/* ---------- numbers behind the encouragement ---------- */
function week(mon){
  const d=Array.from({length:7},(_,i)=>shift(mon,i)),t=today(),lg=d.filter(k=>k<=t&&items(k).length),full=lg.filter(k=>k!==t);
  return{d,lg,full,on:lg.filter(onTarget).length,pr:pgoal()?lg.filter(k=>sumP(items(k))>=pgoal()*.9).length:0,st:works().filter(w=>w.date>=mon&&w.date<=d[6]).length,avg:full.length?full.reduce((s,k)=>s+sumK(items(k)),0)/full.length:0,elapsed:d.filter(k=>k<=t).length};
}
function trend(){let v=null,at=null;return weighs().map(w=>{const kg=+w.kg;v=v===null?kg:v+(kg-v)*(1-Math.exp(-Math.max(1,gap(at,w.date))/7));at=w.date;return{date:w.date,raw:kg,kg:v,cm:+w.cm||0,id:w.id}})}
/* kilos a week over the last four weeks, once there are ten days to judge */
function rate(){const t=trend(),b=t.at(-1);if(!b)return null;const a=t.find(x=>gap(x.date,b.date)<=28);const n=gap(a.date,b.date);return n>=10?(b.kg-a.kg)/n*7:null}
function streak(){const has=k=>items(k).length>0;let k=today(),n=0;if(!has(k))k=shift(k,-1);while(has(k)&&n<3650){n++;k=shift(k,-1)}return n}
/* eating far under plan, or losing too fast, is worth saying before anything cheerful */
function caution(){
  const t=today(),d=Array.from({length:7},(_,i)=>shift(t,-1-i)).filter(k=>items(k).length),av=d.length?d.reduce((s,k)=>s+sumK(items(k)),0)/d.length:0,r=rate(),tr=trend();
  if(d.length>=4&&av<goal()*.72)return`You’ve averaged ${n0(av)} over ${d.length} logged days, well under your ${n0(goal())}. If that’s everything you ate, eat up to your target. Going too low costs you muscle.`;
  if(r!==null&&gap(tr[0].date,tr.at(-1).date)>=21&&-r>tr.at(-1).kg*.0115)return`You’re losing ${r1(toUnit(-r))} ${wu()} a week, faster than your plan. Add 200 to 300 calories a day to protect your muscle, and see your doctor if you’re not trying to lose this fast.`;
  return'';
}
function coach(){
  if(!S.ready)return S.slow?'Can’t reach your log yet. Anything you add will save once it connects.':'Opening your log.';
  const k=viewDate(),t=today(),l=items(k),sum=sumK(l),p=sumP(l),g=k===t?goal():goalOn(k),h=new Date().getHours(),w=week(monday(t));
  if(k!==t)return!l.length?'Nothing logged for this day. You can still fill it in.':onTarget(k)?'On target. A full plate for this day.':sum>g?`${n0(sum-g)} over. One day like this barely moves a week.`:`${n0(g-sum)} under. If something’s missing, add it now.`;
  if(waiting.has('set'))return'Opening your log.';
  if(!S.set.plan)return'Start with your plan. A few details turn into a calorie and protein target, and a date to aim for.';
  const c=caution();if(c)return c;
  const last=allDays().filter(d=>d<t).at(-1),away=last?gap(last,t):0;
  if(!l.length){
    if(away>=3)return'Good to see you back. There’s nothing to catch up on. Log the next thing you eat.';
    if(last&&away===1&&onTarget(last))return`Yesterday landed on target${w.on>1?`, and that’s ${w.on} this week`:''}. Start today with some protein.`;
    if(last&&away===1&&sumK(items(last))>goalOn(last)*HI)return'Yesterday ran over. That’s done, so no skipping meals today. Just go back to your usual target.';
    return'A new day. Get 25 grams of protein in early and the rest gets easier.';
  }
  if(sum>g*HI)return w.full.length>1&&w.avg>g*HI?`This week is averaging ${n0(w.avg)}, about ${n0(w.avg-g)} a day over. ${w.avg-g<=400?'One swap a day closes that gap: a drink, a dessert, or a smaller scoop of rice or pasta.':'Look for the one meal or snack that adds the most, and change that first.'}`:w.full.length>1?`Your other days this week average ${n0(w.avg)}, so the week is still on course. Carry on as planned tomorrow.`:`Spread across a week, today is about ${n0((sum-g)/7)} a day over. Don’t skip meals to make up for it, just carry on as planned tomorrow.`;
  if(onTarget(k))return pgoal()&&p<pgoal()*.9?(g-sum>=100?'Calories are on target, with room for one lean snack. Nonfat Greek yogurt or a protein shake would help close the protein gap.':'Calories are on target. Protein ran short, so lead with it at breakfast tomorrow.'):`On target today${w.on>1?`. That’s ${w.on} days this week`:''}. This is the work that adds up.`;
  const left=g-sum,pl=pgoal()-p;
  if(h>=20&&sum<g*.7)return`You still have ${n0(left)} calories. Have a proper meal: eating far under plan makes tomorrow harder.`;
  if(pgoal()&&pl>25)return pl*4>left*.5?'Most of what’s left should be lean protein: chicken breast, white fish, shrimp or nonfat Greek yogurt.':'There’s room for a proper meal. Build it around chicken, fish, eggs, tofu or yogurt, then fill half the plate with vegetables.';
  return pgoal()?'Protein is nearly there, so spend what’s left how you like.':'You’re on track. Keep logging as you go.';
}
function milestones(){
  const d=allDays(),on=d.filter(onTarget).length,w=works().length,tr=trend(),a=tr[0]?.kg,b=tr.at(-1)?.kg,to=S.set.plan?.to,lost=a?Math.max(0,a-b):0,first=units()==='us'?5/LB:2,read=Object.keys(S.set.read||{}).length;
  const m=[['First food logged',1,d.length],['7 days logged',7,d.length],['30 days logged',30,d.length],['5 days on target',5,on],['20 days on target',20,on],['50 days on target',50,on],['First strength session',1,w],['10 strength sessions',10,w],['25 strength sessions',25,w],['5 lessons read',5,read],['All 12 lessons read',LESSONS.length,read]].map(([t,n,h])=>({t,n,h}));
  if(a&&to&&to<a-.4)[[units()==='us'?'First 5 pounds down':'First 2 kilos down',first],['5% of your starting weight',a*.05],['Halfway to your goal',(a-to)/2],['Goal weight reached',a-to]].forEach(([t,n])=>{if(n<=a-to+.01)m.push({t,n:r1(toUnit(n)),h:r1(toUnit(lost)),u:' '+wu(),done:lost>=n-.02})});
  return m.map(x=>({...x,done:x.done??x.h>=x.n,part:Math.min(1,x.h/x.n)}));
}
let had=null;
function celebrate(){
  if(!S.ready||S.over.size||waiting.size)return;
  const now=milestones().filter(m=>m.done).map(m=>m.t);
  if(had){const n=now.find(t=>!had.includes(t));if(n)setTimeout(()=>toast('Milestone: '+n,[['See all',()=>location.hash='progress']]),900)}
  had=now;
}

/* ---------- drawing ---------- */
/* a gauge with graduations; the bright band is the range that counts as on target */
function beam(el,val,max,o={}){
  const pc=v=>r1(clamp(v/max*100,0,100));
  el.innerHTML=`<div><i style="width:${pc(val)}%"></i>${o.lo?`<b style="left:${pc(o.lo)}%;right:${r1(100-pc(o.hi))}%"></b>`:''}<u style="left:0;right:0;background:repeating-linear-gradient(90deg,transparent 0 calc(${r1(o.step/max*1000)/10}% - 1px),#fff calc(${r1(o.step/max*1000)/10}% - 1px) ${r1(o.step/max*1000)/10}%)"></u></div><p>${o.marks.map(([v,t])=>`<span${v>=max*.93?' class="end"':''} style="left:${pc(v)}%">${t}</span>`).join('')}</p>`;
}
/* a bowl from above, filled with the recipe's own colours: a bed, a fan of slices, chunks, a garnish */
function plate(c,seed){
  let h=7;for(const x of seed)h=Math.imul(h,31)+x.charCodeAt(0)>>>0;
  const R=()=>(h=Math.imul(h^h>>>15,2246822507)+0x9e3779b9>>>0)/4294967296,[a,b,d,e]=c.map(esc),turn=Math.round(R()*360),id='pl'+seed.replace(/\W/g,'')+(plate.n=(plate.n||0)+1);
  let s=`<circle cx="50" cy="50" r="38" fill="${a}"/>`;
  for(let i=0;i<16;i++)s+=`<circle cx="${r1(18+R()*64)}" cy="${r1(18+R()*64)}" r="${r1(1.5+R()*2)}" fill="${i%2?'#fff':'#2a0d27'}" opacity=".13"/>`;
  for(let i=0;i<4;i++){const y=22+i*13;s+=`<rect x="${r1(16+Math.abs(i-1.5)*4)}" y="${y+1.5}" width="29" height="15" rx="7.500" fill="#2a0d27" opacity=".2"/><rect x="${r1(16+Math.abs(i-1.5)*4)}" y="${y}" width="29" height="15" rx="7.500" fill="${b}"/><rect x="${r1(21+Math.abs(i-1.5)*4)}" y="${y+3}" width="14" height="2.500" rx="1.250" fill="#fff" opacity=".3"/>`}
  [[60,26],[73,34],[62,41],[77,50],[64,57],[74,66],[60,72]].forEach(([x,y])=>{const q=r1(6.5+R()*2.5),X=r1(x+R()*4-2),Y=r1(y+R()*4-2);s+=`<circle cx="${X}" cy="${Y+1.2}" r="${q}" fill="#2a0d27" opacity=".2"/><circle cx="${X}" cy="${Y}" r="${q}" fill="${d}"/><circle cx="${r1(X-q*.3)}" cy="${r1(Y-q*.3)}" r="${r1(q*.28)}" fill="#fff" opacity=".35"/>`});
  for(let i=0;i<11;i++){const x=r1(26+R()*48),y=r1(20+R()*60);s+=`<rect x="${x}" y="${y}" width="6" height="3.200" rx="1.600" fill="${e}" transform="rotate(${Math.round(R()*180)} ${x} ${y})"/>`}
  return`<svg viewBox="0 0 100 100" aria-hidden="true"><clipPath id="${id}"><circle cx="50" cy="50" r="38"/></clipPath><circle cx="50" cy="50" r="48" fill="var(--rim)"/><circle cx="50" cy="50" r="41" fill="#fff"/><g clip-path="url(#${id})"><g transform="rotate(${turn} 50 50)">${s}</g></g></svg>`;
}

/* ---------- recipes ---------- */
const tot=r=>({...r,kcal:r.ing.reduce((s,i)=>s+ +i[3],0)/r.serves,p:r.ing.reduce((s,i)=>s+ +i[4],0)/r.serves});
const HOUSE=RECIPES.map(tot);
const okRecipe=r=>r&&r.title&&Array.isArray(r.ing)&&r.ing.length&&Array.isArray(r.steps)&&+r.serves>0;
const mineR=()=>coll('recipes').filter(okRecipe).map(r=>({...tot(r),mine:true}));
const book=()=>[...mineR(),...HOUSE];
const room=()=>goal()-sumK(items(today()));
const lean=r=>r.p/r.kcal;
const dish=r=>`<button class="dish" data-r="${esc(r.id)}">${plate(r.c,r.id)}<span><h3>${esc(r.title)}</h3><p><strong>${n0(r.kcal)}</strong> cal, <strong>${n0(r.p)} g</strong> protein, ${n0(r.mins)} min</p></span></button>`;
const FILTERS=['All','Fits today',...MEALS,'Vegetarian','20 minutes or less'];
function renderRecipes(){
  const left=room(),pl=pgoal()-sumP(items(today())),own=mineR().length;
  $('rSay').textContent=left>=150?`You have ${cals(left)}${pgoal()&&pl>0?` and ${n0(pl)} g of protein`:''} left today. Every recipe here is built around protein and vegetables.`:'You’ve used today’s calories, so plan tomorrow. Every recipe here is built around protein and vegetables.';
  $('askForm').hidden=!sample;
  const fs=[...FILTERS.slice(0,2),...(own?['My recipes']:[]),...FILTERS.slice(2)];if(!fs.includes(S.filter))S.filter='All';
  $('filters').innerHTML=fs.map(f=>`<button aria-pressed="${f===S.filter}" data-f="${f}">${f}</button>`).join('');
  const f=S.filter,l=book().filter(r=>f==='All'||(f==='Fits today'?r.kcal<=left:f==='My recipes'?r.mine:f==='Vegetarian'?r.veg:f==='20 minutes or less'?r.mins<=20:r.meal===f));
  if(f==='Fits today')l.sort((a,b)=>lean(b)-lean(a));
  $('rlist').innerHTML=l.map(r=>`<li>${dish(r)}</li>`).join('')||`<li><p class="soft" style="padding-block:20px">${f==='Fits today'?'Nothing fits the calories left today. Pick another filter to plan tomorrow.':'No recipes here yet.'}</p></li>`;
}
function frac(n){
  const w=Math.floor(n+.02),f=n-w,F=[[.25,'1/4'],[.33,'1/3'],[.5,'1/2'],[.67,'2/3'],[.75,'3/4']];
  if(n>=10)return String(Math.round(n));if(f<.06||f>.94)return String(Math.round(n));
  const b=F.reduce((a,x)=>Math.abs(x[0]-f)<Math.abs(a[0]-f)?x:a);return Math.abs(b[0]-f)<.09?(w?w+' ':'')+b[1]:String(r1(n));
}
const measure=(i,k)=>{const n=i[0]*k,u=i[1];return(frac(n)+' '+(n>1.02&&['cup','can','slice','scoop'].includes(u)?u+'s':u)).trim()};
const current=()=>S.made?.id===S.rid?tot(S.made):book().find(r=>r.id===S.rid);
function openRecipe(id){S.rid=id;if(!current())return;S.scale=current()?.serves||1;showRecipe();if(!$('recipe').open)$('recipe').showModal();$('recipe').scrollTop=0}
function showRecipe(){
  const r=current();if(!r)return;const k=S.scale/r.serves,saved=book().some(x=>x.id===r.id),left=room();
  $('rBody').innerHTML=`<div class="rhead"><div><h2 id="rTitle" tabindex="-1" autofocus>${esc(r.title)}</h2><p style="margin-top:8px">${esc(r.why||'')}</p></div>${plate(r.c,r.id)}<div class="facts"><p><b>${n0(r.kcal)}</b>calories</p><p><b>${n0(r.p)} g</b>protein</p><p><b>${n0(r.mins)}</b>minutes</p></div></div>
  <div class="rmain">
    <div class="acts"><button class="main" data-a="log">Log a serving</button>${r.ai&&!saved?'<button class="line" data-a="keep">Save recipe</button>':''}</div>
    <p class="soft">${left>=r.kcal?`Leaves you ${cals(left-r.kcal)} today.`:left>0?`That’s ${cals(r.kcal-left)} more than you have left today.`:'You’ve used today’s calories. Save it for tomorrow.'}${r.ai?' Claude wrote this recipe, so treat the figures as estimates.':''}</p>
    <div class="f"><label for="rServes">Servings</label><div class="step" style="max-width:220px"><button data-a="less" aria-label="Fewer servings">−</button><input id="rServes" readonly value="${S.scale}"><button data-a="more" aria-label="More servings">+</button></div></div>
    <ul class="ing">${r.ing.map(i=>`<li><b>${esc(measure(i,k))}</b><span>${esc(i[2])}</span></li>`).join('')}</ul>
    <ol class="steps">${r.steps.map(s=>`<li><span>${esc(s)}</span></li>`).join('')}</ol>
    <div class="acts"><button class="line" data-a="shop">Copy shopping list</button>${r.mine?'<button class="line" data-a="drop">Delete recipe</button>':''}<button class="line" data-a="shut">Close</button></div>
  </div>`;
}
$('rBody').onclick=async e=>{
  const a=e.target.closest('[data-a]')?.dataset.a,r=current();if(!a||!r)return;
  if(a==='less'||a==='more'){S.scale=clamp(S.scale+(a==='more'?1:-1),1,24);showRecipe();document.querySelector(`#rBody [data-a=${a}]`).focus()}
  else if(a==='shut')$('recipe').close();
  else if(a==='log'){$('recipe').close();S.date=null;add([asFood(r)],r.meal==='Snacks'?'Snacks':meal())}
  else if(a==='keep'){const{kcal:_,p:__,mine:___,...x}=r;put('recipes',r.id,x);showRecipe();toast('Saved to My recipes')}
  else if(a==='drop'){const x={...S.col.recipes[r.id]};$('recipe').close();put('recipes',r.id,null);toast('Deleted '+r.title,[['Undo',()=>put('recipes',r.id,x)]])}
  else if(a==='shop')copy(r.title+', '+many(S.scale,'serving')+'\n'+r.ing.map(i=>'- '+measure(i,S.scale/r.serves)+' '+i[2]).join('\n'),'Copied the shopping list');
};
$('askForm').onsubmit=async e=>{
  e.preventDefault();
  const q=$('rq').value.trim(),left=room(),top=left>=300?Math.min(left,700):500,b=$('rGo');if(b.disabled)return;
  if(!q){$('rq').focus();return}
  b.disabled=true;b.textContent='Writing your recipe…';$('rErr').hidden=true;
  try{
    const v=await sample.json(`Write one practical home recipe for someone losing weight while keeping muscle. They asked for: ${JSON.stringify(q)}\n\nEach serving must be at most ${Math.round(top)} calories, with at least 25 g of protein unless it is a snack, plenty of vegetables or fruit where it suits, and realistic US measures. Give safe internal temperatures for meat, poultry and fish. Count every ingredient that has calories, including oil.\n\nReply with only JSON: {"title":"sentence case, under 50 characters","why":"one plain sentence on why it suits this goal","meal":"Breakfast|Lunch|Dinner|Snacks","mins":25,"serves":2,"vegetarian":false,"ingredients":[[12,"oz","chicken breast, raw",408,77]],"steps":["..."],"colors":["#c0803a","#4f8a3c","#f2ead6","#d9452f"]}\ningredients: [amount as a number, unit such as oz, cup, tbsp, tsp, can, or "" for whole items, item, total calories for that amount, total grams of protein]. steps: 3 to 6. colors: four hex colours of the main ingredients, most to least. If the request is not for food, reply {}.`);
    const hex=x=>/^#[0-9a-f]{6}$/i.test(x),ing=(v?.ingredients||[]).filter(i=>Array.isArray(i)&&i[2]&&Number.isFinite(+i[0])&&Number.isFinite(+i[3])).slice(0,25).map(i=>[Math.max(0,+i[0]),String(i[1]||'').slice(0,12),String(i[2]).slice(0,80),clamp(+i[3],0,9000),clamp(+i[4]||0,0,900)]);
    if(!v?.title||!ing.length||!Array.isArray(v.steps))throw{none:1};
    S.made={id:'c'+uid(),ai:1,title:String(v.title).slice(0,70),why:String(v.why||'').slice(0,200),meal:MEALS.includes(v.meal)?v.meal:'Dinner',mins:clamp(Math.round(+v.mins)||30,1,600),serves:clamp(Math.round(+v.serves)||2,1,24),veg:v.vegetarian===true?1:0,ing,steps:v.steps.slice(0,10).map(s=>String(s).slice(0,500)),c:[...(v.colors||[]).filter(hex),'#c98438','#6fa044','#f2ead6','#d9452f'].slice(0,4)};
    openRecipe(S.made.id);
  }catch(x){
    if(x?.code==='not_granted'){sample=null;render();toast('Recipes from Claude aren’t available here.')}
    else{$('rErr').textContent=x?.none?'Claude couldn’t make a recipe from that. Name a dish or a few ingredients.':failed(x,'write that recipe');$('rErr').hidden=false}
  }
  b.disabled=false;b.textContent='Create a recipe';
};

/* ---------- today ---------- */
function renderAdd(){
  const m=meal(),on=S.q.trim()!=='';
  $('meals').innerHTML=MEALS.map(x=>`<button aria-pressed="${x===m}" data-m="${x}">${x}</button>`).join('');
  $('hits').hidden=!on;$('chips').hidden=on;
  const srv=f=>(f.qty||1)!==1?r2(f.qty)+(f.unit?' × '+f.unit:''):f.unit;
  if(on){
    hits=buildHits();
    $('hits').innerHTML=(S.est?.err?`<li><p class="err" role="alert" style="padding-block:10px">${esc(S.est.err)}</p></li>`:'')+hits.map((h,i)=>{
      const go=(a,b,p,c,act)=>`<li><button class="row${act?' act':''}" data-i="${i}"><span><b>${a}</b>${b?`<small>${b}</small>`:''}</span><span class="pro">${p}</span><span class="num">${c}</span></button></li>`;
      if(h.t==='add')return go(esc(h.f.name),esc([srv(h.f),h.by].filter(Boolean).join(', ')),h.f.p===null||h.f.p===undefined?'':n0((h.f.qty||1)*h.f.p)+' g',n0((h.f.qty||1)*h.f.each));
      if(h.t==='all')return go('Add all '+S.est.items.length,'','',n0(S.est.items.reduce((s,f)=>s+Math.round(f.qty*f.each),0)),1);
      if(h.t==='ask')return go(S.est?.busy?'Claude is estimating…':'Ask Claude to estimate this',S.est?.busy?'':'Good for whole meals, like soup and half a sandwich','','',!S.est?.busy);
      return go('Enter the numbers yourself','','','',1);
    }).join('');
  }else{
    const mine=[...past().values()].filter(f=>f.meals[m]).sort((a,b)=>b.meals[m]-a.meals[m]).slice(0,8),have=new Set(mine.map(f=>f.name.toLowerCase()));
    chips=[...mine,...STARTERS[m].filter(x=>!have.has(x.toLowerCase())).map(x=>FOODS.find(f=>f.name===x))].slice(0,Math.max(6,mine.length));
    $('chips').innerHTML=chips.map((f,i)=>`<button data-c="${i}" aria-label="Add ${esc(f.name)}, ${cals((f.qty||1)*f.each)}">${(f.qty||1)!==1?r2(f.qty)+' × ':''}${esc(f.name)}<span>${n0((f.qty||1)*f.each)}</span></button>`).join('');
  }
  const k=viewDate(),y=items(shift(k,-1)).filter(e=>e.meal===m),none=!items(k).some(e=>e.meal===m);
  $('repeat').hidden=on||!none||!y.length;
  $('repeat').textContent=`Same ${m.toLowerCase()} as ${k===today()?'yesterday':'the day before'}, ${n0(sumK(y))}`;
}
let weekSig='';
function renderToday(){
  const k=viewDate(),t=today(),l=items(k),sum=sumK(l),p=sumP(l),g=k===t?goal():goalOn(k),left=g-sum,pg=pgoal();
  $('date').textContent=k===t?'Today':k===shift(t,-1)?'Yesterday':say(k,{weekday:'short',month:'short',day:'numeric'});
  $('next').disabled=k>=t;
  $('left').textContent=S.ready||l.length?n0(Math.abs(left)):'…';
  $('what').textContent=left<0?`calories over ${n0(g)}`:`calories left of ${n0(g)}`;
  const max=Math.max(g*1.25,sum*1.04);
  beam($('calBeam'),sum,max,{lo:g*LO,hi:g*HI,step:100,marks:[[0,n0(sum)+' eaten'],[g,n0(g)]]});
  $('pWhat').hidden=$('proBeam').hidden=!pg;
  if(pg){$('pWhat').textContent=p>=pg?`${n0(p)} g protein, target met`:`${n0(pg-p)} g protein to go`;beam($('proBeam'),p,Math.max(pg*1.25,p*1.04),{step:10,lo:pg*.9,hi:pg*1.25,marks:[[0,n0(p)+' g eaten'],[pg,pg+' g']]})}
  $('coach').textContent=coach();$('start').hidden=!!S.set.plan||!S.ready||waiting.has('set');
  /* barbell */
  const mon=monday(k),w=week(mon),lift=new Set(works().map(x=>x.date)),sg=JSON.stringify([w.d.map(d=>[items(d).length>0,onTarget(d),lift.has(d)]),k,t]);
  if(sg!==weekSig){weekSig=sg;const nw=fresh&&Date.now()<fresh.until?fresh.k:null;
    $('week').innerHTML=w.d.map(d=>{const lg=items(d).length,on=lg&&onTarget(d);return`<button class="${on?'hit':lg?'log':'none'}${lift.has(d)?' lift':''}${nw===d?' new':''}" data-d="${d}"${d===k?' aria-current="date"':''}${d>t?' disabled':''} aria-label="${say(d,{weekday:'long',month:'long',day:'numeric'})}, ${lg?cals(sumK(items(d)))+(on?', on target':''):'nothing logged'}${lift.has(d)?', strength session':''}"><i></i><span>${say(d,{weekday:'short'})}</span><em></em></button>`}).join('')}
  $('weekSay').textContent=`Big plate: on target, ${n0(g*LO)} to ${n0(g*HI)}. Small plate: logged. Dot: strength session.`;
  renderAdd();
  const gaps=l.filter(e=>e.p===null).length;
  $('list').innerHTML=l.length?MEALS.map(m=>{const x=l.filter(e=>e.meal===m);return x.length?`<div><div class="mh"><h3>${m}</h3><span class="pro">${n0(sumP(x))} g</span><span class="num">${n0(sumK(x))}</span></div><ul class="rows">${x.map(e=>`<li><button class="row" data-id="${esc(e.id)}" aria-label="Edit ${esc(e.name)}, ${cals(kcal(e))}"><span><b>${esc(e.name)}</b><small>${esc(e.qty!==1?r2(e.qty)+(e.unit?' × '+e.unit:''):e.unit)}</small></span><span class="pro">${e.p===null?'? g':n0(prot(e))+' g'}</span><span class="num">${n0(kcal(e))}</span></button></li>`).join('')}</ul></div>`:''}).join('')+(gaps&&sample?`<button class="link" id="fill">Fill in protein for ${many(gaps,'food')} with Claude</button>`:'')+`<p class="soft">Protein in grams, then calories. Tap a food to change or delete it.${gaps&&!sample?' Foods marked ? aren’t in your protein total.':''}</p>`:'';
  /* side column */
  const fit=book().filter(r=>r.kcal<=room()),m=meal(),pool=fit.filter(r=>r.meal===m).length?fit.filter(r=>r.meal===m):fit,sorted=[...pool].sort((a,b)=>lean(b)-lean(a)),o=day(t).getDate()%Math.max(1,sorted.length);
  $('fits').innerHTML=fit.length?`<h2>${!fit.some(r=>r.meal===m)?'Recipes':m==='Snacks'?'Snacks':m+' ideas'} that fit</h2><ul>${[...sorted.slice(o),...sorted.slice(0,o)].slice(0,3).map(r=>`<li>${dish(r)}</li>`).join('')}</ul><a class="link" href="#recipes">All recipes</a>`:'';
  const nx=milestones().filter(x=>!x.done).sort((a,b)=>b.part-a.part)[0];
  $('nextUp').innerHTML=nx?`<h2>Next milestone</h2>${meter(nx)}`:'';
  const L=LESSONS.find(x=>!S.set.read?.[x.id])||LESSONS[day(t).getDate()%LESSONS.length];
  $('lesson').innerHTML=`<h2>${esc(L.t)}</h2><p>${esc(L.b[0])}</p><button class="link" data-l="${L.id}">Read the lesson</button>`;
}
const meter=x=>`<div class="meter"><h3>${esc(x.t)}</h3><small>${x.h} of ${x.n}${x.u||''}</small><div><i style="width:${r1(x.part*100)}%"></i></div></div>`;

/* ---------- training ---------- */
let trainSig='';
const nextR=()=>works().at(-1)?.r==='A'?'B':'A';
const lastLift=id=>works().filter(w=>+w.w?.[id]>0).at(-1)?.w[id];
function renderTrain(force){
  const R=S.routine||nextR(),w=week(monday(today())),ws=works(),sg=JSON.stringify([R,ws,units(),strTarget()]);
  $('tSay').textContent=w.st>=strTarget()?`${many(w.st,'session')} this week, target met. Rest is when muscle rebuilds, so take it.`:`${w.st} of ${strTarget()} sessions done this week. Next up is session ${nextR()}. This is the half of the plan that keeps your muscle while the fat comes off.`;
  if(sg===trainSig&&!force)return;trainSig=sg;
  $('rtabs').innerHTML=['A','B'].map(x=>`<button aria-pressed="${x===R}" data-rt="${x}">Session ${x}</button>`).join('');
  $('moves').innerHTML=ROUTINES[R].map(m=>{const l=lastLift(m.id);return`<li><div class="txt"><h3>${m.name}</h3><b>${m.sets}</b><p>${m.how}</p><p class="soft">Easier: ${m.easy}</p></div>${m.bw?'':`<label for="l-${m.id}">Weight, ${wu()}<input id="l-${m.id}" data-lift="${m.id}" inputmode="decimal" autocomplete="off" placeholder="${l?r1(toUnit(l)):''}" value="${esc(S.lifts[m.id]||'')}">${l?`Last ${r1(toUnit(l))}`:''}</label>`}</li>`}).join('');
  $('done').textContent=`Finish session ${R}`;
  const g=MOVES.map(m=>{const x=ws.map(v=>+v.w?.[m.id]).filter(v=>v>0);return x.length>1?{m,a:x[0],b:Math.max(...x)}:null}).filter(Boolean);
  $('lifts').innerHTML=g.length?`<h2>Your lifts</h2><ul class="rows">${g.map(x=>`<li class="row"><b>${x.m.name}</b><span class="pro">from ${r1(toUnit(x.a))}</span><span class="num">${r1(toUnit(x.b))} ${wu()}</span></li>`).join('')}</ul>`:'';
  $('hist').innerHTML=ws.length?`<h2>Sessions</h2><ul class="rows">${ws.slice(-8).reverse().map(v=>`<li class="row"><b>Session ${esc(v.r)}</b><span class="pro">${v.date===today()?'Today':short(v.date)}</span><button class="link" data-wx="${esc(v.id)}" aria-label="Delete session ${esc(v.r)} on ${short(v.date)}">Delete</button></li>`).join('')}</ul>${ws.length>8?`<p class="soft">${n0(ws.length)} sessions in all.</p>`:''}`:'';
}
$('moves').oninput=e=>{if(e.target.dataset.lift)S.lifts[e.target.dataset.lift]=e.target.value};
$('rtabs').onclick=e=>{const r=e.target.closest('[data-rt]')?.dataset.rt;if(r){S.routine=r;renderTrain(true)}};
$('done').onclick=()=>{
  const r=S.routine||nextR(),w={},up=[];let bad=null;
  ROUTINES[r].forEach(m=>{if(m.bw)return;const typed=S.lifts[m.id],v=num(typed),l=lastLift(m.id);
    if(typed&&typed.trim()&&!(v>=0&&v<=1000))bad=m;
    else if(v>0){w[m.id]=Math.round(fromUnit(v)*1000)/1000;if(l&&w[m.id]>l+.05)up.push(m.name.toLowerCase())}else if(l)w[m.id]=l});
  if(bad){toast(`Enter a number for the ${bad.name.toLowerCase()} weight.`);$('l-'+bad.id).focus();return}
  const id=uid(),n=week(monday(today())).st+1;
  S.lifts={};S.routine=null;put('workouts',id,{date:today(),t:Date.now(),r,w});scrollTo({top:0});
  toast(up.length?`Session done, and heavier on ${up.slice(0,2).join(' and ')}.`:n>=strTarget()?'Session done. That’s your week complete.':'Session done. Eat some protein and rest a day.',[['Undo',()=>put('workouts',id,null)]]);
};
$('hist').onclick=e=>{const id=e.target.closest('[data-wx]')?.dataset.wx,v=id&&S.col.workouts[id];if(v){put('workouts',id,null);toast('Session deleted',[['Undo',()=>put('workouts',id,v)]])}};

/* ---------- progress ---------- */
function renderProgress(){
  const t=today(),tr=trend(),a=tr[0],b=tr.at(-1),to=S.set.plan?.to,r=rate(),lost=a?a.kg-b.kg:0;
  $('pBig').textContent=!a?'Day one':tr.length<2?wt(b.kg):Math.abs(toUnit(lost))<.1?'Steady':wt(Math.abs(lost));
  let s=!a?'Weigh in below to start your line. After a few entries you’ll see a trend, not just a number.':tr.length<2?`Your starting point, ${short(a.date)}. Weigh in two or three times a week and the trend takes shape.`:`${lost>=0?'down':'up'} on trend since ${short(a.date)}. You’re at ${wt(b.kg)}.`;
  if(tr.length>1&&Math.abs(toUnit(lost))<.1)s=`Level on trend since ${short(a.date)}, at ${wt(b.kg)}.`;
  if(to&&b&&to<a.kg-.4){
    if(b.kg<=to+.05)s+=' You’ve reached your goal weight. Tap Plan and set your goal to your current weight, so your calories come back up to hold it.';
    else if(r!==null&&r<-.05){const wk=(b.kg-to)/-r;s+=wk<130?` At this pace you reach ${wt(to)} around ${new Date(Date.now()+wk*6048e5).toLocaleDateString('en-US',{month:'long',year:'numeric'})}.`:''}
    else if(r!==null&&gap(a.date,b.date)>=21)s+=' The trend has been flat lately. Read the lesson on stalls before you change anything.';
  }
  const c=caution();$('pSay').textContent=c||s;
  $('road').hidden=!(to&&a&&to<a.kg-.4);
  if(!$('road').hidden){const all=toUnit(a.kg-to),d=clamp(toUnit(a.kg-b.kg),0,all);beam($('road'),d,all,{step:all>12?5:1,marks:[[0,wt(a.kg)],[all,wt(to)]]})}
  $('wLab').textContent='Weight today, '+wu();$('cLab').textContent=`Waist, ${units()==='us'?'inches':'cm'}, optional`;
  drawChart();
  $('wTable').hidden=!tr.length;
  $('wRows').innerHTML=[...tr].reverse().map(x=>`<li class="row"><span><b>${say(x.date,{month:'short',day:'numeric',year:'numeric'})}</b>${x.cm?`<small>Waist ${units()==='us'?r1(x.cm/2.54)+' in':r1(x.cm)+' cm'}</small>`:''}</span><span class="num">${wt(x.raw)}</span><button class="link" data-wd="${esc(x.id)}" aria-label="Delete weigh-in on ${short(x.date)}">Delete</button></li>`).join('');
  const waist=tr.filter(x=>x.cm),wd=waist.length>1?(waist[0].cm-waist.at(-1).cm)/(units()==='us'?2.54:1):0;
  $('wSay').textContent=waist.length>1&&Math.abs(wd)>=.1?`Waist ${wd>0?'down':'up'} ${r1(Math.abs(wd))} ${units()==='us'?'in':'cm'} since ${short(waist[0].date)}. When you’re training, your waist can shrink while the scale stays put.`:tr.length?'Dots are weigh-ins. The line is the trend, which smooths out water.':'';
  /* calories */
  const d=Array.from({length:14},(_,i)=>shift(t,i-13)),v=d.map(k=>sumK(items(k))),max=Math.max(goal()*1.15,...v),cur=d.includes(S.date)?S.date:null;
  $('bars').innerHTML=d.map((k,i)=>`<button data-b="${k}"${k===cur?' aria-current="date"':''} aria-label="${say(k,{weekday:'long',month:'long',day:'numeric'})}, ${items(k).length?cals(v[i]):'nothing logged'}"><i style="height:${r1(v[i]/max*100)}%"></i><span>${say(k,{weekday:'narrow'})}</span></button>`).join('')+`<u style="top:${r1(160*(1-goal()/max))}px"></u>`;
  $('bars').hidden=!v.some(x=>x);if($('bars').hidden)$('barSay').textContent='Log a day of food and it shows up here against your goal.';else barSay(null);
  /* review */
  const w=week(monday(t)),q=week(shift(monday(t),-7)),row=(l,h,n,was)=>`<div class="meter"><h3>${l}</h3><small>${h} of ${n}${q.lg.length||q.st?`, last week ${was}`:''}</small><div><i style="width:${Math.min(100,h/n*100)}%"></i></div></div>`;
  $('review').innerHTML=`<h2>This week</h2>${row('Days logged',w.lg.length,7,q.lg.length)}${row('Days on target',w.on,7,q.on)}${pgoal()?row('Days with enough protein',w.pr,7,q.pr):''}${row('Strength sessions',w.st,strTarget(),q.st)}${w.avg?`<p class="soft">Averaging ${cals(w.avg)} a day, leaving out today${q.avg?`. Last week it was ${n0(q.avg)}`:''}.</p>`:''}`;
  const m=milestones(),done=m.filter(x=>x.done),nx=m.filter(x=>!x.done).sort((x,y)=>y.part-x.part).slice(0,3),st=streak();
  $('miles').innerHTML=`<h2>Milestones</h2>${st>1?`<p>You’ve logged ${n0(st)} days in a row.</p>`:''}${nx.map(meter).join('')}${done.length?`<ul class="earned">${done.map(x=>`<li>${esc(x.t)}</li>`).join('')}</ul>`:''}`;
  $('where').textContent=S.mode==='db'?'Everything here is saved to your Claude account, and only you can read it.':S.mode==='local'?'Everything here is saved in this browser only.':'';
}
function barSay(k){$('barSay').textContent=k?`${say(k,{weekday:'long',month:'short',day:'numeric'})}: ${items(k).length?cals(sumK(items(k)))+(sumP(items(k))?`, ${n0(sumP(items(k)))} g protein`:''):'nothing logged'}`:`The line is your goal, ${n0(goal())}. Point at a bar for the day, or press it to open.`}
let pts=[];
function drawChart(){
  const el=$('chart'),tr=trend(),W=el.clientWidth,H=250;
  if(tr.length<2||!W){el.innerHTML='';pts=[];return}
  const f=toUnit,lo0=Math.min(...tr.map(x=>f(Math.min(x.raw,x.kg)))),hi0=Math.max(...tr.map(x=>f(Math.max(x.raw,x.kg)))),pad=Math.max(1,(6-(hi0-lo0))/2,(hi0-lo0)*.12),lo=lo0-pad,hi=hi0+pad;
  const a=tr[0].date,n=Math.max(1,gap(a,tr.at(-1).date)),L=38,Rr=14,X=d=>L+gap(a,d)/n*(W-L-Rr),Y=v=>14+(hi-v)/(hi-lo)*(H-44),st=[1,2,5,10,20,50].find(s=>(hi-lo)/s<=5)||100;
  let g='';for(let v=Math.ceil(lo/st)*st;v<=hi;v+=st)g+=`<path d="M${L} ${r1(Y(v))}H${W-Rr}" stroke="var(--line)" stroke-width="1"/><text x="${L-8}" y="${r1(Y(v)+4)}" text-anchor="end">${v}</text>`;
  const to=S.set.plan?.to&&f(S.set.plan.to);if(to>lo&&to<hi)g+=`<path d="M${L} ${r1(Y(to))}H${W-Rr}" stroke="var(--ink)" stroke-width="2"/><text x="${W-Rr}" y="${r1(Y(to)-7)}" text-anchor="end" style="fill:var(--ink)">Goal</text>`;
  pts=tr.map(x=>({...x,x:X(x.date),y:Y(f(x.kg))}));
  g+=pts.map(p=>`<circle cx="${r1(p.x)}" cy="${r1(Y(f(p.raw)))}" r="4" fill="var(--bar)" stroke="none"/>`).join('')+`<path d="M${pts.map(p=>r1(p.x)+' '+r1(p.y)).join('L')}" stroke="var(--data)" stroke-width="3" fill="none"/>`;
  const e=pts.at(-1);g+=`<circle cx="${r1(e.x)}" cy="${r1(e.y)}" r="5.500" fill="var(--data)" stroke="var(--bg)" stroke-width="2"/><g id="cur"></g><text x="${L}" y="${H-6}">${short(a)}</text><text x="${W-Rr}" y="${H-6}" text-anchor="end">${short(e.date)}</text>`;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Trend weight from ${wt(tr[0].kg)} on ${short(a)} to ${wt(e.kg)} on ${short(e.date)}">${g}</svg><div id="tip" hidden></div>`;
}
$('chart').onpointermove=$('chart').onpointerdown=e=>{
  if(!pts.length)return;const x=e.clientX-$('chart').getBoundingClientRect().left,p=pts.reduce((a,b)=>Math.abs(b.x-x)<Math.abs(a.x-x)?b:a),t=$('tip');
  $('cur').innerHTML=`<path d="M${r1(p.x)} 14V220" stroke="var(--soft)" stroke-width="1"/><circle cx="${r1(p.x)}" cy="${r1(p.y)}" r="5.500" fill="var(--data)" stroke="var(--bg)" stroke-width="2"/>`;
  t.textContent=`${short(p.date)}: ${wt(p.raw)}, trend ${r1(toUnit(p.kg))}`;t.hidden=false;t.style.left=clamp(p.x-t.offsetWidth/2,0,$('chart').clientWidth-t.offsetWidth)+'px';
};
$('chart').onpointerleave=()=>{if($('tip')){$('tip').hidden=true;$('cur').innerHTML=''}};
$('wForm').onsubmit=e=>{
  e.preventDefault();
  const v=num($('wKg').value),c=num($('wCm').value),kg=fromUnit(v),cm=units()==='us'?c*2.54:c,fail=m=>{$('wErr').textContent=m;$('wErr').hidden=false};
  if(!(kg>=30&&kg<=350))return fail(`Enter your weight in ${units()==='us'?'pounds':'kilos'}.`);
  if($('wCm').value.trim()&&!(cm>=40&&cm<=250))return fail(`Enter your waist in ${units()==='us'?'inches':'centimeters'}, or leave it empty.`);
  $('wErr').hidden=true;$('wKg').value=$('wCm').value='';
  const k=today(),was=S.col.weights[k]||null,x={date:k,kg:Math.round(kg*100)/100,...(cm>0?{cm:r1(cm)}:was?.cm?{cm:was.cm}:{})};
  put('weights',k,x);
  toast(was?'Today’s weigh-in updated':'Weigh-in saved',[['Undo',()=>put('weights',k,was)]]);
};
$('wRows').onclick=e=>{const id=e.target.closest('[data-wd]')?.dataset.wd,v=id&&S.col.weights[id];if(v){put('weights',id,null);toast('Weigh-in deleted',[['Undo',()=>put('weights',id,v)]])}};
$('bars').onpointerover=$('bars').onfocusin=e=>{const k=e.target.closest('[data-b]')?.dataset.b;if(k)barSay(k)};
$('bars').onpointerleave=()=>barSay(null);
$('bars').onclick=e=>{const k=e.target.closest('[data-b]')?.dataset.b;if(k){S.date=k===today()?null:k;location.hash='today'}};

/* ---------- lessons ---------- */
let lessonSig='';
function renderLearn(){
  const rd=S.set.read||{},n=LESSONS.filter(l=>rd[l.id]).length;
  $('lSay').textContent=n===LESSONS.length?'You’ve read all 12. Come back to any of them when something stalls.':`Twelve short lessons on losing fat and keeping muscle, each with one thing to try. ${n?`You’ve read ${n}.`:'Two minutes each.'}`;
  if(!$('lessons').children.length)$('lessons').innerHTML=LESSONS.map(l=>`<details id="l-${l.id}"><summary><span>${esc(l.t)}</span><small></small></summary><div class="say">${l.b.map(p=>`<p>${esc(p)}</p>`).join('')}<div class="do"><b>Try this</b>${esc(l.d)}</div>${l.s?`<a href="${l.s[1]}" target="_blank" rel="noopener">Source: ${esc(l.s[0])}</a>`:''}</div></details>`).join('');
  LESSONS.forEach(l=>$('l-'+l.id).querySelector('small').textContent=rd[l.id]?'Read':'');
}
$('lessons').addEventListener('toggle',e=>{const id=e.target.id?.slice(2);if(e.target.open&&LESSONS.some(l=>l.id===id)&&!S.set.read?.[id]&&S.ready)settings({read:{[id]:true}})},true);
$('lesson').onclick=e=>{const id=e.target.closest('[data-l]')?.dataset.l;if(id){location.hash='learn';setTimeout(()=>{const d=$('l-'+id);d.open=true;d.scrollIntoView({block:'start'})},60)}};

/* ---------- edit sheet ---------- */
$('eMeal').innerHTML=MEALS.map(m=>`<option>${m}</option>`).join('');
function openEdit(e,k){
  S.draft={e,k};
  $('eTitle').textContent=e.id?'Edit food':'Add food';$('eOk').textContent=e.id?'Save':'Add food';$('eDel').hidden=!e.id;$('eNo').hidden=!!e.id;
  $('eName').value=e.name;$('eQty').value=typeof e.qty==='number'?r2(e.qty):e.qty;$('eEach').value=e.each;$('eP').value=e.p??'';$('eMeal').value=e.meal;
  $('eErr').hidden=true;sumUp();if(!$('edit').open)$('edit').showModal();
  if(!e.id)$(e.name?'eEach':'eName').focus();
}
function sumUp(){const q=num($('eQty').value),c=num($('eEach').value),p=num($('eP').value),un=S.draft?.e.unit;$('eSum').textContent=(un?'One serving is '+un+'. ':'')+(q>=0&&c>=0?cals(q*c)+(p>=0?` and ${n0(q*p)} g protein`:'')+' in all.':'')}
const bump=by=>{const v=num($('eQty').value);$('eQty').value=r2(clamp((Number.isFinite(v)?v:0)+by,.25,99));sumUp()};
$('eLess').onclick=()=>bump(num($('eQty').value)<=1?-.25:-.5);
$('eMore').onclick=()=>bump(num($('eQty').value)<1?.25:.5);
$('eQty').oninput=$('eEach').oninput=$('eP').oninput=sumUp;
$('eForm').onsubmit=ev=>{
  ev.preventDefault();
  const{e,k}=S.draft,name=$('eName').value.trim(),qty=num($('eQty').value),each=Math.round(num($('eEach').value)),pv=$('eP').value.trim(),p=pv===''?null:num(pv);
  const err=!name?['eName','Give the food a name.']:!(qty>0&&qty<=99)?['eQty','Enter how many, from 0.1 to 99.']:!(each>=0&&each<=9999)?['eEach','Enter the calories in one, from 0 to 9,999.']:p!==null&&!(p>=0&&p<=400)?['eP','Enter protein in grams, or leave it empty.']:null;
  if(err){$('eErr').textContent=err[1];$('eErr').hidden=false;$(err[0]).focus();return}
  const m=$('eMeal').value;$('edit').close();
  if(e.id){save(k,e.id,{id:e.id,name,unit:e.unit,qty,each,p,meal:m,t:e.t});toast('Saved '+name)}
  else add([{name,unit:'',qty,each,p}],m);
};
$('eDel').onclick=()=>{const{e,k}=S.draft;$('edit').close();save(k,e.id,null);toast('Deleted '+e.name,[['Undo',()=>save(k,e.id,e)]])};
$('eNo').onclick=()=>$('edit').close();
$('edit').onclose=()=>S.draft=null;
for(const d of['edit','plan','recipe'])$(d).addEventListener('click',e=>{if(e.target===$(d))$(d).close()});

/* ---------- moving around ---------- */
const DRAW={today:renderToday,recipes:renderRecipes,train:renderTrain,progress:renderProgress,learn:renderLearn};
function render(){DRAW[S.view]();celebrate()}
function route(){
  const v=VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):'today',moved=v!==S.view;S.view=v;
  VIEWS.forEach(x=>$('v-'+x).hidden=x!==v);
  document.querySelectorAll('#tabs a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  render();if(moved)scrollTo(0,0);
}
addEventListener('hashchange',route);
$('tabs').onclick=e=>{if(e.target.closest('a')?.hash===location.hash)scrollTo({top:0})};
const go=k=>{S.date=k>=today()?null:k;render()};
$('prev').onclick=()=>go(shift(viewDate(),-1));
$('next').onclick=()=>go(shift(viewDate(),1));
$('date').onclick=()=>go(today());
$('quick').onclick=()=>{$('q').focus({preventScroll:true});$('add').scrollIntoView({block:'start'})};
$('week').onclick=e=>{const d=e.target.closest('[data-d]')?.dataset.d;if(d){go(d);if(!e.detail)document.querySelector('#week [aria-current]')?.focus()}};
$('meals').onclick=e=>{const m=e.target.closest('[data-m]')?.dataset.m;if(m){S.meal=m;S.mealAt=Date.now();renderToday();if(!e.detail)document.querySelector(`[data-m=${m}]`).focus()}};
$('q').oninput=e=>{S.q=e.target.value;S.est=null;renderAdd()};
$('q').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&S.q.trim()){e.preventDefault();pick(0)}else if(e.key==='Escape')setQ('')};
$('hits').onclick=e=>{const b=e.target.closest('[data-i]');if(b){pick(+b.dataset.i);if(!e.detail&&!$('edit').open)$('q').focus()}};
$('chips').onclick=e=>{const b=e.target.closest('[data-c]');if(b)add([chips[+b.dataset.c]])};
$('repeat').onclick=()=>{const m=meal();add(items(shift(viewDate(),-1)).filter(e=>e.meal===m),m)};
$('list').onclick=e=>{if(e.target.id==='fill')return fillProtein(e.target);const id=e.target.closest('[data-id]')?.dataset.id,x=id&&items(viewDate()).find(i=>i.id===id);if(x)openEdit(x,viewDate())};
$('fits').onclick=$('rlist').onclick=e=>{const id=e.target.closest('[data-r]')?.dataset.r;if(id)openRecipe(id)};
$('filters').onclick=e=>{const f=e.target.closest('[data-f]')?.dataset.f;if(f){S.filter=f;renderRecipes();if(!e.detail)document.querySelector('#filters [aria-pressed=true]').focus()}};
async function copy(text,done){try{await navigator.clipboard.writeText(text);toast(done)}catch{toast('Your browser blocked copying. Click the page once and try again.')}}
const cell=v=>{v=String(v);if(/^[=+\-@]/.test(v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'};
$('csv').onclick=()=>{
  const rows=allDays().flatMap(k=>items(k).map(e=>[k,e.meal,cell(e.name),cell(e.unit),e.qty,e.each,kcal(e),e.p===null?'':r1(prot(e))].join(',')));
  rows.length?copy(['date,meal,food,serving,quantity,calories_each,calories,protein_g',...rows].join('\n'),`Copied ${many(rows.length,'food')}. Paste into a spreadsheet.`):toast('Nothing to copy yet. Log a food first.');
};
$('csvW').onclick=()=>{
  const rows=trend().map(x=>[x.date,r1(toUnit(x.raw)),r1(toUnit(x.kg)),x.cm?r1(units()==='us'?x.cm/2.54:x.cm):''].join(','));
  rows.length?copy([`date,weight_${wu()},trend_${wu()},waist_${units()==='us'?'in':'cm'}`,...rows].join('\n'),`Copied ${many(rows.length,'weigh-in')}. Paste into a spreadsheet.`):toast('Nothing to copy yet. Weigh in first.');
};
/* a tab left open overnight moves on to the new day */
let shown=today()+autoMeal();
const tick=()=>{const n=today()+autoMeal();if(n!==shown){shown=n;render()}};
document.addEventListener('visibilitychange',()=>document.hidden||tick());setInterval(tick,60000);
const ro=new ResizeObserver(()=>{if(S.view==='progress')drawChart()});ro.observe($('v-progress'));

/* ---------- start; put back what was being typed if the page was updated underneath it ---------- */
const fields=()=>[...document.querySelectorAll('input[id]:not([type=radio]):not([readonly]),select[id]')];
function start(d){
  if(d?.date&&d.date<today())S.date=d.date;
  if(MEALS.includes(d?.meal)){S.meal=d.meal;S.mealAt=+d.mealAt||0}
  if(d?.lifts)S.lifts=d.lifts;if(d?.routine)S.routine=d.routine;if(d?.made)S.made=d.made;
  if(typeof d?.q==='string'){S.q=d.q;$('q').value=d.q}
  route();
  if(d?.open==='edit'&&d.draft)openEdit(d.draft.e,d.draft.k);
  if(d?.open==='plan'){openPlan();planUnits(d.u);S.hand=d.hand}
  if(d?.open==='recipe')openRecipe(d.rid);
  if(d?.v)for(const[i,v]of Object.entries(d.v))if($(i)&&$(i).value!==v)$(i).value=v;
  if(d?.open==='edit')sumUp();if(d?.open==='plan')planShow();
  connect();
  window.claude?.use?.('sample').then(s=>{sample=s;render()}).catch(()=>{});
}
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({date:S.date,meal:S.meal,mealAt:S.mealAt,q:S.q,lifts:S.lifts,routine:S.routine,made:S.made,rid:S.rid,hand:S.hand,u:$('uM').checked?'metric':'us',draft:S.draft,open:['edit','plan','recipe'].find(i=>$(i).open)||null,v:Object.fromEntries(fields().filter(e=>e.value).map(e=>[e.id,e.value]))}));
if(hot?.ready)hot.ready(start);else start(hot?.data);
}
