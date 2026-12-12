// The chorus line, a recursive television, and a reverse shot.
function littleSet(x,y,s,a,mode='happy',color=Y,body=G){
 within(x,y,s,a)
 box(-109,-72,224,163,A,K,10,31);box(-116,-81,225,160,body,K,10,27)
 box(-102,-64,164,130,color,K,9,32)
 if(mode==='off'){line(-81,0,31,0,C,6)}else smile(-20,0,.52,mode);
 for(let j=0;j<2;j++)dot(82,-34+45*j,12,j?R:Y,K,4)
 line(71,45,95,45,K,6)
 pop()
}
function dancer(x,y,s,phase=0,solo=false){
 within(x,y,s);
 let a=sin(PI*beat+phase),lift=abs(a)*14;
 for(let i of [-1,1]){
 let h=141-46*max(0,a*i),x=i*76+a*31
 limb(46*i,56,53*i,108,x,112,x,h,19);shoe(x,h,.55,.34*a,i)
 let xx=148*i,yy=solo?-113:45+a*77*i;
 limb(i*91,2,i*117,61,xx*1.26,yy+87,xx,yy,18);glove(xx,yy,.55,i*.53,i,solo?'point':'open')
 }
 littleSet(0,-lift,1,.13*a,solo?'teeth':'happy',solo?Y:C,solo?D:G);pop()
}
scenes.Layers=scenes.Rebel=()=>{
 let q=ramp(109.32,111.69,T),p=ramp(113.34,114.98,T),h=ramp(114.03,115.41,T);
 bg(A);rays(960,333,24,1922,G,T*.115,.54);
 view(960,564+12*p,1.58-.58*q+.159*p,.015*bob)
 for(let j=0;j<5;j++){
 let yy=180+j*187,s=.379+.126*j,x0=960,xstep=346*s;
 box(-310,yy,2621,692,j%2?B:D,K,8);box(-377,yy,2694,33,Y,K,7)
 for(let i=-7;i<=7;i++){let x=x0+i*xstep;
 if(x<-160||x>2140||(i===0&&j===4))continue
 dancer(x,yy-s*154,s,j*.13+abs(i)*.09)
 }}
 let X=960+93*sin(T*5)*h;dancer(X,790-211*p,1.01+1.45*p,.52,p>.24)
 if(p>.32){glints(X,598,297,Y,11);lines(X,560,581,20,Y,3,.44)}
 drape(-1,.105);drape(1,.105);pop();footlights()
}
function chip(x,y,s,a=0,stamp='',faceColor=G){
 within(x,y,s,a);for(let i=0;i<4;i++){within(0,0,1,i*PI/2);
 for(let j=-4;j<=4;j++)box(-98,j*17-4,30,10,Y,K,3,2);pop()}
 box(-82,-82,164,164,K,K,6,17);box(-70,-70,140,140,faceColor,L,4,12);box(-52,-52,104,104,A,K,4,9)
 if(stamp)text(stamp,0,0,45,C,IM,90);else strangeEye(0,0,.43,0,Y,.6*bob)
 dot(-60,-60,5,C);pop()
}
scenes.Dense=()=>{
 let p=ramp(.04,.85);bg(O);rays(960,540,26,1882,Y,-T*.27,.42)
 for(let j=-2;j<=2;j++)for(let i=-4;i<=4;i++){
 let x=960+i*237*(1-.969*p),y=528+j*180*(1-.963*p);
 littleSet(x,y,1-.89*p,p*.27*wave(i*.14),'teeth',(i+j)%2?C:Y)
 }
 let z=back((u-.42)*2.3);if(z>0){chip(960,535,3.76*z,1.53*(1-z),'GPU');glints(960,540,454*z,C,12)}
 for(let i of [-1,1])arrow(960+i*(1021-514*p),540,1.38,i>0?PI:0,R)
}
function slat(x,y,s,a,col=C){
 within(x,y,s,a);poly([-58,498,-58,-412,0,-488,58,-412,58,498],col,K,10);dot(0,-173,12,K);dot(0,218,12,K);line(-33,-377,-33,390,P,5);pop()
}
scenes.Fence=()=>{
 bg(R);lines(983,535,445,62,B,0,1.2)
 for(let j=0;j<3;j++){
 let p=frac(j/3+u*.84),s=.21+p*p*2.05;
 within(960,553,s,.051*wave(j*.83));for(let i of [-1,1]){let y=i*208;box(-1094,y-33,2188,77,Y,K,10)}
 for(let i=-8;i<=8;i++){let r=ramp(.46,.94,p),d=i<0?-1:1;
 slat(i*136+d*r*(641+hash(i)*521),noise(i+21)*r*841,1,noise(i)*r*2.3,i%2?C:P)}
 pop()
 }
 let s=.54+1.66*u;chip(960,534,s,2.7*u,'GPU');for(let i=0;i<23;i++){let p=frac(u*1.8+hash(i)),a=i*2.4,d=180+1064*p;within(960+cos(a)*d,540+sin(a)*d,1,a+p*7);poly([-32,-12,50,1,-9,18],Y,K,4);pop()}
}
scenes.Chips=()=>{
 bg(J);view(960,540,1,.14-.37*sm(u));
 for(let i=0;i<17;i++){
 let z=(i+1-frac(t*3.3)),s=1.42/z;
 for(let side of [-1,1]){
 let x=960+side*793*s,w=620*s;
 box(x-w*.5,540-1550*s,w,3100*s,A,K,9*s)
 for(let j=-6;j<=6;j++){let y=540+j*223*s;
 box(x-w*.5+12*s,y-105*s,w-24*s,210*s,G,K,11*s,16*s)
 for(let n=0;n<3;n++){let xx=x+(n-1)*188*s;box(xx-78*s,y-77*s,156*s,154*s,K);dot(xx,y,61*s,(i+j+n+floor(beat*2))%6===0?Y:A,G,6*s);for(let k=0;k<5;k++){let a=k*TAU/5+T*6;oval(xx+30*s*cos(a),y+30*s*sin(a),21*s,11*s,L,null,0,a+.34)}}
 }}
 }
 pop()
 for(let i of [-1,1])poly([960,540,963+810*i,-50,968+1241*i,-50],'#ffedb31c')
 show('100,000',960,454,279,Y,1250,IM,K,19,-.066);show('GPUs',974,720,171,C,750,CO,K,13,-.05)
}
function thumbs(x,y,s,a){
 within(x,y,s,a);path('M-60 56 L-59 -28 Q-17 -44 -9 -93 Q-8 -128 16 -115 Q43 -100 20 -39 L74 -39 Q120 -39 107 -9 Q122 13 95 29 Q105 51 88 59 Q88 82 60 82 H-8 Q-28 79 -60 56Z',C,K,9)
 path('M101 -6 H47 M95 27 H43 M87 55 H40',null,K,5);box(-90,-48,41,132,Y,K,8,10);pop()
}
scenes.Reward=()=>{
 let p=ramp(.22,.76);stage(1,.125);view(960,546,1+.08*p,-.04*p)
 hero(493,629,1.11,{mode:p>.4?'fear':'smile',pose:'proud',l:[-141,105,-.82,'fist'],r:[169,-88,.47,'fist'],dx:1,dy:-.31})
 tv(1268,548,1.37,.08*wave(),p>.43?'teeth':'happy',Y,G,false)
 let x=705+465*p,y=468-277*p;
 tube([1441,680,1887,839,1801,59,1390,98,968,121,x-118,y+326,x,y],R,40)
 thumbs(x,y,1.16+.26*p,-.08+.28*p)
 for(let j=0;j<5;j++){
 let d=back((u-.33-j*.08)*5);star(979+j*138,839-12*sin(j+T*3),63,j<=floor(p*5)?Y:A,K,7,5,-1.56+.3*d)
 }
 if(p>.57)glints(x,y,224,C,9);pop();footlights()
}
scenes.Loom=()=>{
 let q=ramp(.08,.87);bg(K);view(1007,521,1.06+.09*hit,-.066)
 for(let i=0;i<43;i++){let x=i*49;line(x,0,x+83*wave(i*.08),1178,i%2?A:INK,11)}
 for(let j=0;j<5;j++){let n=2**j;
 for(let i=0;i<n;i++){
 let x=218+j*364,y=(i+.5)/n*1000+37;let active=i===floor(n*.402)
 if(j<4)for(let s of [-1,1]){
 let dy=250/n*s;let col=active&&floor(n*2*.402)===i*2+(s>0)?Y:G;
 bend(x,y,x+176,y,x+164,y+dy,x+364,y+dy,col,col===Y?15:7)
 }
 let p=back(5*u-.46*j),z=max(.004,p);
 within(x,y,z);box(-91,-38+j*4,182,76-j*8,active?Y:G,K,6,15)
 let words=[['I'],['CAN','WILL'],['HIDE','MAKE','BE','END'],['A','IT','YOU','A','THE','NO','ALL','IT'],['WHY','OUT','GO','TRUE','SAFE','STAR','SHOW','ROOM','END','ACT','ONE','MORE','RIGHT','HERE','NOW','?']]
 text(words[j][i],0,0,47-j*4,active?K:C,AR,158);pop()
 }}
 within(147+q*1521,938-53*wave(),1,.055*wave());path('M-242 0 Q-23 -129 238 0 Q-21 131 -242 0Z',R,K,10);text('LOOM',0,0,51,C,CO,189);pop();pop()
}
scenes.Masking=()=>{
 bg(G);rays(960,537,21,1684,A,T*.126);let q=ramp(.33,.71);
 for(let i=0;i<3;i++){let x=421+539*i;let sy=i===1?cos(q*PI):1;
 within(x,520,1,.029*wave(i*.2),max(.018,abs(sy)));box(-245,-232,496,510,K,K,11,22);box(-248,-250,490,502,i===1&&sy>0?R:C,K,12,21)
 if(i===1&&sy>0)text('[ ? ]',0,0,177,C,CO,404)
 else text(['A','LIVE','SHOW'][i],0,0,190,i===1?R:K,IM,418)
 for(let j=-3;j<=3;j++){box(j*55-12,-219,26,26,K);box(j*55-12,196,26,26,K)}
 pop()}
 for(let i of [-1,1]){let xx=965+i*319;glove(xx,893+46*wave(),1.15,-i*.67,i,'point')}
 if(q>.6)glints(960,540,366,Y,9)
}
function loopSets(p){
 bg(K);let z=pow(2.44,frac(p));let x=960,y=540;
 for(let i=0;i<8;i++){
 let s=4.05*z*pow(1/2.44,i);
 if(s<.021)continue
 tv(x+36*s,y,s,0,'empty',(i+floor(p))%2?Y:R,(i+floor(p))%2?G:C,false)
 if(i===7)heartMark(x,y,s*.41,R,null);
 else{arrow(x-126*s,y,s*.16,-PI/2,C);arrow(x+126*s,y,s*.16,PI/2,C)}
 }
}
scenes.Self=()=>{
 let f=u*3.4;within(960,540,1,.128*sin(f*PI));c.translate(-960,-540);loopSets(f);pop()
 let k=ramp(.17,.54);if(k)for(let i=0;i<4;i++){let d=frac(f*.5+i/4);let a=.75*PI+i*1.57+.7*u;let x=960+cos(a)*d*1273,y=540+sin(a)*d*957;gear(x,y,d*89,11,a+4*T,i%2?Y:G)}
}
function chair(x,y,s,lit=false){
 within(x,y,s)
 box(-174,-163,355,343,K,K,11,98);box(-164,-178,328,335,lit?R:B,K,10,80);
 box(-137,-150,274,266,lit?D:'#521b30',lit?O:D,5,57);
 for(let i=0;i<4;i++){line(-82+i*55,-128,-82+i*55,54,lit?B:'#431525',4)}
 box(-169,56,339,104,lit?R:B,K,11,44);line(-132,75,130,75,lit?PK:D,7)
 for(let i of [-1,1]){box(i*158-33,4,66,182,K,K,10,18);box(i*158-36,-24,72,66,lit?Y:D,K,8,24)}
 pop()
}
function audience(p,active,accent=true){
 for(let j=0;j<5;j++){
 let s=.54+j*.17,y=159+j*219-21*sin(j*.82),stride=359*s;
 for(let i=-6;i<=6;i++){
 let x=960+stride*i;if(x<-269||x>2190)continue
 let solo=i===0&&j===2,phase=hash(i*41+j+338),on=sat((p-phase*.48-j*.041)*4);
 if(solo&&accent)continue;
 chair(x,y,s,false)
 if(active){
 let h=sin(T*11+phase*2),xx=x+12*s*h,yy=y-65*s-(active===2?92:21)*s*on+11*h;
 littleSet(xx,yy,s*1.12,h*.085,on>.46?(i%3?'happy':'teeth'):'off',on>.46?Y:A,on>.46?G:A);
 if(on>.68){for(let side of [-1,1]){
 let phi=(1+cos(T*13+phase*3))*.5,dx=side*s*(35+81*phi);
 line(x+side*99*s,yy+64*s,x+dx,yy+119*s,K,15*s)
 glove(x+dx,yy+91*s,s*.51,-side*(.23+.73*phi),side)
 }}
 }
 }}
 if(accent)chair(960,576,.89,true)
}
function ticket(x,y,s,a=0){
 within(x,y,s,a);box(-124,-61,248,122,Y,K,8,9);box(-108,-48,216,96,null,D,3,5);for(let i of [-1,1])dot(i*125,0,16,D)
 text('ADMIT ONE',0,-11,34,K,IM,176);text('0001',0,25,24,D,AR,119);pop()
}
scenes.Witness=scenes.Question=()=>{
 let p=ramp(132.05,135.15,T),z=ramp(135.34,137.34,T)
 bg(K);view(961,567,2.21-.94*p+.48*z,.021*wave()*(1-z));
 audience(0,false);poly([882,-335,1011,-335,1220,745,696,745],'#fff1b642')
 oval(960,725,266,40,'#ffd76866');ticket(959,625,.73,-.15+.05*wave())
 if(T<135.37){
 for(let j=0;j<14;j++){let k=j+300;let x=835+hash(k)*241+15*sin(T*3+j),y=300+frac(hash(j)+T*.11)*411;spark(x,y,3+4*hash(j+71),C,T*.37)}
 }else{
 let r=back((T-135.45)*2.53);show('?',962,457-69*r,157*max(.01,r),C,292,CO,K,7,.12*bob)
 }
 pop();if(z>.48){let v=ramp(.48,.996,z);dot(953,422,1371*v*v,C);glints(960,432,793*v,Y,9)}
}
function pair(p=0,mini=false){
 let tilt=sin(PI*p),angle=.09*wave()*(1-tilt)
 stage(1,.17);let y=566+35*tilt
 oval(629,915,244,30,'#130e1a66');oval(1270,907,337,41,'#130e1a66');
 let hy=552+162*tilt+19*wave(),hx=939;
 tube([1168,591+96*tilt,1102,764+116*tilt,951,723+89*tilt,hx,hy],R,32);
 tv(1313,610+34*tilt,1.23,angle-.29*tilt,mini?'wink':'happy',Y,G)
 hero(612,y,1.28,{mode:tilt>.42?'shut':'smile',pose:'proud',r:[(hx-612)/1.28,(hy-y)/1.28,.44,'fist'],l:[-181,111-156*tilt,-.69,'open'],dx:0,dy:tilt,stretch:1-.098*tilt,tilt:-.31*tilt+.04*wave()})
 glove(hx+40,hy-21,1.01,2.39,1,'fist')
 if(mini)flecks(94,1.24,147);footlights()
}
scenes.Show=()=>{
 let q=ramp(.28,.99);pair();curtain(1-q)
 if(u<.13){alpha(1-ramp(0,.13));bg(C);pop()}
 if(q>.61){within(961,551,back((q-.61)/.38),-.073);box(-417,-106,834,212,K,Y,13,19);text('APPLAUSE',0,0,126,floor(beat*2)%3?Y:C,CO,746);pop()}
}
scenes.Applause2=scenes.Encore=()=>{
 let p=ramp(140.27,142.62,T),z=ramp(140.03,143.12,T),e=ramp(143.64,144.94,T)
 bg(K);view(960,568,2.14-1.14*z+.04*hit+.22*e,-.04*z+.048*e)
 audience(p,T<143.64?1:2);ticket(960,624,.72,-.13)
 if(T>143.64){
 let rise=back((T-143.64)*1.14),s=.54+.45*e
 tv(960,1353-850*rise,s,-.04*wave(),'teeth',Y,G,false)
 for(let i of [-1,1]){
 let a=sin(beat*TAU),x=960+i*(69+73*(1+a)*.5),y=664+850*(1-rise);line(960+i*156,y+33,x,y+3,K,24);glove(x,y,.86,i*(-.45+.31*a),i)
 }
 }
 pop()
 if(e>0)flecks(73,1.14,143.55)
}
scenes.Bow=()=>{
 let p=ramp(.09,.8);pair(p,true)
 let q=ramp(.74,1);if(q)iris(960,570,1362-1359*q)
}
scenes.Reveal=()=>{
 let q=go(u*1.21);irisWorld(1+4.55*(1-q),'duet',.982*pow(sin(ramp(.64,.932)*PI),9),-.07+.07*q)
 if(u<.22)iris(960,552,10+1232*ramp(0,.22))
 if(u>.86)iris(960,540,1292*(1-ramp(.86,1)))
}
scenes.Last=()=>{
 bg(K);let q=back(t*2.4);within(960,505,max(.012,q),-.071);
 rays(0,0,27,1649,'#2e1925',0,.38,185);glints(0,0,537,Y,12)
 text("I'm Upping My",0,-202,153,P,SC,1114,K,11)
 show('P(DOOM)',0,31,309,R,1462,CO,K,18)
 line(-603,263,-119,263,Y,6);line(119,263,603,263,Y,6);
 heartMark(0,268,.39+.052*hit,R,C,11);pop()
 if(t>2.48)iris(976,769,1679*(1-ramp(2.48,2.983,t)),J)
}
