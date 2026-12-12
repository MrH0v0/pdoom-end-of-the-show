const scenes={};
function retina(x,y,r,inside='singer',a=0){
 within(x,y,r/400,a);dot(0,0,409,K);dot(0,0,392,G);
 for(let i=0;i<60;i++){let q=i*PI/30+T*.31;within(0,0,1,q);poly([-3,-384,6,-384,12,-243-hash(i)*63,-4,-221],i%4===1?Y:i%4?A:L);pop()}
 dot(0,0,329,null,K,7);dot(0,0,289,A,K,6);archBulbs(0,0,307,307,36,9,0,TAU-TAU/36);
 for(let i=0;i<8;i++){within(0,0,1,i*PI/4+T*.36);path('M-270 0 Q-272 -115 -191 -191 L90 -161 L-78 0Z',i%2?R:D,K,6);pop()}
 dot(0,0,201,K,Y,9);dot(0,0,183,J);
 if(inside==='singer'){hero(0,-27,.60+.05*hit,{mike:true,tilt:.09*bob,dx:0,mode:'star'});}
 else if(inside==='skull'){skull(0,0,1.18,.1*wave())}
 else if(inside==='heart'){heartMark(0,0,.72+.09*hit,R,null)}
 else if(inside==='duet'){tv(67,12,.34,-.07,'wink');hero(-62,-1,.33,{mode:'smile',pose:'proud'})}
 else if(inside==='spark'){spark(0,0,129+55*hit,Y,T*2);spark(0,0,81,C,T*2+.3)}
 if(inside!=='duet'){oval(-135,-163,61,36,'#fff8ddc9',null,0,-.63);dot(-72,-197,13,C)}
 pop()
}
function irisWorld(q,inside,close=0,tilt=0){
 bg(K);view(960,540,q,tilt);rays(960,540,34,1560,B,T*.12,.38);glitter(39,Y,4,.76)
 within(960,540,1,0,1-close*.985)
 let shape=path('M-910 0 Q-32 -972 910 0 Q36 961 -910 0Z',C,K,32);c.save();c.clip(shape)
 for(let i of [-1,1])for(let j=-2;j<3;j++){let xx=i*(680-abs(j)*55);chain([i*895,0,xx,52*j,xx-i*35,83*j,xx-i*162,78*j],D,6);dot(xx-i*163,78*j,10,R)}
 within(0,0,1,0,1/(1-close*.985));retina(49*sin(T*2.13),0,433,inside);pop();pop()
 path('M-905 5 Q-32 -967 905 5 M-912 -53 Q-22 -1017 905 -56',null,K,21)
 for(let i=0;i<15;i++){let x=(i-7)*109,y=-469*(1-(x/895)**2);line(x,y-47,x*1.12,y-142-hash(i)*92,K,23)}
 path('M-791 129 Q0 923 790 125',null,K,12);pop();pop()
}
scenes.Applause=()=>{
 irisWorld(1.23-.25*go(u*1.3),'singer',.13*pow(1-sat(t*4),2),-.045+.05*u)
 if(t<.38)iris(960,540,1016+432*go(t/.38))
}
scenes.Spark=()=>{
 let z=ramp(.25,.96),blind=ramp(.08,.145)*(1-ramp(.145,.226));
 irisWorld(1.02+z*1.96+.03*hit,'spark',blind,.16*z);
 glints(960,540,331+z*442,Y,12);
 let rad=23+40*hit+1570*ramp(.84,1);
 spark(960+40*sin(T*2),540,rad,C,.26*T)
}
scenes.Duet=()=>{
 let a=ramp(.04,.7);view(960,563,1.02+.109*a,-.036+.05*a);stage(1,.175)
 let rot=-.1+.06*wave();let x=1352+24*wave(.3), y=512-24*hit;
 tube([2090,978,1630,1047,1448,956,x+125,y+124],K,29);
 oval(1379,889,312,30,'#130e1a66');tv(x,y,1.35,rot,u<.76?'wink':'teeth');glints(x-46,y,264,Y,8);
 oval(614,912,265,29,'#130e1a77')
 hero(624,507,1.5,{tilt:.096*wave(),mike:true,dx:1,dy:-.2,l:[-191,-102+49*wave(),-.43+.24*wave(),'point'],step:.078*wave()})
 for(let i=0;i<4;i++){let p=frac(u*1.7+i*.25);spark(835+p*313,474-154*sin(p*PI)-64*hash(i),13+21*sin(p*PI),C,.5)}
 footlights();pop()
}
function wireBank(){
 bg(A);for(let i=-8;i<9;i++){let x=1265+i*102;chain([x+377,-50,x+377,140,x,517,x,845,x+359,1204],G,22);chain([x+377,-50,x+377,140,x,517,x,845,x+359,1204],K,8)
 for(let j=0;j<2;j++){let y=501+j*290;dot(x,y,24,G,K);dot(x,y,11,(i+floor(beat)+j)%4?A:Y)}
 }}
scenes.Nerves=()=>{
 wireBank();view(956,530,1.05+.11*u,.06*wave());
 for(let i=-1;i<=1;i++){let y=540+i*268;let p=[-86,y,220,y+351,507,y-306,893,y,1031,y+102,1284,609,1414,511];
 tube(p,i?C:R,i?32:48);let q=frac(u*1.95+i*.14);spark(q*1060, y+321*q*(1-q)*(1-2*q)*3,63,Y,T*1.9)}
 tv(100,505,1.61,.07,'teeth',Y,G,false);
 hero(1344+5*noise(frame),535,1.83,{mode:'fear',pose:'oh',dx:-1,dy:.34,tilt:noise(frame)*.047})
 for(let i=0;i<3;i++)bolt(722+i*137,288-i*38+37*bob,.69+i*.18,.34*i,C)
 pop()
}
scenes.Shock=()=>{
 bg(Y);rays(960,513,29,1563,O,T*.42,.3);lines(966,480,450,87,K,1,1.3)
 view(955,560,1.15-.12*u,-.07*bob);
 for(let i of [-1,1]){bolt(960+i*590,412,1.8+hit,.35*i,R);bolt(960+i*468,752,1,-i*.5,C)}
 hero(960+13*noise(frame),505,1.98,{mode:'x',pose:'up',tilt:.06*wave(),a:.05*noise(frame+48)})
 within(960,505,1.98,.06*wave());path(HEART,K,C,6);skull(0,-10,.94,.04*bob);pop();pop()
}
function chart(x){return 383+36*sin(.011*x)+.022*x+401*ramp(721,1084,x)-.17*max(0,x-1200)}
scenes.Loss=()=>{
 bg(P);let dist=lerp(110,1832,u),v=chart(dist),angle=atan2(chart(dist+7)-v,7)
 view(lerp(526,1350,u),468,1.085+.083*cos(u*TAU),-.055-.057*sin(TAU*u));
 for(let x=-800;x<3000;x+=92){line(x,-400,x,1630,'#cb774962',3);line(-800,x,3000,x,'#cb774962',3)}
 text('LOSS',460,743,261,'#da8548',IM,624);for(let i=0;i<4;i++){let xx=34+i*38;poly([xx,942,xx+17,942,xx+17,990,xx+32,990,xx+8,1016,xx-17,990,xx,990],D)}
 let pts=[];for(let i=-731;i<2890;i+=15)pts.push(i,chart(i))
 chain(pts,K,34);chain(pts,R,20)
 for(let i=0;i<24;i++){let x=i*100;dot(x,chart(x),14,Y,K,4)}
 for(let i=0;i<3;i++){let xx=dist-112-i*73;line(xx-109,chart(xx-109)-61-i*19,xx,chart(xx)-61-i*19,K,6)}
 within(dist,v,1,angle*.78);
 hero(0,-213,.74,{mode:u<.34?'sing':'yelp',pose:u<.29?'proud':'up',tilt:-.15*wave(),stretch:1+.2*sin(angle)})
 path('M-177 -65 H172 L137 -11 H-122Z',G,K,8);for(let i of [-1,1])dot(i*96,-14,15,Y,K,5);pop()
 pop()
}
function crown(x,y,s=1,a=0){
 within(x,y,s,a);path('M-92 50 L-138 -55 L-55 -12 L0 -91 L59 -12 L137 -55 L94 50Z',Y,K,8)
 for(let [x,y] of [[-139,-55],[0,-91],[137,-55]])dot(x,y,13,C,K,5);box(-102,28,204,32,O,K,5,11)
 for(let i of [-1,0,1])star(i*57,39,16,i?C:R,K,3,4);pop()
}
function cup(x,y,s=1,a=0){within(x,y,s,a);dot(53,-22,25,null,K,14);dot(53,-22,25,null,C,7);path('M-63 -42 Q-60 27 1 30 Q60 20 60 -42Z',C,K,6);oval(0,-42,61,11,K,Y,6);heartMark(0,-7,.079,R,null)
 for(let i=-1;i<=1;i++){let h=i*25+9*wave(i*.3);bend(i*21,-69,h-47,-109,h+27,-120,h,-156,WHT,7)}
 pop()}
scenes.Promotion=scenes.Serve=()=>{
 let q=ramp(12.77,14.57,T),s=ramp(15.34,17.42,T);
 view(954+117*s,537-124*s,1.01+.29*s,.055*(1-q)-.032*s);stage(0,.13)
 let lift=332*q,down=223*q;
 for(let i=0;i<4;i++){let y=843-lift+i*124;box(965-61*i,y,685+122*i,130,[Y,O,D,B][i],K,9,12);line(984-61*i,y+17,1619+61*i,y+17,C,6)}
 tv(1334,666-lift,1.07,-.03*wave(),q<.52?'happy':'teeth',Y,G,false)
 crown(1299,lerp(-169,151,back(q)),.82,.05*wave())
 text('BOSS',1308,544+(379-lift),99,K,CO,410)
 let x=527+25*wave(),y=343+down;box(281,y+346,510,657,D,K,10,21);box(265,y+343,546,39,Y,K,9,14);hero(x,y,1.32,{mode:q<.5?'smile':'fear',pose:'serve',dx:1,dy:-1,tilt:.044*bob})
 let trayY=y-85;within(x+340,trayY,1.06,.046*sin(T*19));oval(0,0,171,21,K);oval(0,-7,168,20,C,K,6);cup(4,-51-24*hit,1.47,.1*wave());pop()
 footlights();pop()
}
function jaw(x,y,s,spread){
 within(x,y,s);oval(0,0,594,455,D,K,22);oval(0,0,563,423,R,K,11);oval(0,0,504,spread+96,K)
 c.save();c.clip();oval(72,spread+43,395,137,D,B,9);oval(61,spread+60,321,108,R);line(28,spread+9,-11,spread+99,D,9)
 for(let i=-5;i<=5;i++){let xx=i*90;let z=sqrt(1-(xx/500)**2);
 for(let j of [-1,1]){let yy=(spread+103)*z*j;within(xx,yy,1,-.35*i*j*.13,j);path('M-49 57 L-45 -18 Q-33 -93 0 -113 Q32 -93 46 -16 L49 57Z',C,K,8);pop()}}
 pop();pop()
}
scenes.Dinner=scenes.Bite=()=>{
 let inM=ramp(19.21,22.05,T),chomp=ramp(22.21,22.42,T),close=ramp(22.63,22.89,T);
 bg(A);rays(960,487,31,1766,G,T*.1,.61);glitter(49,L);let z=1+inM*.69-.065*chomp;view(960,535,z,.031*bob);
 let y=473+58*inM;within(960,y,1.19);box(-568,-402,1136,840,G,K,21,117);box(-517,-359,1034,763,Y,K,18,84);for(let i of [-1,1]){pie(i*178,-218,60,100,0,1,false);line(i*82,-301,i*233,-371,K,21)}
 pop()
 jaw(960,y+153,.91,220+54*amp-222*chomp)
 let s=1.09-.64*inM;let yy=713+39*cos(T*4)-98*inM;
 if(chomp<.68){oval(960,yy+238*s,433*s,55*s,K);oval(960,yy+222*s,432*s,47*s,C,K,9);hero(960,yy-25*s,s*(1-chomp),{mode:'yelp',pose:'up',dy:-1,dx:0,tilt:.13*wave(),a:.13*inM*bob})}
 if(T<19.57){within(960,674-930*go((T-17.83)/1.36),1,-.59*inM-.29*ramp(17.83,19.55,T));dot(0,-427,50,Y,K,8);path('M-445 0 C-433 -550 435 -551 445 0Z',gradient(-400,0,400,0,G,L,C,L,G),K,14);box(-474,-24,948,56,Y,K,9,19);show('ChatGPT',0,-164,127,C,730,CO,K,8);pop()}
 pop();if(chomp>.2){lines(960,602,350,55,Y,4);for(let i of [-1,1])star(960+i*617,461,119+32*bob,Y,K,7,9,T)}
 if(close>0)iris(960,622,(1-close)*1377)
}
function counter(n){
 let starts=[22.95,59.09,95.23,123.64],values=[4,27,58,87,99];let x=1216,y=473;
 stage(n%4,.14);view(943,553,1.015+.048*hit+.034*u,-.015+.009*bob);
 box(823,173,823,746,A,K,20,74);
 box(793,137,818,741,G,K,16,73);box(828,174,749,663,Y,K,13,56);box(882,221,644,544,K,K,9,24)
 for(let i=0;i<12;i++){bulb(886+i*58,202,13,(i+floor(beat*2))%4!==1);bulb(886+i*58,802,13,(i+floor(beat*2))%4!==3)}
 for(let j=0;j<9;j++)for(let i of [0,1])bulb(854+i*697,260+j*61,14,(j+floor(beat*2))%4!==0)
 text('P(DOOM)',1201,330,116,Y,CO,572);
 let p=ramp(.05,.82),v=lerp(values[n],values[n+1],p),a=TAU*(p-.5)-.47;
 for(let i=0;i<2;i++){
 let l=914+i*208;box(l,439,194,271,gradient(0,439,0,710,PK,C,WHT,P,PK),K,7,14);c.save();c.clip()
 let d=i?v:v/10,f=floor(d),h=i?frac(d):ramp(.9,1,frac(d));
 for(let j=0;j<2;j++)text(String((f+j)%10),l+97,576+(j-h)*285,273,D,IM,153)
 pop();line(l,576,l+194,576,'#0000004a',5)}
 text('%',1421,581,184,C,IM,153)
 let hx=706+114*cos(a),hy=586+118*sin(a);
 dot(715,594,145,D,K,14);archBulbs(715,594,123,123,12,10,0,11*PI/6);dot(715,594,50,Y,K,9);
 line(715,594,hx,hy,K,45);line(715,594,hx,hy,C,25);dot(hx,hy,40,R,K,8);
 if(n<3){let X=410+43*cos(a),Yh=574+18*sin(a);hero(X,Yh,1.25,{l:[-155,-140+44*bob,-.9,'point'],r:[(hx-X)/1.25,(hy-Yh)/1.25,.64,'fist'],mode:['sing','wow','fear'][n],dx:1,tilt:sin(a)*.18,stretch:1+.053*hit})}
 else{tv(326,515,1.04,-.09+.035*wave(),'teeth');tube([446,625,438,842,644,862,hx,hy],R,26);glove(hx,hy,1.4,.4,1,'fist');hero(345,882,.51,{pose:'oh',mode:'fear',dy:-.9})}
 if(n>0)flecks(32*n,.89,starts[n])
 for(let i of [-1,1])spark(1214+i*454,151+21*bob,67+35*hit,C,T);pop();footlights()
}
;['Turn1','Turn2','Turn3','Turn4'].forEach((v,i)=>scenes[v]=()=>counter(i))
scenes.Foom=()=>{
 bg(Y);rays(960,780,32,1619,O,T*.27);lines(960,805,540,44,R,5)
 for(let j=0;j<6;j++){let n=2**j,q=back((u-j*.065)/.32)
 for(let i=0;i<n;i++){let s=1.22*pow(.55,j)*q;tv(960+(i-(n-1)/2)*(1470/n),885-684*(1-.51**j),s,.06*wave(i*.33),'teeth',j%2?C:Y,G,false)}}
 let q=max(.002,back((u-.3)*3.6));within(965,369,max(.01,q),-.123);star(0,0,545,C,K,12,16,.24,.68);show('FOOM!',0,0,418,R,1500,CO,K,28);pop()
}
function mushroom(x,y,s,a){
 within(x,y,s,a);path('M-34 -18 C-28 12 -81 84 -25 94 C74 117 22 23 34 -18Z',P,K,7);path('M-105 -11 C-77 -134 58 -169 111 -14 Q23 12 -105 -11Z',R,K,8);oval(3,-12,107,18,Y,K,7);for(let i=-1;i<=1;i++)dot(i*52,-81+29*i*i,16,C);strangeEye(0,42,.29,.1,G);pop()
}
scenes.Room=scenes.Shrooms=()=>{
 let m=ramp(27.89,29.48,T);bg(G);view(960,540,1.05+.11*m,.04*bob*m);
 for(let i=0;i<10;i++)box(-25,30+i*113,2010,28,A)
 box(387,85,1147,904,O,K,18,23);box(432,119,1056,822,P,K,13)
 for(let i=0;i<12;i++)line(453+i*91,130,453+i*91,936,'#de9c5c',6)
 for(let i of [-1,1]){box(960+i*561-74,370,148,320,K,K,5,8)}
 for(let j=0;j<4;j++){let p=frac((T-26.36)*.77+.25*j);let x=-188+p*2300;
 if(x>540&&x<1350)continue;
 within(x,523+14*wave(j*.17),1,.04*wave(j));box(-127,-129,254,258,C,K,10,16);text(x<900?'問':'答',0,0,172,D,'Microsoft YaHei');pop()}
 hero(953,451,1.32,{mode:m>.5?'star':'wow',pose:'reach',dx:wave(),dy:.5,tilt:.09*wave()})
 within(953,775,1.22);path('M0 -75 Q-106 -163 -298 -118 L-266 83 Q-92 80 0 116 Q98 81 270 83 L290 -123 Q103 -154 0 -75Z',A,K,10)
 path('M0 -82 Q-120 -168 -276 -138 L-249 58 Q-92 54 0 95 Q98 51 246 58 L273 -143 Q94 -164 0 -82Z',C,K,6);line(0,-82,0,93,K,5)
 text('問',-135,-40,105,K,'Microsoft YaHei');text('答',137,-39,105,K,'Microsoft YaHei');line(-48,-12,42,-12,R,11);chain([19,-36,45,-12,19,12],R,12);pop()
 if(m>0){for(let j=0;j<18;j++){let s=back((m-hash(j)*.45)*2);let i=j%2?1:-1;let x=960+i*(380+hash(j+90)*494);mushroom(x,1050-(j<8?760:140)*s+noise(j)*172,max(.005,s)*(.82+hash(j)*1.32),noise(j+3)*.58+.19*bob)}
 within(958,1192-343*m,1.28);path('M-146 -101 Q-201 71 -121 155 H119 Q200 32 146 -101Z',O,K,10);oval(0,-99,149,48,K);for(let i=-1;i<=1;i++)mushroom(i*86,-129-69*(i===0),.76,i*.41);pop()}
 pop()
}
function beast(x,y,s,q=0){
 within(x,y,s)
 for(let i=0;i<20;i++){let a=i*PI/10+.16*sin(.65*T);within(0,0,1,a);let z=420+207*hash(i+61)+q*168,d=172*wave(i*.34);
 let p=[0,0,54,-319,d+160,-269,d,-z,d-93,-z-74,d-89,-z+129,d+18,-z+46]
 tube(p,i%3?A:B,80);tube([0,0,42,-314,d+120,-273,d,-z],K,47,A);
 for(let j=0;j<3;j++){dot(28+d*.5+14*j,-219-j*37,9,i%3?L:PK)}
 pop()}
 oval(0,0,390,325,K);
 for(let i=0;i<36;i++){let a=i*2.399+T*.2,d=sqrt(i/36)*390;let x=cos(a)*d,y=sin(a)*d*.83;
 strangeEye(x,y,.47+hash(i+541)*.37,a*.2+T*.35,i%4?Y:R,wave(i*.12),.06+.94*sat((sin(T*3+i*7)+1)*3))}
 pop()
}
scenes.Mask=()=>{
 let p=ramp(.21,.91),a=.06*wave();bg(R);rays(960,504,18,1440,D,.075*T);view(946,540,1.34-.46*p,a)
 beast(956,540,.96+.1*hit,p);
 let x=959-521*p,y=526+184*p;
 line(x+109,y+171,x+327,y+519,K,44);line(x+109,y+171,x+327,y+519,Y,24)
 mask(x,y,2.44-.68*p,-.11-.3*p,'happy');
 if(p>.3)glove(x+224,y+345,1.68,-.24,1,'fist')
 pop()
}
scenes.Sight=()=>{
 let p=ramp(.02,.4)*(1-ramp(.41,.49))+ramp(.49,.59)
 irisWorld(1.45-.41*sm(u)+ramp(.8,1)*1.23,'skull',.97*pow(sin(p*PI),7),.13*sin(T*2));
 for(let x of [248,1654])for(let j=0;j<3;j++)drop(x+88*(j-1),507+frac(1.23*t+j*.3)*730,1.24+hash(j),R)
}
function whirl(x,y,rad,n,spin,col1,col2,twist=5){
 within(x,y,rad,spin);dot(0,0,1.03,col1);
 for(let j=0;j<n;j++){let pts=[];for(let d=0;d<=1;d+=.012){let a=j*TAU/n+d*twist;pts.push(cos(a)*d,sin(a)*d)}
 for(let d=1;d>=0;d-=.012){let a=j*TAU/n+d*twist+PI/n;pts.push(cos(a)*d,sin(a)*d)}poly(pts,col2)}pop()
}
scenes.Spiral=()=>{
 bg(K);whirl(960,540,1350,8,T*3.7,K,R,6);let r=430-210*u;
 retina(960,540,r,'singer',T*1.35);
 for(let i=0;i<16;i++){let a=i*TAU/16+T*2.7,d=530+sin(i*9+u*5)*120;strangeEye(960+d*cos(a),540+d*sin(a),.88,a+PI/2,Y)}
}
