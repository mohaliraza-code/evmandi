// ---------- State ----------
const KEY='ev-leasing-demo';let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!S||S.v!=1)S=seed();
let V={p:'home',role:'Manager',menu:0,pc:{price:8990000,down:2700000,mo:36,rate:S.set.rate}},M=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// ---------- Helpers ----------
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=n=>Math.round(n).toLocaleString('en-US'),R=n=>(n<0?'-':'')+'Rs '+N(Math.abs(n)),L=n=>{const a=Math.abs(n),s=n<0?'-':'';return a>=1e7?`${s}Rs ${+(a/1e7).toFixed(2)} crore`:a>=1e5?`${s}Rs ${+(a/1e5).toFixed(1)} lakh`:R(n)};
const dt=n=>new Date(day(n)).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),inD=n=>n<0?-n+(n==-1?' day late':' days late'):n==0?'Today':n==1?'Tomorrow':'In '+n+' days';
// Day numbers are counted from today when the demo was opened
const ini=n=>n.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase(),sum=(a,f)=>a.reduce((x,y)=>x+f(y),0);
const app=i=>S.apps.find(a=>a.id==i),lea=i=>S.leases.find(l=>l.id==i),live_=()=>S.leases.filter(l=>l.end==null);
// Lease maths: equal monthly payments on the balance that is left. Each payment is part car money, part markup
function plan(fin,months,rate){const r=rate/1200,mon=Math.round(r?fin*r/(1-Math.pow(1+r,-months)):fin/months),rows=[];let bal=fin;for(let i=1;i<=months;i++){const mk=Math.round(bal*r),pr=i==months?bal:Math.min(bal,mon-mk);bal-=pr;rows.push({i,pay:pr+mk,pr,mk,bal})}return{mon,rows,total:sum(rows,x=>x.pay),mark:sum(rows,x=>x.mk)}}
const fin=l=>l.price-l.down,pl_=l=>plan(fin(l),l.months,l.rate),due=(l,i)=>addM(l.start,i),nextN=l=>l.pays.length+1,nextD=l=>l.end==null&&nextN(l)<=l.months?due(l,nextN(l)):null;
const left=l=>l.end!=null?0:l.pays.length?pl_(l).rows[l.pays.length-1].bal:fin(l),lateRows=l=>l.end!=null?[]:pl_(l).rows.filter(x=>x.i>l.pays.length&&due(l,x.i)<0),paidSum=l=>sum(pl_(l).rows.slice(0,l.pays.length),x=>x.pay);
// Early closing today: car money that is left, markup of late months, and the closing fee
const settle=l=>{const b=left(l),mk=sum(lateRows(l),x=>x.mk),fee=Math.round(b*S.set.fee/100),rest=sum(pl_(l).rows.slice(l.pays.length),x=>x.pay);return{b,mk,fee,total:b+mk+fee,rest,save:rest-(b+mk+fee)}};
// Checks on an application: papers, income and guarantor
const quoteA=a=>plan(Math.round(MODELS[a.m]*.7),36,S.set.rate).mon,share=a=>Math.round(quoteA(a)/a.income*100);
const checks=a=>[[a.docs.length==4,a.docs.length==4?'All 4 papers received':'Missing: '+Object.keys(DOCS).filter(k=>!a.docs.includes(k)).map(k=>DOCS[k]).join(', ')],[share(a)<=40,`Monthly payment is ${share(a)}% of income${share(a)>40?', limit is 40%':''}`],[!!a.gua,a.gua?'Guarantor: '+a.gua:'No guarantor yet']];
// ---------- Double Entry: every entry is made from the records above. [day, what, debit account, credit account, amount] ----------
function journal(){const J=[[-900,'Owner capital','Bank and cash','Owner capital',S.set.capital]],a=(...x)=>x[4]>0&&J.push(x);
 for(const l of S.leases){const p=pl_(l);a(l.start,'Car paid for, '+l.name,'Lease customers','Bank and cash',l.price);a(l.start,'Down payment, '+l.name,'Bank and cash','Lease customers',l.down);
  l.pays.forEach((d,i)=>{const x=p.rows[i];a(d,`Payment ${x.i}, ${l.name}`,'Bank and cash','Lease customers',x.pr);a(d,`Markup ${x.i}, ${l.name}`,'Bank and cash','Lease income',x.mk)});
  if(l.set){a(l.end,'Early closing, '+l.name,'Bank and cash','Lease customers',l.set.b);a(l.end,'Markup at closing, '+l.name,'Bank and cash','Lease income',l.set.mk);a(l.end,'Closing fee, '+l.name,'Bank and cash','Closing fees',l.set.fee)}}
 for(const e of S.exps)a(e[0],e[1],'Expenses','Bank and cash',e[2]);return J.sort((x,y)=>y[0]-x[0])}
function trial(){const T={};for(const j of journal()){T[j[2]]=(T[j[2]]||0)+j[4];T[j[3]]=(T[j[3]]||0)-j[4]}return T}
const profit=()=>{const T=trial(),g=k=>T[k]||0;return{inc:-g('Lease income'),fee:-g('Closing fees'),exp:g('Expenses'),net:-g('Lease income')-g('Closing fees')-g('Expenses')}};
// ---------- AI Workflow Reminders (rules on the dates above) ----------
function reminders(){const o=[],a=(d,k,t,s,phone,msg,go)=>o.push({d,k,t,s,phone,msg,go}),co=S.set.co;
 for(const l of live_()){const d=nextD(l),x=pl_(l).rows[nextN(l)-1];if(d!=null&&d<=7)a(d,'Payment',l.name,`Payment ${x.i} of ${l.months}, ${R(x.pay)}`,l.phone,`Assalam o Alaikum ${l.name}, your monthly payment of ${R(x.pay)} for ${l.m} ${d<0?'was due on':'is due on'} ${dt(d)}. ${d<0?'Please pay it this week.':'Thank you.'} ${co}`,'lea');
  if(l.ins<=30)a(l.ins,'Insurance',l.name,`${l.m}, insurance ends ${dt(l.ins)}`,l.phone,`Assalam o Alaikum ${l.name}, the insurance of your ${l.m} ends on ${dt(l.ins)}. Please renew it before this date. ${co}`,'lea')}
 for(const p of S.apps)if(p.st=='New'&&p.docs.length<4)a(1,'Papers',p.name,checks(p)[0][1],p.phone,`Assalam o Alaikum ${p.name}, we need one more paper for your ${p.m} application. ${checks(p)[0][1]}. ${co}`,'app');
 return o.sort((x,y)=>x.d-y.d)}
// ---------- Layout ----------
const NAV=[['CUSTOMERS'],['home','Dashboard','home'],['app','Applications','leads'],['dec','Approvals','ok'],['LEASING'],['plan','Lease Plan','calc'],['lea','Leases & Schedule','cal'],['clo','Early Settlement','quote'],['rem','AI Reminders','bell'],['MONEY'],['port','Money in Market','led'],['acc','Accounts','pay'],['set','Settings','set']];
const DENY={Officer:['port','acc','set']},can=p=>!(DENY[V.role]||[]).includes(p),own=()=>V.role=='Manager';
const stc=s=>({New:'bl',Approved:'ok',Rejected:'bad','Lease made':'ok',Active:'ok',Late:'bad',Closed:''}[s]||'');
const pl=(t,c='')=>`<span class="pl ${c}">${h(t)}</span>`;
const B=(t,a,v='',c='')=>`<button class="btn ${c}" data-a="${a}" data-v="${h(v)}">${t}</button>`,fl=(l,n,v='',t='text',x='')=>`<label class="f"><span>${l}</span><input name="${n}" type="${t}" value="${h(v)}" ${x}></label>`,sel=(l,n,o,v='',x='')=>`<label class="f"><span>${l}</span><select name="${n}" ${x}>${o.map(k=>Array.isArray(k)?k:[k,k]).map(k=>`<option value="${h(k[0])}" ${k[0]==v?'selected':''}>${h(k[1])}</option>`).join('')}</select></label>`;
const hd=(t,s,r='')=>`<div class="hd"><div><h1>${t}</h1><p>${s}</p></div><div class="sp"></div>${r}</div>`,kpi=(a,b,c,go,id='')=>`<${go&&can(go)?`button data-a="go" data-v="${go}"`:'div'} class="c kpi" ${id&&`id="${id}"`}><small>${a}</small><b>${b}</b><em>${c}</em></${go&&can(go)?'button':'div'}>`;
const csvg=(c,x='')=>`<svg viewBox="0 0 60 30"><path d="M3 21v-6l8-2.500L18 5h20l9 7.500 9 2.500v6z" fill="${HEX[c.col]||'#8b9690'}" stroke="#5e6f66" stroke-width="1.200"/><path d="M20 7h7v5.500H15.500zM29 7h8l6 5.500H29z" fill="#bcd6e6"/><circle cx="15" cy="21.500" r="5" fill="#1b231f"/><circle cx="45" cy="21.500" r="5" fill="#1b231f"/><circle cx="15" cy="21.500" r="2" fill="#cfd8d3"/><circle cx="45" cy="21.500" r="2" fill="#cfd8d3"/>${x}</svg>`,pic=c=>`<span class="carp">${csvg(c)}</span>`;
const who=(c,t,s)=>`<div class="who">${c?pic(c):`<span class="av">${h(ini(t))}</span>`}<div><div class="b el">${h(t)}</div><div class="m sm">${s}</div></div></div>`;
const li=(l,r,act='',id='')=>`<div class="li" ${id&&`id="${id}"`}><div class="r2">${l}<div>${r}</div></div>${act&&`<div class="act">${act}</div>`}</div>`,box=(t,b,id='',x='')=>`<div class="c" id="${id}"><h2>${t}<span class="sp"></span>${x}</h2>${b||'<p class="m">Nothing here yet.</p>'}</div>`;
function shell(b){const n=reminders().length,vis=NAV.filter(x=>x.length>1?can(x[0]):x[0]!='MONEY'||own());
 return `<div class="app"><aside class="side ${V.menu?'op':''}"><div class="brand"><span class="mark">${ic('car')}</span><div><b>EV Leasing</b><small>${h(S.set.co)}</small></div></div>${vis.map(x=>x.length<2?`<div class="grp">${x[0]}</div>`:`<button class="nav ${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}${x[0]=='rem'&&n?`<i>${n}</i>`:''}</button>`).join('')}<div style="margin-top:auto;padding:18px 12px 0;font-size:12px;color:#8fb09e">By EV Mandi, evmandi.com<br>Demo with sample data</div></aside>
 <main class="main"><div class="top"><button class="btn mob" data-a="menu" aria-label="Menu">${ic('menu')}</button><b class="el">${h(S.set.co)}</b><div class="sp"></div><select class="role" data-c="role" aria-label="View as">${['Manager','Officer'].map(r=>`<option ${V.role==r?'selected':''}>${r}</option>`).join('')}</select></div>${b}</main>
 <nav class="bot">${[['home','Home','home'],['app','Files','leads'],['lea','Leases','cal'],['rem','Reminders','bell']].map(x=>`<button class="${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}</button>`).join('')}<button data-a="menu">${ic('menu')}More</button></nav></div>`}
