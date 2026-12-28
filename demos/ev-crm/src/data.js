// ---------- Sample data (all names, phones, models and prices are invented) ----------
const DAY=864e5,T0=new Date(new Date().toDateString()).getTime(),day=n=>{const d=new Date(T0);d.setDate(d.getDate()+n);return d.getTime()};
const STAGES=['New','Contacted','Test ride','Quotation','Negotiation','Won','Lost'],SOURCES=['Facebook','WhatsApp','Website','Referral','Walk-in'];
const LOST=['Price too high','Bought from another showroom','Postponed','No response','Wants a petrol bike'],PLANS=['Cash','Installment'],COLORS=['Black','White','Red','Blue','Grey'];
const TEAM=[{n:'Hina Tariq',t:1200000},{n:'Kashif Mehmood',t:1000000},{n:'Zain Abbas',t:800000}],SALES=TEAM.map(x=>x.n);
const STEPS=['Advance received','Bike allotted','PDI check','Papers ready','Delivered'];
const CHECKS=[['Quotation signed','Advance received in bank or cash'],['Chassis number saved','Colour checked with the customer'],['Brakes and lights tested','Battery and charger tested','Short road test done'],['Sale invoice ready','Registration papers ready'],['Bike handed over with 2 keys','Warranty card given']];
const seed=()=>{
 const L=(id,name,city,src,model,plan,stage,owner,age,next,note,x={})=>({id,name,phone:'0300-0000'+id,city,src,model,color:COLORS[id%5],plan,stage,owner,created:day(-age),next:next==null?null:day(next),note,hist:[{d:day(-age),t:'Lead received from '+src}],...x}),rd=(d,time,st='Booked',fb='')=>({ride:{d:day(d),time,st,fb}});
 const leads=[
 L(101,'Ahmed Raza','Lahore','Facebook','City 70','Installment','New','Hina Tariq',0,0,'Asked for the monthly installment'),
 L(102,'Sadia Noor','Islamabad','WhatsApp','Glide 60','Cash','New','Kashif Mehmood',0,0,'Scooter for university, asked at night'),
 L(103,'QuickDrop Riders','Lahore','Website','Cargo 90','Installment','New','Zain Abbas',1,0,'Needs bikes for delivery riders',{qty:5}),
 L(104,'Usman Ghani','Lahore','Website','Pro 100','Cash','Contacted','Hina Tariq',3,-1,'Call after 6 pm'),
 L(105,'Farah Naz','Rawalpindi','Facebook','Glide 60','Installment','Contacted','Kashif Mehmood',5,-2,'Comparing two showrooms'),
 L(106,'Tariq Mahmood','Lahore','Walk-in','City 70','Cash','Test ride','Hina Tariq',4,0,'Test ride today',rd(0,'4:00 pm')),
 L(107,'Nadia Hussain','Lahore','Website','Glide 60','Cash','Test ride','Kashif Mehmood',6,1,'Coming with her brother',rd(1,'5:30 pm')),
 L(108,'Imtiaz Khan','Lahore','Referral','Pro 100','Cash','Quotation','Hina Tariq',8,0,'Liked the ride, opened the quotation',rd(-3,'3:00 pm','Done','Liked it')),
 L(109,'Asif Javed','Gujranwala','Facebook','City 70','Installment','Quotation','Zain Abbas',9,2,'Waiting for salary day',rd(-5,'12:00 pm','Done','Liked it')),
 L(110,'Kamran Yousaf','Lahore','Referral','Pro 100','Installment','Negotiation','Hina Tariq',12,0,'Wants a 12 month plan',rd(-8,'6:00 pm','Done','Liked it')),
 L(111,'Green Pharmacy','Faisalabad','WhatsApp','Cargo 90','Cash','Negotiation','Zain Abbas',11,1,'Asked for 2% discount',{qty:2,...rd(-7,'11:00 am','Done','Wants a bigger box')}),
 L(112,'Ayesha Siddiqui','Lahore','Facebook','Glide 60','Cash','Won','Hina Tariq',22,null,'',rd(-18,'5:00 pm','Done','Liked it')),
 L(113,'Rehman Traders','Lahore','WhatsApp','Cargo 90','Cash','Won','Zain Abbas',19,null,'',{qty:2,...rd(-16,'2:00 pm','Done','Liked it')}),
 L(114,'Bilal Hussain','Rawalpindi','Walk-in','City 70','Installment','Won','Kashif Mehmood',40,null,'',rd(-39,'1:00 pm','Done','Liked it')),
 L(115,'Saleem Akhtar','Lahore','Referral','Pro 100','Cash','Won','Hina Tariq',12,null,'',rd(-10,'4:00 pm','Done','Liked it')),
 L(116,'Omar Farooq','Lahore','Website','City 70','Cash','Won','Kashif Mehmood',8,null,'',rd(-6,'6:30 pm','Done','Liked it')),
 L(117,'Waqar Ahmed','Lahore','Facebook','City 70','Cash','Lost','Zain Abbas',21,null,'',{lost:'Price too high'}),
 L(118,'Junaid Iqbal','Gujrat','Website','Pro 100','Installment','Lost','Kashif Mehmood',30,null,'',{lost:'Bought from another showroom'}),
 L(119,'Hamid Ali','Lahore','Facebook','City 70','Installment','Lost','Zain Abbas',26,null,'',{lost:'No response'})];
 leads.forEach(l=>{if(l.stage!='New')l.hist.push({d:l.created+DAY*.4,t:'Call answered, requirement noted by '+l.owner});if(l.ride)l.hist.push({d:l.ride.d,t:l.ride.st=='Done'?'Test ride done: '+l.ride.fb:'Test ride booked, '+l.ride.time})});
 const Q=(id,lead,status,d,inst=0,disc=0)=>({id,lead,model:leads.find(l=>l.id==lead).model,qty:leads.find(l=>l.id==lead).qty||1,status,date:day(d),inst,disc,...(status=='Accepted'?{sign:'Signed on phone'}:{})});
 const quotes=[Q(2041,108,'Viewed',-2),Q(2042,109,'Sent',-4,12),Q(2043,110,'Viewed',-5,12),Q(2044,111,'Sent',-3),Q(2030,112,'Accepted',-15),Q(2031,113,'Accepted',-12,0,2),Q(2022,114,'Accepted',-36,6),Q(2036,115,'Accepted',-6),Q(2038,116,'Accepted',-2)];
 const O=(id,lead,quote,step,start)=>({id,lead,quote,step,start:day(start),checks:{},bike:step>1?['CH-26'+id+'7','MT-'+id+'3','BT-'+id+'9']:null}),orders=[O(505,116,2038,1,-2),O(504,115,2036,3,-5),O(503,113,2031,4,-11),O(502,112,2030,5,-14),O(498,114,2022,5,-35)];
 orders.forEach(o=>{for(let i=0;i<o.step;i++)CHECKS[i].forEach((_,j)=>o.checks[i+'-'+j]=1)});
 return{v:1,leads,quotes,orders,pays:{},models:{'City 70':{k:'Motorcycle',p:189000,r:70,s:55},'Pro 100':{k:'Motorcycle',p:265000,r:100,s:75},'Glide 60':{k:'Scooter',p:175000,r:60,s:50},'Cargo 90':{k:'Delivery bike',p:295000,r:90,s:55}},
 chats:{102:[['i','Assalam o alaikum, scooter ki price kya hai?'],['a','Wa alaikum assalam! Glide 60 scooter ki price Rs 175,000 hai aur ek charge mein 60 km chalta hai. Aap ka naam aur sheher kya hai?'],['i','Sadia Noor, Islamabad. Test ride ho sakti hai?'],['a','Ji Sadia sahiba, test ride free hai. Kal shaam 5 baje theek rahega?']],
 101:[['i','City 70 installment pe mil jayega?'],['a','Ji bilkul. City 70 ke liye 30% advance, phir 6 ya 12 mahine ki installment. Aap kis sheher se hain?'],['i','Lahore']],
 108:[['o','Imtiaz sahib, your quotation for Pro 100 is attached.'],['i','Thank you. What is the battery warranty?']],
 110:[['i','12 month plan bhej dein'],['o','Ji Kamran sahib, quotation mein 12 month plan bhej diya hai.']]},
 set:{co:'Your EV Showroom',phone:'0300-0000000',city:'Lahore',reg:9500,adv:30,mark:1.5,war:'3 years or 30,000 km',comm:1},
 auto:{reply:1,assign:1,follow:1,ride:1,quote:1,pay:1}}};
const AUTO=[['reply','Reply to new WhatsApp leads','The AI Agent answers in Urdu, Roman Urdu or English from your price list'],['assign','Assign leads fairly','New leads go to the salesperson with the fewest open leads'],['follow','Follow-up reminder','Shows who to call today and which follow-ups are late'],['ride','Test ride reminder','Shows today\'s test rides before the customer arrives'],['quote','Quotation reminder','Shows quotations the customer opened but did not sign'],['pay','Payment reminder','Shows payments that are due or late']];
