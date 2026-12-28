// ---------- State ----------
const KEY='solar-erp-demo';let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!S||S.v!=1)S=seed();
let V={p:'home',role:'Owner',proj:701,iss:701,wh:'',tab:'',menu:0},M=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// ---------- Helpers ----------
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=n=>Math.round(n).toLocaleString('en-US'),R=n=>(n<0?'-':'')+'Rs '+N(Math.abs(n)),LK=n=>{const a=Math.abs(n),s=n<0?'-':'';return a>=1e7?s+'Rs '+(a/1e7).toFixed(2)+' crore':a>=1e5?s+'Rs '+(a/1e5).toFixed(1)+' lakh':R(n)};
const dt=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'}),dl=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),ds=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const sum=(a,f)=>a.reduce((x,y)=>x+f(y),0),own=()=>V.role=='Owner',proj=i=>S.projects.find(p=>p.id==i),item=i=>ITEMS.find(x=>x[0]==i),nid=a=>Math.max(0,...a.map(x=>x.id))+1;
const pn=(n,w)=>n+' '+w+(n==1?'':'s');
const pl=(t,c='')=>`<span class="pl ${c}">${h(t)}</span>`;
// ---------- Stock: on hand, reserved for projects, on order ----------
const onhand=(k,w='')=>sum(S.moves.filter(m=>m.item==k&&(w===''||m.wh==w)),m=>m.q);
const issued=(p,k)=>-sum(S.moves.filter(m=>m.pj==p.id&&m.item==k&&m.t=='issue'),m=>m.q);
const need=(p,k)=>p.stage=='Completed'?0:Math.max(0,(p.bom[k]||0)-issued(p,k));
const reserved=k=>sum(S.projects,p=>need(p,k)),onorder=k=>sum(S.pos.filter(p=>p.st=='Ordered'),p=>sum(p.lines.filter(l=>l[0]==k),l=>l[1]));
const free=k=>onhand(k)-reserved(k),short=k=>Math.max(0,item(k)[4]-free(k)-onorder(k));
const shorts=()=>ITEMS.filter(i=>short(i[0])>0);
// ---------- Project cost: planned against actual ----------
const siteDays=p=>{const r={};for(const t in S.att)for(const e in S.att[t])if(S.att[t][e]==p.id)r[e]=(r[e]||0)+1;return r};
const wage=e=>e[3]/26,siteCost=p=>{const r=siteDays(p);return Math.round(sum(EMP,e=>(r[e[0]]||0)*wage(e)))};
const spent=(p,hd)=>sum(S.exp.filter(x=>x.pj==p.id&&x.h==hd),x=>x.amt);
function cost(p){const m=sum(Object.keys(p.bom),k=>p.bom[k]*item(k)[3]),r=[['Material',m,-sum(S.moves.filter(x=>x.pj==p.id&&x.t=='issue'),x=>x.q*item(x.item)[3])],['Labour',p.b.lab,spent(p,'Labour')+siteCost(p)],['Transport',p.b.tr,spent(p,'Transport')],['Site extras',p.b.ex,spent(p,'Site extras')]];
 const done=p.stage=='Completed',bud=sum(r,x=>x[1]),act=sum(r,x=>x[2]),fc=done?act:sum(r,x=>Math.max(x[1],x[2]));return{r,bud,act,fc,done,profit:p.price-fc,plan:p.price-bud,mg:(p.price-fc)/p.price*100}}
const over=p=>cost(p).fc>cost(p).bud;
// ---------- Purchase, payroll ----------
const pot=p=>sum(p.lines,l=>l[1]*l[2]),payable=()=>sum(S.pos.filter(p=>p.st=='Received'),p=>pot(p)-p.paid);
const days=()=>Object.keys(S.att).map(Number).sort((a,b)=>b-a);
function pay(e){let site=0,off=0,ab=0,lv=0;days().slice(0,26).forEach(t=>{const a=S.att[t][e[0]];a=='A'?ab++:a=='L'?lv++:a=='O'?off++:site++});const ded=Math.round(ab*wage(e)),adv=S.adv[e[0]]||0;return{site,off,ab,lv,ded,adv,net:e[3]-ded-adv}}
// ---------- Double entry: every event posts itself ----------
function ledger(){const r=[],P=(d,t,a,b,x)=>x&&r.push([d,t,a,b,Math.round(x)]);
 P(day(-90),'Opening cash','Bank and cash','Owner capital',6000000);P(day(-90),'Opening stock','Inventory','Owner capital',sum(S.moves.filter(m=>m.t=='open'),m=>m.q*item(m.item)[3]));
 S.pos.filter(p=>p.st=='Received').forEach(p=>{P(p.got,`Purchase PO-${p.id}, ${p.sup}`,'Inventory','Accounts payable',pot(p));P(p.pd||p.got,`Paid ${p.sup}`,'Accounts payable','Bank and cash',p.paid)});
 const g={};S.moves.filter(m=>m.t=='issue').forEach(m=>{const k=new Date(m.d).toDateString()+m.pj;(g[k]??=[m.d,m.pj,0])[2]-=m.q*item(m.item)[3]});for(const k in g)P(g[k][0],`Material to ${proj(g[k][1]).name}`,'Project cost','Inventory',g[k][2]);
 S.exp.forEach(x=>P(x.d,x.t+(x.pj?', '+proj(x.pj).name:''),x.pj?'Project cost':'Office expense','Bank and cash',x.amt));
 S.inv.forEach(i=>{P(i.d,`Invoice INV-${i.id}, ${proj(i.pj).name}`,'Accounts receivable','Solar sales',i.amt);if(i.paid)P(i.paid,`Received, ${proj(i.pj).name}`,'Bank and cash','Accounts receivable',i.amt)});
 if(S.paid){P(S.paid.d,'Payroll, site teams','Project cost','Bank and cash',S.paid.site);P(S.paid.d,'Payroll, office','Office expense','Bank and cash',S.paid.off)}
 return r.sort((a,b)=>b[0]-a[0])}
function trial(){const a={};ledger().forEach(x=>{a[x[2]]=(a[x[2]]||0)+x[4];a[x[3]]=(a[x[3]]||0)-x[4]});return a}
const receivable=()=>S.inv.filter(i=>!i.paid),late=()=>receivable().filter(i=>i.due<T0);
// ---------- Navigation ----------
const NAV=[['OVERVIEW'],['home','Dashboard','home'],['auto','AI Workflow','auto'],['PROJECTS'],['proj','Projects & Costing','proj'],['profit','Project Profit','rep'],['STOCK'],['stock','Inventory','box'],['issue','Issue to Site','survey'],['trace','Serial Tracking','find'],['po','Purchase Orders','quote'],['ACCOUNTS'],['inv','Invoices & Receipts','pay'],['exp','Expenses','calc'],['led','Double Entry','led'],['TEAM'],['att','Attendance','cal'],['pay','Payroll','team'],['MANAGE'],['set','Settings','set']];
const DENY={Accountant:['issue','set','auto'],'Store keeper':['home','auto','profit','proj','inv','exp','led','pay','att','set']},can=p=>!(DENY[V.role]||[]).includes(p);
const badge={auto:()=>insights().length,po:()=>shorts().length,inv:()=>late().length};
function shell(b){const nv=NAV.filter((x,i)=>{if(x.length>1)return can(x[0]);const r=NAV.slice(i+1),e=r.findIndex(y=>y.length<2);return(e<0?r:r.slice(0,e)).some(y=>can(y[0]))}).map(x=>x.length<2?`<div class="grp">${x[0]}</div>`:`<button class="nav ${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}${badge[x[0]]&&badge[x[0]]()?`<i>${badge[x[0]]()}</i>`:''}</button>`).join('');
 return `<div class="app"><aside class="side ${V.menu?'op':''}"><div class="brand"><span class="mark">${ic('sun')}</span><div><b>Solar ERP</b><small>${h(S.set.co)}</small></div></div>${nv}<div style="margin-top:auto;padding:18px 12px 0;font-size:12px;color:#6c8778">By EV Mandi, evmandi.com<br>Demo with sample data</div></aside>
 <main class="main"><div class="top"><button class="btn mob" data-a="menu" aria-label="Menu">${ic('menu')}</button><div class="srch">${ic('find')}<input id="gs" placeholder="Search project, item or serial" aria-label="Search" autocomplete="off"><div id="gd"></div></div><div class="sp hm"></div><select class="role" data-c="role" aria-label="View as">${['Owner','Accountant','Store keeper'].map(r=>`<option ${V.role==r?'selected':''}>${r}</option>`).join('')}</select>${can('proj')?`<button class="btn p" data-a="np">${ic('plus')}<span>New project</span></button>`:''}</div>${b}</main>
 <nav class="bot">${[['home','Home','home'],['proj','Projects','proj'],['stock','Stock','box'],['led','Accounts','led'],['issue','Issue','survey'],['po','Purchase','quote']].filter(x=>can(x[0])).slice(0,4).map(x=>`<button class="${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}</button>`).join('')}<button data-a="menu">${ic('menu')}More</button></nav></div>`}
const hd=(t,s,r='')=>`<div class="hd"><div><h1>${t}</h1><p>${s}</p></div><div class="sp"></div>${r}</div>`;
const kpi=(a,b,c,go)=>go&&can(go)?`<button class="c kpi" data-a="go" data-v="${go}"><small>${a}</small><b>${b}</b><em>${c}</em></button>`:`<div class="c kpi"><small>${a}</small><b>${b}</b><em>${c}</em></div>`;
const bars=(r,f=N)=>{const m=Math.max(1,...r.map(x=>Math.abs(x[1])));return r.map(x=>`<div class="bar" title="${h(x[0])}: ${f(x[1])}"><span class="el">${h(x[0])}</span><u><i class="${x[1]<0?'neg':''}" style="width:${Math.abs(x[1])/m*100}%"></i></u><b>${f(x[1])}</b></div>`).join('')};
const fl=(l,n,v='',t='text',x='')=>`<label class="f"><span>${l}</span><input name="${n}" type="${t}" value="${h(v)}" ${x}></label>`;
const se=(l,n,o,v,x='')=>`<label class="f"><span>${l}</span><select name="${n}" ${x}>${o.map(a=>{const[k,t]=Array.isArray(a)?a:[a,a];return`<option value="${h(k)}" ${k==v?'selected':''}>${h(t)}</option>`}).join('')}</select></label>`;
const B=(t,a,v='',c='')=>`<button class="btn ${c}" data-a="${a}" data-v="${v}">${t}</button>`;
const row=(a,b,r)=>`<div class="row"><div></div><div><div class="b">${a}</div><div class="m sm">${b}</div></div>${r}</div>`;
// ---------- AI Workflow (rule based in this demo) ----------
function insights(){const r=[];
 if(S.auto.low)shorts().slice(0,3).forEach(i=>{const p=S.projects.find(p=>need(p,i[0])&&free(i[0])<0);r.push([`Order ${short(i[0])} x ${i[1]}`,p?`${p.name} needs it, work starts ${dt(Math.max(p.start,T0))}`:`Stock is below the minimum of ${i[4]}`,'npo',i[0],'Order now'])});
 if(S.auto.over)S.projects.filter(p=>p.stage!='Completed'&&over(p)).forEach(p=>r.push([`${p.name} is over budget`,`${R(cost(p).fc-cost(p).bud)} above the plan`,'pj',p.id,'Open']));
 if(S.auto.due)late().slice(0,1).forEach(i=>r.push([`Collect ${LK(i.amt)}`,`${proj(i.pj).name}, ${Math.round((T0-i.due)/DAY)} days late`,'go','inv','Open']));
 if(S.auto.sup&&payable())r.push([`Pay suppliers ${LK(payable())}`,'Goods already received','go','po','Open']);return r}
