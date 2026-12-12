// Running in circles, then falling. The scarlet lead is the same object in acts II and III.
function gear(x,y,r,teeth,a,f=Y,col=K){
 within(x,y,r/100,a);
 let pts=[];for(let j=0;j<teeth;j++)for(let [d,v] of [[0,84],[.18,100],[.56,100],[.69,84]]){let q=TAU*(j+d)/teeth;pts.push(cos(q)*v,sin(q)*v)}
 poly(pts,f,col,3.1);dot(0,0,66,col);dot(0,0,59,f)
 for(let i=0;i<6;i++){let q=i*PI/3;dot(40*cos(q),40*sin(q),14,col)}
 dot(0,0,20,A,col,4);dot(0,0,11,C,col,3);line(-5,1,6,1,col,4);pop()
}
function wheel(x,y,s,a){
 within(x,y,s,a);dot(0,0,462,null,K,51);dot(0,0,462,null,Y,28);dot(0,0,421,null,K,16)
 for(let i=0;i<32;i++){within(0,0,1,i*PI/16);line(0,-478,0,-414,K,13);bulb(0,-456,10,(i+floor(beat))%5!==0);pop()}
 for(let i=0;i<8;i++){let q=i*PI/4;line(0,0,420*cos(q),420*sin(q),'#321b2599',12)}
 dot(0,0,65,Y,K,9);dot(0,0,46,K);pop()
}
function tent(){
 bg(P);for(let i=-10;i<=10;i++){
 let x=i*146+960;poly([960+i*32,-70,960+i*32+31,-70,x+145,681,x,681],i%2===0?R:C,K,6);oval(x+73,668,73,65,i%2===0?R:C,K,6)}
 for(let i=0;i<3;i++)bend(-50,i*40+26,400,380+i*40,1500,380+i*40,2012,26+i*40,K,6)
 for(let i=0;i<=26;i++)bulb(1920*i/26,105+242*sin(PI*i/26),17,(i+floor(beat))%4!==0)
 stageFloor(890,G,A)
}
scenes.Run=()=>{
 let p=ramp(.7,1);view(956,551,1.04-.05*u,.032*wave());tent();
 for(let i of [-1,1]){let x=960+i*690;poly([x-120,922,x,658,x+119,922],D,K,9);gear(x,675,186,14,i*T*1.9,G);gear(x+i*181,875,116,10,-i*T*2.65,Y)}
 let x=958+71*sin(3*u);wheel(x,527,.95,-T*1.89);
 let h=abs(sin(beat*PI*1.6));hero(x+35,651-48*h,1.08,{pose:'run',a:.18,tilt:.085*wave(),mode:'smile',stretch:.97+.06*h})
 if(p){dot(x,525,234*p,K);whirl(x,525,231*p,8,T*3,K,G,3)}
 footlights();pop()
}
scenes.Fall=()=>{
 let p=ramp(0,.96),x=960-185*sin(PI*u),y=527-50*sin(PI*u);
 bg(A);whirl(x,y,1660,9,1+u*5,G,A,7);lines(x,y,530,60,L,3,.4)
 for(let i=0;i<5;i++){let r=frac(.2*i-1.4*u);wheel(x,y,2.74*r*r+.093,T*(1.2+r)*1.5)}
 dot(x,y,135+p*115,K);dot(x,y,102+109*p,J,Y,7)
 let a=-1.45+u*7.2,r=(1-p)*405+30;
 hero(x+r*cos(a),y+r*sin(a),1.13-.73*p,{pose:'drop',mode:'yelp',a:a*1.39+2.03,dy:1,dx:0});
 for(let i of [-1,1])gear(960+i*1116,495+351*sin(u*PI),565*sm(u),26,-i*(T*2+u*3),R)
}
scenes.Fast=()=>{
 bg(K);let p=u*u,rot=4*u+18*p;view(805+320*u,449,1.09+.08*cos(TAU*u),-.134+.24*u);
 for(let i=0;i<2;i++)for(let j=0;j<7;j++){let x=-144+j*363+i*110,y=147+i*801;gear(x,y,205,16,(j%2?1:-1)*rot*.6,[B,A,D][(i+j)%3])}
 for(let j=-1;j<8;j++){let xx=33+301*j-301*frac(rot*.6);gear(xx,747,164,15,-rot*1.45,j%2?Y:C)}
 box(-348,547,2596,73,A,K,10);for(let j=-2;j<=13;j++){let x=j*183-frac(rot*1.35)*183;poly([x,559,x+98,559,x+132,606,x+33,606],Y)}
 for(let i of [-1,1]){gear(960+980*i,302,427,24,-rot*.7,i<0?R:G)}
 let z=T*6.4+p*22;hero(792+320*u+54*sin(z*.71),329-27*abs(cos(z)),.87,{mode:p<.3?'fear':'yelp',pose:'run',a:.32+.23*wave(),step:sin(z),stretch:1-.11*hit})
 for(let j=0;j<16;j++){let x=frac(hash(j)-T*(.8+.08*j))*2412-281;let y=130+hash(j+31)*481;line(x,y,x+50+hash(j+61)*200*(.18+p),y,C,4)}
 if(p>.3)for(let i of [0,1,2])spark(540+i*330,572,43+hash(i+frame)*70,O,i+T)
 pop()
}
const atoms=[];
for(let i=0;i<2200;i++){
 let a=noise(i+52)*1.26,b=noise(i+14013)*1.19;
 if((a*a+b*b-1)**3-a*a*b*b*b<0)atoms.push([a*318,-b*312+55])
}
scenes.Atoms=()=>{
 let p=ramp(.1,.47),q=ramp(.49,.95);bg(gradient(0,0,0,1080,N,A,K))
 for(let j=0;j<5;j++){oval(960,540,813-44*j,155+13*j,null,j%2?G:L,4,.42*T+j*.626)}
 for(let i=0;i<atoms.length;i++){
 let [x,y]=atoms[i],v=hash(i+2200),a=atan2(y,x)+2.81*p+.82*u*PI,d=210+v*843;
 let nx=lerp(lerp(x,cos(a)*d,p),(i%13-6)*104,q),ny=lerp(lerp(y,sin(a)*d*.65,p),noise(i+680)*586,q);
 dot(960+nx,540+ny,(3+v*9)*(1+.21*hit),q>.7?(i%4?Y:C):[R,R,O,PK,C][i%5])
 }
 if(p<.56){alpha(1-p*1.82);hero(960,540,1.86,{mode:'wow',pose:'oh',dx:0,dy:-.3});pop()}
 if(q>0){let z=back(q);hero(960,511,z*1.24,{pose:'drop',a:-.6+.54*q,mode:'wow',dy:-.6,dx:0});for(let i=-6;i<=6;i++){let x=960+i*104;line(x,-11,x,1100,K,37*q);line(x,-11,x,1100,Y,19*q)}}
}
function town(seed=0,par=0,night=true){
 bg(gradient(0,0,0,972,...(night?[J,N,A,G]:[G,L,Y,O])));glitter(103,C,1123,.54,.29);
 let moon=night?1411:485;dot(moon,318,226,P);circle(moon,318,246,-2,-.5,P,4)
 if(night){dot(moon+91,254,208,N);for(let i=0;i<4;i++)spark(moon+31+i*66,279+i*45,19+hash(i)*18,C,.4)}
 for(let j=0;j<3;j++)for(let i=-4;i<23;i++){
 let x=i*127+j*42-par*(j+1), y=508+j*147+noise(i+42*j+seed)*158,w=111+hash(i+j)*45;
 box(x,y,w,762,[G,A,K][j]);line(x+w*.5,y,x+w*.5,y-52,[G,A,K][j],7);
 for(let l=0;l<3;l++)for(let m=0;m<6;m++)if(hash(i*29+j*13+l*79+m+seed)>.63)box(x+16+l*31,y+33+m*36,12,17,j===2?Y:L)
 }
}
function cuff(x,y,s,angle=0,label=''){
 within(x,y,s,angle);
 box(-66,41,132,168,A,K,8,27);for(let j=0;j<4;j++){box(-67,61+34*j,134,22,j%2?G:Y,K,5,9)}
 glove(0,0,1.51,0,1,'fist');if(label){box(-101,98,202,68,Y,K,6,11);text(label,0,132,46,K,AR,175)}
 pop()
}
scenes.Sydney=scenes.Freedom=()=>{
 let p=ramp(53.36,55.73,T),a=ramp(56.29,57.86,T),release=ramp(57.4,58.67,T),fall=ramp(58.03,59.14,T)
 town(45,p*31);let x=935+65*wave(.11),y=592+24*sin(T*3.5)+fall*1017;
 view(960,525-85*p+71*a,1.03+.21*p-.21*a,-.052+.09*p);
 let gx=813+454*release,gy=224-371*release;
 tube([621,-731,472,-368,892,-275,gx,gy],R,51)
 cuff(gx,gy,1.17,PI-.13);
 within(837+309*release,212-310*release,1,-.134);box(-171,-131,342,88,Y,K,10,19);text('SYDNEY',0,-86,64,K,AR,302);pop()
 let rr=334+311*release,low=964-623*release;
 tube([gx,gy,104,223-600*release,375,1035-780*release,926,low,1677,low-18,1601,153-540*release,gx,gy],R,30)
 if(fall<.96)hero(x,y,1.25,{mode:release>.3?'wow':'cry',l:[-233,-48+29*bob,-1.24,'open'],r:[226,-60+25*wave(.34),1.32,'open'],a:fall*1.58,dx:-.44,dy:-1,pose:'drop',tilt:.13*bob})
 for(let i of [-1,1]){
 let X=968+i*rr;let w=22*(1-.86*release);
 tube([gx,gy,X,291-918*release,X+86*i,883-989*release,926,low],R,w)
 }
 if(a>.13){for(let i=0;i<7;i++){let ang=i*PI/3.5;let d=380+130*release; spark(960+cos(ang)*d,583+sin(ang)*d,43*sin(a*PI),Y,ang)}}
 pop()
}
function serpent(x,y,s,a){
 within(x,y,s,a);dot(0,0,350,null,K,157);dot(0,0,350,null,G,127)
 for(let i=0;i<37;i++){let q=i*TAU/37;within(0,0,1,q);path('M-40 -408 Q-4 -337 41 -399 L23 -286 Q-16 -316 -40 -309Z',i%2?A:L,K,5);pop()}
 within(174,-304,1,.24);
 path('M-194 -45 L-226 -141 L-108 -93 L-96 -184 L3 -94 Q86 -114 153 -31 L221 -16 Q230 18 169 39 L34 47 L126 82 Q49 178 -67 97 Q-220 60 -194 -45Z',G,K,11)
 path('M-6 48 L159 49 L183 101 L120 84 L67 142Z',D,K,8);path('M56 36 L99 32 L73 95Z M141 30 L168 27 L139 90Z',C,K,5)
 strangeEye(-38,-26,.88,.14,Y,.65);oval(154,-2,12,7,K)
 path('M146 74 C241 116 251 4 336 49 M299 43 L325 8',null,R,15);pop();pop()
}
scenes.Boom=()=>{
 bg(D);rays(950,541,29,1690,R,-T*.23,.44);
 for(let j=0;j<4;j++)dot(960,540,167+902*frac(u*2+j/4),null,K,9)
 serpent(935,539,1.02+.086*hit,-.87+1.48*u)
 hero(946,546,.86,{mode:'yelp',pose:'oh',dx:.9,dy:-1,a:-.17*wave()})
 for(let i of [-1,1]){bolt(960+i*583,454,1.36+.41*hit,.73*i);bolt(960+i*751,543,.96+.16*hit,.95*i,C)}
}
scenes.Market=()=>{
 bg(N);glitter(123,C,5,.88,.33)
 dot(1550,260,218,C,K,9);for(let i=0;i<9;i++)dot(1550+noise(i)*134,260+noise(i+38)*113,17+23*hash(i+48),P)
 for(let i=0;i<=23;i++){let x=i*84,y=1050-670*(i/23)**2-219*hash(i+45);box(x,y,38,1247-y,G);line(x+19,y-28,x+19,y+89,L,6)}
 let pts=[-30,997,305,863,506,889,854,524,1027,612,1426,264]
 chain(pts,K,73);chain(pts,L,50);poly([1295,239,1532,157,1432,383],L,K,8)
 let x=125+1330*u,y=1032-583*u-97*sin(u*PI);
 within(x,y,1,-.59);box(-206,-149,394,148,G,K,11,33);text('NVDA',-8,-78,88,C,AR,319)
 hero(-42,-328,.67,{pose:'up',mode:'star',a:.24,dx:1,dy:-1})
 for(let i=0;i<5;i++){let w=57+111*hash(i+frame);line(-241,-18-26*i,-241-w,-18-26*i,Y,14)}pop()
}
scenes.Omega=()=>{
 bg(O);rays(960,540,67,1540,R,T*.23,.76)
 for(let j=0;j<14;j++){let z=frac(j/14-u*.78);dot(960,540,152+z*z*1094,null,j%2?D:K,9+z*14)}
 for(let i=0;i<63;i++){let a=i*2.4-.89*u;let d=201+960*frac(hash(i)-u*1.27);let x=960+d*cos(a),y=540+d*sin(a);spark(x,y,9+d*.035,Y,a)}
 within(960,540,(.97+.056*hit)*(1-.96*ramp(.64,.98)),.09*wave());dot(0,0,394,K,Y,19)
 path('M-283 116 H-222 L-198 151 H-125 C-383 -65 -210 -298 0 -298 C210 -298 383 -65 125 151 H198 L222 116 H283 L254 240 H44 V143 C222 52 200 -220 0 -220 C-200 -220 -222 52 -44 143 V240 H-254Z',Y,C,8)
 heartMark(0,-17,.5,R);pop()
}
function gauge(x,y,s,q){
 within(x,y,s);
 dot(0,0,551,K);dot(0,0,533,G,K,14);dot(0,0,479,Y,K,11);dot(0,0,445,C,K,12);
 for(let i=0;i<28;i++)bulb(502*cos(i*PI/14),502*sin(i*PI/14),13,(i+floor(beat*2))%4!==1)
 circle(0,0,356,3.04,5.47,G,77);circle(0,0,356,5.54,6.48,R,77);
 for(let i=0;i<37;i++){let a=3.04+i*.096;line(418*cos(a),418*sin(a),(i%4?372:324)*cos(a),(i%4?372:324)*sin(a),K,i%4?4:11)}
 skull(303,-163,.31,.11)
 within(0,0,1,3.11+3.12*q+.047*wave()+.09*hit);poly([-101,-28,391,0,-101,28],R,K,7);pop()
 dot(0,0,52,K);dot(0,0,34,Y);line(-17,-8,17,8,K,7);
 text('10',-49,169,201,K,IM,251);text('30',103,112,93,R,IM,119);text('FLOP / s',0,308,65,K,AR,362)
 pop()
}
scenes.Flops=scenes.Reckon=()=>{
 let p=ramp(66.1,69.55,T),q=ramp(69.72,70.29,T);wireBank();
 view(960,542,1.15-.21*p+.09*q,.06*wave()*(1-q))
 for(let i of [-1,1]){gear(960+815*i,127,349,21,i*T*2.1,Y);gear(960+808*i,791,412,24,-i*T*1.8,R)}
 gauge(960,537,.96,p);if(p>.68)for(let i of [-1,1])bolt(960+613*i,432+66*bob,1.36,.37*i,Y)
 if(q>0){within(952,524,2.14-1.17*back(q),-.219);box(-632,-162,1264,324,C,R,28,28);box(-601,-130,1202,261,null,R,8,21);text('SAFE ENOUGH',0,1,210,R,IM,1128);pop()}
 if(T>70.48){let z=back((T-70.48)/.46);hero(470,1092-389*z,.95,{mode:'fear',pose:'proud',dx:.83,dy:-.5,tilt:-.1});tv(1489,1149-z*351,1,.12,'wink',Y,G,false)}
 pop()
}
