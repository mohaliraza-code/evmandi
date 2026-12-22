// ---------- State ----------
const KEY='solar-installment-demo';let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!S||S.v!=1)S=seed();
let V={p:'home',role:'Owner',plan:505,cu:1,tab:'today',menu:0,q:'',n:null},M=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// ---------- Helpers ----------
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=n=>Math.round(n).toLocaleString('en-US'),R=n=>(n<0?'-':'')+'Rs '+N(Math.abs(n)),LK=n=>{const a=Math.abs(n),s=n<0?'-':'';return a>=1e7?s+'Rs '+(a/1e7).toFixed(2)+' crore':a>=1e5?s+'Rs '+(a/1e5).toFixed(1)+' lakh':R(n)};
const dt=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'}),dy=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),dl=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),ds=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const sum=(a,f)=>a.reduce((x,y)=>x+f(y),0),own=()=>V.role=='Owner',cu=i=>S.cust.find(c=>c.id==i),plan=i=>S.plans.find(p=>p.id==i),nid=a=>Math.max(0,...a.map(x=>x.id))+1,pn=(n,w)=>n+' '+w+(n==1?'':'s');
const pl=(t,c='')=>`<span class="pl ${c}">${h(t)}</span>`,ini=n=>h(n.split(' ').slice(0,2).map(w=>w[0]).join(''));
// ---------- Plans: payments fill the oldest installment first ----------
const calc=(price,adv,months,mk)=>{const m=Math.ceil((price-adv)*(1+mk/100)/months/10)*10;return{m,total:m*months,mu:m*months-(price-adv)}};
const total=p=>p.m*p.months,paid=p=>sum(p.pays,x=>x.amt),left=p=>total(p)-paid(p);
function sched(p){let r=paid(p);return Array.from({length:p.months},(_,i)=>{const g=Math.min(r,p.m);r-=g;const d=addM(p.first,i),o=p.m-g;return{n:i+1,d,got:g,o,st:!o?'Paid':d<T0?'Late':d==T0?'Due today':g?'Part paid':'Coming'}})}
const lateOf=p=>sched(p).filter(x=>x.st=='Late'),lateAmt=p=>sum(lateOf(p),x=>x.o),lateDays=p=>{const l=lateOf(p)[0];return l?Math.round((T0-l.d)/DAY):0},next=p=>sched(p).find(x=>x.o);
const dueNow=p=>sum(sched(p).filter(x=>x.o&&x.d<=T0),x=>x.o)||next(p)?.o||0,live=()=>S.plans.filter(p=>left(p)>0);
const today=()=>live().filter(p=>sched(p).some(x=>x.st=='Due today')),lates=()=>live().filter(p=>lateAmt(p)).sort((a,b)=>lateDays(b)-lateDays(a)),promise=p=>{const n=p.notes.filter(n=>n.t=='Promise').at(-1);return n&&!p.pays.some(x=>x.d>n.d)?n:null};
const kyc=c=>DOCS.filter(d=>c.docs[d[0]]).length,kycOk=c=>kyc(c)==DOCS.length;
const risk=p=>{const d=lateDays(p);return d>30?['High','bad']:d>0?['Medium','wa']:['Low','ok']};
const msg=p=>{const c=cu(p.cu),l=lateAmt(p),x=next(p);return l?`Assalam o Alaikum ${c.name}, your solar installment of ${R(l)} is ${lateDays(p)} days late. Please pay today. ${S.set.co}, ${S.set.phone}`:`Assalam o Alaikum ${c.name}, your solar installment of ${R(x.o)} is due ${x.d==T0?'today':'on '+dl(x.d)}. ${S.set.co}, ${S.set.phone}`};
// ---------- Double entry: every sale and payment posts itself ----------
function ledger(){const r=[],P=(d,t,a,b,x)=>x&&r.push([d,t,a,b,Math.round(x)]);P(Math.min(...S.plans.map(p=>p.d))-DAY,'Opening balance','Bank and cash','Owner capital',12000000);
 S.plans.forEach(p=>{const n=cu(p.cu).name,mu=total(p)-(p.price-p.adv);P(p.d,`Solar system sold, ${n}`,'Installment receivable','Solar sales',p.price);P(p.d,`Markup on plan, ${n}`,'Installment receivable','Markup income',mu);P(p.d,`Advance received, ${n}`,'Bank and cash','Installment receivable',p.adv);P(p.d,`System cost, ${n}`,'Cost of systems','Bank and cash',p.price*COST);p.pays.forEach(x=>P(x.d,`Installment received, ${n}`,'Bank and cash','Installment receivable',x.amt))});
 return r.sort((a,b)=>b[0]-a[0])}
function trial(){const a={};ledger().forEach(x=>{a[x[2]]=(a[x[2]]||0)+x[4];a[x[3]]=(a[x[3]]||0)-x[4]});return a}
// ---------- Navigation ----------
const NAV=[['OVERVIEW'],['home','Dashboard','home'],['auto','AI Workflow','auto'],['SALES'],['cust','Customers & KYC','team'],['neu','New Plan','calc'],['plans','Installment Plans','proj'],['COLLECTION'],['due','Due & Late','cal'],['rec','Recovery','survey'],['rcpt','Payments & Receipts','pay'],['ACCOUNTS'],['led','Double Entry','led'],['rep','Reports','rep'],['MANAGE'],['set','Settings','set']];
const DENY={Cashier:['neu','rec','led','rep','set','auto'],'Recovery officer':['neu','led','rep','set','rcpt']},can=p=>!(DENY[V.role]||[]).includes(p);
const badge={auto:()=>insights().length,due:()=>today().length+lates().length,rec:()=>lates().length};
function shell(b){const nv=NAV.filter((x,i)=>{if(x.length>1)return can(x[0]);const r=NAV.slice(i+1),e=r.findIndex(y=>y.length<2);return(e<0?r:r.slice(0,e)).some(y=>can(y[0]))}).map(x=>x.length<2?`<div class="grp">${x[0]}</div>`:`<button class="nav ${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}${badge[x[0]]&&badge[x[0]]()?`<i>${badge[x[0]]()}</i>`:''}</button>`).join('');
 return `<div class="app"><aside class="side ${V.menu?'op':''}"><div class="brand"><span class="mark">${ic('sun')}</span><div><b>Solar Qist</b><small>${h(S.set.co)}</small></div></div>${nv}<div style="margin-top:auto;padding:18px 12px 0;font-size:12px;color:#6c8778">By EV Mandi, evmandi.com<br>Demo with sample data</div></aside>
 <main class="main"><div class="top"><button class="btn mob" data-a="menu" aria-label="Menu">${ic('menu')}</button><div class="srch">${ic('find')}<input id="gs" placeholder="Search name, phone or CNIC" aria-label="Search" autocomplete="off"><div id="gd"></div></div><div class="sp hm"></div><select class="role" data-c="role" aria-label="View as">${['Owner','Cashier','Recovery officer'].map(r=>`<option ${V.role==r?'selected':''}>${r}</option>`).join('')}</select>${can('neu')?`<button class="btn p" data-a="go" data-v="neu">${ic('plus')}<span>New plan</span></button>`:''}</div>${b}</main>
 <nav class="bot">${[['home','Home','home'],['cust','Customers','team'],['due','Due','cal'],['led','Accounts','led'],['plans','Plans','proj'],['rcpt','Receipts','pay']].filter(x=>can(x[0])).slice(0,4).map(x=>`<button class="${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}</button>`).join('')}<button data-a="menu">${ic('menu')}More</button></nav></div>`}
const hd=(t,s,r='')=>`<div class="hd"><div><h1>${t}</h1><p>${s}</p></div><div class="sp"></div>${r}</div>`;
const kpi=(a,b,c,go)=>go&&can(go)?`<button class="c kpi" data-a="go" data-v="${go}"><small>${a}</small><b>${b}</b><em>${c}</em></button>`:`<div class="c kpi"><small>${a}</small><b>${b}</b><em>${c}</em></div>`;
const bars=(r,f=N)=>{const m=Math.max(1,...r.map(x=>Math.abs(x[1])));return r.map(x=>`<div class="bar" title="${h(x[0])}: ${f(x[1])}"><span class="el">${h(x[0])}</span><u><i style="width:${Math.abs(x[1])/m*100}%"></i></u><b>${f(x[1])}</b></div>`).join('')};
const fl=(l,n,v='',t='text',x='')=>`<label class="f"><span>${l}</span><input name="${n}" type="${t}" value="${h(v)}" ${x}></label>`;
const se=(l,n,o,v,x='')=>`<label class="f"><span>${l}</span><select name="${n}" ${x}>${o.map(a=>{const[k,t]=Array.isArray(a)?a:[a,a];return`<option value="${h(k)}" ${k==v?'selected':''}>${h(t)}</option>`}).join('')}</select></label>`;
const B=(t,a,v='',c='')=>`<button class="btn ${c}" data-a="${a}" data-v="${v}">${t}</button>`;
const row=(a,b,r)=>`<div class="row"><div></div><div><div class="b">${a}</div><div class="m sm">${b}</div></div>${r}</div>`,kv=r=>r.map(x=>`<div class="kv"><span class="m">${x[0]}</span><b>${h(x[1])}</b></div>`).join('');
// ---------- AI Workflow (rule based in this demo) ----------
function insights(){const r=[],t=today(),l=lates();
 if(S.auto.due&&t.length)r.push([`${pn(t.length,'customer')} will pay today`,`${R(sum(t,p=>sum(sched(p).filter(x=>x.st=='Due today'),x=>x.o)))}, reminders are ready`,'tab','today','See list','due']);
 if(S.auto.late)l.slice(0,2).forEach(p=>r.push([`${cu(p.cu).name} is ${lateDays(p)} days late`,`${R(lateAmt(p))}, ${pn(lateOf(p).length,'installment')}`,'wa',p.id,'Remind','due']));
 if(S.auto.prom)live().forEach(p=>{const n=promise(p);if(n&&n.pd<=T0)r.push([`Promise day: ${cu(p.cu).name}`,h(n.x),'pl',p.id,'Open','plans'])});
 if(S.auto.end)live().filter(p=>sched(p).filter(x=>x.o).length==1&&!lateAmt(p)).slice(0,1).forEach(p=>r.push([`${cu(p.cu).name} finishes the plan soon`,'Always on time, offer a battery upgrade','pl',p.id,'Open','plans']));
 if(S.auto.kyc)S.cust.filter(c=>!kycOk(c)).slice(0,1).forEach(c=>r.push([`KYC missing: ${c.name}`,DOCS.filter(d=>!c.docs[d[0]]).map(d=>d[1]).join(', '),'cu',c.id,'Open','cust']));
 return r}
