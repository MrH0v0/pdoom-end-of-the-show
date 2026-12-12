// The signal travels both ways. A missing tail leads to a real fall.
function arrow(x,y,size,a=0,f=Y){
 within(x,y,size,a);path('M-163 -34 H17 V-99 L162 0 L17 99 V34 H-163 Z',f,K,10);pop()
}
function lampshade(x,y,s){
 within(x,y,s);line(0,-735,0,-21,K,8);box(-29,-84,58,71,Y,K,7,8);path('M-133 31 Q-110 -64 0 -48 Q111 -64 133 31Z',G,K,9);oval(0,30,133,20,C,K,8);oval(0,38,28,25,C);pop()
}
scenes.Pass=()=>{
 let p=frac((T-72.95)/2.17),dir=p<.5?1:-1,travel=(.5-.5*cos(p*TAU))*4;
 bg(A);rays(962,481,25,1551,'#19525a',T*.027,.37);view(962,544,1.02+.053*sin(u*PI),.034*wave())
 let pts=[3,5,6,5,3].map((count,i)=>Array.from({length:count},(_,j)=>[311+326*i,529+144*(j-(count-1)*.5)]))
 for(let i=0;i<4;i++){
 for(let [x,y] of pts[i])for(let [xx,yy] of pts[i+1]){
 line(x,y,xx,yy,i%2?G:'#23716b',5)
 let z=travel-i;if(z>0&&z<1){line(x,y,xx,yy,dir>0?Y:PK,3);dot(lerp(x,xx,z),lerp(y,yy,z),10,dir>0?Y:PK,K,2)}
 }}
 pts.forEach((col,i)=>col.forEach(([x,y],j)=>{
 let d=sat(1-abs(travel-i)*1.85);dot(x+5,y+8,52,K);dot(x,y,49+12*d,d>.32?(dir>0?Y:R):C,K,7);if(d>.3)heartMark(x,y,.17,dir>0?R:C,K,12);else dot(x,y,19,A)
 }))
 for(let i=0;i<3;i++)arrow(960+(i-1)*218,dir>0?96:972,.49+.13*hit,dir>0?0:PI,dir>0?Y:R)
 hero(293+326*travel,555+54*sin(PI*travel),.55+.13*hit,{mode:dir>0?'star':'wow',pose:'reach',dx:dir,tilt:.13*wave()})
 pop()
}
function calculator(x,y,s,a=0){
 within(x,y,s,a);
 for(let i=0;i<9;i++){let xx=-209+i*52;box(xx,-195,42,174,Y,K,6,18);for(let j=0;j<3;j++)line(xx+4,-158+j*23,xx+39,-158+j*23,K,5)}
 box(-298,-121,597,351,A,K,13,40);box(-287,-138,561,306,G,K,10,35)
 box(-256,-104,495,91,K,C,5,14);
 for(let j=0;j<9;j++)text(String(floor(hash(j+floor(T*8))*10)),-222+53*j,-57,56,C,IM)
 for(let i=-4;i<=4;i++)for(let j=0;j<3;j++){let d=6*sat(cos(5*T+i*4+j*11));oval(i*55-4,j*48+26,20,19,K);oval(i*55-4,j*48+21+d,20,17,j===2&&i===4?R:Y,K,4)}
 line(293,49,361,38,K,23);line(361,38,361,-88,K,21);dot(361,-90,33,R,K,7)
 box(-296,164,588,70,Y,K,9,12);text('VON NEUMANN',0,202,45,K,AR,528);pop()
}
scenes.Old=()=>{
 let p=ramp(.27,.89);bg(P);rays(866,719,22,1935,'#ffce7f',.045*T,.44);stageFloor(832,G,A)
 let X=786-1000*p;view(960,519,1.09-.059*p,-.026*wave());let y=608-41*hit;
 within(X,y,1,-.22*p);let seq=[-10,-107,-10,-182,0,-435,240,-466,436,-491,628,-459,698,-753];tube(seq,C,117);
 for(let i=0;i<13;i++){let d=frac(i/13+T*.49);let q=d*1.52;within(-8+635*(1-cos(q)), -141-365*sin(q),1,q);for(let j=-1;j<2;j++)line(j*25-7,0,j*25+9,0,B,6);pop()}pop()
 calculator(X,y,1.28,-.039-.27*p)
 let x=2110-p*1080;tv(x,524-42*hit,1.45,-.09,'teeth');
 line(x-185,687,x-399,768,K,29);shoe(x-408,780,1.54,-.24,-1)
 line(x+126,697,x+293,812,K,31);shoe(x+291,811,1.54,.03,1)
 if(p>.16){glove(x-368,505,1.42,-1.57,-1,'point')}
 if(p>.53){within(448,268,back((u-.54)*4),-.32);box(-323,-98,646,196,C,R,17,21);text('OBSOLETE',0,0,129,R,IM,585);pop()}
 pop()
}
function road(points){
 chain(points,K,317);chain(points,C,275);chain(points,A,250);
 c.save();c.setLineDash([53,53]);c.lineDashOffset=T*170;chain(points,Y,10);pop()
}
function cab(x,y,s,a){
 within(x,y,s,a);for(let i of [-1,1]){
 box(i*90-26,-143,52,91,K,K,5,15);box(i*90-26,54,52,99,K,K,5,15)}
 box(-92,-172,184,344,R,K,11,65);box(-62,-114,124,230,K,K,7,40);box(-55,-9,110,104,G,C,4,22)
 heartMark(0,36,.21,R,K,11);for(let i of [-1,1]){dot(i*46,-139,17,C,K,7);box(i*40-24,131,48,19,Y,K,5,9)}
 path('M-49 -73 Q1 -126 52 -70 L48 -38 H-45Z',L);pop()
}
scenes.Left=()=>{
 let p=ramp(.28,.68);bg(G);view(960+161-364*u,546+181-321*u,1.14,-.19+.28*p)
 for(let j=-1;j<=7;j++)for(let i=-1;i<=11;i++){
 let x=i*204+52,y=j*206;
 if(abs(x-1117)<197||(x<=1236&&abs(y-413)<169))continue;
 box(x-91,y-87,180,174,A,K,6,26);box(x-80,y-106,154,162,L,K,7,23);box(x-64,y-89,117,126,G,K,4,13);line(x-39,y-67,x+23,y-67,A,7)
 }
 road([1117,1490,1117,-438]);road([1117,414,-473,414]);line(1117,559,1117,273,A,234);line(1117,509,1117,472,Y,10);line(1117,362,1117,321,Y,10)
 arrow(1109,116,.49,-PI/2,Y);arrow(546,417,.64,PI,R)
 let x=1117-1121*ramp(.393,1.09),y=1248-834*ramp(-.18,.55);
 for(let i=1;i<10;i++){let a=-(PI/2)*ramp(.39,.61,u-i*.016);let xx=1117-1121*ramp(.393,1.09,u-i*.016),yy=1248-834*ramp(-.18,.55,u-i*.016);for(let b of [-1,1])dot(xx+68*b*cos(a),yy+68*b*sin(a),13+1.5*i,B)}
 cab(x,y,.86,-p*PI/2-.3*sin(PI*p));if(p>.16&&p<1){for(let i=0;i<4;i++)spark(1192+i*30,431+i*58,68*4*p*(1-p),Y,i)}
 pop()
}
function cons(x,y,s,a=0,broken=false){
 within(x,y,s,a);box(-194,-76,388,167,B,K,9,20);box(-205,-99,397,162,C,K,11,18);
 box(-179,-80,164,122,Y,K,6,7);box(-10,-80,177,122,broken?K:G,K,6,7);
 text('car',-99,-20,63,K,CO,145);text('cdr',77,-20,61,C,CO,141)
 if(broken){line(17,-66,142,32,R,19);line(13,32,142,-66,R,19)}
 pop()
}
scenes.Tail=()=>{
 let q=ramp(.29,.63),fall=ramp(.61,1.054);bg(A);town(45,76*u);
 view(918+42*u,506,1.02+.04*hit,.048-.11*q)
 chain([-220,692,664,692],K,44);chain([-220,692,664,692],Y,23)
 for(let i=0;i<4;i++){
 let x=156+i*531,p=ramp(.36+i*.064,.73+i*.065),y=i<1?692:692+653*p*p;
 if(i<3){let z=1-ramp(.38,.61);line(x+155,y,x+163+144*z,y,K,29);line(x+155,y,x+163+144*z,y,Y,12);arrow(x+178+98*z,y,.26,0,Y)}
 cons(x,y,.98,-.11+q*(i===1?.22:i*.48),q>.43&&i===1)
 }
 let x=1080-319*sm(u*.98),y=372+725*fall*fall;hero(x,y,.9,{pose:q>.42?'drop':'run',mode:q>.45?'yelp':'smile',dx:-.9,dy:q>.6?-1:.4,a:.06+.54*fall,tilt:wave()*.13})
 if(q>.12&&q<1){star(947,669,99*4*q*(1-q),Y,K,6,11,T)}
 pop()
}
function catEars(x,y,s,angle){
 within(x,y,s,angle);for(let j of [-1,1]){within(0,0,j,0,1);path('M29 -132 L182 -291 L204 -109Z',G,K,12);path('M96 -148 L170 -234 L182 -135Z',PK,K,7);pop()}
 tv(0,0,1,0,'oh',Y,G,false)
 for(let i of [-1,1])for(let j=0;j<3;j++){line(-36+i*99,25+j*7,-36+i*164,24+(j-1)*24,K,4)}
 text('GATO',-33,139,24,C,AR,117,K,6);pop()
}
scenes.Gato=scenes.Grip=()=>{
 let p=ramp(89.14,89.98,T),zoom=ramp(91.72,93.16,T),rise=ramp(94.36,95.31,T);
 let sw=.23*sin(T*3.2)*(1-.67*zoom),gx=676+302*p+104*sin((T-89.09)*.5),gy=417+96*(1-p)-263*rise+23*wave(.6)
 town(45,47*sin(T*.9));for(let j=0;j<3;j++){let y=frac(hash(j)-T*.22)*1418-115;line(192+j*745,y,192+j*745,y+120,L,4)}
 view(977+142*zoom,548+24*zoom-169*rise,1.01+.71*zoom-.67*rise,.047*wave()*(1-zoom))
 tube([-121,21,0,99,219,261,440,255],R,31)
 catEars(441,263,1.02,.15*wave(.3))
 tube([589,322,864,421,gx-52,-32,gx,gy-47],R,35);
 if(!zoom)glints(409,215,256,Y,6)
 cuff(gx,gy-54,1.14,-PI+.18)
 let a=-.06+sw+(1-p)*.43,s=1.06,handX=-111,handY=-231,off=245*(1-p)
 let x=gx-s*(cos(a)*handX-sin(a)*handY),y=gy+off-s*(sin(a)*handX+cos(a)*handY)+40;
 hero(x,y,s,{pose:'drop',l:[handX,handY,.2,'fist',-55],r:[196-243*zoom,-95-113*zoom,.53-.99*zoom,zoom>.65?'fist':'open'],mode:p>.94?'cry':'yelp',dx:-.76,dy:-1,a,tilt:.066*wave()})
 if(p>.66){
 let k=sin(PI*ramp(.7,1,p));for(let i=0;i<6;i++){let d=i*PI/3;line(gx+123*cos(d),gy+117*sin(d),gx+cos(d)*(124+k*98),gy+sin(d)*(118+k*98),Y,8*max(.01,k))}
 }
 if(zoom>.1){let z=zoom;for(let i of [-1,1]){let a=frac(T*.8+i*.3);spark(gx+i*(81+22*a),gy-28-a*46,(12+11*hit)*z,C,.22)}}
 pop()
}

function pile(depth,n=85,speed=1){
 for(let i=0;i<n;i++){let s=.36+hash(i+72)*.87,x=-40+2050*hash(i+215),fall=frac(T*.86*speed+hash(i+237));
 let y=i%3===1?fall*1320-122:1134-depth*hash(i+57)-14*wave(i*.35);
 clipWire(x,y,s,noise(i)*2.81+(i%3===1?T*3:.057*wave(i*.21)),[Y,C,L,C][i%4])}
}
scenes.Clips=()=>{
 stage(0,.14);let q=ramp(.04,1);pile(895*q,85);
 hero(943,517+261*q,1.32,{mode:'yelp',pose:'up',dx:-.71,dy:-.72,tilt:-.21+.16*wave()});pile(616*q,57,1.16)
 for(let i=0;i<6;i++){let p=frac(.88*t+i*.156);clipWire(91+317*i,1563*p-286,1.6+.59*hash(i),i*3+T*4,i%2?C:Y)}
}
function megaSwitch(x,y,s,a){
 within(x,y,s,a);box(-198,0,396,196,A,K,13,30);oval(0,3,196,63,Y,K,9);box(-138,-96,276,106,D,K,9,26);oval(0,-93,138,40,R,K,9)
 text('STOP',0,112,94,C,IM,297);pop()
}
scenes.Holiday=()=>{
 bg(L);rays(1426,296,23,1964,'#fff09188',T*.08,.41);dot(1426,296,196,Y,K,9);smile(1426,290,1.12,'wink')
 box(-12,535,1946,452,G);for(let i=0;i<7;i++)for(let j=0;j<6;j++){let x=j*420-220+65*wave(.32*i);line(x,573+i*54,x+151,573+i*54,C,5)}
 oval(836,1141,1500,387,P,K,9)
 within(838,733,1,.21);line(0,-480,0,250,K,24);path('M-547 -346 Q-401 -603 0 -617 Q407 -603 547 -346Z',R,K,10);path('M-277 -346 Q-181 -604 0 -617 Q198 -601 277 -346Z',C,K,8);dot(0,-630,17,Y,K);pop()
 for(let i of [-1,1]){line(681+i*228,913,680-i*219,682,K,35)}
 poly([434,482,771,491,1034,753,636,761],C,K,11);for(let i=0;i<4;i++){line(503+83*i,506,691+i*92,735,G,41)}
 megaSwitch(1216,704,.82,-.08);within(699,620,1,.06*wave());box(-269,-102,538,204,Y,K,11,15);text('ON PTO',0,0,122,K,CO,457);pop()
}
scenes.Exit=()=>{
 bg(D);view(940,540,1.19-.18*u,.044*wave());rays(958,676,17,1611,R,T*.14,.53)
 box(671,187,581,932,A,K,17,10);box(704,211,517,891,J,Y,7);box(716,64,487,153,G,K,11,8);text('EXIT',960,139,113,C,IM,340)
 for(let i=0;i<6;i++){let q=ramp(0,.69,u-.053*i);clipWire(752+i*84,1513-940*q,4.13,-.03*wave(i*.05),Y)}
 hero(958,639,1.07,{mode:'fear',pose:'reach',a:.07*bob,dx:wave()});pile(219+413*u,101);pop()
}
function waveCord(q){return [-180+2272*q,591+158*sin(q*TAU*1.76+T*1.35)]}
scenes.Fuse=()=>{
 bg(K);rays(960,580,26,1481,INK,-T*.08,.46);glitter(44,Y,10,.72);
 let coord=[];for(let j=0;j<=96;j++)coord.push(...waveCord(j/96));chain(coord,B,61);chain(coord,R,45);
 for(let j=0;j<87;j++){let [x,y]=waveCord(j/87);line(x-8,y-13,x+8,y+13,Y,6)}
 let q=.08+.8*u,[x,y]=waveCord(q);let burned=[];for(let j=0;j<q*96;j++)burned.push(...waveCord(j/96));chain(burned,'#54404a',52)
 for(let i=0;i<37;i++){let p=frac(T*2+hash(i)),a=i*2.4,d=p*411;let X=x+d*cos(a)-p*144,Z=y+d*sin(a)+p*p*61;line(X,Z,X+cos(a)*81*(1-p),Z+sin(a)*81*(1-p),i%3?Y:R,2+(1-p)*11)}
 star(x,y,189+49*hit,R,K,9,13,3*T,.44);star(x,y,126+42*hit,Y,null,0,11,-T*3);spark(x,y,91,C,T)
 if(u>.81)dot(x,y,2123*ramp(.85,1),Y)
}
function horn(x,y,s,a=0){
 within(x,y,s,a);
 let p='M-164 -36 H-17 C124 -36 76 75 -8 75 H-129 C-193 75 -194 12 -128 12 H108';path(p,null,K,37);path(p,null,Y,23)
 for(let i=-1;i<=1;i++){box(-75+36*i,-55,22,122,Y,K,5,7);line(-65+36*i,-77,-65+36*i,-42,K,7);line(-79+36*i,-77,-51+36*i,-77,Y,9)}
 path('M69 -1 Q168 -9 222 -102 V127 Q155 26 69 29Z',Y,K,8);oval(223,13,35,117,O,K,8);oval(228,14,18,91,K)
 box(-185,-53,32,39,Y,K,6,6);pop()
}
scenes.Blues=()=>{
 bg(N);for(let i=0;i<14;i++)poly([196*i-482,1120,196*i+137,-20,196*i+230,-20,196*i-366,1130],A)
 let p=ramp(.06,.83);let X=546,Y0=777;stageFloor(999,A,K)
 let up=528*p;
 line(X,Y0,X,151,C,16);line(X,Y0,1635,Y0,C,16)
 arrow(X,165,.43,-PI/2,Y);arrow(1606,Y0,.42,0,Y)
 text('IQ',239,216,116,C,CO,206);text('GOAL',1445,906,86,C,CO,310)
 line(X,Y0,X,Y0-up,Y,31);dot(X,Y0-up,38,Y,K,8);for(let i=0;i<6;i++)line(X-32,308+i*93,X+26,308+i*93,K,6)
 for(let i=0;i<6;i++){let xx=778+i*124;line(xx,772,xx,779,Y,21)}
 tv(X+32,Y0-up,.69,-.044,'teeth',Y,G,false);clipWire(1554,622,1.48,.29+.05*wave(),Y)
 hero(919,550,1.05,{l:[-196,66,-.8,'fist'],r:[204,76,1,'fist'],mode:'shut',dx:.82,tilt:.08*wave()})
 horn(1171,641,1.22,-.24+.06*wave());
 for(let i=0;i<3;i++){let q=frac(i/3+T*.69);let x=1492+q*311,y=465-274*q;oval(x,y,26,16,Y,K,4,-.3);line(x+22,y,x+22,y-86,Y,9);bend(x+22,y-86,x+22,y-61,x+81,y-71,x+61,y-25,Y,9)}
}
