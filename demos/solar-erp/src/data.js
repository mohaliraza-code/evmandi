// ---------- Sample data (all names and prices are invented) ----------
const DAY=864e5,T0=new Date(new Date().toDateString()).getTime(),day=n=>{const d=new Date(T0);d.setDate(d.getDate()+n);return d.getTime()};
const WH=['Lahore Store','Faisalabad Store'],EXP=['Transport','Labour','Site extras','Office'],STG=['Planned','Material','Installation','Testing','Completed'];
// id, name, unit, cost, minimum stock, supplier, serial prefix
const ITEMS=[['panel','Panel 590 W N-type','pcs',23000,60,'Sun Traders','PNL'],['hyb10','Hybrid inverter 10 kW','pcs',430000,1,'Indus Power Supply','HYB10'],['hyb15','Hybrid inverter 15 kW','pcs',560000,1,'Indus Power Supply','HYB15'],['on10','On-grid inverter 10 kW','pcs',260000,1,'Indus Power Supply','ONG10'],['on25','On-grid inverter 25 kW','pcs',380000,0,'Indus Power Supply','ONG25'],['on50','On-grid inverter 50 kW','pcs',650000,0,'Indus Power Supply','ONG50'],['bat','Lithium battery 5 kWh','pcs',270000,2,'Volt Energy','BAT5'],['str','Structure, per panel','set',8500,60,'Metro Steel Works',''],['cab','Cable set, per kW','set',9000,20,'City Cables',''],['db','DB box with breakers','pcs',45000,2,'City Cables','']];
const SUP=[...new Set(ITEMS.map(i=>i[5]))];
const EMP=[[1,'Rashid Ali','Team lead',65000],[2,'Naveed Khan','Electrician',52000],[3,'Bilal Ahmed','Installer',42000],[4,'Saqib Hussain','Installer',42000],[5,'Imran Shah','Site engineer',90000],[6,'Hina Tariq','Accounts',60000],[7,'Kashif Mehmood','Store keeper',45000]];
function seed(){
 const P=(id,name,city,kw,type,price,stage,start,bom,b)=>({id,name,city,kw,type,price,stage,start,bom,b});
 const projects=[
 P(704,'City Pharmacy','Multan',15,'Hybrid',2640000,'Planned',day(4),{panel:26,hyb15:1,bat:2,str:26,cab:15,db:1},{lab:60000,tr:30000,ex:15000}),
 P(703,'Green Valley Farm','Sahiwal',25,'On-grid',2450000,'Material',day(-5),{panel:43,on25:1,str:43,cab:25,db:1},{lab:90000,tr:40000,ex:20000}),
 P(702,'Al Noor School','Faisalabad',50,'On-grid',4850000,'Installation',day(-21),{panel:85,on50:1,str:85,cab:50,db:2},{lab:140000,tr:60000,ex:30000}),
 P(701,'Rehman Residence','Lahore',10,'Hybrid',1712000,'Installation',day(-10),{panel:17,hyb10:1,bat:1,str:17,cab:10,db:1},{lab:45000,tr:25000,ex:10000}),
 P(706,'Nadeem Traders','Gujranwala',20,'On-grid',2060000,'Completed',day(-62),{panel:34,on10:2,str:34,cab:20,db:1},{lab:70000,tr:30000,ex:15000}),
 P(705,'Hassan Villa','Lahore',10,'On-grid',1180000,'Completed',day(-75),{panel:17,on10:1,str:17,cab:10,db:1},{lab:45000,tr:20000,ex:10000})];
 const moves=[],issue=(pj,o,n)=>{for(const k in o)moves.push({d:day(n),item:k,wh:0,q:-o[k],t:'issue',pj})};
 issue(705,{panel:17,on10:1,str:17,cab:16,db:2},-70);issue(706,{panel:34,on10:2,str:34,cab:20,db:1},-55);
 issue(702,{panel:85,str:85,cab:30,db:2},-16);issue(701,{panel:17,str:17,cab:10},-7);issue(703,{str:20},-3);
 const pos=[{id:311,sup:'Sun Traders',d:day(-30),eta:day(-22),wh:0,st:'Received',got:day(-22),lines:[['panel',120,23000]],paid:1760000},{id:312,sup:'Metro Steel Works',d:day(-24),eta:day(-18),wh:0,st:'Received',got:day(-18),lines:[['str',100,8500]],paid:850000},{id:313,sup:'City Cables',d:day(-2),eta:day(3),wh:0,st:'Ordered',lines:[['cab',40,9000]],paid:0}];
 pos.filter(p=>p.got).forEach(p=>p.lines.forEach(l=>moves.push({d:p.got,item:l[0],wh:p.wh,q:l[1],t:'grn',po:p.id})));
 const have={panel:[118,40],hyb10:[2,0],hyb15:[0,0],on10:[2,1],on25:[1,0],on50:[1,0],bat:[1,0],str:[84,30],cab:[46,12],db:[5,1]};
 for(const k in have){const net=moves.filter(m=>m.item==k).reduce((a,m)=>a+m.q,0);moves.push({d:day(-90),item:k,wh:0,q:have[k][0]-net,t:'open'});if(have[k][1])moves.push({d:day(-90),item:k,wh:1,q:have[k][1],t:'open'})}
 let n=1000;const serials=[];ITEMS.filter(i=>i[6]).forEach(i=>{moves.filter(m=>m.item==i[0]&&m.t=='issue').forEach(m=>{for(let j=0;j<-m.q;j++)serials.push({sn:i[6]+'-'+(++n),item:i[0],pj:m.pj,d:m.d})});have[i[0]].forEach((q,w)=>{for(let j=0;j<q;j++)serials.push({sn:i[6]+'-'+(++n),item:i[0],wh:w})})});
 const ex=(d,pj,h,amt,t)=>({d:day(d),pj,h,amt,t});
 const exp=[ex(-68,705,'Labour',62000,'Installation team, 2 extra days'),ex(-69,705,'Transport',34000,'Two trips'),ex(-64,705,'Site extras',88000,'Crane and roof repair'),ex(-52,706,'Labour',66000,'Installation team'),ex(-54,706,'Transport',26000,'Truck'),ex(-50,706,'Site extras',9000,'Site tools'),ex(-16,702,'Transport',52000,'Truck, two trips'),ex(-9,702,'Site extras',18000,'Safety gear'),ex(-7,701,'Transport',21000,'Truck'),ex(-3,703,'Transport',14000,'Structure delivery'),ex(-20,0,'Office',85000,'Office rent'),ex(-12,0,'Office',23000,'Internet and electricity')];
 const inv=[];let k=900;const I=(pj,pc,name,d,paid)=>{const p=projects.find(x=>x.id==pj);inv.push({id:++k,pj,name,amt:Math.round(p.price*pc/100),d:day(d),due:day(d+7),paid:paid==null?0:day(paid)})};
 I(705,50,'Advance 50%',-75,-74);I(705,40,'On delivery 40%',-69,-66);I(705,10,'On handover 10%',-58,-52);I(706,50,'Advance 50%',-62,-61);I(706,40,'On delivery 40%',-54,-50);I(706,10,'On handover 10%',-42);
 I(702,50,'Advance 50%',-21,-20);I(702,40,'On delivery 40%',-14,-9);I(701,50,'Advance 50%',-10,-10);I(701,40,'On delivery 40%',-5);I(703,50,'Advance 50%',-5,-4);
 const att={};let c=0;for(let i=0;c<26;i--){const t=day(i);if(new Date(t).getDay()==0)continue;const a={};EMP.forEach(e=>{a[e[0]]=e[0]>5?'O':i>-6?(e[0]==4||e[0]==3?701:702):i>-17?702:'O'});if(c==3)a[4]='A';if(c==11)a[2]='A';if(c==8)a[6]='L';att[t]=a;c++}
 return{v:1,projects,moves,pos,serials,exp,inv,att,adv:{3:5000},paid:0,auto:{low:1,over:1,due:1,sup:1,pay:1,daily:0},set:{co:'Your Solar Company',phone:'0300-0000000',city:'Lahore'}}}
const AUTO=[['low','Low stock reminder','Checks stock against every planned project and prepares the purchase order'],['over','Budget alert','Tells the owner when a project crosses its budget'],['due','Payment reminder','Lists customers with late invoices every morning'],['sup','Supplier payment reminder','Shows what is payable before the date'],['pay','Payroll from attendance','Counts site days and absences by itself'],['daily','Daily summary on WhatsApp','Cash, stock and profit at 9 pm']];
