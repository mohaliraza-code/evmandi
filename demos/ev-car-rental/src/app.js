// ---------- State ----------
const KEY='ev-rental-demo';let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!S||S.v!=1)S=seed();
let V={p:'home',role:'Owner',menu:0,w:0},M=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// ---------- Helpers ----------
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=n=>Math.round(n).toLocaleString('en-US'),R=n=>(n<0?'-':'')+'Rs '+N(Math.abs(n)),L=n=>{const a=Math.abs(n),s=n<0?'-':'';return a>=1e7?`${s}Rs ${+(a/1e7).toFixed(2)} crore`:a>=1e5?`${s}Rs ${+(a/1e5).toFixed(1)} lakh`:R(n)};
const dt=(n,y=1)=>new Date(day(n)).toLocaleDateString('en-GB',{day:'numeric',month:'short',...(y?{year:'numeric'}:{})}),inD=n=>n<0?-n+(n==-1?' day late':' days late'):n==0?'Today':n==1?'Tomorrow':'In '+n+' days';
// Day numbers are counted from today when the demo was opened
const ini=n=>n.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase(),sum=(a,f)=>a.reduce((x,y)=>x+f(y),0);
const iso=n=>{const d=new Date(day(n)+DAY/2);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},num0=s=>Math.round((new Date(s+'T00:00').getTime()-T0)/DAY);
const car=i=>S.cars.find(c=>c.id==i),bkg=i=>S.bk.find(b=>b.id==i),nights=b=>b.to-b.from,rent=b=>nights(b)*(b.rate+b.drv);
const got=(b,k='Rent')=>sum(b.rc.filter(r=>r[2]==k),r=>r[1]),active=()=>S.bk.filter(b=>b.st!='Returned');
// A car is taken from the pick-up day until the day before return. A late car stays taken until it comes back
const end=b=>b.st=='Out'?Math.max(b.to,1):b.to,clash=(c,f,t,x)=>active().find(b=>b.car==c&&b.id!=x&&f<end(b)&&b.from<t);
const onRent=c=>S.bk.find(b=>b.car==c&&b.st=='Out'),stOf=c=>c.shop?'In workshop':onRent(c.id)?'On rent':clash(c.id,0,1)?'Booked today':'Available';
// Return bill: damage, late hours and missing battery charge
const chgCost=(b,soc)=>Math.max(0,Math.round((b.out.soc-soc)/100*MODELS[car(b.car).m][2]*S.set.unit)),extra=i=>i.dam+i.late*S.set.late+i.chg;
const settle=(b,i)=>{const due=rent(b)-got(b)+extra(i),use=Math.max(0,Math.min(got(b,'Deposit'),due));return{due,use,back:got(b,'Deposit')-use,more:Math.max(0,due-use)}};
// ---------- Double Entry: every entry is made from the records above. [day, what, debit account, credit account, amount] ----------
function journal(){const J=[[-90,'Owner capital','Bank and cash','Owner capital',S.set.capital]],a=(...x)=>x[4]>0&&J.push(x);
 for(const c of S.cars)a(c.d??-80,`Car bought, ${c.no}`,'Rental cars','Bank and cash',c.cost??MODELS[c.m][3]);
 for(const b of S.bk){for(const r of b.rc)a(r[0],(r[2]=='Rent'?'Rent received, ':'Security deposit, ')+b.name,'Bank and cash',r[2]=='Rent'?'Customers':'Security deposits',r[1]);
  if(b.in){const i=b.in,s=settle(b,i);a(i.d,'Rent bill, '+b.name,'Customers','Rental income',rent(b));a(i.d,'Damage, late and charging, '+b.name,'Customers','Extra charges',extra(i));a(i.d,'Used from deposit, '+b.name,'Security deposits','Customers',s.use);a(i.d,'Deposit returned, '+b.name,'Security deposits','Bank and cash',s.back);a(i.d,'Balance received, '+b.name,'Bank and cash','Customers',s.more);if(s.due<0)a(i.d,'Extra rent returned, '+b.name,'Customers','Bank and cash',-s.due)}}
 for(const e of S.exps)a(e[0],e[1],'Expenses','Bank and cash',e[2]);return J.sort((x,y)=>y[0]-x[0])}
function trial(){const T={};for(const j of journal()){T[j[2]]=(T[j[2]]||0)+j[4];T[j[3]]=(T[j[3]]||0)-j[4]}return T}
const profit=()=>{const T=trial(),g=k=>T[k]||0;return{rent:-g('Rental income'),extra:-g('Extra charges'),exp:g('Expenses'),net:-g('Rental income')-g('Extra charges')-g('Expenses')}};
const perCar=c=>{const b=S.bk.filter(b=>b.car==c.id&&b.in),inc=sum(b,x=>rent(x)+extra(x.in)),ex=sum(S.exps.filter(e=>e[3]==c.id),e=>e[2]);return{inc,ex,net:inc-ex,days:sum(b,nights)}};
// ---------- AI Workflow Reminders (rules on the dates above) ----------
function reminders(){const o=[],a=(d,k,t,s,name,phone,msg,go)=>o.push({d,k,t,s,name,phone,msg,go}),co=S.set.co;
 for(const b of active()){const c=car(b.car);
  if(b.st=='Out'&&b.to<=1)a(b.to,'Return',b.name,`${c.m}, ${c.no}`,b.name,b.phone,b.to<0?`Assalam o Alaikum ${b.name}, your ${c.m} (${c.no}) was due back on ${dt(b.to)}. Please tell us when you will return it. Late hours are added to the bill. ${co}`:`Assalam o Alaikum ${b.name}, your ${c.m} (${c.no}) is due back ${inD(b.to).toLowerCase()}. Please return it with the battery charged. ${co}`,'hand');
  if(b.st=='Booked'&&b.from<=2)a(b.from,'Pick-up',b.name,`${c.m}, ${R(rent(b)-got(b))} rent to collect`,b.name,b.phone,`Assalam o Alaikum ${b.name}, your ${c.m} is ready ${inD(b.from).toLowerCase()}. Please bring your CNIC and driving licence. Rent balance: ${R(rent(b)-got(b))}. ${co}`,'hand')}
 for(const c of S.cars)if(c.svc-c.km<500)a(1,'Service',`${c.m}, ${c.no}`,`Service at ${N(c.svc)} km, now ${N(c.km)}`,'Workshop','your workshop',`Please book ${c.m} (${c.no}) for service. Current reading ${N(c.km)} km. ${co}`,'cars');
 return o.sort((x,y)=>x.d-y.d)}
// ---------- Layout ----------
const NAV=[['RENTAL'],['home','Dashboard','home'],['cal','Calendar','cal'],['book','Bookings','quote'],['hand','Handover & Return','survey'],['agr','Agreements','rep'],['FLEET'],['cars','Cars','car'],['rem','AI Reminders','bell'],['MONEY'],['inc','Income per Car','calc'],['acc','Accounts','led'],['set','Settings','set']];
const DENY={Staff:['inc','acc','set']},can=p=>!(DENY[V.role]||[]).includes(p),own=()=>V.role=='Owner';
const pl=(t,c='')=>`<span class="pl ${c}">${h(t)}</span>`,stc=s=>({Available:'ok','Booked today':'wa','On rent':'bl','In workshop':'bad',Booked:'wa',Out:'bl',Returned:'ok'}[s]||'');
const B=(t,a,v='',c='')=>`<button class="btn ${c}" data-a="${a}" data-v="${h(v)}">${t}</button>`,fl=(l,n,v='',t='text',x='')=>`<label class="f"><span>${l}</span><input name="${n}" type="${t}" value="${h(v)}" ${x}></label>`,sel=(l,n,o,v='',x='')=>`<label class="f"><span>${l}</span><select name="${n}" ${x}>${o.map(k=>Array.isArray(k)?k:[k,k]).map(k=>`<option value="${h(k[0])}" ${k[0]==v?'selected':''}>${h(k[1])}</option>`).join('')}</select></label>`;
const hd=(t,s,r='')=>`<div class="hd"><div><h1>${t}</h1><p>${s}</p></div><div class="sp"></div>${r}</div>`,kpi=(a,b,c,go,id='')=>`<${go&&can(go)?`button data-a="go" data-v="${go}"`:'div'} class="c kpi" ${id&&`id="${id}"`}><small>${a}</small><b>${b}</b><em>${c}</em></${go&&can(go)?'button':'div'}>`;
const csvg=(c,x='')=>`<svg viewBox="0 0 60 30"><path d="M3 21v-6l8-2.500L18 5h20l9 7.500 9 2.500v6z" fill="${HEX[c.col]||'#8b9690'}" stroke="#5e6f66" stroke-width="1.200"/><path d="M20 7h7v5.500H15.500zM29 7h8l6 5.500H29z" fill="#bcd6e6"/><circle cx="15" cy="21.500" r="5" fill="#1b231f"/><circle cx="45" cy="21.500" r="5" fill="#1b231f"/><circle cx="15" cy="21.500" r="2" fill="#cfd8d3"/><circle cx="45" cy="21.500" r="2" fill="#cfd8d3"/>${x}</svg>`,pic=c=>`<span class="carp">${csvg(c)}</span>`;
const fsvg=(c,k)=>`<svg viewBox="0 0 60 60"><path d="M17 26l5-10h16l5 10z" fill="#bcd6e6" stroke="#5e6f66"/><rect x="11" y="26" width="38" height="17" rx="5" fill="${HEX[c.col]||'#8b9690'}" stroke="#5e6f66"/><rect x="14" y="42" width="7" height="6" rx="2" fill="#1b231f"/><rect x="39" y="42" width="7" height="6" rx="2" fill="#1b231f"/><rect x="14" y="30" width="8" height="4" rx="2" fill="${k?'#d64545':'#ffe9a8'}"/><rect x="38" y="30" width="8" height="4" rx="2" fill="${k?'#d64545':'#ffe9a8'}"/><rect x="24" y="35" width="12" height="4" rx="1" fill="#fff" stroke="#889"/></svg>`;
const view=(c,i)=>i<2?fsvg(c,i):`<svg viewBox="0 0 60 60"><g transform="translate(${i==3?60:0} 15)${i==3?' scale(-1 1)':''}">${csvg(c).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g></svg>`;
const who=(c,t,s)=>`<div class="who">${c?pic(c):`<span class="av">${h(ini(t))}</span>`}<div><div class="b el">${h(t)}</div><div class="m sm">${s}</div></div></div>`;
const li=(l,r,act='',id='')=>`<div class="li" ${id&&`id="${id}"`}><div class="r2">${l}<div>${r}</div></div>${act&&`<div class="act">${act}</div>`}</div>`,box=(t,b,id='',x='')=>`<div class="c" id="${id}"><h2>${t}<span class="sp"></span>${x}</h2>${b||'<p class="m">Nothing here yet.</p>'}</div>`;
function shell(b){const n=reminders().length,vis=NAV.filter(x=>x.length>1?can(x[0]):x[0]!='MONEY'||own());
 return `<div class="app"><aside class="side ${V.menu?'op':''}"><div class="brand"><span class="mark">${ic('car')}</span><div><b>EV Rental</b><small>${h(S.set.co)}</small></div></div>${vis.map(x=>x.length<2?`<div class="grp">${x[0]}</div>`:`<button class="nav ${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}${x[0]=='rem'&&n?`<i>${n}</i>`:''}</button>`).join('')}<div style="margin-top:auto;padding:18px 12px 0;font-size:12px;color:#8fb09e">By EV Mandi, evmandi.com<br>Demo with sample data</div></aside>
 <main class="main"><div class="top"><button class="btn mob" data-a="menu" aria-label="Menu">${ic('menu')}</button><b class="el">${h(S.set.co)}</b><div class="sp"></div><select class="role" data-c="role" aria-label="View as">${['Owner','Staff'].map(r=>`<option ${V.role==r?'selected':''}>${r}</option>`).join('')}</select></div>${b}</main>
 <nav class="bot">${[['home','Home','home'],['cal','Calendar','cal'],['hand','Handover','survey'],['rem','Reminders','bell']].map(x=>`<button class="${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}</button>`).join('')}<button data-a="menu">${ic('menu')}More</button></nav></div>`}
