// ---------- Sample data (all people, phones, companies and prices are invented) ----------
const DAY=864e5,T0=new Date(new Date().toDateString()).getTime(),day=n=>T0+n*DAY;
const PROD={'Volt 70 eBike':195000,'City Scooter S2':175000,'Cargo E-Loader':385000};
const TEAM=['Bilal Ahmed','Sana Tariq','Hamid Raza'],CITY=['Lahore','Multan','Faisalabad','Karachi','Islamabad','Sialkot','Gujranwala','Peshawar'];
const HEAT={hot:'Hot',warm:'Warm',cold:'Cold'};
const seed=()=>{
 const F=['Ahsan','Rabia','Tahir','Noman','Hira','Waqas','Saad','Mehwish','Junaid','Kashif','Amna','Rizwan','Farah','Adeel','Usama','Nida'],G=['Butt','Chaudhry','Qureshi','Mirza','Siddiqui','Awan','Bhatti','Shah'],K=Object.keys(PROD);
 // d = day of the visit, next = day of the next call, st = Open, Called or Won
 const vi=(id,name,city,co,p,q,ask,fb,heat,by,d,next,st='Open',sold=null)=>({id,name,phone:'0300-0000'+(100+id),city,co,p,q,ask,fb,heat,by,d,next,st,sold});
 const lead=[
  vi(1,'Zahid Mehmood','Multan','Mehmood Motors',K[0],40,190000,'Wants dealer rate and delivery in Multan','hot',0,-4,0),
  vi(2,'Ayesha Farooq','Lahore','Bright School System',K[1],10,170000,'Staff scooters, asked about battery warranty','hot',1,-3,-1),
  vi(3,'Imran Saleem','Faisalabad','Saleem Traders',K[2],6,385000,'Liked the loader, asked for a test drive','warm',2,-3,0),
  vi(4,'Naveed Anjum','Karachi','Swift Riders',K[0],25,188000,'Rider fleet, wants monthly payments','hot',0,-4,null,'Won',{q:25,price:188000,d:-1}),
  vi(5,'Shazia Malik','Islamabad','Green Cafe',K[1],3,175000,'Delivery scooters for a cafe','warm',1,-2,2),
  vi(6,'Omer Latif','Gujranwala','Latif Autos',K[0],50,186000,'Showroom owner, ready to stock','hot',2,-3,null,'Won',{q:50,price:186000,d:-1})];
 for(let i=0;i<42;i++){const heat=i%7==0?'warm':'cold';lead.push(vi(7+i,F[i%16]+' '+G[(i*3+(i>>4))%8],CITY[(i*5)%8],'',K[i%3],1,PROD[K[i%3]],['Looking for a family bike','Asked about charging time','Asked about installments','Only wanted a brochure'][i%4],heat,[0,1,0,2,1][i%5],-4+(i*7)%3,heat=='warm'?3+i%4:null))}
 const co=['Volt Motors','Green Wheels','Sun Power House','Battery Point','Rapid Chargers','Metro Autos','City Loaders','Smart Parts'],stalls=[];
 ['A','B','C'].forEach((r,y)=>{for(let i=1;i<=6;i++){const k=y*6+i-1,b=[0,1,2,4,5,7,8,11][k<18?[0,1,2,4,5,7,8,11].indexOf(k):-1],n=[0,1,2,4,5,7,8,11].indexOf(k),price=[180000,140000,100000][y];stalls.push({no:r+i,price,co:n<0?'':co[n],phone:n<0?'':'0300-0000'+(300+n),paid:n<0?0:n%3==1?price/2:price,d:n<0?null:-20+n})}});
 const regs=Array.from({length:86},(_,i)=>({id:1001+i,name:F[(i*5)%16]+' '+G[(i*3+(i>>3))%8],phone:'0300-0000'+(500+i),type:i%9==4?'VIP':'Visitor',fee:i%9==4?1500:500,d:-12+(i%12),at:i<52?`${10+(i>>4)}:${String((i*7)%60).padStart(2,'0')}`:''}));
 return{v:1,set:{co:'City EV Motors',expo:'Lahore Auto and EV Show',org:'City Expo Events',event:'City EV Expo',margin:12},lead,stalls,regs,
 cost:[[-30,'Stall space',600000],[-8,'Branding and display',350000],[-5,'Team travel and hotel',180000],[-5,'Bike transport',120000]],
 ocost:[[-25,'Hall rent, advance',400000],[-10,'Printing and badges',85000],[-3,'Gate and security staff',60000]],n:{lead:49,reg:1087}}};
