// ---------- Sample data (all names, phones, cars and prices are invented) ----------
const DAY=864e5,T0=new Date(new Date().toDateString()).getTime(),day=n=>T0+n*DAY;
// name: [cost, sale price, range km, battery kWh]
const MODELS={'Volt S1 Sedan':[8200000,8990000,420,60],'Aero E5 SUV':[11400000,12500000,460,72],'City Mini EV':[3900000,4350000,220,28],'Cargo E Van':[5600000,6200000,260,42]};
const HEX={White:'#f2f5f3',Black:'#27302b',Blue:'#2f6fd0',Grey:'#8b9690',Red:'#c93a3a',Green:'#1f9a57'};
const STEPS=['Sale deed signed','Registration applied','Number plate received','File transferred'],PLACE=['Showroom','Showroom','Excise office','Excise office','Customer'];
const seed=()=>{
 const car=(id,m,col,st,inv=0,o={})=>({id,m,col,st,inv,vin:'EVM26'+m[0]+'000'+(100+id),cost:MODELS[m][0],price:MODELS[m][1],d:-60+id,soh:100,...o});
 const deal=(id,car,name,d,rc,o={})=>({id,car,name,phone:'0300-00004'+id,d,rc,type:'',mark:0,months:0,mon:0,adv:0,step:0,sd:null,del:5,...o});
 return{v:1,set:{co:'City EV Motors',mark:1.5,capital:62000000},
 cars:[car(1,'Volt S1 Sedan','White','Available',1),car(2,'Aero E5 SUV','Black','Booked'),car(3,'City Mini EV','Blue','Booked'),car(4,'City Mini EV','White','In workshop'),car(5,'Volt S1 Sedan','Grey','Sold',1,{soh:99}),car(6,'Aero E5 SUV','White','Available',2),car(7,'Cargo E Van','White','Sold',0,{soh:98}),car(8,'City Mini EV','Red','Sold',2,{soh:97}),car(9,'Volt S1 Sedan','Blue','Booked'),car(10,'City Mini EV','Green','Sold',0,{soh:98}),car(11,'Volt S1 Sedan','Black','Available'),car(12,'City Mini EV','Grey','Available')],
 // rc = money received: [day, amount, what for]
 deals:[
  deal(11,2,'Hamza Yousaf',-6,[[-6,500000,'Bayana']],{del:4}),deal(12,3,'Sadia Noor',-3,[[-3,200000,'Bayana']],{del:2}),deal(13,9,'Usman Ghani',-1,[[-1,300000,'Bayana']],{del:9}),
  deal(14,5,'Imran Sheikh',-20,[[-20,500000,'Bayana'],[-14,8490000,'Full payment']],{type:'Cash',sd:-14,step:4,inv:101}),
  deal(15,7,'Rehman Traders',-16,[[-16,400000,'Bayana'],[-9,5800000,'Full payment']],{type:'Cash',sd:-9,step:2,inv:103}),
  deal(16,8,'Ayesha Khan',-76,[[-76,200000,'Bayana'],[-70,1550000,'Advance'],[-40,255667,'Qist 1'],[-10,255667,'Qist 2']],{type:'Installment',sd:-70,step:4,inv:98,months:12,adv:1750000,mark:468000,mon:255667}),
  deal(17,10,'Bilal Ahmed',-40,[[-40,250000,'Bayana'],[-33,1500000,'Advance']],{type:'Installment',sd:-33,step:3,inv:102,months:12,adv:1750000,mark:468000,mon:255667})],
 leads:[
  {id:1,name:'Farhan Malik',phone:'0300-0000501',src:'WhatsApp',m:'Volt S1 Sedan',st:'Hot',next:0},{id:2,name:'Nadia Hussain',phone:'0300-0000502',src:'Facebook',m:'City Mini EV',st:'New',next:0},{id:3,name:'Kamran Akhtar',phone:'0300-0000503',src:'Showroom visit',m:'Aero E5 SUV',st:'Hot',next:1},{id:4,name:'Zara Iqbal',phone:'0300-0000504',src:'Website',m:'City Mini EV',st:'Warm',next:2},{id:5,name:'Al Noor Logistics',phone:'0300-0000505',src:'Referral',m:'Cargo E Van',st:'Warm',next:3}],
 jobs:[{id:31,car:4,what:'Battery and systems check before sale',mech:'Asif Javed',cost:12000,st:'Working',d:-1},{id:30,car:7,what:'Front brake pads',mech:'Naveed Aslam',cost:18500,st:'Done',d:-4}],
 exps:[[-28,'Showroom rent',350000],[-12,'Staff salaries',420000],[-8,'Electricity and charging',86000],[-5,'Facebook ads',60000]],
 invs:[{id:1,name:'Tariq Mahmood',amt:15000000,share:40},{id:2,name:'Saima Rauf',amt:10000000,share:35}],pays:[[1,-7,200000]],n:{deal:18,car:13,lead:6,job:32,inv:104}}};
