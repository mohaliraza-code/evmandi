// ---------- Sample data (all names, phones, incomes, cars and prices are invented) ----------
const DAY=864e5,T0=new Date(new Date().toDateString()).getTime(),day=n=>T0+n*DAY;
// name: price
const MODELS={'Volt S1 Sedan':8990000,'Aero E5 SUV':12500000,'City Mini EV':4350000};
const HEX={White:'#f2f5f3',Black:'#27302b',Blue:'#2f6fd0',Grey:'#8b9690',Red:'#c93a3a',Green:'#1f9a57'};
const DOCS={cnic:'CNIC copy',inc:'Income proof',bank:'Bank statement',gua:'Guarantor form'};
// Moves a day number by whole months. 31 January plus one month is the last day of February
const addM=(n,m)=>{const d=new Date(day(n)+DAY/2),e=new Date(d.getFullYear(),d.getMonth()+m,1);e.setDate(Math.min(d.getDate(),new Date(e.getFullYear(),e.getMonth()+1,0).getDate()));return Math.round((e.getTime()-T0)/DAY)};
const seed=()=>{
 // paid = payments made so far, nd = days until the next payment
 const lease=(id,name,m,col,down,months,paid,nd,ins,o={})=>({id,name,phone:'0300-00008'+id,m,col,price:MODELS[m],down:Math.round(MODELS[m]*down/1e5)*1e3,months,rate:18,start:addM(nd,-(paid+1)),pays:Array.from({length:paid},(_,i)=>addM(nd,i-paid)),ins,end:null,...o});
 const ap=(id,name,job,income,m,col,d,docs,st='New',log=[],o={})=>({id,name,phone:'0300-00009'+id,job,income,m,col,d,docs,gua:'',st,log,...o}),all=['cnic','inc','bank','gua'];
 return{v:1,set:{co:'City EV Leasing',rate:18,fee:2,capital:60000000},
 apps:[
  ap(41,'Nadia Hussain','Doctor, private hospital',650000,'Volt S1 Sedan','White',-1,all,'New',[],{gua:'Tariq Hussain, brother'}),
  ap(42,'Kamran Akhtar','School teacher',310000,'City Mini EV','Blue',-2,['cnic','inc','gua'],'New',[],{gua:'Saima Akhtar, sister'}),
  ap(43,'Zara Iqbal','Boutique owner',600000,'Aero E5 SUV','Black',-3,all,'New',[],{gua:'Naveed Iqbal, father'}),
  ap(44,'Farhan Malik','Bank officer',420000,'City Mini EV','Red',-6,all,'Approved',[[-4,'Asif Javed, manager','Approved','Income is enough and all papers are complete']],{gua:'Hina Malik, sister'}),
  ap(45,'Imran Sheikh','Shop owner',140000,'Volt S1 Sedan','Grey',-9,all,'Rejected',[[-7,'Asif Javed, manager','Rejected','Monthly payment is too high for this income']],{gua:'Bilal Sheikh, brother'})],
 leases:[lease(31,'Hamza Yousaf','Volt S1 Sedan','Black',30,36,7,-6,120),lease(32,'Sadia Noor','City Mini EV','White',25,24,5,0,210),lease(33,'Rehman Traders','Aero E5 SUV','White',30,48,10,12,6),lease(34,'Usman Ghani','City Mini EV','Green',30,36,17,4,300),lease(35,'Ayesha Khan','Volt S1 Sedan','Blue',40,24,14,9,90)],
 exps:[[-150,'Office rent, 5 months',450000],[-60,'Staff salaries',900000],[-20,'Office rent',90000],[-12,'Field visits and fuel',38000],[-5,'Legal papers',25000]],n:{app:46,lease:36}}};
