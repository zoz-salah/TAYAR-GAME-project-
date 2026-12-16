/* Original procedural illustration, no external assets. */
const $=id=>document.getElementById(id);
const rect=(c,x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
function poly(c,pts,color){c.fillStyle=color;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
function ellipse(c,x,y,rx,ry,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()}
function text(c,s,x,y,size,color='#fff',align='center',weight='bold'){c.font=`${weight} ${size}px Tahoma,Arial`;c.textAlign=align;c.fillStyle=color;c.fillText(s,x,y)}
function line(c,x,y,a,b,color,w=2){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
function person(c,x,y,scale,jacket=false,mom=false,sleep=false){c.save();c.translate(x,y);c.scale(scale,scale);if(sleep)c.rotate(-Math.PI/2);ellipse(c,0,0,38,9,'#0003');if(mom){poly(c,[[-27,-110],[27,-110],[42,-12],[-42,-12]],'#343d31');ellipse(c,0,-139,30,39,'#ded1ac');ellipse(c,0,-133,19,25,'#b87951');rect(c,-17,-112,34,10,'#ded1ac');line(c,-18,-130,-4,-131,'#5e3e33',2);line(c,5,-131,18,-130,'#5e3e33',2);line(c,-8,-119,8,-119,'#6e4037',2);line(c,27,-90,47,-63,'#b87951',11);line(c,47,-63,57,-93,'#b87951',10);rect(c,-29,-12,20,10,'#201d19');rect(c,9,-12,20,10,'#201d19');}else{poly(c,[[-23,-77],[23,-77],[18,-7],[4,-7],[0,-50],[-6,-7],[-19,-7]],'#324c73');rect(c,-23,-7,24,9,'#1f2221');rect(c,3,-7,24,9,'#1f2221');poly(c,[[-28,-128],[28,-128],[24,-72],[-24,-72]],jacket?'#f36b30':'#368750');line(c,-26,-120,-41,-88,jacket?'#f36b30':'#368750',17);line(c,-41,-88,-34,-70,'#b77a51',10);line(c,26,-120,43,-91,jacket?'#f36b30':'#368750',17);line(c,43,-91,37,-72,'#b77a51',10);rect(c,-8,-144,16,18,'#ad6b48');ellipse(c,0,-159,25,31,'#c7875c');poly(c,[[-25,-162],[-32,-185],[-19,-194],[-27,-224],[-7,-209],[2,-235],[13,-215],[28,-224],[34,-195],[25,-162],[18,-183],[-13,-182]],'#222421');line(c,-13,-160,-5,-161,'#222421',3);line(c,6,-161,14,-160,'#222421',3);line(c,-6,-145,7,-146,'#763e37',2);if(jacket){line(c,0,-126,0,-73,'#722d24',2);text(c,'tayar',12,-107,9,'#fff')}}c.restore()}
function bike(c,x,y,s,side=false){c.save();c.translate(x,y);c.scale(s,s);if(side){ellipse(c,-59,0,26,26,'#252a28');ellipse(c,57,0,26,26,'#252a28');ellipse(c,-59,0,13,13,'#9ba49a');ellipse(c,57,0,13,13,'#9ba49a');line(c,-59,0,-15,-38,'#424a47',8);line(c,57,0,31,-53,'#d4d3bb',8);poly(c,[[-45,-37],[-9,-61],[33,-50],[10,-12],[-28,-12]],'#aa2e27');rect(c,-46,-58,51,12,'#272828');rect(c,-66,-100,50,42,'#f47738');text(c,'tayar',-41,-75,14);line(c,30,-54,45,-72,'#2b302d',5);ellipse(c,36,-51,9,8,'#f8e7a6');}else{ellipse(c,0,10,63,13,'#0005');rect(c,-12,-28,24,41,'#151b1b');ellipse(c,0,-1,17,35,'#232929');poly(c,[[-33,-65],[33,-65],[21,-12],[-21,-12]],'#b63b2d');rect(c,-29,-34,58,13,'#303632');rect(c,-24,-32,48,8,'#ff524c');rect(c,-13,-18,26,8,'#e5d7b4');line(c,-27,-62,-54,-78,'#303632',7);line(c,27,-62,54,-78,'#303632',7);ellipse(c,-56,-81,12,5,'#bac6bc');ellipse(c,56,-81,12,5,'#bac6bc');}c.restore()}
// Illustrated apartment: layered lighting, furniture, fabrics and street view.
function storyArt(canvas,stage){
  const c=canvas.getContext('2d');c.save();c.scale(canvas.width/850,canvas.height/560);
  const night=stage===3, sky=night?'#172943':'#a8d5df';
  let wall=c.createLinearGradient(0,0,850,400);wall.addColorStop(0,night?'#20324b':'#f5dfb5');wall.addColorStop(1,night?'#384457':'#b89161');rect(c,0,0,850,560,wall);
  rect(c,0,377,850,183,night?'#393a45':'#b18b62');rect(c,0,373,850,10,'#705237');
  for(let i=-3;i<13;i++)line(c,425+i*55,380,425+i*145,560,'#654c3a55',1.5);
  for(let y of [399,435,486,550])line(c,0,y,850,y,'#654c3a55',2);
  // Window and striped curtains, framed city outside.
  rect(c,58,51,257,238,'#755539');rect(c,68,61,237,218,sky);
  ellipse(c,250,102,24,24,night?'#f4eed1':'#ffe09b');
  for(let i=0;i<9;i++){let x=70+i*26,bh=46+(i*37)%85;rect(c,x,277-bh,25,bh,night?'#364457':i%2?'#c0a78a':'#a38f7a');for(let j=0;j<3;j++)for(let k=0;k<3;k++)rect(c,x+4+j*6,280-bh+k*12,3,6,night?'#eab66c':'#6e7a7a')}
  rect(c,182,61,7,218,'#795c43');rect(c,68,161,237,7,'#795c43');rect(c,45,44,283,8,'#6a4937');
  for(let i=0;i<6;i++){poly(c,[[42+i*8,52],[54+i*8,52],[61+i*5,278],[35+i*6,278]],i%2?'#b84632':'#d36b4a');poly(c,[[270+i*8,52],[282+i*8,52],[315+i*5,278],[289+i*6,278]],i%2?'#b84632':'#d36b4a')}
  rect(c,53,281,269,10,'#e4c9a0');
  // Wardrobe with inset doors and brass handles.
  rect(c,650,75,155,292,'#49332555');rect(c,638,64,155,297,'#795239');rect(c,645,71,141,12,'#ba9169');
  for(let x of [649,721]){rect(c,x,89,63,254,'#9f7550');rect(c,x+6,98,51,228,'#bd9267');rect(c,x+11,104,41,216,'#a97d53');ellipse(c,x+48,208,4,7,'#e8bd65')}
  // Wall clock and family frame, a table lamp and woven carpet.
  rect(c,380,65,118,92,'#62452e');rect(c,388,73,102,76,'#f4e6c2');text(c,'بسم الله',439,118,24,'#345a45');
  ellipse(c,562,91,28,28,'#724c35');ellipse(c,562,91,23,23,'#faf0d3');line(c,562,91,553,76,'#3e3b35',3);line(c,562,91,575,91,'#3e3b35',2);
  poly(c,[[158,443],[525,443],[650,535],[64,535]],night?'#5f3c42':'#a64c36');poly(c,[[181,454],[506,454],[596,523],[112,523]],'#d6a76c');poly(c,[[205,462],[487,462],[558,515],[151,515]],'#754239');for(let i=0;i<5;i++)ellipse(c,217+i*67,489,22,9,'#d7ae77');
  rect(c,465,333,88,77,'#865b3e');rect(c,458,329,102,10,'#b98a59');rect(c,475,347,68,20,'#a57650');ellipse(c,509,358,4,4,'#e7bd6d');line(c,510,328,510,286,'#76543b',5);poly(c,[[487,285],[534,285],[546,316],[475,316]],'#e4b66b');
  // Bed, mattress, pillow and embroidered cover.
  rect(c,88,299,35,130,'#6b4833');rect(c,86,314,46,16,'#ae8056');rect(c,103,372,331,77,'#6d4934');rect(c,104,360,333,51,'#e7d9be');ellipse(c,155,377,51,19,'#fff0d5');rect(c,111,448,14,31,'#563b2c');rect(c,414,448,14,31,'#563b2c');
  if(stage===0||stage===3){person(c,293,382,.70,false,false,true);rect(c,201,379,233,46,night?'#526b92':'#4c927a');for(let i=0;i<6;i++)line(c,209+i*42,385,209+i*42,421,'#e7dfba70',2);rect(c,201,379,233,7,'#d7c08e');person(c,585,468,1.32,false,true);}
  else if(stage===1){rect(c,202,379,230,40,'#4c927a');person(c,362,479,1.52,false);person(c,582,472,1.26,false,true);rect(c,685,308,67,64,'#f2793d');text(c,'طلبات',718,343,17);}
  else{ // Outside, a different shot when the jacket is on.
    rect(c,0,0,850,560,'#b4d3d8');rect(c,0,338,850,222,'#b39d82');
    for(let i=0;i<5;i++){let x=i*177;rect(c,x,35+(i%2)*34,164,305-(i%2)*34,['#c4936b','#d5b085','#af896d','#e2c69d','#bba081'][i]);for(let j=0;j<4;j++)for(let k=0;k<3;k++){rect(c,x+17+k*47,83+j*55,30,38,'#597277');rect(c,x+15+k*47,115+j*55,34,5,'#dfd0b0')}}
    rect(c,0,338,850,15,'#e8d3a7');rect(c,0,353,850,207,'#646365');line(c,0,510,850,510,'#e5cc79',5);rect(c,34,256,155,34,'#21694f');text(c,'قهوة بنها',111,279,22);rect(c,34,290,155,53,'#4b4640');
    person(c,328,485,1.55,true);bike(c,617,478,1.62,true);
  }
  if(night)rect(c,0,0,850,560,'#10213a30');c.restore();
}

// Driving: continuous motion, lane interpolation, multiple traffic speeds,
// different city scenery and destination arrival environments.
let lane=0,lanePosition=0,phase=0,lastFrame=0,driving=false,tripTarget='',roadClock=480,scenePlace=0,travel=0;
let rideSpeed=0, throttle=false, braking=false, passed=0, hits=0, hitCooldown=0, aiCooldown=0, rideCars=[];
function steer(d){if(driving && mode==='manual')lane=Math.max(-1,Math.min(1,lane+d));}
function resetRide(){rideSpeed=64;throttle=false;braking=false;lane=0;lanePosition=0;hitCooldown=0;aiCooldown=0;
 rideCars=traffic.slice(0,7).map((v,i)=>({...v,z:.12+i*.087,lane:[0,-1,1,0,1,-1,0][i],speed:26+(i*13)%34,checked:false}));
}
function updateRide(dt){
 if(!driving)return;
 hitCooldown=Math.max(0,hitCooldown-dt);aiCooldown=Math.max(0,aiCooldown-dt);
 let ai=mode==='ai', quick=ai&&$('fast').checked;
 if(ai&&aiCooldown===0){
   // Choose the lane with the largest free gap; prefer the current lane on ties.
   let gap=l=>Math.min(1.1,...rideCars.filter(v=>v.lane===l&&v.z>.43&&v.z<.96).map(v=>.94-v.z));
   let candidates=[lane,...[-1,0,1].filter(l=>l!==lane&&Math.abs(l-lane)===1)].sort((a,b)=>gap(b)-gap(a));
   if(gap(lane)<.34&&gap(candidates[0])>gap(lane)+.08){lane=candidates[0];aiCooldown=280;}
 }
 let target=hitCooldown>0?24:ai?((rideCars.some(v=>v.lane===lane&&v.z>.70&&v.z<.94))?42:83):braking?12:throttle?105:65;
 rideSpeed+=(target-rideSpeed)*Math.min(1,dt*(braking?.006:.0028));
 let factor=quick?3.3:1;
 for(let v of rideCars){
   let old=v.z;v.z+=dt*.00043*(rideSpeed-v.speed)/60*factor;
   if(old<.91&&v.z>=.91&&!v.checked){v.checked=true;
      if(Math.abs(lanePosition-v.lane)<.52){hits++;hitCooldown=1100;rideSpeed=22;rideFX('hit');}
      else passed++;
   }
   if(v.z>1.08){v.z=.10+Math.random()*.17;v.lane=[-1,0,1][Math.floor(Math.random()*3)];v.speed=23+Math.random()*37;v.checked=false;}
   if(v.z<.03){v.z=.05;v.checked=false;}
 }
 $('passCount').textContent='تجاوزات '+passed;$('hitCount').textContent='احتكاكات '+hits;
 let danger=rideCars.some(v=>v.lane===lane&&v.z>.67&&v.z<.94);
 $('trafficWarning').textContent=hitCooldown?'⚠ احتكاك! خفّ السرعة':danger?'⚠ عربية قدامك — غيّر حارة':'✓ الطريق مفتوح';
 $('trafficWarning').classList.toggle('danger',!!hitCooldown||danger);
 $('speed').textContent=String(Math.round(rideSpeed));updateEngineSound();
}
const traffic=Array.from({length:11},(_,i)=>({offset:(i*.127+.13)%1,lane:(i%3)-1,rate:.65+(i%4)*.16,kind:i%4,color:['#e1d7bd','#367d8c','#a93c30','#d7b350','#4b658e','#ddd3b0'][i%6]}));
const scenery=[['بنها','كشري بنها','الموقف الجديد'],['العبور','سوق العبور','الحي الأول'],['الجيزة','ميدان الجيزة','الأهرامات'],['الطالبية','عصير قصب','شارع الطالبية'],['الوراق','قهوة النيل','كورنيش الوراق'],['شبرا الخيمة','ورشة المعلم','شبرا'],['قليوب','فول وطعمية','طريق قليوب'],['طنطا','حلاوة المولد','السيد البدوي'],['قويسنا','أرض زراعية','قويسنا'],['طوخ','فرن بلدي','طوخ'],['عين شمس','سوق عين شمس','الميدان'],['مدينة نصر','مطعم الحي','شارع الطيران'],['مصر الجديدة','كافيه','الكوربة'],['المعادي','قهوة على النيل','الكورنيش'],['المنيب','موقف المنيب','الدائري'],['فيصل','كشري فيصل','شارع فيصل'],['الهرم','بازار الهرم','الأهرامات'],['أكتوبر','مول أكتوبر','الحي السابع'],['الحصري','مطعم الحصري','الميدان'],['الشيخ زايد','كافيه زايد','الحديقة'],['الدقي','صيدلية','ميدان الدقي']];
function drawVehicle(c,x,y,s,v,night){
 c.save();c.translate(x,y);c.scale(s,s);let tall=v.kind===0||v.kind===2,H=tall?90:65;
 ellipse(c,0,5,50,10,'#10101065');rect(c,-43,-17,14,25,'#202526');rect(c,29,-17,14,25,'#202526');
 poly(c,[[-47,-12],[-43,-H+10],[-30,-H],[30,-H],[43,-H+10],[47,-12]],v.color);
 poly(c,[[-33,-H+8],[33,-H+8],[37,-H+34],[-37,-H+34]],'#233946');line(c,-30,-H+11,28,-H+29,'#9fbfc466',3);
 rect(c,-44,-28,88,18,'#3f4345');rect(c,-40,-25,18,8,'#ed5142');rect(c,22,-25,18,8,'#ed5142');if(night){ellipse(c,-31,-21,14,10,'#ff473b44');ellipse(c,31,-21,14,10,'#ff473b44')}
 rect(c,-15,-19,30,10,'#e6e1cb');rect(c,-15,-19,30,3,'#6caed0');if(v.kind===0)text(c,'ميكروباص',0,-38,10,'#f7f0dc');if(v.kind===2){rect(c,-40,-H-18,80,18,'#876d42');for(let j=-32;j<40;j+=16)line(c,j,-H-18,j,-H,'#c1a47a',2)}c.restore();
}
function roadArt(timestamp){
 const c=$('roadCanvas').getContext('2d'),w=960,h=520,dt=Math.min(100,timestamp-lastFrame||16);lastFrame=timestamp;
 if(driving){updateRide(dt);lanePosition+=(lane-lanePosition)*Math.min(1,dt*.009);travel+=dt*.00022;phase=(phase+dt*.00036*rideSpeed/65)%1}
 let id=scenePlace;if(driving&&typeof activeLeg!=='undefined'&&activeLeg&&tripProgress>.72)id=activeLeg.destination;
 const area=scenery[id]||scenery[0],rural=[0,6,7,8,9].includes(id),nile=[4,13,14].includes(id),pyramid=[2,15,16].includes(id),modern=[1,11,12,17,18,19,20].includes(id);
 const hour=(roadClock/60)%24,night=hour>=19||hour<6,dusk=hour>=17&&hour<19,horizon=192;
 let sky=c.createLinearGradient(0,0,0,260);sky.addColorStop(0,night?'#101d38':dusk?'#8d6c75':'#91bdcf');sky.addColorStop(1,night?'#4c5167':dusk?'#ffc18b':'#ead5a4');rect(c,0,0,w,h,sky);
 ellipse(c,night?795:180,62,31,31,night?'#efe3b9':'#ffe6a7');if(night)for(let i=0;i<32;i++)ellipse(c,(i*173)%960,(i*47)%135,1.3,1.3,'#e9dfc1');
 rect(c,0,horizon,w,330,rural?(night?'#344638':'#94a06a'):(night?'#42454c':'#b5a285'));
 if(pyramid){poly(c,[[55,190],[174,69],[284,190]],night?'#6e6a68':'#c9ad74');poly(c,[[174,69],[284,190],[224,190]],night?'#4a4a52':'#a88c5d');poly(c,[[245,190],[307,117],[370,190]],'#b5a078')}
 if(nile){rect(c,0,179,320,97,night?'#3b647b':'#7db6c3');for(let i=0;i<6;i++)line(c,12+i*39,199+(i%2)*15,43+i*39,199+(i%2)*15,'#c1d8d7',2)}
 for(let i=0;i<24;i++){let x=i*42-5,bh=(rural?18:35)+(i*37+id*19)%(rural?33:modern?114:78);if(pyramid&&i<9||nile&&i<7)continue;let shade=night?'#353e50':modern?['#c2b6a0','#a9aeb1','#d4c2a6'][i%3]:['#bba385','#cbad87','#a58e79'][i%3];rect(c,x,horizon-bh,38,bh,shade);for(let j=0;j<3;j++)for(let k=0;k<Math.floor(bh/15);k++)rect(c,x+5+j*11,horizon-bh+5+k*14,6,8,night&&((i+j+k)%3===0)?'#f5c46b':night?'#222c3b':'#657677')}
 // Distinct architectural features per region.
 if(rural){for(let i=0;i<7;i++){let x=26+i*47;line(c,x,191,x+5,124,'#79634a',6);for(let j=0;j<5;j++)line(c,x+5,124,x-27+j*14,103+(j%2)*20,'#406743',6)}}
 if(modern){rect(c,758,80,170,109,night?'#3b485c':'#a9b5b5');for(let i=0;i<7;i++)rect(c,767+i*22,86,14,95,night?'#26364a':'#6f8a99');rect(c,747,76,190,8,'#e4d4b5')}
 if(id===7){rect(c,80,99,112,91,'#bca681');ellipse(c,136,99,55,31,'#477f61');rect(c,203,56,14,134,'#c4b48e');poly(c,[[197,58],[210,30],[223,58]],'#4e8067')}
 const road=night?'#313744':'#62615d',edge=night?'#737577':'#d8c7a3';poly(c,[[455,horizon],[505,horizon],[950,h],[10,h]],road);poly(c,[[444,horizon],[455,horizon],[10,h],[0,h]],edge);poly(c,[[505,horizon],[516,horizon],[960,h],[950,h]],edge);
 const proj=(z,x)=>{let q=z*z;return [480+x*q,horizon+(h-horizon)*q]};
 for(let j=0;j<14;j++){let z=(j/14+phase)%1,z2=Math.min(1,z+.035);for(let side of [-1,1]){let a=proj(z,side*150),b=proj(z2,side*150);line(c,...a,...b,night?'#d4d0b6':'#f8edcc',Math.max(1,z*5))}}
 for(let j=0;j<12;j++){let z=(j/12+phase)%1,z2=Math.min(1,z+.07),a=proj(z,-450),b=proj(z2,-450);line(c,...a,...b,j%2?'#f4d38c':'#a08c70',Math.max(2,z*12))}
 // Side objects also move in perspective, not just the lane markings.
 let objects=Array.from({length:12},(_,i)=>({i,z:(i/12+phase*.92)%1})).sort((a,b)=>a.z-b.z);
 for(let {i,z} of objects){if(z<.07)continue;let side=i%2?1:-1,[x,y]=proj(z,side*500),s=.13+z*z;line(c,x,y,x,y-135*s,night?'#8c8c88':'#646b69',5*s);line(c,x,y-135*s,x-side*25*s,y-135*s,'#6b6e6b',4*s);ellipse(c,x-side*25*s,y-135*s,10*s,4*s,night?'#ffd68c':'#dad5bd');if(night)ellipse(c,x-side*25*s,y-135*s,31*s,18*s,'#ffd66a22');
 if(i%3===0&&!rural){let xx=x+side*55*s;rect(c,xx-53*s,y-67*s,106*s,67*s,night?'#555160':'#b59a79');rect(c,xx-50*s,y-64*s,100*s,18*s,i%2?'#9c533c':'#327b5d');text(c,i%2?area[1]:area[2],xx,y-51*s,Math.max(6,13*s),'#fff');rect(c,xx-40*s,y-40*s,29*s,40*s,'#37464a');rect(c,xx+7*s,y-40*s,33*s,40*s,'#37464a')}}
 // Cars with different speeds cross the screen bottom and are passed by the rider.
 let cars=(driving?rideCars:[]).filter(v=>v.z>.04&&v.z<1.03).sort((a,b)=>a.z-b.z);
 for(let v of cars){let [x,y]=proj(v.z,v.lane*292),s=.06+v.z*v.z;drawVehicle(c,x,y,s,v,night)}
 // Landmark sign and district identity change after the journey.
 line(c,696,201,696,90,'#546462',6);rect(c,597,85,200,58,'#f2e6bd');rect(c,601,89,192,50,'#1a714e');text(c,driving?(tripTarget||area[0]):area[0],697,111,19);text(c,driving?'↑ طريق التوصيل':area[2],697,130,12);
 let bx=480+lanePosition*244+(hitCooldown>0?Math.sin(timestamp*.045)*5:0),by=475+Math.sin(timestamp*.014)*(driving?2:0);bike(c,bx,by,1.45);ellipse(c,bx,by-120,24,29,'#24282c');poly(c,[[bx-24,by-124],[bx-30,by-143],[bx,by-157],[bx+26,by-142],[bx+25,by-124]],'#252521');poly(c,[[bx-38,by-102],[bx+38,by-102],[bx+33,by-39],[bx-33,by-39]],'#fb7635');line(c,bx-38,by-93,bx-65,by-70,'#f67735',15);line(c,bx+38,by-93,bx+65,by-70,'#f67735',15);rect(c,bx-36,by-88,72,51,'#ea5e2e');rect(c,bx-36,by-88,72,8,'#ffab62');rect(c,bx-30,by-46,60,3,'#ffd2a0');text(c,'TAYAR',bx,by-56,19,'#fff');
 requestAnimationFrame(roadArt);
}
storyArt($('storyCanvas'),0);storyArt($('endCanvas'),3);requestAnimationFrame(roadArt);
