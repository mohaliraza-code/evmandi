// ---------- State ----------
const KEY='ev-car-demo';let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!S||S.v!=1)S=seed();
let V={p:'home',role:'Owner',menu:0,f:''},M=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// ---------- Helpers ----------
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=n=>Math.round(n).toLocaleString('en-US'),R=n=>(n<0?'-':'')+'Rs '+N(Math.abs(n)),L=n=>{const a=Math.abs(n),s=n<0?'-':'';return a>=1e7?`${s}Rs ${+(a/1e7).toFixed(2)} crore`:a>=1e5?`${s}Rs ${+(a/1e5).toFixed(1)} lakh`:R(n)};
const dt=n=>new Date(day(n)).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),inD=n=>n<0?-n+(n==-1?' day late':' days late'):n==0?'Today':n==1?'Tomorrow':'In '+n+' days';
// Day numbers are counted from today when the demo was opened
const ini=n=>n.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase(),sum=(a,f)=>a.reduce((x,y)=>x+f(y),0);
const car=i=>S.cars.find(c=>c.id==i),deal=i=>S.deals.find(d=>d.id==i),dealOf=c=>S.deals.find(d=>d.car==c),inv=i=>S.invs.find(x=>x.id==i);
const got=d=>sum(d.rc,r=>r[1]),total=d=>car(d.car).price+d.mark,bal=d=>Math.max(0,total(d)-got(d)),sold=()=>S.deals.filter(d=>d.type),booked=()=>S.deals.filter(d=>!d.type);
const qists=d=>d.rc.filter(r=>r[2].startsWith('Qist')).length,nextQ=d=>d.type=='Installment'&&qists(d)<d.months?d.sd+30*(qists(d)+1):null,qAmt=d=>Math.min(bal(d),qists(d)==d.months-1?bal(d):d.mon);
const quote=(price,adv,months)=>{const rest=Math.max(0,price-adv),mark=Math.round(rest*S.set.mark/100*months);return{rest,mark,mon:Math.round((rest+mark)/months)}};
const cshare=i=>sum(sold().filter(d=>car(d.car).inv==i),d=>Math.round((car(d.car).price-car(d.car).cost)*inv(i).share/100)),cpaid=i=>sum(S.pays.filter(p=>p[0]==i),p=>p[2]);
// ---------- Double Entry: every entry is made from the records above. [day, what, debit account, credit account, amount] ----------
function journal(){const J=[[-90,'Owner capital','Bank and cash','Owner capital',S.set.capital]];
 for(const i of S.invs)J.push([i.d??-80,'Investment, '+i.name,'Bank and cash','Investor funds',i.amt]);
 for(const c of S.cars)J.push([c.d,'Car bought, '+c.m,'Car stock','Bank and cash',c.cost]);
 for(const d of S.deals){for(const r of d.rc)J.push([r[0],r[2]+', '+d.name,'Bank and cash','Customers',r[1]]);
  if(d.type){const c=car(d.car);J.push([d.sd,'Car sold, '+d.name,'Customers','Car sales',c.price],[d.sd,'Cost of car, '+c.m,'Cost of cars sold','Car stock',c.cost]);if(d.mark)J.push([d.sd,'Installment markup, '+d.name,'Customers','Markup income',d.mark]);if(c.inv)J.push([d.sd,'Profit share, '+inv(c.inv).name,'Investor profit share','Payable to investors',Math.round((c.price-c.cost)*inv(c.inv).share/100)])}}
 for(const j of S.jobs)J.push([j.d,'Workshop, '+j.what,'Expenses','Bank and cash',j.cost]);
 for(const e of S.exps)J.push([e[0],e[1],'Expenses','Bank and cash',e[2]]);for(const p of S.pays)J.push([p[1],'Paid to '+inv(p[0]).name,'Payable to investors','Bank and cash',p[2]]);
 return J.sort((a,b)=>b[0]-a[0])}
function trial(){const T={};for(const j of journal()){T[j[2]]=(T[j[2]]||0)+j[4];T[j[3]]=(T[j[3]]||0)-j[4]}return T}
const profit=()=>{const T=trial(),g=k=>T[k]||0;return{sales:-g('Car sales'),mark:-g('Markup income'),cost:g('Cost of cars sold'),exp:g('Expenses'),share:g('Investor profit share'),net:-g('Car sales')-g('Markup income')-g('Cost of cars sold')-g('Expenses')-g('Investor profit share')}};
// ---------- AI Workflow Reminders (rules on the dates above) ----------
function reminders(){const o=[],a=(d,k,t,s,name,phone,msg,go)=>o.push({d,k,t,s,name,phone,msg,go}),co=S.set.co;
 for(const d of S.deals){const c=car(d.car),q=nextQ(d);
  if(q!=null&&q<=7)a(q,'Qist',d.name,`Qist ${qists(d)+1} of ${d.months}, ${R(qAmt(d))}`,d.name,d.phone,`Assalam o Alaikum ${d.name}, your installment of ${R(qAmt(d))} for ${c.m} is due on ${dt(q)}. Thank you, ${co}`,'plan');
  if(!d.type&&d.del<=5)a(d.del,'Delivery',d.name,`${c.m}, ${R(bal(d))} to collect`,d.name,d.phone,`Assalam o Alaikum ${d.name}, your ${c.m} is planned for delivery on ${dt(d.del)}. Balance: ${R(bal(d))}. ${co}`,'bay');
  if(d.type&&d.step<4)a(d.sd+30,'Papers',d.name,`${STEPS[d.step]} is next, file at ${PLACE[d.step]}`,d.name,d.phone,papMsg(d),'pap');
  if(d.type){const s=svc(d);if(s<=10)a(s,'Service',d.name,`${c.m}, battery and service check`,d.name,d.phone,`Assalam o Alaikum ${d.name}, the battery and service check of your ${c.m} is due on ${dt(s)}. This keeps your battery warranty safe. ${co}`,'svc')}}
 for(const l of S.leads)if(l.next<=0)a(l.next,'Lead',l.name,`${l.m}, ${l.st.toLowerCase()} lead from ${l.src}`,l.name,l.phone,`Assalam o Alaikum ${l.name}, this is ${co}. Would you like to see the ${l.m} this week?`,'leads');
 return o.sort((x,y)=>x.d-y.d)}
const papMsg=d=>{const c=car(d.car);return `Assalam o Alaikum ${d.name}, update on your ${c.m}: ${d.step?STEPS[d.step-1]+'. ':''}${d.step<4?`Your file is at: ${PLACE[d.step]}. Next step: ${STEPS[d.step].toLowerCase()}.`:'Your file is transferred to your name.'} ${S.set.co}`};
const svc=d=>{let s=d.svc??d.sd+80;return s};
// ---------- Layout ----------
const NAV=[['SHOWROOM'],['home','Dashboard','home'],['leads','Leads','leads'],['bay','Bayana','pay'],['cars','Inventory','car'],['SALES'],['plan','Deals & Qist','calc'],['ivc','Invoices','quote'],['pap','Papers & File Transfer','rep'],['AFTER SALE'],['svc','Workshop & Battery','bat'],['rem','AI Reminders','bell'],['MONEY'],['invs','Investors','team'],['acc','Accounts','led'],['set','Settings','set']];
const DENY={Sales:['invs','acc','set']},can=p=>!(DENY[V.role]||[]).includes(p),own=()=>V.role=='Owner';
const pl=(t,c='')=>`<span class="pl ${c}">${h(t)}</span>`,stc=s=>({Available:'ok',Booked:'wa',Sold:'bl','In workshop':'bad',Hot:'bad',Warm:'wa',New:'bl',Done:'ok',Working:'wa'}[s]||'');
const B=(t,a,v='',c='')=>`<button class="btn ${c}" data-a="${a}" data-v="${h(v)}">${t}</button>`,fl=(l,n,v='',t='text',x='')=>`<label class="f"><span>${l}</span><input name="${n}" type="${t}" value="${h(v)}" ${x}></label>`,sel=(l,n,o,v='',x='')=>`<label class="f"><span>${l}</span><select name="${n}" ${x}>${o.map(k=>Array.isArray(k)?k:[k,k]).map(k=>`<option value="${h(k[0])}" ${k[0]==v?'selected':''}>${h(k[1])}</option>`).join('')}</select></label>`;
const hd=(t,s,r='')=>`<div class="hd"><div><h1>${t}</h1><p>${s}</p></div><div class="sp"></div>${r}</div>`,kpi=(a,b,c,go,id='')=>`<${go&&can(go)?`button data-a="go" data-v="${go}"`:'div'} class="c kpi" ${id&&`id="${id}"`}><small>${a}</small><b>${b}</b><em>${c}</em></${go&&can(go)?'button':'div'}>`;
const pic=c=>`<span class="carp"><svg viewBox="0 0 60 30"><path d="M3 21v-6l8-2.500L18 5h20l9 7.500 9 2.500v6z" fill="${HEX[c.col]||'#8b9690'}" stroke="#5e6f66" stroke-width="1.200"/><path d="M20 7h7v5.500H15.500zM29 7h8l6 5.500H29z" fill="#bcd6e6"/><circle cx="15" cy="21.500" r="5" fill="#1b231f"/><circle cx="45" cy="21.500" r="5" fill="#1b231f"/><circle cx="15" cy="21.500" r="2" fill="#cfd8d3"/><circle cx="45" cy="21.500" r="2" fill="#cfd8d3"/></svg></span>`;
const who=(c,t,s)=>`<div class="who">${c?pic(c):`<span class="av">${h(ini(t))}</span>`}<div><div class="b el">${h(t)}</div><div class="m sm">${s}</div></div></div>`;
const li=(l,r,act='',id='')=>`<div class="li" ${id&&`id="${id}"`}><div class="r2">${l}<div>${r}</div></div>${act&&`<div class="act">${act}</div>`}</div>`,box=(t,b,id='',x='')=>`<div class="c" id="${id}"><h2>${t}<span class="sp"></span>${x}</h2>${b||'<p class="m">Nothing here yet.</p>'}</div>`;
const steps=d=>`<div class="stp">${STEPS.map((s,i)=>`<i class="${i<d.step?'y':''}"></i>`).join('')}${STEPS.map((s,i)=>`<small class="${i<d.step?'y':''}">${s}</small>`).join('')}</div>`;
function shell(b){const n=reminders().length,vis=NAV.filter((x,i)=>x.length>1?can(x[0]):x[0]!='MONEY'||own());
 return `<div class="app"><aside class="side ${V.menu?'op':''}"><div class="brand"><span class="mark">${ic('car')}</span><div><b>EV Showroom</b><small>${h(S.set.co)}</small></div></div>${vis.map(x=>x.length<2?`<div class="grp">${x[0]}</div>`:`<button class="nav ${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}${x[0]=='rem'&&n?`<i>${n}</i>`:''}</button>`).join('')}<div style="margin-top:auto;padding:18px 12px 0;font-size:12px;color:#8fb09e">By EV Mandi, evmandi.com<br>Demo with sample data</div></aside>
 <main class="main"><div class="top"><button class="btn mob" data-a="menu" aria-label="Menu">${ic('menu')}</button><b class="el">${h(S.set.co)}</b><div class="sp"></div><select class="role" data-c="role" aria-label="View as">${['Owner','Sales'].map(r=>`<option ${V.role==r?'selected':''}>${r}</option>`).join('')}</select></div>${b}</main>
 <nav class="bot">${[['home','Home','home'],['cars','Cars','car'],['bay','Bayana','pay'],['rem','Reminders','bell']].map(x=>`<button class="${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}</button>`).join('')}<button data-a="menu">${ic('menu')}More</button></nav></div>`}
