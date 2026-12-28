// ---------- Sample data (all names, phones and figures are invented) ----------
const DAY=864e5, T0=new Date(new Date().toDateString()).getTime();
const day=n=>T0+n*DAY;
const STAGES=['New','Contacted','Survey','Quotation','Negotiation','Won','Lost'];
const SOURCES=['Facebook','WhatsApp','Website','Referral','Walk-in','Google'];
const LOST=['Price too high','Went to competitor','Postponed','No response','Roof not suitable'];
const DISCOS=['LESCO','IESCO','FESCO','GEPCO','MEPCO','K-Electric','PESCO','HESCO'];
const TEAM=[{n:'Hina Tariq',r:'Sales',t:6000000},{n:'Kashif Mehmood',r:'Sales',t:5000000},{n:'Zain Abbas',r:'Sales',t:4000000},{n:'Imran Shah',r:'Surveyor',t:0},{n:'Team A (Rashid)',r:'Installer',t:0},{n:'Team B (Naveed)',r:'Installer',t:0}];
const SALES=TEAM.filter(x=>x.r=='Sales').map(x=>x.n);
const STEPS=['Advance received','Material ordered','Structure','Panels fixed','Inverter & wiring','Testing','Net billing','Handover'];
const CHECKS=[['Contract signed','Advance received in bank or cash'],['Panels delivered','Inverter delivered','Structure and cables delivered'],['Structure fixed and levelled','Waterproofing done at anchor points'],['Panels fixed','Panel serial numbers scanned'],['Inverter mounted','DC and AC wiring done','Earthing and breakers installed'],['Voltage and earthing tested','Generation shown on app'],['Net billing file submitted','Bi-directional meter installed'],['Customer trained on app','Warranty cards handed over','Final payment received']];
// NEPRA Prosumer Regulations 2026 (SRO 251(I)/2026): working-day limits per step
const NB=[['File submitted',5,'DISCO checks the file'],['Initial review',15,'DISCO technical review'],['Agreement signed',7,'Five-year agreement'],['Demand note issued',7,'DISCO sends the connection estimate'],['Demand note paid',7,'Customer pays the estimate'],['Meter installed',15,'Bi-directional meter and commissioning'],['NEPRA concurrence',7,'System can export units']];
const seed=()=>{
 const L=(id,name,phone,city,src,type,units,kw,stage,owner,age,next,note,x={})=>({id,name,phone,city,src,type,units,kw,stage,owner,created:day(-age),next:next==null?null:day(next),note,hist:[{d:day(-age),t:'Lead received from '+src}],...x});
 const sv=(d,s,o={})=>({date:day(d),status:s,roof:'RCC flat roof',area:900,dir:'South',shade:'None',phase:'Three phase',load:10,disco:'LESCO',meter:'',age:'12 years',xfmr:'50 kVA, about 40% used',photos:[],...o});
 const leads=[
 L(101,'Ahmed Raza','0300-0000101','Lahore','Facebook','Home',1150,10,'New','Hina Tariq',0,0,'Wants on-grid price, bill about Rs 55,000'),
 L(102,'Sadia Noor','0300-0000102','Islamabad','WhatsApp','Home',620,6,'New','Kashif Mehmood',0,0,'Asked for battery backup in Urdu chat',{disco:'IESCO'}),
 L(103,'Bismillah Rice Mill','0300-0000103','Gujranwala','Google','Commercial',9800,80,'New','Zain Abbas',1,0,'Three-phase, daytime load'),
 L(104,'Usman Ghani','0300-0000104','Lahore','Website','Home',900,8,'Contacted','Hina Tariq',3,-1,'Call after 6 pm'),
 L(105,'Al Noor School','0300-0000105','Faisalabad','Referral','Commercial',3400,30,'Contacted','Zain Abbas',4,1,'Principal wants a site visit'),
 L(106,'Farah Naz','0300-0000106','Rawalpindi','Facebook','Home',540,5,'Contacted','Kashif Mehmood',5,-2,'Compare on-grid and hybrid'),
 L(107,'Tariq Mahmood','0300-0000107','Lahore','Walk-in','Home',1400,12,'Survey','Hina Tariq',6,0,'Survey today 4 pm',{survey:sv(0,'Scheduled')}),
 L(108,'City Pharmacy','0300-0000108','Multan','Google','Commercial',1750,15,'Survey','Zain Abbas',7,1,'Cold storage needs backup',{survey:sv(-1,'Done',{disco:'MEPCO',load:15,area:1200,shade:'Water tank on west side'})}),
 L(109,'Dr. Imtiaz Khan','0300-0000109','Lahore','Referral','Home',1200,10,'Quotation','Hina Tariq',9,0,'Reviewing two options',{survey:sv(-5,'Done')}),
 L(110,'Green Valley Farm','0300-0000110','Sahiwal','Facebook','Agriculture',2900,25,'Quotation','Kashif Mehmood',11,-1,'Tube well, needs DC pump option',{survey:sv(-6,'Done',{disco:'MEPCO',load:25,area:3000,roof:'Ground mount'})}),
 L(111,'Nadia Hussain','0300-0000111','Karachi','Website','Home',700,6,'Quotation','Kashif Mehmood',8,2,'Waiting for husband to confirm',{survey:sv(-4,'Done',{disco:'K-Electric',load:6})}),
 L(112,'Hotel Sunrise','0300-0000112','Islamabad','Google','Commercial',5900,50,'Negotiation','Zain Abbas',16,0,'Asked for 4% discount',{survey:sv(-11,'Done',{disco:'IESCO',load:60,area:5200})}),
 L(113,'Kamran Yousaf','0300-0000113','Lahore','Referral','Home',1350,12,'Negotiation','Hina Tariq',13,1,'Wants 12 month installments',{survey:sv(-9,'Done',{load:12})}),
 L(114,'Bilal Textile','0300-0000114','Faisalabad','Referral','Commercial',6100,50,'Won','Zain Abbas',48,null,'',{survey:sv(-42,'Done',{disco:'FESCO',load:75,area:6000})}),
 L(115,'Ayesha Siddiqui','0300-0000115','Lahore','Facebook','Home',1180,10,'Won','Hina Tariq',34,null,'',{survey:sv(-30,'Done')}),
 L(116,'Rehman Residence','0300-0000116','Lahore','WhatsApp','Home',1700,15,'Won','Hina Tariq',26,null,'',{survey:sv(-22,'Done',{load:15})}),
 L(117,'Metro Bakers','0300-0000117','Rawalpindi','Walk-in','Commercial',2300,20,'Won','Kashif Mehmood',19,null,'',{survey:sv(-15,'Done',{disco:'IESCO',load:20})}),
 L(118,'Saleem Akhtar','0300-0000118','Lahore','Google','Home',600,5,'Won','Kashif Mehmood',95,null,'',{survey:sv(-90,'Done',{load:5})}),
 L(119,'Waqar Ahmed','0300-0000119','Lahore','Facebook','Home',480,5,'Lost','Zain Abbas',21,null,'',{lost:'Price too high'}),
 L(120,'Fatima Traders','0300-0000120','Multan','Facebook','Commercial',1600,15,'Lost','Zain Abbas',27,null,'',{lost:'Went to competitor'}),
 L(121,'Junaid Iqbal','0300-0000121','Gujrat','Website','Home',820,8,'Lost','Kashif Mehmood',30,null,'',{lost:'Postponed'})];
 leads.forEach(l=>{if(l.stage!='New'){l.hist.push({d:l.created+DAY*.4,t:'Call answered, requirement noted by '+l.owner})}if(l.survey){l.hist.push({d:l.survey.date,t:l.survey.status=='Done'?'Site survey completed by Imran Shah':'Site survey booked with Imran Shah'})}});
 const Q=(id,lead,type,status,d,disc=0,bat=0)=>({id,lead,type,bat,status,date:day(d),disc,margin:18,inst:0,views:status=='Draft'?0:2});
 const quotes=[Q(2041,109,'On-grid','Viewed',-3),Q(2042,109,'Hybrid','Sent',-3,0,5),Q(2043,110,'On-grid','Sent',-4),Q(2044,111,'Hybrid','Viewed',-2,0,5),Q(2045,112,'On-grid','Sent',-6,2),Q(2046,113,'Hybrid','Viewed',-5,0,10),Q(2030,114,'On-grid','Accepted',-38,3),Q(2033,115,'On-grid','Accepted',-27),Q(2036,116,'Hybrid','Accepted',-19,0,10),Q(2038,117,'On-grid','Accepted',-12),Q(2012,118,'On-grid','Accepted',-88)];
 quotes.filter(q=>q.status=='Accepted').forEach(q=>q.sign='Signed on phone');
 const P=(id,lead,quote,step,team,start,nb,since)=>({id,lead,quote,step,team,start:day(start),nb,since:day(since),checks:{},serials:[],amc:null});
 const projects=[P(501,114,2030,6,'Team A (Rashid)',-36,1,-9),P(502,115,2033,6,'Team B (Naveed)',-25,4,-3),P(503,116,2036,3,'Team A (Rashid)',-17,-1,0),P(504,117,2038,1,'Team B (Naveed)',-10,-1,0),P(490,118,2012,8,'Team B (Naveed)',-86,7,-30)];
 projects.forEach(p=>{for(let i=0;i<Math.min(p.step,8);i++)CHECKS[i].forEach((_,j)=>p.checks[i+'-'+j]=1);if(p.step>3)p.serials=['INV-SG-'+p.id+'07','PNL-590-'+p.id+'001 to '+p.id+'0'+(p.id==501?85:17)]});
 projects[4].amc={visits:4,done:1,next:day(12),fee:24000,end:day(280)};
 return {v:3,leads,quotes,projects,
 tickets:[{id:71,lead:118,t:'App shows low generation',pr:'Medium',st:'Open',d:day(-1),by:'Team B (Naveed)'},{id:70,lead:115,t:'Breaker trips at noon',pr:'High',st:'In progress',d:day(-2),by:'Team B (Naveed)'}],
 chats:{102:[['i','Assalam o alaikum, 6kW ka solar kitne ka hai? Battery bhi chahiye'],['a','Wa alaikum assalam Sadia sahiba! 6 kW hybrid system 5 kWh battery ke saath taqreeban Rs 10.5 se 13 lakh mein aata hai. Aap ka mahana bijli ka bill ya units kitne hain?'],['i','620 units aate hain, ghar Islamabad mein hai'],['a','Shukriya. 620 units ke liye 6 kW theek rahega. Hamari team free site survey karti hai. Kal 4 baje ka time theek hai?']],
 101:[['i','Price for 10kW on grid please'],['a','Thank you Ahmed sahib. A 10 kW on-grid system is usually Rs 12 to 14.8 lakh installed. May I know your city and monthly units?'],['i','Lahore, about 1150 units']],
 109:[['o','Dr. sahib, both quotations are attached. Hybrid gives you backup during load shedding.'],['i','Hybrid mein battery ki warranty kitni hai?']],
 113:[['i','12 month installments ho sakti hain?'],['a','Ji Kamran sahib, installment plan available hai. Hina aap ko poora plan bhejengi.']]},
 pays:{},manual:[],prices:{panel:39,ongrid:26000,ongridB:25000,hybrid:40000,hybridB:30000,battery:54000,structure:8500,cables:9000,install:8000,fileFee:35000},
 set:{co:'Your Solar Company',phone:'0300-0000000',city:'Lahore',tariff:45,buyback:10,yield:120,panelW:590,comm:1.5},
 auto:{reply:1,assign:1,follow:1,quote:1,nb:1,pay:1,amc:1,review:1},log:[]};
};
const AUTO=[['reply','Reply to new WhatsApp leads','The AI Agent answers in Urdu, Roman Urdu or English and asks for monthly units'],['assign','Assign leads fairly','New leads go to the salesperson with the fewest open leads'],['follow','Follow-up reminder','Reminds the salesperson when a follow-up is due or missed'],['quote','Quotation nudge','Drafts a polite message when a quotation has no answer for 2 days'],['nb','Net billing deadline alert','Warns when DISCO crosses the time limit for a step'],['pay','Payment reminder','Reminds the customer 3 days before a payment is due'],['amc','Maintenance reminder','Books cleaning and service visits before they are due'],['review','Review and referral','Asks for a Google review and a referral after handover']];
