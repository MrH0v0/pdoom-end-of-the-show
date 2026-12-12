const HEART='M0 151 C-24 123 -184 42 -174 -68 C-166 -165 -60 -185 0 -115 C63 -191 173 -151 175 -66 C181 30 47 118 0 151Z';
function heartMark(x,y,s,f=R,k=K,w=8,a=0){within(x,y,s,a);path(HEART,f,k,w);pop()}
function glove(x,y,scale=1,a=0,side=1,mode='open',col=C){
 within(x,y,scale*side,a,scale);
 if(mode==='fist'){
 path('M-31 27 Q-58 2 -43 -20 Q-35 -35 -21 -30 Q-17 -46 -2 -44 Q13 -46 16 -35 Q42 -38 42 -18 Q54 -8 44 7 Q46 25 21 34Z',col,K,6)
 path('M-45 6 Q-67 -13 -52 -25 Q-45 -33 -29 -24 L-3 -18 Q13 -10 2 3 Q-6 12 -24 3 Q-20 22 -36 26',col,K,5)
 path('M-17 -29 L-15 -19 M15 -34 L17 -15 M37 -22 L36 -8 M-5 19 Q6 7 25 14',null,K,4);
 }else if(mode==='point'){
 path('M-26 35 Q-53 13 -36 -12 L-27 -24 L-35 -80 Q-35 -113 -12 -106 Q-3 -104 0 -86 L7 -39 Q23 -49 32 -32 Q49 -33 51 -17 Q63 -9 48 18 L30 37Z',col,K,6)
 path('M-41 15 Q-66 -15 -48 -26 Q-40 -32 -5 -21 Q13 -14 1 1 L-21 5 M6 -37 L11 -14 M30 -31 L33 -11',null,K,5);
 }else{
 path('M-30 29 Q-39 10 -66 -1 C-86 -10 -79 -39 -52 -30 L-35 -23 L-52 -61 C-63 -87 -37 -94 -25 -73 L-11 -47 L-13 -83 C-14 -112 17 -110 18 -86 L22 -47 L36 -72 C48 -96 72 -78 62 -56 Q46 -16 49 -3 Q50 23 29 36Z',col,K,6)
 path('M-34 -21 Q-17 -17 -14 3 M-6 -26 L-3 -10 M9 -28 L10 -12 M24 -26 L22 -11',null,K,4)
 }
 path('M-35 30 Q-3 39 32 28 Q48 32 39 48 Q9 59 -38 50 Q-48 43 -35 30Z',WHT,K,6);
 path('M-35 44 Q-11 52 29 44',null,'#ac6b58',3);pop()
}
function shoe(x,y,s,a,side){
 within(x,y,s*side,a,s);
 path('M-33 -32 Q-47 -13 -42 12 Q-40 29 -20 28 L66 28 Q98 22 88 -3 Q73 -36 29 -21 L11 -26Z',K,K,6)
 path('M-41 10 Q6 21 89 6 Q96 22 77 28 L-29 28 Q-44 25 -41 10Z',Y,K,5)
 path('M-26 -32 L9 -32 L27 -19 L7 13 L-23 10Z',C,K,4)
 path('M37 -13 Q59 -22 72 -8',null,C,6);dot(-1,-9,4,K);pop()
}
function pie(x,y,w,h,dx,dy,closed=false,lit=false){
 within(x,y,1);
 if(closed||h<7){bend(-w*.9,0,-w*.4,14,w*.45,14,w*.9,-2,K,9);pop();return}
 oval(0,0,w,h,WHT,K,6);
 let px=dx*w*.37,py=dy*h*.3;within(px,py,w*.57,0,h*.69);
 path('M0 -.09 L-.91 -.415 A1 1 0 1 1 -.94 .34Z',K);if(lit)spark(.15,-.17,.64,Y);else oval(.25,-.55,.2,.13,C);pop();pop()
}
function face(x,y,mode='sing',dx=.6,dy=-.05,s=1){
 within(x,y,s);
 let wide=['fear','yelp','cry','wow'].includes(mode),blink=frac(T*.413+.18)>.961||mode==='shut';
 let yy=wide?-29:-23,hh=wide?67:59;
 for(let i of [-1,1]){
 let xx=38*i;
 if(mode==='x'){line(xx-23,yy-25,xx+22,yy+26,K,12);line(xx+22,yy-25,xx-23,yy+26,K,12)}
 else pie(xx,yy,37,hh,dx,dy,blink,mode==='star');
 if(wide||mode==='mad'){let h=mode==='mad'?1:-1;within(xx,-97+3*wave(),1,-i*h*.37);bend(-23,4,-13,-9,8,-9,22,0,K,8);pop()}
 if(mode==='cry'){drop(58*i,49+frac(T*2)*52,.78,L)}
 }
 oval(dx*9,22,14,9,K);oval(dx*9-3,19,6,2.5,P)
 if(mode==='fear'||mode==='x'||mode==='mad'){
 path('M-51 62 Q-14 30 47 54 Q56 74 37 80 Q-4 60 -42 81 Q-56 83 -51 62Z',WHT,K,6);path('M-42 70 Q-8 51 47 66 M-16 50 L-16 69 M5 47 L5 68 M25 52 L24 73',null,K,3)
 }else if(mode==='wow'||mode==='yelp'||mode==='cry'){
 let z=mode==='wow'?16:26;oval(3,62,z,17+20*amp,K,K);oval(4,68+15*amp,z*.55,8,PK);
 }else if(mode==='sad')bend(-33,62,-18,38,16,38,31,60,K,8);
 else{
 let v=mode==='smile'?.14:.39+.67*amp+.09*wave();within(0,46,1,0,v);
 path('M-59 -9 Q-4 18 62 -12 C46 53 -29 66 -59 -9Z',K,K,6)
 path('M-46 0 Q0 17 49 -1 Q40 13 35 14 Q-7 26 -36 12Z',C)
 path('M-19 32 Q-3 16 19 30 Q6 42 -19 32Z',PK);pop();path('M-66 42 Q-68 33 -57 31 M56 31 Q66 29 67 40',null,K,5)
 }
 pop()
}
function drop(x,y,s=1,col=C,a=0){
 within(x,y,s,a);path('M0 -34 Q-36 9 -11 22 Q7 31 15 14 Q22 3 0 -34Z',col,K,5);oval(-6,9,4,7,WHT);pop()
}
function bow(x,y,s,a=0,fill=K){
 within(x,y,s,a);
 for(let i of [-1,1]){within(0,0,i,0,1);path('M3 -4 Q61 -52 65 -23 Q72 -1 64 26 Q57 42 1 10Z',fill,K,5);path('M22 -1 L49 -13 L37 2 L51 11Z',fill===K?'#51404a':D);pop()}
 box(-16,-18,32,37,Y,K,5,10);line(-8,-10,4,-11,WHT,4);pop()
}
function limb(x,y,cx,cy,xx,yy,endX,endY,w){
 if(['Fast','Tail','Gato','Grip','Sydney','Freedom','Atoms','Witness','Blues','Bite','Dinner','Nerves','Question','Rebel','Bow','Loss','Run','Spiral','Fall','Market','Self','Fence','Chips','Loom','Layers','Dense','Reward','Masking','Applause2','Encore'].includes(shot))bend(x,y,cx,cy,xx,yy,endX,endY,P,w+6);
 bend(x,y,cx,cy,xx,yy,endX,endY,K,w)
}
function arm(side,hand,offset=0){
 let [x,y,angle=.45*side,style='open',bendAmt=0]=hand,bx=x-sin(angle)*41,by=y+cos(angle)*41;
 limb(side*127,offset,side*(215+bendAmt),offset+51,bx-side*11,by+83,bx,by,25)
}
function mic(x,y,s=1,a=0){
 within(x,y,s,a);box(-11,35,22,173,K,K,5,8);box(-29,33,58,44,Y,K,6,4);
 box(-50,-78,100,142,gradient(-48,0,51,0,O,C,Y,O),K,9,44);box(-35,-60,70,99,K,null,0,26);
 for(let i=0;i<6;i++){let w=i===0||i===5?29:42;line(-w,-45+14*i,w,-45+14*i,Y,6)}
 line(0,-61,0,35,Y,9);path('M-62 -7 L-62 17 Q-62 81 0 83 Q62 81 62 17 L62 -7',null,K,14);path('M-62 -7 L-62 17 Q-62 81 0 83 Q62 81 62 17 L62 -7',null,C,5);dot(-60,-5,9,K);dot(60,-5,9,K);pop()
}
// All limb end points are in unrotated character space. The mask can bob without losing hand contact.
function hero(x,y,s=1,opts={}){
 let {a=0,mode='sing',dx=.68,dy=-.08,pose='song',l,r,tilt=0,mike=false,step=0,stretch=1,still=false}=opts;
 within(x,y,s,a);let h=still?0:7*wave()+7*hit;
 let arms={
 song:[[-241,-36+25*wave(),-.87],[216,-46+15*wave(),.5,'fist']],
 run:[[-212,-53+74*wave(),-.64,'fist'],[215,-56-74*wave(),.79,'fist']],
 up:[[-208,-145+h*2,-.54],[219,-155-h,.42]],
 oh:[[-136,42+h,-.46],[144,37-h,.41]],
 drop:[[-213,-116+23*wave(),-.77],[196,-176,.73]],
 sad:[[-192,125+h,-.6,'fist',32],[181,137-h,.46,'fist',28]],
 proud:[[-139,91,-1.2,'fist',40],[215,-82,.54,'point']],
 serve:[[-146,95,-1,'fist'],[246,-12,-.17,'fist']],
 reach:[[-220,0,-1.37],[233,-29,1.21]],
}[pose]||[]; l=l||arms[0];r=r||arms[1];if(mike)r=[149,99+h,-.23,'fist',16];
 let gait=pose==='run'?cos(beat*PI*1.6):step;
 if(pose!=='bust'){
 for(let i of [-1,1]){
 let xx=i*(64+gait*83),yy=240-(pose==='run'?max(0,sin(beat*PI*1.6)*i)*81:0);
 if(pose==='drop'){xx=i*(91+wave(i*.2)*28);yy-=42+i*wave()*27}
 limb(28*i,109+h,28*i,172,xx-30+gait*75*i,yy-70,xx,yy-18,27)
 shoe(xx,yy,1,pose==='drop'?i*.65:pose==='run'?-.28+gait*i*.6:step*i*.25,i)
 }}
 if(l)arm(-1,l,h);if(r)arm(1,r,h);
 within(0,h,1/stretch,tilt,stretch);
 path(HEART,R,K,11);path('M-166 -46 C-158 18 -81 103 0 144 C31 115 163 44 168 -57 C144 2 78 66 23 94 C-2 115 -122 58 -166 -46Z',D);
 path('M-148 -65 C-147 -115 -94 -149 -59 -120 Q-120 -122 -148 -65Z',O);
 path('M70 -130 Q118 -153 149 -96 Q122 -134 70 -130Z',PK)
 oval(-126,-101,24,10,C,null,0,-.74);oval(-148,-69,9,5,C,null,0,-1.1);
 for(let i of [-1,1]){oval(i*100,15,24,13,PK);for(let j=-1;j<=1;j++)line(i*100+j*10-2,19,i*100+j*10+4,11,D,2.5)}
 face(dx*16,-6+dy*12,mode,dx,dy,1);
 bow(-4,137,1.05,.08*wave(.24)-.09);pop();
if(mike){mic(129,18+h,.76,-.23)}
 for(let [hand,side] of [[l,-1],[r,1]])if(hand)glove(hand[0],hand[1],1,hand[2]||0,side,hand[3]);
 if(['fear','yelp','wow'].includes(mode)&&!opts.dry){drop(-186,-108+28*frac(beat*.74),.78,L,-1.14);drop(-188,-54+31*frac(beat*.85),.53,C,-1.6)}
 pop()
}
function smile(x,y,s=1,style='happy',eye=K){
 within(x,y,s);
 if(style==='off'){line(-82,0,82,0,C,4);pop();return}
 for(let i of [-1,1]){
 within(i*43,-26,1,i*(style==='bad'?-.48:.09));
 if(style==='wink'&&i>0)path('M-17 5 Q-1 -20 21 4',null,eye,11)
 else{oval(0,0,14,32,eye);oval(3,-13,4,8,WHT)}
 pop()}
 if(style==='teeth'||style==='bad'){
 path('M-98 8 Q0 51 98 8 Q80 91 0 91 Q-74 92 -98 8Z',C,K,7)
 for(let i=-3;i<=3;i++){let x=i*23;line(x,30-i*i*1.25,x*.93,86-i*i*2,K,3)}
 path('M-88 33 Q0 85 88 33',null,K,4)
 }else if(style==='oh')oval(0,41,19,24,K);
 else{path('M-85 10 C-45 93 49 89 86 9 M-95 17 L-76 2 M78 1 L95 15',null,eye,11)}
 pop()
}
function tv(x,y,s=1,a=0,mode='happy',color=Y,caseCol=G,ant=true){
 within(x,y,s,a);
 if(ant){for(let i of [-1,1]){let xx=i*112+7*wave(i*.27);line(-16,-148,xx,-245+i*16,K,11);dot(xx,-245+i*16,12,R,K,5)}oval(-16,-158,55,23,Y,K,7)}
 for(let i of [-1,1])poly([i*138,131,i*166,199,i*130,199,i*93,130],K)
 box(-229,-151,470,330,A,K,11,54);box(-235,-165,461,321,caseCol,K,10,50);path('M-202 -146 L163 -146 M-215 -121 L-215 -85',null,L,6);
 box(-214,-129,356,267,K,K,6,58);box(-208,-123,343,247,C,K,5,56);
 box(-197,-114,322,227,K,null,0,48);
 let screen='M-171 -86 C-149 -106 67 -106 100 -83 Q132 0 100 81 C84 103 -139 106 -171 83 Q-200 0 -171 -86Z';
 path(screen,color,K,4);path('M-167 -61 Q-161 -88 -116 -87 L-45 -88 Q-155 -80 -170 -2Z','#fff7ce88')
 if(mode!=='empty')smile(-36,0,.96,mode)
 for(let i=0;i<2;i++){let yy=-91+i*83;dot(182,yy,31,Y,K,6);dot(182,yy,19,K);within(182,yy,1,i*1.3-.72+hit*.18);line(0,-19,0,18,C,6);pop()}
 for(let i=0;i<7;i++)line(161,50+10*i,205,50+10*i,K,5)
 box(-68,134,64,11,Y,K,3,4);pop()
}
function mask(x,y,s=1,a=0,mode='happy',col=Y){
 within(x,y,s,a);dot(4,12,148,K,K,7);dot(0,0,148,col,K,8);circle(0,0,132,3.64,4.89,C,7);smile(0,0,1.19,mode);pop()
}
function strangeEye(x,y,s,a=0,col=Y,look=0,blink=1){
 within(x,y,s,a,s*max(.04,blink));path('M-105 0 Q-13 -104 105 0 Q8 100 -105 0Z',C,K,6);dot(look*21,0,46,col,K,5);oval(look*21,0,14,38,K);dot(look*21-12,-16,9,WHT);pop()
}
function skull(x,y,s,a=0,col=C){
 within(x,y,s,a);
 path('M-61 45 C-174 -3 -104 -122 -3 -122 C116 -126 159 -4 65 44 L57 85 Q0 103 -60 86Z',col,K,9);
 for(let i of [-1,1])oval(i*49,-16,38,40,K);path('M-17 36 L0 7 L16 36Z',K);for(let i=-2;i<=2;i++)line(21*i,64,21*i,90,K,5);pop()
}
function clipWire(x,y,s,a=0,col=C){
 within(x,y,s,a);let p='M-34 33 L-34 -51 C-34 -98 38 -98 38 -51 L38 58 C38 101 -17 101 -17 58 L-17 -43 C-17 -68 16 -68 16 -43 L16 38';
 path(p,null,K,17);path(p,null,col,9);pop()
}
function speaker(x,y,s,a){
 within(x,y,s,a);path('M-82 -40 H-38 L27 -110 V110 L-38 40 H-82Z',Y,K,8);for(let i=0;i<3;i++)circle(15,0,43+i*31,-.88,.88,C,11);pop()
}
