// ---------- State ----------
const KEY='ai-agent-demo';let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!S||S.v!=1)S=seed();
let V={p:'home',role:'Owner',chat:201,menu:0,co:0,tab:''},M=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// ---------- Helpers ----------
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=n=>Math.round(n).toLocaleString('en-US'),R=n=>'Rs '+N(n),tm=t=>new Date(t).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}).toLowerCase();
const rel=t=>{const n=Math.round((new Date(new Date(t).toDateString())-T0)/DAY);return n==0?'Today':n==-1?'Yesterday':-n+' days ago'};
const ini=n=>n.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase()||'?',sum=(a,f)=>a.reduce((x,y)=>x+f(y),0);
const ch=i=>S.chats.find(c=>c.id==i),nm=c=>c.name||c.phone,lt=c=>c.ms.at(-1)[2],leads=()=>S.chats.filter(c=>c.name).sort((a,b)=>lt(b)-lt(a)),night=t=>{const x=new Date(t).getHours();return x>=21||x<10};
const pl=(t,c='')=>`<span class="pl ${c}">${h(t)}</span>`,stc=s=>({'Lead saved':'ok','With staff':'wa','AI replying':'bl'}[s]||'');
const push=(c,k,t)=>c.ms.push([k,t,Date.now()]);
// ---------- The agent (rule based in this demo; the real one uses an AI model with the same price list) ----------
const plan=n=>{const p=S.models[n].p+S.set.reg,adv=Math.round(p*S.set.adv/100/500)*500,rest=p-adv;return{adv,mon:Math.round(rest*(1+S.set.mark/100*12)/12)}};
const URD=/[\u0600-\u06ff]/,ROM=/\b(kya|hai|hain|ki|ka|ke|mein|chahiye|kitn\w*|kitna|kab|kahan|mera|meri|naam|aap|mil|jaye\w*|sakt\w*|karna|karni|bhai|ji|batao|bata|nahi|se|pe|par|qist|kist|rate)\b/;
const lang=(t,was)=>URD.test(t)?'Urdu':ROM.test(t)?'Roman Urdu':/\b(what|how|is|the|can|do|need|price|please|hello|hi|my|i|which|where|when|want|yes|thanks?)\b/.test(t)?'English':was||'Roman Urdu';
const CITY={lahore:'Lahore',karachi:'Karachi',islamabad:'Islamabad',rawalpindi:'Rawalpindi',faisalabad:'Faisalabad',multan:'Multan',peshawar:'Peshawar',quetta:'Quetta',sialkot:'Sialkot',gujranwala:'Gujranwala',hyderabad:'Hyderabad',gujrat:'Gujrat','لاہور':'Lahore','کراچی':'Karachi','اسلام آباد':'Islamabad','راولپنڈی':'Rawalpindi','ملتان':'Multan','پشاور':'Peshawar','فیصل آباد':'Faisalabad'};
function hand(c,why){c.state='With staff';c.staff=c.staff||STAFF[S.turn++%STAFF.length];c.why=why}
// Reads one customer message, returns the reply and updates the chat (language, model, lead, handover)
function agent(c,raw){const t=raw.toLowerCase();c.lang=lang(t,c.lang);const x=(a,b,u)=>c.lang=='Urdu'?u:c.lang=='English'?a:b,K=Object.keys(S.models);
 const hit=K.find(k=>t.includes(k.toLowerCase())||new RegExp('\\b'+k.split(' ')[0].toLowerCase()+'\\b').test(t)&&k!='City 70')||(/scoot|سکوٹر/.test(t)?K.find(k=>S.models[k].k=='Scooter'):/deliver|cargo|ڈیلیوری/.test(t)?K.find(k=>S.models[k].k=='Delivery bike'):0);if(hit)c.model=hit;
 const n=c.model||K[0],m=S.models[n],ask=c.name?x('Which day suits you for a free test ride?','Free test ride ke liye kaunsa din theek rahega?','مفت ٹیسٹ رائیڈ کے لیے کون سا دن مناسب رہے گا؟'):x('May I have your name and city?','Aap ka naam aur sheher kya hai?','آپ کا نام اور شہر کیا ہے؟');
 const give=(why,a='',b='',u='')=>{hand(c,why);return x(`${a}I am giving this chat to ${c.staff} with everything you wrote, so you do not have to repeat it.`,`${b}Main yeh chat ${c.staff} ko de rahi hun, poori baat cheet ke saath. Aap ko dobara nahi batana parega.`,`${u}میں یہ چیٹ ${c.staff} کو دے رہی ہوں، پوری بات چیت کے ساتھ۔`)};
 const q=+(t.match(/\b(\d{1,3})\s*(?:\w+\s+)?(?:bikes?|scooters?)\b/)||[])[1]||0;if(q)c.qty=q;
 if(S.rules.person&&/(talk|speak|connect).*(person|someone|human|manager|staff)|real person|\b(banda|bande|insaan|manager)\b|kisi se baat|call me|بات کر|منیجر/.test(t))return give('Asked for a person','Sure. ','Ji zaroor. ','جی ضرور۔ ');
 if(S.rules.angry&&/not working|broken|complain|problem|kharab|shikayat|masla|خراب|شکایت/.test(t))return give('Complaint','Sorry about that. ','Maazrat chahte hain. ','معذرت چاہتے ہیں۔ ');
 if(S.rules.bulk&&q>4)return give(q+' bikes',`Great, ${q} bikes. `,`Bohat khoob, ${q} bikes. `,`بہت خوب، ${q} بائیکس۔ `);
 // name and city
 const city=Object.keys(CITY).find(k=>t.includes(k)),mn=raw.match(/(?:my name is|i am|mera naam|میرا نام)\s+([\p{L}][\p{L} ]{1,28}?)(?=\s*(?:hai|ہے|from|,|\.|and|aur|se\b|$))/iu),pre=city&&raw.includes(',')?raw.split(/[,،]/)[0].trim():city&&/^[\p{L} ،]+$/u.test(raw)&&raw.split(/[ ،]+/).length<5&&!/\b(se|from|mein|in)\b/i.test(raw)?raw.replace(new RegExp(city,'i'),'').replace(/[،,]/g,'').trim():'';
 const name=(mn?mn[1]:pre&&pre.length<30&&/^[\p{L} ]+$/u.test(pre)?pre:'').trim();if(city)c.city=CITY[city];
 if(name){c.name=name.replace(/(^|\s)\p{L}/gu,z=>z.toUpperCase());if(c.state=='AI replying')c.state='Lead saved';return x(`Thank you ${c.name}! Your name and number are saved. Which day suits you for a free test ride?`,`Shukriya ${c.name}! Aap ka naam aur number save ho gaya. Free test ride ke liye kaunsa din theek rahega?`,`شکریہ ${c.name}! آپ کا نام اور نمبر محفوظ ہو گیا۔ مفت ٹیسٹ رائیڈ کے لیے کون سا دن مناسب رہے گا؟`)}
 const own=S.qa.find(z=>z.k.split(/[,،]/).map(k=>k.trim().toLowerCase()).filter(Boolean).some(k=>t.includes(k)));if(own)return own.a;
 if(/install|qist|kist|month|قسط/.test(t)){c.inst=1;const p=plan(n);return x(`Yes. For the ${n}, pay ${R(p.adv)} in advance, then ${R(p.mon)} a month for 12 months. ${ask}`,`Ji. ${n} ke liye ${R(p.adv)} advance, phir 12 mahine tak ${R(p.mon)} mahana. ${ask}`,`جی۔ ${n} کے لیے ${R(p.adv)} ایڈوانس، پھر 12 ماہ تک ${R(p.mon)} ماہانہ۔ ${ask}`)}
 if(/warrant|guarant|وارنٹی/.test(t))return x(`The battery warranty is ${S.set.war}. ${ask}`,`Battery ki warranty ${S.set.war} hai. ${ask}`,`بیٹری کی وارنٹی ${S.set.war} ہے۔ ${ask}`);
 if(/range|charge\b|\bkm\b|kilomet|average|چارج|کلومیٹر/.test(t))return x(`The ${n} runs about ${m.r} km on one charge, with a top speed of ${m.s} km/h. ${ask}`,`${n} ek charge mein taqreeban ${m.r} km chalti hai, top speed ${m.s} km/h hai. ${ask}`,`${n} ایک چارج میں تقریباً ${m.r} کلومیٹر چلتی ہے۔ ${ask}`);
 if(/price|rate|kitn|qeemat|how much|قیمت|کتن/.test(t))return x(`The ${n} is ${R(m.p)}, and it runs ${m.r} km on one charge. ${ask}`,`${n} ki price ${R(m.p)} hai, ek charge mein ${m.r} km chalti hai. ${ask}`,`${n} کی قیمت ${R(m.p)} ہے، ایک چارج میں ${m.r} کلومیٹر چلتی ہے۔ ${ask}`);
 if(/test|ride|visit|today|tomorrow|kal\b|aaj|monday|tuesday|wednesday|thursday|friday|saturday|sunday|jumma|رائیڈ|کل\b|آج/.test(t)){c.ride=1;return x('Done. Your test ride request is saved, and our team will confirm the time.','Theek hai. Test ride ki request save ho gayi, hamari team time confirm karegi.','ٹھیک ہے۔ ٹیسٹ رائیڈ کی درخواست محفوظ ہو گئی، ہماری ٹیم وقت کنفرم کرے گی۔')}
 if(/^\s*(hi|hello|hey|salam|assalam|aoa|السلام|سلام)/.test(t))return x(`Hello! This is ${S.set.agent}, the AI assistant of ${S.set.co}. Which bike do you like?`,`Wa alaikum assalam! Main ${S.set.agent} hun, ${S.set.co} ki AI assistant. Aap ko kaunsi bike pasand hai?`,`وعلیکم السلام! میں ${S.set.agent} ہوں، ${S.set.co} کی AI اسسٹنٹ۔ آپ کو کون سی بائیک پسند ہے؟`);
 if(/^\s*(thanks?|thank you|shukriya|ok|okay|theek|شکریہ)/.test(t))return x('You are welcome!','Khush rahein!','خوش رہیں!');
 if(hit)return x(`The ${n} is ${R(m.p)} and runs ${m.r} km on one charge. ${ask}`,`${n} ki price ${R(m.p)} hai aur ek charge mein ${m.r} km chalti hai. ${ask}`,`${n} کی قیمت ${R(m.p)} ہے، ایک چارج میں ${m.r} کلومیٹر۔ ${ask}`);
 const old=S.miss.find(z=>z.q.toLowerCase()==t.trim());old?old.n++:S.miss.unshift({q:raw.trim(),n:1});
 if(S.rules.unknown)return give('Agent did not know','I do not want to guess. ','Main andaza nahi lagana chahti. ','میں اندازہ نہیں لگانا چاہتی۔ ');
 return x('Let me check this with our team and come back to you.','Main apni team se pooch kar batati hun.','میں اپنی ٹیم سے پوچھ کر بتاتی ہوں۔')}
// A customer message arrives: the agent answers unless it is off or staff have the chat
function incoming(c,t){push(c,'i',t);if(!S.set.on||c.state=='With staff')return;push(c,'a',agent(c,t));if(c.state=='With staff')push(c,'s','Chat given to '+c.staff)}
// ---------- Navigation ----------
const NAV=[['AGENT'],['home','Dashboard','home'],['chat','Conversations','chat'],['try','Test the Agent','auto'],['RESULTS'],['leads','Leads to CRM','leads'],['staff','Given to Staff','team'],['TRAIN'],['price','Price List','box'],['qa','Questions & Answers','quote'],['set','Agent Settings','set']];
const DENY={Staff:['price','qa','set','try']},can=p=>!(DENY[V.role]||[]).includes(p);
const badge={staff:()=>S.chats.filter(waits).length,qa:()=>S.miss.length};const waits=c=>c.state=='With staff'&&!c.ms.some(m=>m[0]=='h');
function shell(b){const nv=NAV.filter((x,i)=>x.length>1?can(x[0]):NAV.slice(i+1).slice(0,(NAV.slice(i+1).findIndex(y=>y.length<2)+99)%99||99).some(y=>y.length>1&&can(y[0]))).map(x=>x.length<2?`<div class="grp">${x[0]}</div>`:`<button class="nav ${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}${badge[x[0]]?.()?`<i>${badge[x[0]]()}</i>`:''}</button>`).join('');
 return `<div class="app"><aside class="side ${V.menu?'op':''}"><div class="brand"><span class="mark">${ic('chat')}</span><div><b>AI Agent</b><small>${h(S.set.co)}</small></div></div>${nv}<div style="margin-top:auto;padding:18px 12px 0;font-size:12px;color:#6c8778">By EV Mandi, evmandi.com<br>Demo with sample data</div></aside>
 <main class="main"><div class="top"><button class="btn mob" data-a="menu" aria-label="Menu">${ic('menu')}</button><button class="btn" data-a="onoff" id="oo" role="switch" aria-checked="${!!S.set.on}">${pl(S.set.on?'Agent is on':'Agent is off',S.set.on?'ok':'bad')}</button><div class="sp"></div><select class="role" data-c="role" aria-label="View as">${['Owner','Staff'].map(r=>`<option ${V.role==r?'selected':''}>${r}</option>`).join('')}</select></div>${b}</main>
 <nav class="bot">${[['home','Home','home'],['chat','Chats','chat'],can('try')?['try','Test','auto']:['staff','Staff','team'],['leads','Leads','leads']].map(x=>`<button class="${V.p==x[0]?'on':''}" data-a="go" data-v="${x[0]}">${ic(x[2])}${x[1]}</button>`).join('')}<button data-a="menu">${ic('menu')}More</button></nav></div>`}
const hd=(t,s,r='')=>`<div class="hd"><div><h1>${t}</h1><p>${s}</p></div><div class="sp"></div>${r}</div>`;
const who=(c,s)=>`<div class="who"><span class="av">${h(ini(nm(c).replace(/^0.*/,'?')))}</span><div><div class="b el">${h(nm(c))}</div><div class="m sm el">${s??h(c.city||'City not known yet')+', '+h(c.model)}</div></div></div>`;
const kpi=(a,b,c,go)=>`<${go?`button data-a="go" data-v="${go}"`:'div'} class="c kpi"><small>${a}</small><b>${b}</b><em>${c}</em></${go?'button':'div'}>`;
const bars=r=>{const m=Math.max(1,...r.map(x=>x[1]));return r.map(x=>`<div class="bar"><span class="el">${h(x[0])}</span><u><i style="width:${x[1]/m*100}%"></i></u><b>${N(x[1])}</b></div>`).join('')};
const fl=(l,n,v='',t='text',x='')=>`<label class="f"><span>${l}</span><input name="${n}" type="${t}" value="${h(v)}" ${x}></label>`;
const B=(t,a,v='',c='')=>`<button class="btn ${c}" data-a="${a}" data-v="${h(v)}">${t}</button>`;
