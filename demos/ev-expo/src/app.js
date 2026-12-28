// ---------- State ----------
const KEY='ev-expo-demo';let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!S||S.v!=1)S=seed();
let V={p:'home',role:'Exhibitor',menu:0,q:'',heat:'',scan:null},M=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// ---------- Helpers ----------
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=n=>Math.round(n).toLocaleString('en-US'),R=n=>(n<0?'-':'')+'Rs '+N(Math.abs(n)),L=n=>{const a=Math.abs(n),s=n<0?'-':'';return a>=1e7?`${s}Rs ${+(a/1e7).toFixed(2)} crore`:a>=1e5?`${s}Rs ${+(a/1e5).toFixed(1)} lakh`:R(n)};
const dt=n=>new Date(day(n)).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}),inD=n=>n<0?-n+(n==-1?' day late':' days late'):n==0?'Today':n==1?'Tomorrow':'In '+n+' days';
// Day numbers are counted from today when the demo was opened
const ini=n=>n.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase(),sum=(a,f)=>a.reduce((x,y)=>x+f(y),0),plu=(n,w)=>n+' '+w+(n==1?'':'s');
const ld=i=>S.lead.find(l=>l.id==i),stl=n=>S.stalls.find(s=>s.no==n),reg=i=>S.regs.find(r=>r.id==i),RANK={hot:0,warm:1,cold:2};
const worth=l=>l.q*l.ask,won=()=>S.lead.filter(l=>l.st=='Won'),sales=()=>sum(won(),l=>l.sold.q*l.sold.price),cost=()=>sum(S.cost,c=>c[2]);
// Return on the exhibition: profit on the sales it brought, minus what the stall cost
const roi=()=>{const s=sales(),g=s*S.set.margin/100,c=cost();return{s,g,c,net:g-c,pct:c?Math.round((g-c)/c*100):0}};
// ---------- Double Entry: every entry is made from the records above. [day, what, debit account, credit account, amount] ----------
function journal(){const J=[],a=(...x)=>x[4]>0&&J.push(x);
 if(V.role=='Exhibitor'){a(-60,'Owner capital','Bank and cash','Owner capital',15000000);a(-60,'Bikes in stock','Stock','Owner capital',30000000);for(const c of S.cost)a(c[0],c[1],'Exhibition cost','Bank and cash',c[2]);
  for(const l of won()){const v=l.sold.q*l.sold.price;a(l.sold.d,'Sale to '+(l.co||l.name),'Customers','Sales',v);a(l.sold.d,'Cost of sale, '+(l.co||l.name),'Cost of sales','Stock',v*(1-S.set.margin/100))}}
 else{for(const s of S.stalls)if(s.co){a(s.d,`Stall ${s.no}, ${s.co}`,'Exhibitors','Stall income',s.price);a(s.d,`Payment for stall ${s.no}`,'Bank and cash','Exhibitors',s.paid)}
  for(const r of S.regs)a(r.d,'Ticket EX-'+r.id,'Bank and cash','Ticket income',r.fee);for(const c of S.ocost)a(c[0],c[1],'Event expenses','Bank and cash',c[2])}
 return J.sort((x,y)=>y[0]-x[0])}
function trial(){const T={};for(const j of journal()){T[j[2]]=(T[j[2]]||0)+j[4];T[j[3]]=(T[j[3]]||0)-j[4]}return T}
// ---------- AI Workflow Reminders: rules on the call date and the interest of each lead ----------
const calls=()=>S.lead.filter(l=>l.next!=null&&l.st!='Won').sort((a,b)=>(a.next>0)-(b.next>0)||RANK[a.heat]-RANK[b.heat]||a.next-b.next||worth(b)-worth(a));
const callMsg=l=>`Assalam o Alaikum ${l.name}, thank you for visiting our stall at ${S.set.expo}. You asked about ${l.q} x ${l.p}. When can we call you to discuss price and delivery? ${S.set.co}`;
// ---------- Layout ----------
const NAVS={Exhibitor:[['AT THE EXPO'],['home','Dashboard','home'],['vis','Visitors','leads'],['call','AI Follow-ups','bell'],['RESULT'],['roi','Exhibition ROI','roi'],['acc','Accounts','pay'],['set','Settings','set']],
 Organiser:[['EVENT'],['home','Dashboard','home'],['reg','Registration','ticket'],['stl','Stall Booking','stall'],['gate','Gate Check-in','scan'],['MONEY'],['acc','Accounts','pay'],['set','Settings','set']]};
const BOT={Exhibitor:[['home','Home','home'],['vis','Visitors','leads'],['call','Calls','bell'],['roi','ROI','roi']],Organiser:[['home','Home','home'],['reg','Tickets','ticket'],['stl','Stalls','stall'],['gate','Gate','scan']]};
const can=p=>NAVS[V.role].some(x=>x[0]==p&&x.length>1),comp=()=>V.role=='Exhibitor'?S.set.co:S.set.org;
const HC={hot:'bad',warm:'wa',cold:'bl'},hp=k=>pl(HEAT[k],HC[k]);
const pl=(t,c='')=>`<span class="pl ${c}">${h(t)}</span>`;
const B=(t,a,v='',c='')=>`<button class="btn ${c}" data-a="${a}" data-v="${h(v)}">${t}</button>`,fl=(l,n,v='',t='text',x='')=>`<label class="f"><span>${l}</span><input name="${n}" type="${t}" value="${h(v)}" ${x}></label>`,sel=(l,n,o,v='',x='')=>`<label class="f"><span>${l}</span><select name="${n}" ${x}>${o.map(k=>Array.isArray(k)?k:[k,k]).map(k=>`<option value="${h(k[0])}" ${k[0]==v?'selected':''}>${h(k[1])}</option>`).join('')}</select></label>`;
const hd=(t,s,r='')=>`<div class="hd"><div><h1>${t}</h1><p>${s}</p></div><div class="sp"></div>${r}</div>`,kpi=(a,b,c,go,id='')=>`<${go&&can(go)?`button data-a="go" data-v="${go}"`:'div'} class="c kpi" ${id&&`id="${id}"`}><small>${a}</small><b>${b}</b><em>${c}</em></${go&&can(go)?'button':'div'}>`;
const who=(t,s)=>`<div class="who"><span class="av">${h(ini(t))}</span><div><div class="b el">${h(t)}</div><div class="m sm">${s}</div></div></div>`;
const li=(l,r,act='',id='')=>`<div class="li" ${id&&`id="${id}"`}><div class="r2">${l}<div>${r}</div></div>${act&&`<div class="act">${act}</div>`}</div>`,box=(t,b,id='',x='')=>`<div class="c" id="${id}"><h2>${t}<span class="sp"></span>${x}</h2>${b||'<p class="m">Nothing here yet.</p>'}</div>`;
const qrs=t=>{const q=qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x} ${y}h1v1h-1z`;return `<svg class="qr" viewBox="-2 -2 ${n+4} ${n+4}" role="img" aria-label="QR ticket ${h(t)}" shape-rendering="crispEdges"><path d="${d}"/></svg>`};
function shell(b){const n=calls().filter(l=>l.next<=0).length;
 return `<div class="app"><aside class="side ${V.menu?'op':''}"><div class="brand"><span class="mark">${ic('stall')}</span><div><b>EV Expo</b><small>${h(comp())}</small></div></div>${NAVS[V.role].map(x=>x.length<2?`<div class="grp">${x[0]}</div>`:`<button class="nav ${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}${x[0]=='call'&&n?`<i>${n}</i>`:''}</button>`).join('')}<div style="margin-top:auto;padding:18px 12px 0;font-size:12px;color:#8fb09e">By EV Mandi, evmandi.com<br>Demo with sample data</div></aside>
 <main class="main"><div class="top"><button class="btn mob" data-a="menu" aria-label="Menu">${ic('menu')}</button><b class="el">${h(comp())}</b><div class="sp"></div><select class="role" data-c="role" aria-label="View as">${Object.keys(NAVS).map(r=>`<option ${V.role==r?'selected':''}>${r}</option>`).join('')}</select></div>${b}</main>
 <nav class="bot">${BOT[V.role].map(x=>`<button class="${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}</button>`).join('')}<button data-a="menu">${ic('menu')}More</button></nav></div>`}
