// ---------- State ----------
const KEY='ev-crm-demo';let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!S||S.v!=1)S=seed();
let V={p:'home',role:'Owner',tab:'',lead:0,ord:0,chat:102,menu:0,src:'',own:''},M=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// ---------- Helpers ----------
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=n=>Math.round(n).toLocaleString('en-US'),R=n=>'Rs '+N(n),LK=n=>n>=1e7?'Rs '+(n/1e7).toFixed(2)+' crore':n>=1e5?'Rs '+(n/1e5).toFixed(1)+' lakh':R(n);
const dt=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'}),dl=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),ds=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const rel=t=>{const n=Math.round((new Date(new Date(t).toDateString())-T0)/DAY);return n==0?'Today':n==1?'Tomorrow':n==-1?'Yesterday':n<0?-n+' days ago':'In '+n+' days'};
const ini=n=>n.split(/\s+/).filter(w=>/^[a-z0-9]/i.test(w)).map(w=>w[0]).slice(0,2).join('').toUpperCase();
const lead=i=>S.leads.find(l=>l.id==i)||{},quote=i=>S.quotes.find(q=>q.id==i),ord=i=>S.orders.find(o=>o.id==i),sum=(a,f)=>a.reduce((x,y)=>x+f(y),0),top1=a=>Math.max(0,...a.map(x=>x.id))+1;
const open=l=>!['Won','Lost'].includes(l.stage),own=()=>V.role=='Owner',log=(l,t)=>l.hist.push({d:Date.now(),t}),bk=l=>l.model+(l.qty>1?' x '+l.qty:'');
// ---------- Price and installment ----------
// A quotation keeps the prices of the day it was made (fx)
const snap=m=>({p:S.models[m].p,reg:S.set.reg,adv:S.set.adv,mark:S.set.mark});
function price(m,qty=1,inst=0,disc=0,s=snap(m)){const list=s.p*qty,off=Math.round(list*disc/100),reg=s.reg*qty,net=list-off+reg,adv=inst?Math.round(net*s.adv/100/500)*500:0,mark=inst?Math.round((net-adv)*s.mark/100*inst):0,mon=inst?Math.round((net-adv+mark)/inst):0;return{list,off,reg,net,adv,mark,mon,total:net+mark}}
const qp=q=>price(q.model,q.qty,q.inst,q.disc,q.fx??=snap(q.model)),val=l=>{const q=S.quotes.filter(q=>q.lead==l.id),a=q.find(x=>x.status=='Accepted')||q.at(-1);return a?qp(a).total:price(l.model,l.qty||1).net};
function score(l){let s=30,w=[];const a=(n,t)=>{s+=n;w.push([n,t])};if(l.src=='Referral')a(20,'Came by referral');if(l.src=='Walk-in')a(16,'Visited the showroom');if(l.qty>1)a(16,'Wants more than one bike');if(l.ride?.st=='Done')a(18,'Test ride done');if(l.ride?.st=='Booked')a(12,'Test ride booked');if(S.quotes.some(q=>q.lead==l.id&&q.status=='Viewed'))a(14,'Opened the quotation');if(l.stage=='Negotiation')a(10,'Negotiating now');if(l.next&&l.next<T0)a(-10,'Follow-up is late');return{s:Math.max(5,Math.min(98,s)),w}}
const heat=l=>{const s=score(l).s;return s>=70?['bad','Hot']:s>=45?['wa','Warm']:['','Cold']};
const pl=(t,c='')=>`<span class="pl ${c}">${h(t)}</span>`,stc=s=>({New:'bl',Won:'ok',Lost:'bad',Accepted:'ok',Viewed:'wa',Sent:'bl',Negotiation:'wa',Quotation:'wa','Test ride':'bl',Booked:'bl',Done:'ok'}[s]||'');
// Cash orders: advance, delivery and final payment. Installment orders: advance, then one payment a month
function pays(o){if(S.pays[o.id])return S.pays[o.id];const q=quote(o.quote),p=qp(q),r=[],ad=(n,x,d,s)=>r.push({n,amt:x,due:d,paid:s?d:0}),mo=k=>{const d=new Date(o.start);d.setMonth(d.getMonth()+k);return d.getTime()};
 if(q.inst){ad('Advance',p.adv,o.start,o.step>0);for(let i=1;i<=q.inst;i++)ad(`Installment ${i} of ${q.inst}`,i==q.inst?p.total-p.adv-p.mon*(q.inst-1):p.mon,mo(i),0)}
 else{const a=Math.round(p.total*.3),b=Math.round(p.total*.5);ad('Advance',a,o.start,o.step>0);ad('On delivery',b,o.start+7*DAY,o.step>4);ad('Final payment',p.total-a-b,o.start+16*DAY,0)}
 return S.pays[o.id]=r}
const allp=()=>S.orders.flatMap(o=>pays(o).map((x,i)=>({...x,o,i})));
function ledger(){const r=[];S.orders.forEach(o=>{const n=lead(o.lead).name;r.push([o.start,'Bike sale, '+n,'Accounts receivable','Bike sales',qp(quote(o.quote)).total]);pays(o).filter(x=>x.paid).forEach(x=>r.push([x.paid,x.n+', '+n,'Bank and cash','Accounts receivable',x.amt]))});return r.sort((a,b)=>b[0]-a[0])}
// ---------- Navigation ----------
const NAV=[['SALES'],['home','Dashboard','home'],['leads','Leads','leads'],['pipe','Pipeline','pipe'],['tasks','Follow-ups','cal'],['chat','WhatsApp Inbox','chat'],['CLOSE'],['rides','Test Rides','bike'],['quotes','Quotations','quote'],['orders','Orders','truck'],['MONEY'],['pay','Payments','pay'],['led','Double Entry','led'],['MANAGE'],['rep','Reports','rep'],['price','Models & Prices','box'],['team','Team & Targets','team'],['auto','AI Workflow','auto'],['set','Settings','set']];
const DENY={Sales:['led','price','team','set','rep','auto']},can=p=>!(DENY[V.role]||[]).includes(p),vis=l=>V.role!='Sales'||l.owner==SALES[0],LS=()=>S.leads.filter(vis);
const due=()=>LS().filter(l=>open(l)&&l.next&&l.next<T0+DAY).sort((a,b)=>a.next-b.next);
const badge={leads:()=>LS().filter(l=>l.stage=='New').length,tasks:()=>due().length,rides:()=>LS().filter(l=>l.ride?.st=='Booked'&&l.ride.d<T0+DAY).length};
function shell(b){const nv=NAV.filter((x,i)=>x.length>1?can(x[0]):NAV.slice(i+1).slice(0,NAV.slice(i+1).findIndex(y=>y.length<2)>>>0).some(y=>can(y[0]))).map(x=>x.length<2?`<div class="grp">${x[0]}</div>`:`<button class="nav ${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}${badge[x[0]]&&badge[x[0]]()?`<i>${badge[x[0]]()}</i>`:''}</button>`).join('');
 return `<div class="app"><aside class="side ${V.menu?'op':''}"><div class="brand"><span class="mark">${ic('bike')}</span><div><b>EV Sales CRM</b><small>${h(S.set.co)}</small></div></div>${nv}<div style="margin-top:auto;padding:18px 12px 0;font-size:12px;color:#6c8778">By EV Mandi, evmandi.com<br>Demo with sample data</div></aside>
 <main class="main"><div class="top"><button class="btn mob" data-a="menu" aria-label="Menu">${ic('menu')}</button><div class="srch">${ic('find')}<input id="gs" placeholder="Search customer or phone" aria-label="Search" autocomplete="off"><div id="gd"></div></div><div class="sp hm"></div><select class="role" data-c="role" aria-label="View as">${['Owner','Sales'].map(r=>`<option ${V.role==r?'selected':''}>${r}</option>`).join('')}</select>${can('leads')?`<button class="btn p" data-a="add">${ic('plus')}<span>New lead</span></button>`:''}</div>${b}</main>
 <nav class="bot">${[['home','Home','home'],['leads','Leads','leads'],['pipe','Pipeline','pipe'],['chat','Inbox','chat']].map(x=>can(x[0])?x:['home','Home','home']).filter((x,i,a)=>a.findIndex(y=>y[0]==x[0])==i).map(x=>`<button class="${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}</button>`).join('')}<button data-a="menu">${ic('menu')}More</button></nav></div>`}
const hd=(t,s,r='')=>`<div class="hd"><div><h1>${t}</h1><p>${s}</p></div><div class="sp"></div>${r}</div>`;
const who=(l,s)=>`<div class="who"><span class="av">${h(ini(l.name||'?'))}</span><div><div class="b el">${h(l.name)}</div><div class="m sm el">${s??h(l.city)+', '+bk(l)}</div></div></div>`;
const kpi=(a,b,c,go)=>go?`<button class="c kpi" data-a="go" data-v="${go}"><small>${a}</small><b>${b}</b><em>${c}</em></button>`:`<div class="c kpi"><small>${a}</small><b>${b}</b><em>${c}</em></div>`;
const bars=(r,f=N)=>{const m=Math.max(1,...r.map(x=>x[1]));return r.map(x=>`<div class="bar" title="${h(x[0])}: ${f(x[1])}"><span class="el">${h(x[0])}</span><u><i style="width:${x[1]/m*100}%"></i></u><b>${f(x[1])}</b></div>`).join('')};
const fl=(l,n,v='',t='text',x='')=>`<label class="f"><span>${l}</span><input name="${n}" type="${t}" value="${h(v)}" ${x}></label>`;
const se=(l,n,o,v,x='')=>`<label class="f"><span>${l}</span><select name="${n}" ${x}>${o.map(a=>`<option ${a==v?'selected':''}>${h(a)}</option>`).join('')}</select></label>`;
const B=(t,a,v='',c='')=>`<button class="btn ${c}" data-a="${a}" data-v="${v}">${t}</button>`;
// ---------- AI (rule based in this demo) ----------
function insights(){const r=[],L=LS();
 if(S.auto.follow)due().filter(l=>l.next<T0).slice(0,2).forEach(l=>r.push([`Call ${l.name} now`,`Follow-up is late, ${LK(val(l))} at risk`,'msg',l.id,'Message']));
 if(S.auto.quote){const h1=L.filter(l=>open(l)&&S.quotes.some(q=>q.lead==l.id&&q.status=='Viewed')).sort((a,b)=>score(b).s-score(a).s)[0];if(h1)r.push([`Close ${h1.name} today`,`AI score ${score(h1).s}, opened the quotation`,'lead',h1.id,'Open'])}
 if(S.auto.ride)L.filter(l=>l.ride?.st=='Booked'&&l.ride.d<T0+DAY).slice(0,1).forEach(l=>r.push([`Test ride: ${l.name}`,`${l.model}, today ${l.ride.time}`,'lead',l.id,'Open']));
 if(S.auto.pay){const o=allp().filter(x=>!x.paid&&vis(lead(x.o.lead))&&x.due<T0+3*DAY).sort((a,b)=>a.due-b.due)[0];if(o)r.push([`Collect ${R(o.amt)}`,`${lead(o.o.lead).name}, ${o.n}, due ${rel(o.due).toLowerCase()}`,'go','pay','Open'])}
 return r}
const hasQ=l=>S.quotes.some(q=>q.lead==l.id);
const MSG={'English':l=>`Hello ${l.name}, this is about the ${l.model} electric bike. ${hasQ(l)?'Did you get a chance to see the quotation? Happy to answer any question.':'Would you like a free test ride? Which day suits you?'} Thank you, ${S.set.co}`,
'Roman Urdu':l=>`Assalam o alaikum ${l.name}! Aap ne ${l.model} electric bike ke baare mein poocha tha. ${hasQ(l)?'Kya aap ne quotation dekh li? Koi sawal ho to bata dein.':'Free test ride ke liye kaunsa din theek rahega?'} Shukriya, ${S.set.co}`,
'Urdu':l=>`السلام علیکم ${l.name}! آپ نے ${l.model} الیکٹرک بائیک کے بارے میں پوچھا تھا۔ ${hasQ(l)?'کیا آپ نے کوٹیشن دیکھ لی؟ کوئی سوال ہو تو بتا دیں۔':'مفت ٹیسٹ رائیڈ کے لیے کون سا دن مناسب رہے گا؟'} شکریہ، ${S.set.co}`};
function bot(t){t=t.toLowerCase();const ur=/[\u0600-\u06ff]/.test(t),en=/\b(price|what|how|need|please|hello|is|the|can|do)\b/.test(t)&&!/(kitn|chahiye|hai|mein|kya|sakt|milega)/.test(t),x=(a,b,c)=>ur?c:en?a:b,K=Object.keys(S.models),n=K.find(k=>t.includes(k.toLowerCase())||t.includes(k.split(' ')[0].toLowerCase()))||(/scoot|سکوٹر|اسکوٹر/.test(t)?K.find(k=>S.models[k].k=='Scooter'):/deliver|cargo|ڈیلیوری/.test(t)?K.find(k=>S.models[k].k=='Delivery bike'):0)||K[0],m=S.models[n],p=price(n,1,12);
 if(/install|qist|kist|قسط/.test(t))return x(`Yes. For the ${n}, pay ${R(p.adv)} in advance, then ${R(p.mon)} a month for 12 months. Shall I save your name and city?`,`Ji. ${n} ke liye ${R(p.adv)} advance, phir 12 mahine tak ${R(p.mon)} mahana. Aap ka naam aur sheher kya hai?`,`جی۔ ${n} کے لیے ${R(p.adv)} ایڈوانس، پھر 12 ماہ تک ${R(p.mon)} ماہانہ۔ آپ کا نام اور شہر کیا ہے؟`);
 if(/warrant|guarant|وارنٹی/.test(t))return x(`The battery warranty is ${S.set.war}. It is written on your invoice.`,`Battery ki warranty ${S.set.war} hai. Yeh invoice par likhi hoti hai.`,`بیٹری کی وارنٹی ${S.set.war} ہے۔ یہ انوائس پر لکھی ہوتی ہے۔`);
 if(/range|charge|km|kilo|چارج|کلومیٹر/.test(t))return x(`The ${n} runs about ${m.r} km on one charge, with a top speed of ${m.s} km/h.`,`${n} ek charge mein taqreeban ${m.r} km chalti hai, top speed ${m.s} km/h hai.`,`${n} ایک چارج میں تقریباً ${m.r} کلومیٹر چلتی ہے، رفتار ${m.s} کلومیٹر فی گھنٹہ تک ہے۔`);
 if(/test|ride|visit|رائیڈ/.test(t))return x('The test ride is free. Which day and time suits you?','Test ride free hai. Kaunsa din aur time theek rahega?','ٹیسٹ رائیڈ مفت ہے۔ کون سا دن اور وقت مناسب رہے گا؟');
 if(/price|rate|kitn|qeemat|how much|قیمت|کتن/.test(t))return x(`The ${n} is ${R(m.p)}, and it runs ${m.r} km on one charge. Cash or installment?`,`${n} ki price ${R(m.p)} hai, ek charge mein ${m.r} km chalti hai. Cash chahiye ya installment?`,`${n} کی قیمت ${R(m.p)} ہے، ایک چارج میں ${m.r} کلومیٹر۔ نقد چاہیے یا قسطوں پر؟`);
 return x('Thank you! Tell me which bike you like and your city. A salesperson will also call you.','Shukriya! Apni pasand ki bike aur sheher bata dein. Hamara salesperson bhi aap ko call karega.','شکریہ! اپنی پسند کی بائیک اور شہر بتا دیں۔ ہمارا نمائندہ بھی آپ کو کال کرے گا۔')}
