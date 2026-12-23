// ---------- Sample data (all names, phones, cars, plates and rates are invented) ----------
const DAY=864e5,T0=new Date(new Date().toDateString()).getTime(),day=n=>T0+n*DAY;
// name: [rent per day, km range, battery kWh, price paid]
const MODELS={'Volt S1 Sedan':[14000,420,60,8200000],'Aero E5 SUV':[22000,460,72,11400000],'City Mini EV':[8000,220,28,3900000]};
const HEX={White:'#f2f5f3',Black:'#27302b',Blue:'#2f6fd0',Grey:'#8b9690',Red:'#c93a3a',Green:'#1f9a57'};
const VIEWS=['Front','Back','Left','Right'];
const seed=()=>{
 const car=(id,m,col,no,km,soc,o={})=>({id,m,col,no,km,soc,svc:km+3000,shop:0,...o});
 const bk=(id,car,name,from,to,type,st,rc,o={})=>({id,car,name,phone:'0300-00006'+id,from,to,type,rate:0,drv:type=='With driver'?3000:0,st,rc,dep:30000,out:null,in:null,sig:0,...o});
 const S={v:1,set:{co:'City EV Rentals',late:1000,unit:60,capital:58000000},
 cars:[car(1,'Aero E5 SUV','White','EV-101',18420,92),car(2,'Volt S1 Sedan','Black','EV-102',24310,88),car(3,'City Mini EV','Blue','EV-103',15200,95),car(4,'Volt S1 Sedan','White','EV-104',31880,76,{svc:32000}),car(5,'City Mini EV','Red','EV-105',12650,100),car(6,'Aero E5 SUV','Grey','EV-106',9740,64,{shop:1})],
 // rc = money received: [day, amount, what for]
 bk:[
  bk(21,1,'Hamza Yousaf',-3,0,'Self-drive','Out',[[-3,30000,'Rent'],[-3,30000,'Deposit']],{sig:1,out:{km:18420,soc:92,ph:1}}),
  bk(22,2,'Sadia Noor',-4,-1,'Self-drive','Out',[[-4,42000,'Rent'],[-4,30000,'Deposit']],{sig:1,out:{km:24310,soc:88,ph:1}}),
  bk(23,4,'Rehman Traders',-1,3,'With driver','Out',[[-1,40000,'Rent'],[-1,30000,'Deposit']],{sig:1,out:{km:31880,soc:76,ph:1}}),
  bk(24,3,'Usman Ghani',0,2,'Self-drive','Booked',[[-2,5000,'Rent']]),
  bk(25,1,'Ayesha Khan',2,5,'With driver','Booked',[[-1,20000,'Rent']]),
  bk(26,5,'Bilal Ahmed',3,6,'Self-drive','Booked',[[-1,8000,'Rent']]),
  bk(27,2,'Nadia Hussain',1,3,'Self-drive','Booked',[[0,10000,'Rent']])],
 exps:[[-26,'Office rent',90000,0],[-20,'Home charger units',38000,0],[-15,'New tyres, EV-102',46000,2],[-9,'Wash and cleaning',12000,0],[-6,'Driver salaries',75000,0],[-3,'Brake service, EV-106',18500,6]],n:{bk:28,car:7}};
 for(const b of S.bk)b.rate=MODELS[S.cars.find(c=>c.id==b.car).m][0];
 // finished rentals of the last month: [car, name, from, days, damage, what, late hours, charge back]
 [[1,'Tariq Mahmood',-27,5,0,'',0,80],[2,'Zara Iqbal',-25,4,0,'',2,75],[3,'Farhan Malik',-24,6,0,'',0,90],[4,'Al Noor Travels',-22,7,0,'',0,70],[5,'Kamran Akhtar',-21,3,9000,'Scratch',0,40],[1,'Saima Rauf',-18,6,0,'',0,85],[3,'Imran Sheikh',-15,4,0,'',3,60],[5,'Naveed Aslam',-13,5,0,'',0,90],[2,'Asif Javed',-12,5,15000,'Dent',0,55],[1,'Tariq Mahmood',-10,5,0,'',0,80],[4,'Zara Iqbal',-9,6,0,'',0,85],[5,'Hina Aslam',-6,4,0,'',1,75]].forEach((r,i)=>{const c=S.cars.find(c=>c.id==r[0]),rate=MODELS[c.m][0],to=r[2]+r[3],b=bk(i+1,c.id,r[1],r[2],to,'Self-drive','Returned',[[r[2],rate*r[3],'Rent'],[r[2],30000,'Deposit']],{phone:'0300-00007'+(10+i),rate,sig:1,out:{km:c.km-4000+i*150,soc:90,ph:1}});b.in={d:to,km:b.out.km+r[3]*110,soc:r[7],late:r[6],dam:r[4],what:r[5],chg:Math.max(0,Math.round((90-r[7])/100*MODELS[c.m][2]*S.set.unit))};S.bk.push(b)});
 return S};
