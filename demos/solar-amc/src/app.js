// ---------- State ----------
const KEY='solar-amc-demo';let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!S||S.v!=1)S=seed();
let V={p:'home',role:'Owner',ct:105,vn:1,tk:502,tab:'today',menu:0,n:null},M=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// ---------- Helpers ----------
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=n=>Math.round(n).toLocaleString('en-US'),R=n=>(n<0?'-':'')+'Rs '+N(Math.abs(n)),LK=n=>{const a=Math.abs(n),s=n<0?'-':'';return a>=1e7?s+'Rs '+(a/1e7).toFixed(2)+' crore':a>=1e5?s+'Rs '+(a/1e5).toFixed(1)+' lakh':R(n)};
const dt=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'}),dy=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),dl=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),ds=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const sum=(a,f)=>a.reduce((x,y)=>x+f(y),0),own=()=>V.role=='Owner',cu=i=>S.cust.find(c=>c.id==i),ct=i=>S.cts.find(p=>p.id==i),tk=i=>S.tix.find(p=>p.id==i),techs=()=>S.set.techs.split(',').map(x=>x.trim()).filter(Boolean),nid=a=>Math.max(0,...a.map(x=>x.id))+1,pn=(n,w)=>n+' '+w+(n==1?'':'s');
const pl=(t,c='')=>`<span class="pl ${c}">${h(t)}</span>`,ini=n=>h(n.split(' ').slice(0,2).map(w=>w[0]).join(''));
// ---------- Contracts: payments fill the oldest part first ----------
const paid=c=>sum(c.pays,x=>x.amt),left=c=>c.fee-paid(c),nm=c=>cu(c.cu).name;
function sched(c){let r=paid(c);const m=Math.round(c.fee/c.terms);return Array.from({length:c.terms},(_,i)=>{const amt=i==c.terms-1?c.fee-m*i:m,g=Math.min(r,amt);r-=g;const d=addM(c.start,i*12/c.terms),o=amt-g;return{n:i+1,d,amt,o,st:!o?'Paid':d<T0?'Late':d==T0?'Due today':'Coming'}})}
const lateAmt=c=>sum(sched(c).filter(x=>x.st=='Late'),x=>x.o),next=c=>sched(c).find(x=>x.o);
const daysLeft=c=>Math.round((c.end-T0)/DAY),live=()=>S.cts.filter(c=>daysLeft(c)>=0),visitsLeft=c=>c.vs.filter(v=>!v.done).length,nextV=c=>c.vs.find(v=>!v.done);
const renew=()=>S.cts.filter(c=>!c.rn&&daysLeft(c)<=30).sort((a,b)=>a.end-b.end);
// open visits of running contracts as [contract, visit], oldest first
const jobs=()=>S.cts.filter(c=>daysLeft(c)>=0).flatMap(c=>c.vs.filter(v=>!v.done).map(v=>[c,v])).sort((a,b)=>a[1].d-b[1].d);
const vToday=()=>jobs().filter(x=>x[1].d==T0),vLate=()=>jobs().filter(x=>x[1].d<T0),vWeek=()=>jobs().filter(x=>x[1].d>T0&&x[1].d<=day(7)),vDone=()=>S.cts.flatMap(c=>c.vs.filter(v=>v.done).map(v=>[c,v])).sort((a,b)=>b[1].done-a[1].done);
const openT=()=>S.tix.filter(t=>t.st<3);
const cst=c=>c.rn?['Renewed','bl']:daysLeft(c)<0?['Expired','bad']:daysLeft(c)<=30?[`Ends in ${pn(daysLeft(c),'day')}`,'wa']:['Running','ok'];
const vst=v=>v.done?['Done','ok']:v.d<T0?[pn(Math.round((T0-v.d)/DAY),'day')+' late','bad']:v.d==T0?['Today','wa']:['Planned',''];
const sig=()=>`${S.set.co}, ${S.set.phone}`;
const MSG={v:(c,n)=>{const v=c.vs[n-1];return`Assalam o Alaikum ${nm(c)}, your solar ${v.t.toLowerCase()} visit is ${v.d==T0?'today':v.d<T0?'being rescheduled, sorry for the delay':'on '+dl(v.d)}. Technician: ${v.tech}. ${sig()}`},r:c=>`Assalam o Alaikum ${nm(c)}, your solar maintenance contract ${daysLeft(c)<0?'ended':'ends'} on ${dl(c.end)}. Renew now for ${R(c.fee)} and keep all ${c.vs.length} visits for the next year. ${sig()}`,p:c=>`Assalam o Alaikum ${nm(c)}, ${R(lateAmt(c)||next(c)?.o||0)} is due for your solar maintenance contract ${c.id}. ${sig()}`};
// ---------- Double entry: every contract, visit and payment posts itself ----------
function ledger(){const r=[],P=(d,t,a,b,x)=>x&&r.push([d,t,a,b,Math.round(x)]);P(Math.min(...S.cts.map(c=>c.start))-DAY,'Opening balance','Bank and cash','Owner capital',1500000);
 S.cts.forEach(c=>{const n=nm(c);P(c.start,`AMC contract ${c.id}, ${n}`,'AMC receivable','AMC income',c.fee);c.pays.forEach(x=>P(x.d,`Contract payment, ${n}`,'Bank and cash','AMC receivable',x.amt));c.vs.filter(v=>v.done).forEach(v=>P(v.done,`${v.t} visit cost, ${n}`,'Visit expense','Bank and cash',VCOST))});
 return r.sort((a,b)=>b[0]-a[0])}
function trial(){const a={};ledger().forEach(x=>{a[x[2]]=(a[x[2]]||0)+x[4];a[x[3]]=(a[x[3]]||0)-x[4]});return a}
// ---------- Navigation ----------
const NAV=[['OVERVIEW'],['home','Dashboard','home'],['auto','AI Workflow','auto'],['CONTRACTS'],['cts','AMC Contracts','quote'],['neu','New Contract','plus'],['ren','Renewals','nb'],['SERVICE'],['vis','Visits','cal'],['tix','Complaints','care'],['ACCOUNTS'],['pay','Payments & Receipts','pay'],['led','Double Entry','led'],['rep','Reports','rep'],['MANAGE'],['set','Settings','set']];
const DENY={Office:['led','rep','set'],Technician:['auto','cts','ct','neu','ren','pay','led','rep','set']},can=p=>!(DENY[V.role]||[]).includes(p);
const badge={auto:()=>insights().length,vis:()=>vToday().length+vLate().length,ren:()=>renew().length,tix:()=>openT().length};
function shell(b){const nv=NAV.filter((x,i)=>{if(x.length>1)return can(x[0]);const r=NAV.slice(i+1),e=r.findIndex(y=>y.length<2);return(e<0?r:r.slice(0,e)).some(y=>can(y[0]))}).map(x=>x.length<2?`<div class="grp">${x[0]}</div>`:`<button class="nav ${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}${badge[x[0]]&&badge[x[0]]()?`<i>${badge[x[0]]()}</i>`:''}</button>`).join('');
 return `<div class="app"><aside class="side ${V.menu?'op':''}"><div class="brand"><span class="mark">${ic('sun')}</span><div><b>Solar AMC</b><small>${h(S.set.co)}</small></div></div>${nv}<div style="margin-top:auto;padding:18px 12px 0;font-size:12px;color:#6c8778">By EV Mandi, evmandi.com<br>Demo with sample data</div></aside>
 <main class="main"><div class="top"><button class="btn mob" data-a="menu" aria-label="Menu">${ic('menu')}</button><div class="srch">${ic('find')}<input id="gs" placeholder="Search customer, phone or city" aria-label="Search" autocomplete="off"><div id="gd"></div></div><div class="sp hm"></div><select class="role" data-c="role" aria-label="View as">${['Owner','Office','Technician'].map(r=>`<option ${V.role==r?'selected':''}>${r}</option>`).join('')}</select>${can('neu')?`<button class="btn p" data-a="go" data-v="neu">${ic('plus')}<span>New contract</span></button>`:''}</div>${b}</main>
 <nav class="bot">${[['home','Home','home'],['cts','Contracts','quote'],['vis','Visits','cal'],['tix','Complaints','care']].filter(x=>can(x[0])).slice(0,4).map(x=>`<button class="${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}</button>`).join('')}<button data-a="menu">${ic('menu')}More</button></nav></div>`}
const hd=(t,s,r='')=>`<div class="hd"><div><h1>${t}</h1><p>${s}</p></div><div class="sp"></div>${r}</div>`;
const kpi=(a,b,c,go)=>go&&can(go)?`<button class="c kpi" data-a="go" data-v="${go}"><small>${a}</small><b>${b}</b><em>${c}</em></button>`:`<div class="c kpi"><small>${a}</small><b>${b}</b><em>${c}</em></div>`;
const bars=(r,f=N)=>{const m=Math.max(1,...r.map(x=>Math.abs(x[1])));return r.map(x=>`<div class="bar" title="${h(x[0])}: ${f(x[1])}"><span class="el">${h(x[0])}</span><u><i style="width:${Math.abs(x[1])/m*100}%"></i></u><b>${f(x[1])}</b></div>`).join('')};
const fl=(l,n,v='',t='text',x='')=>`<label class="f"><span>${l}</span><input name="${n}" type="${t}" value="${h(v)}" ${x}></label>`;
const se=(l,n,o,v,x='')=>`<label class="f"><span>${l}</span><select name="${n}" ${x}>${o.map(a=>{const[k,t]=Array.isArray(a)?a:[a,a];return`<option value="${h(k)}" ${k==v?'selected':''}>${h(t)}</option>`}).join('')}</select></label>`;
const B=(t,a,v='',c='')=>`<button class="btn ${c}" data-a="${a}" data-v="${v}">${t}</button>`;
const row=(a,b,r)=>`<div class="row"><div></div><div><div class="b">${a}</div><div class="m sm">${b}</div></div>${r}</div>`,kv=r=>r.map(x=>`<div class="kv"><span class="m">${x[0]}</span><b>${h(x[1])}</b></div>`).join('');
// ---------- AI Workflow (rule based in this demo) ----------
function insights(){const r=[],t=vToday(),l=vLate(),n=renew(),k=S.tix.filter(t=>!t.st),p=S.cts.filter(lateAmt);
 if(S.auto.visit&&t.length)r.push([`${pn(t.length,'visit')} today`,t.map(x=>nm(x[0])).join(', '),'tab','today','See list','vis']);
 if(S.auto.ren)n.slice(0,2).forEach(c=>r.push([`${nm(c)}: ${daysLeft(c)<0?'contract ended':'renew in '+pn(daysLeft(c),'day')}`,`${R(c.fee)} a year, offer is ready`,'wa','r|'+c.id,'Remind','ren']));
 if(S.auto.late)l.slice(0,1).forEach(([c,v])=>r.push([`Missed visit: ${nm(c)}`,`${v.t}, ${vst(v)[0]}`,'job',c.id+'|'+v.n,'Open','vis']));
 if(S.auto.tick)k.slice(0,1).forEach(t=>r.push([`No technician yet: ${cu(t.cu).name}`,t.is,'tk',t.id,'Send','tix']));
 if(S.auto.pay)p.slice(0,1).forEach(c=>r.push([`Payment late: ${nm(c)}`,R(lateAmt(c)),'wa','p|'+c.id,'Remind','pay']));
 return r}
