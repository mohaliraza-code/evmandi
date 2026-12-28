// ---------- Dialogs ----------
const D={};const dlg=(t,b)=>`<div class="ovl" data-a="bg"><div class="md" role="dialog" aria-modal="true" aria-label="${h(t)}"><h2>${h(t)}<button class="x" data-a="close" aria-label="Close">&times;</button></h2>${b}</div></div>`;
D.teach=m=>{const q=m.i===''?'':S.miss[m.i]?.q||'';return dlg('Teach the agent',`<form data-f="teach">${fl('Customer asks','q',q,'text','required')}${fl('Words to look for, with commas','k',q.toLowerCase().replace(/[^\p{L} ]/gu,'').split(' ').filter(w=>w.length>5).slice(-2).join(', '),'text','required')}<label class="f"><span>Agent answers</span><textarea name="a" required dir="auto"></textarea></label><button class="btn p">Save answer</button></form>`)};
D.reset=()=>dlg('Reset demo data?',`<p style="margin-bottom:16px">Everything you added in this browser will be replaced with the sample data.</p>${B('Reset now','resety','','p')} ${B('Keep my data','close')}`);
// ---------- Actions ----------
let tt;const toast=t=>{document.querySelector('.toast')?.remove();const e=document.createElement('div');e.className='toast';e.setAttribute('role','status');e.textContent=t;document.body.append(e);clearTimeout(tt);tt=setTimeout(()=>e.remove(),2800)};
const go=(p,x={})=>{Object.assign(V,{p,menu:0,co:0},x);M=null;draw();scrollTo(0,0)},dn=t=>{M=null;save();draw();t&&toast(t)};
const ask=t=>{P.try();const c=ch(299),was=c.name;incoming(c,t);dn(!was&&c.name?'Lead saved in CRM':'')};
const A={
 go:v=>go(v),menu:()=>{V.menu=!V.menu;draw()},close:()=>{M=null;draw()},bg:(v,e)=>{if(e.target.matches('.ovl')){M=null;draw()}},
 onoff:()=>{S.set.on=S.set.on?0:1;dn(S.set.on?'Agent is on':'Agent is off. Customers wait for your team')},chat:v=>{V.chat=+v;V.co=1;draw()},open:v=>go('chat',{chat:+v,co:1}),cback:()=>{V.co=0;draw()},
 take:v=>{const c=ch(v);c.state='With staff';c.staff=c.staff||STAFF[0];c.why='Taken over by your team';push(c,'s','Your team took over this chat');dn('Agent stepped back. You reply now')},
 back:v=>{const c=ch(v);c.state=c.name?'Lead saved':'AI replying';c.staff='';push(c,'s','Chat given back to the AI Agent');dn('Agent answers this chat again')},
 quick:v=>ask(v),again:()=>{S.chats=S.chats.filter(c=>c.id!=299);dn()},rule:v=>{S.rules[v]=S.rules[v]?0:1;dn('Saved')},
 teach:v=>{M={k:'teach',i:v===''?'':+v};draw()},rmqa:v=>{S.qa.splice(+v,1);dn('Removed')},
 reset:()=>{M={k:'reset'};draw()},resety:()=>{S=seed();save();V.role='Owner';go('home');toast('Demo data is fresh again')},
 exp:()=>{const q=x=>{x=String(x??'');if(/^[=+\-@]/.test(x))x="'"+x;return '"'+x.replace(/"/g,'""')+'"'},c=[['Name','Phone','City','Bike','Wants','Source','Status'],...leads().map(l=>[l.name,l.phone,l.city,l.model,l.inst?'Installment':'Price',l.src,l.state])].map(r=>r.map(q).join(',')).join('\r\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+c],{type:'text/csv'}));a.download='ai-agent-leads.csv';a.click();toast('CSV downloaded')}};
// ---------- Forms ----------
const FM={try:o=>{ask(o.t);document.querySelector('.cb input')?.focus({preventScroll:true})},human:o=>{push(ch(V.chat),'h',o.t);dn('Reply saved in this demo')},
 price:o=>{Object.assign(S.models[o.n],{p:+o.p,r:+o.r,s:+o.s});dn('Saved. The next reply uses the new price')},
 teach:o=>{const i=M.i;if(i!=='')S.miss.splice(i,1);S.qa.unshift({q:o.q,k:o.k,a:o.a});dn('Learned. Ask it on the test page')},
 set:o=>{for(const k of['adv','mark','reg'])o[k]=+o[k];Object.assign(S.set,o);dn('Settings saved')}};
const CH={role:v=>{V.role=v;go(can(V.p)?V.p:'home')}};
// ---------- Render and events ----------
const $r=document.getElementById('app'),$m=document.getElementById('modal');let last='';
function draw(){$r.innerHTML=shell((P[V.p]||P.home)());$m.innerHTML=M?D[M.k](M):'';if(M&&last!=M.k)$m.querySelector('input,textarea,.btn')?.focus({preventScroll:true});last=M?M.k:'';document.body.style.overflow=M||V.menu?'hidden':'';const ms=document.getElementById('ms');if(ms)ms.scrollTop=ms.scrollHeight}
document.addEventListener('click',e=>{if(V.menu&&!e.target.closest('.side')&&!e.target.closest('[data-a=menu]')){V.menu=0;draw();return}const b=e.target.closest('[data-a]');if(!b)return;if(b.dataset.a!='bg'||e.target==b)A[b.dataset.a]?.(b.dataset.v,e)});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-f]');e.preventDefault();if(f){const o=Object.fromEntries(new FormData(f));for(const k in o)o[k]=o[k].trim();if(o.t==='')return;FM[f.dataset.f](o)}});
document.addEventListener('change',e=>{const c=e.target.dataset?.c;if(c)CH[c](e.target.value)});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&(M||V.menu)){M=null;V.menu=0;draw()}});
draw();
