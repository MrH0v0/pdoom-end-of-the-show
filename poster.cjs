const fs=require('fs'),path=require('path')
process.chdir(__dirname)
fs.mkdirSync("review",{recursive:true})
const sk=require('@napi-rs/canvas')
const code=['ink','cast','one','two','three','four'].map(k=>fs.readFileSync('src/'+k+'.js','utf8')).join('\n')
const poster=sk.createCanvas(1920,1080)
function artwork(ctx){
c=ctx;c.lineCap='round';c.lineJoin='round';T=4.7;frame=141;beat=10.4;hit=.25;amp=.86;bob=.45;
bg(K);rays(1041,550,30,1889,'#42202f',.061,.42);glitter(84,P,32,.68);stageFloor(909,A,K);
beast(1461,527,.899,.51);
drape(-1,.096);drape(1,.076);
mask(1604,459,1.70,.225,'happy',Y);
line(1719,695,1822,1090,K,46);line(1719,695,1822,1090,O,29);glove(1766,822,1.74,-.39,1,'fist');
within(655,401,1,-.105);
spark(-427,-211,37,Y,.15);spark(417,-211,31,Y,.15);
text("I'm Upping My",0,-204,141,C,SC,725,K,19);
text('P(DOOM)',11,14,298,K,CO,1030,K,49);
text('P(DOOM)',7,10,298,R,CO,1030,R,24);
text('P(DOOM)',0,-13,298,Y,CO,1030,K,22);
line(-462,175,346,175,R,6);star(-485,175,21,Y);star(369,175,21,Y);
pop()
tube([140,975,348,1068,419,672,694,854,782,896,907,994,1173,910],R,21);
hero(1160,645,1.38,{pose:'up',l:[-196,56,-1.26,'open'],mode:'sing',mike:true,dx:.91,dy:-.4,tilt:-.09,step:.32});
for(let j=0;j<2;j++)spark(906+j*117,698-206*j,31+j*17,C,.23)
within(477,797,.92,-.096);box(-298,-71,596,142,K,Y,10,17);
text('THE END OF THE SHOW',0,0,53,C,AR,540);pop()
footlights();texture()
}
const render=new Function('ctx','Path2D','makeSurface',code+'\n;('+artwork.toString()+')(ctx)')
render(poster.getContext('2d'),sk.Path2D,sk.createCanvas)
fs.writeFileSync('review/Poster.jpg',poster.toBuffer('image/jpeg',95))
