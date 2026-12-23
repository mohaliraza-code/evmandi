// ---------- State ----------
const KEY='solar-crm-demo';let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||S.v!=3)S=seed();
let V={p:'home',role:'Owner',tab:'',lead:0,proj:0,chat:102,menu:0,q:'',src:'',own:''},M=null,C={units:1100,type:'On-grid',bat:5,self:60,load:10,kw:0,lead:0};
let mem=0;const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){if(!mem++)toast('Browser storage is full. Changes stay until you close this page.')}};
// ---------- Helpers ----------
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=n=>Math.round(n).toLocaleString('en-US'),R=n=>'Rs '+N(n),LK=n=>n>=1e7?'Rs '+(n/1e7).toFixed(2)+' crore':n>=1e5?'Rs '+(n/1e5).toFixed(1)+' lakh':R(n);
const dt=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'}),dl=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),ds=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const rel=t=>{const n=Math.round((new Date(new Date(t).toDateString())-T0)/DAY);return n==0?'Today':n==1?'Tomorrow':n==-1?'Yesterday':n<0?-n+' days ago':'In '+n+' days'};
const ini=n=>n.split(/\s+/).filter(w=>/^[a-z0-9]/i.test(w)).map(w=>w[0]).slice(0,2).join('').toUpperCase();
const lead=i=>S.leads.find(l=>l.id==i)||{},quote=i=>S.quotes.find(q=>q.id==i),proj=i=>S.projects.find(p=>p.id==i),sum=(a,f)=>a.reduce((x,y)=>x+f(y),0);
const open=l=>!['Won','Lost'].includes(l.stage),own=()=>V.role=='Owner',log=(l,t)=>l.hist.push({d:Date.now(),t});
const wdays=(a,b)=>{let n=0;for(let t=a+DAY;t<=b;t+=DAY){const g=new Date(t).getDay();if(g&&g!=6)n++}return n};
// ---------- Pricing and sizing ----------
const SZ=[3,5,6,8,10,12,15,20,25,30,40,50,60,80,100,150,200];
const size=u=>SZ.find(k=>k>=u/S.set.yield-.35)||Math.ceil(u/S.set.yield);
const panels=kw=>Math.ceil(kw*1000/S.set.panelW);
function items(kw,type,bat=0){const p=S.prices,n=panels(kw),hy=type!='On-grid';return[
 [`Tier-1 N-type panels, ${S.set.panelW} W`,n,'pcs',n*S.set.panelW*p.panel],
 [(hy?'Hybrid':'On-grid')+` inverter, ${kw} kW`,1,'set',kw*(hy?p.hybrid:p.ongrid)+(hy?p.hybridB:p.ongridB)],
 ...(bat?[[`Lithium battery, ${bat} kWh`,1,'set',bat*p.battery]]:[]),
 ['Elevated galvanised structure',n,'panels',n*p.structure],['DC/AC cables, breakers and earthing',1,'job',kw*p.cables],['Installation and transport',1,'job',kw*p.install],
 ...(type!='Off-grid'?[['Net billing file and NEPRA fee (Rs 1,000 per kW)',1,'job',p.fileFee+kw*1000]]:[])]}
function price(kw,type,bat,margin=18,disc=0){const it=items(kw,type,bat),cost=sum(it,x=>x[3]),list=Math.round(cost*(1+margin/100)/1000)*1000,off=Math.round(list*disc/100);return{it,cost,list,off,total:list-off,profit:list-off-cost}}
const qp=q=>price(lead(q.lead).kw,q.type,q.bat,q.margin,q.disc);
function econ(kw,total,self=60,type='On-grid'){const gen=kw*S.set.yield,exp=type=='Off-grid'?0:1-self/100,use=gen*self/100,m=use*S.set.tariff+gen*exp*S.set.buyback;return{gen,use,exp:gen*exp,m,y:m*12,pay:total/(m*12)}}
const val=l=>{const q=S.quotes.filter(q=>q.lead==l.id),a=q.find(x=>x.status=='Accepted')||q[0];return a?qp(a).total:price(l.kw,'On-grid',0).total};
function score(l){let s=30,w=[];const a=(n,t)=>{s+=n;w.push([n,t])};if(l.src=='Referral')a(22,'Came by referral');if(l.src=='Walk-in')a(15,'Visited the office');if(l.kw>=20)a(14,'Large system');if(l.units>=1000)a(10,'High monthly units');if(l.survey?.status=='Done')a(14,'Site survey done');if(S.quotes.some(q=>q.lead==l.id&&q.status=='Viewed'))a(12,'Opened the quotation');if(l.next&&l.next<T0)a(-10,'Follow-up is late');if(['Negotiation'].includes(l.stage))a(12,'Negotiating now');return{s:Math.max(5,Math.min(98,s)),w}}
const heat=l=>{const s=score(l).s;return s>=70?['bad','Hot']:s>=50?['wa','Warm']:['','Cold']};
const pl=(t,c='')=>`<span class="pl ${c}">${h(t)}</span>`;
const stc=s=>({New:'bl',Won:'ok',Lost:'bad',Accepted:'ok',Viewed:'wa',Sent:'bl',Negotiation:'wa',Quotation:'wa',Open:'bad','In progress':'wa',Resolved:'ok',Done:'ok',Scheduled:'bl'}[s]||'');
function pays(p){if(S.pays[p.id])return S.pays[p.id];const q=quote(p.quote),t=qp(q).total,r=[];const ad=(n,x,d,s)=>r.push({n,amt:x,due:d,paid:s?d:0});
 if(q.inst){const a=Math.round(t*.4),m=Math.round((t-a)/q.inst);ad('Advance',a,p.start,p.step>0);for(let i=1;i<=q.inst;i++)ad('Installment '+i+' of '+q.inst,i==q.inst?t-a-m*(q.inst-1):m,p.start+i*30*DAY,0)}
 else{const a=Math.round(t*.5),b=Math.round(t*.4);ad('Advance 50%',a,p.start,p.step>0);ad('On delivery 40%',b,p.start+10*DAY,p.step>2);ad('On handover 10%',t-a-b,p.start+38*DAY,p.step>7)}
 return S.pays[p.id]=r}
const allp=()=>S.projects.flatMap(p=>pays(p).map((x,i)=>({...x,p,i})));
const nbl=p=>{if(p.nb<0||p.nb>=NB.length)return null;const u=wdays(p.since,T0),m=NB[p.nb][1];return{u,m,late:u>m}};
// ---------- Navigation ----------
const NAV=[['SALES'],['home','Dashboard','home'],['leads','Leads','leads'],['pipe','Pipeline','pipe'],['tasks','Follow-ups','cal'],['chat','WhatsApp Inbox','chat'],['PREPARE'],['survey','Site Surveys','survey'],['calc','Load Calculator','calc'],['quotes','Quotations','quote'],['DELIVER'],['proj','Projects','proj'],['nb','Net Billing','nb'],['care','Service & AMC','care'],['MONEY'],['pay','Payments','pay'],['led','Double Entry','led'],['MANAGE'],['rep','Reports','rep'],['price','Price List','box'],['team','Team & Targets','team'],['auto','AI Workflow','auto'],['set','Settings','set'],['port','Customer App','port']];
const DENY={Sales:['led','price','team','set','rep','auto'],Surveyor:['leads','pipe','quotes','chat','led','price','team','set','rep','auto','pay','nb','calc','port','tasks']};
const can=p=>!(DENY[V.role]||[]).includes(p),vis=l=>V.role!='Sales'||l.owner==SALES[0],LS=()=>S.leads.filter(vis);
const due=()=>LS().filter(l=>open(l)&&l.next&&l.next<T0+DAY).sort((a,b)=>a.next-b.next);
const badge={leads:()=>LS().filter(l=>l.stage=='New').length,tasks:()=>due().length,nb:()=>S.projects.filter(p=>nbl(p)?.late).length,care:()=>S.tickets.filter(t=>t.st!='Resolved').length};
function shell(b){const nv=NAV.filter((x,i)=>x.length>1?can(x[0]):NAV.slice(i+1).slice(0,NAV.slice(i+1).findIndex(y=>y.length<2)>>>0).some(y=>can(y[0]))).map(x=>x.length<2?`<div class="grp">${x[0]}</div>`:`<button class="nav ${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}${badge[x[0]]&&badge[x[0]]()?`<i>${badge[x[0]]()}</i>`:''}</button>`).join('');
 return `<div class="app"><aside class="side ${V.menu?'op':''}"><div class="brand"><span class="mark">${ic('sun')}</span><div><b>Solar CRM</b><small>${h(S.set.co)}</small></div></div>${nv}<div style="margin-top:auto;padding:18px 12px 0;font-size:12px;color:#6c8778">By EV Mandi, evmandi.com<br>Demo with sample data</div></aside>
 <main class="main"><div class="top"><button class="btn mob" data-a="menu" aria-label="Menu">${ic('menu')}</button><div class="srch">${ic('find')}<input id="gs" placeholder="Search customer or phone" aria-label="Search" autocomplete="off"><div id="gd"></div></div><div class="sp hm"></div><select class="role" data-c="role" aria-label="View as">${['Owner','Sales','Surveyor'].map(r=>`<option ${V.role==r?'selected':''}>${r}</option>`).join('')}</select>${can('leads')?`<button class="btn p" data-a="add">${ic('plus')}<span>New lead</span></button>`:''}</div>${b}</main>
 <nav class="bot">${[['home','Home','home'],['leads','Leads','leads'],['pipe','Pipeline','pipe'],['chat','Inbox','chat']].map(x=>can(x[0])?x:['survey','Surveys','survey']).filter((x,i,a)=>a.findIndex(y=>y[0]==x[0])==i).map(x=>`<button class="${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}</button>`).join('')}<button data-a="menu">${ic('menu')}More</button></nav></div>`}
const hd=(t,s,r='')=>`<div class="hd"><div><h1>${t}</h1><p>${s}</p></div><div class="sp"></div>${r}</div>`;
const who=(l,s)=>`<div class="who"><span class="av">${h(ini(l.name||'?'))}</span><div><div class="b el">${h(l.name)}</div><div class="m sm el">${s??h(l.city)+', '+l.kw+' kW'}</div></div></div>`;
const kpi=(a,b,c,go)=>go?`<button class="c kpi" data-a="go" data-v="${go}"><small>${a}</small><b>${b}</b><em>${c}</em></button>`:`<div class="c kpi"><small>${a}</small><b>${b}</b><em>${c}</em></div>`;
const bars=(r,f=N)=>{const m=Math.max(1,...r.map(x=>x[1]));return r.map(x=>`<div class="bar" title="${h(x[0])}: ${f(x[1])}"><span class="el">${h(x[0])}</span><u><i style="width:${x[1]/m*100}%"></i></u><b>${f(x[1])}</b></div>`).join('')};
const fl=(l,n,v='',t='text',x='')=>`<label class="f"><span>${l}</span><input name="${n}" type="${t}" value="${h(v)}" ${x}></label>`;
const se=(l,n,o,v,x='')=>`<label class="f"><span>${l}</span><select name="${n}" ${x}>${o.map(a=>`<option ${a==v?'selected':''}>${h(a)}</option>`).join('')}</select></label>`;
const B=(t,a,v='',c='')=>`<button class="btn ${c}" data-a="${a}" data-v="${v}">${t}</button>`;
// ---------- AI (rule based in this demo) ----------
function insights(){const r=[],L=LS();
 due().filter(l=>l.next<T0).slice(0,2).forEach(l=>r.push([`Follow up with ${l.name}`,`${LK(val(l))} at risk, last promised ${rel(l.next).toLowerCase()}`,'msg',l.id,'Write message']));
 const h1=L.filter(open).sort((a,b)=>score(b).s-score(a).s)[0];if(h1)r.push([`Close ${h1.name} today`,`Score ${score(h1).s}: ${score(h1).w.filter(x=>x[0]>0).slice(0,2).map(x=>x[1].toLowerCase()).join(', ')}`,'lead',h1.id,'Open']);
 if(can('nb'))S.projects.filter(p=>nbl(p)?.late).forEach(p=>r.push([`Net billing late: ${lead(p.lead).name}`,`${NB[p.nb][0]}: ${nbl(p).u} working days, limit is ${nbl(p).m}`,'go','nb','Open']));
 if(can('pay')){const o=allp().filter(x=>!x.paid&&x.due<T0+3*DAY)[0];if(o)r.push([`Collect ${LK(o.amt)}`,`${lead(o.p.lead).name}, ${o.n}, due ${rel(o.due).toLowerCase()}`,'go','pay','Open'])}
 return r}
const MSG={'Roman Urdu':l=>`Assalam o alaikum ${l.name}! Aap ke ${l.kw} kW solar system ke baare mein baat karni thi. ${S.quotes.some(q=>q.lead==l.id)?'Kya aap ne quotation dekh li? Koi sawal ho to bata dein.':'Hum free site survey karte hain, kis din ka time theek rahega?'} Shukriya, ${S.set.co}`,
'Urdu':l=>`السلام علیکم ${l.name}! آپ کے ${l.kw} کلو واٹ سولر سسٹم کے بارے میں بات کرنی تھی۔ ${S.quotes.some(q=>q.lead==l.id)?'کیا آپ نے کوٹیشن دیکھ لی؟ کوئی سوال ہو تو بتا دیں۔':'ہم مفت سائٹ سروے کرتے ہیں، کس دن کا وقت مناسب رہے گا؟'} شکریہ، ${S.set.co}`,
'English':l=>`Hello ${l.name}, this is about your ${l.kw} kW solar system. ${S.quotes.some(q=>q.lead==l.id)?'Did you get a chance to see the quotation? Happy to answer any question.':'We offer a free site survey. Which day suits you?'} Thank you, ${S.set.co}`};
function bot(t){t=t.toLowerCase();const m=t.match(/(\d{3,5})\s*(unit|یونٹ)?/),ur=/[\u0600-\u06ff]/.test(t),en=/\b(price|what|how|need|warranty of|please|hello|is|the)\b/.test(t)&&!/(kitn|chahiye|hai|mein|kya)/.test(t),x=(a,b,c)=>ur?c:en?a:b;
 const kw=t.match(/(\d{1,3}(?:\.\d)?)\s*(kw|kilo|کلو)/);if(kw&&+kw[1]){const k=+kw[1],a=LK(price(k,'On-grid',0).total),b=LK(price(k,'Hybrid',5).total);return x(`A ${k} kW system is about ${a} on-grid, or ${b} hybrid with a 5 kWh battery, installed. How many units do you use a month?`,`${k} kW system on-grid taqreeban ${a} ka hai, aur 5 kWh battery ke saath hybrid ${b}. Mahana kitne units aate hain?`,`${k} کلو واٹ آن گرڈ تقریباً ${a} کا ہے، اور 5 کلو واٹ آور بیٹری کے ساتھ ہائبرڈ ${b}۔ ماہانہ کتنے یونٹ آتے ہیں؟`)}
 if(m&&+m[1]>=200){const k=size(+m[1]),a=price(k,'On-grid',0).total;return x(`For ${m[1]} units a month, a ${k} kW system fits well. On-grid starts from about ${LK(a)} installed. Shall I book a free site survey?`,`${m[1]} units ke liye ${k} kW ka system theek rahega. On-grid taqreeban ${LK(a)} se shuru hota hai. Free site survey book kar doon?`,`${m[1]} یونٹ کے لیے ${k} کلو واٹ کا سسٹم مناسب ہے۔ آن گرڈ تقریباً ${LK(a)} سے شروع ہوتا ہے۔ مفت سروے بک کر دوں؟`)}
 if(/warranty|waranty|وارنٹی/.test(t))return x('Panels usually carry a 12-year product and 25 to 30-year output warranty. The exact terms are written on your quotation.','Panels par aam tor par 12 saal product aur 25 se 30 saal output warranty hoti hai. Exact terms quotation mein likhi hoti hain.','پینلز پر عموماً 12 سال پروڈکٹ اور 25 سے 30 سال آؤٹ پٹ وارنٹی ہوتی ہے۔ مکمل شرائط کوٹیشن میں لکھی ہوتی ہیں۔');
 if(/batter|backup|hybrid|بیٹری/.test(t))return x('For load shedding we suggest a hybrid system with a lithium battery. 5 kWh runs lights, fans and a fridge for a few hours.','Load shedding ke liye hybrid system aur lithium battery behtar hai. 5 kWh par lights, fans aur fridge kuch ghante chal jate hain.','لوڈ شیڈنگ کے لیے ہائبرڈ سسٹم اور لیتھیم بیٹری بہتر ہے۔ 5 کلو واٹ آور پر لائٹس، پنکھے اور فریج چند گھنٹے چل جاتے ہیں۔');
 if(/install|qist|kist|قسط/.test(t))return x('Yes, installment plans are available. Our salesperson will share the plan with you.','Ji, installment plan available hai. Hamara salesperson aap ko poora plan bhej dega.','جی، قسطوں کا پلان دستیاب ہے۔ ہمارا نمائندہ آپ کو مکمل پلان بھیج دے گا۔');
 if(/net|meter|billing|میٹر/.test(t))return x(`New customers now get net billing: exported units are credited at the national average energy purchase price. We prepare the full file for you.`,'Ab naye customers ke liye net billing hai: extra units national average energy price par credit hote hain. Poori file hum tayyar karte hain.','اب نئے صارفین کے لیے نیٹ بلنگ ہے۔ اضافی یونٹ قومی اوسط قیمت پر کریڈٹ ہوتے ہیں۔ پوری فائل ہم تیار کرتے ہیں۔');
 return x('Thank you! Please share your city and monthly units, and I will suggest the right system.','Shukriya! Apna sheher aur mahana units bata dein, main sahi system bata deta hun.','شکریہ! اپنا شہر اور ماہانہ یونٹ بتا دیں، میں مناسب سسٹم بتا دوں گا۔')}
