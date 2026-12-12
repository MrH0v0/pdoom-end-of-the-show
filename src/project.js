function splice(){
 // Match a cable, a ticket, the rim of a gear or an unspooling tape across selected cuts.
 for(const [at,kind,span] of [[5.91,0,.215],[9.09,1,.214],[26.36,2,.188],[38.41,3,.28],[45,4,.245],[53.18,5,.184],[72.95,1,.222],[81.36,6,.179],[95.23,0,.19],[109.32,7,.217],[123.64,0,.175]]){
  if(abs(T-at)>=span)continue
  let p=sat((T-at)/span*.5+.5),s=sin(p*PI),x=lerp(-1071,2991,p)
  if(kind===0){
   within(960,540,1,-.43);let y=lerp(-1341,1341,p)
   let v=[-1581,y-127,-501,y+389,339,y-366,1541,y+118];tube(v,R,1483*pow(s,4)+8);tube(v,Y,111*pow(s,2)+1);pop()
  }else if(kind===1||kind===2){
   let col=kind===2?Y:P;within(960,540,1,-.213);let y=lerp(1967,-1967,p)
   box(-1200,y-863,2400,1726,col,K,15)
   for(let j=-7;j<=7;j++)for(let i of [-1,1])box(151*j-42,y+i*757,83,74,K,null,0,14)
   if(kind===1){for(let j=-6;j<=6;j++)line(-1122,y+95*j,1129,y+j*95,'#d39c59',4);chain([-1191,y+361,-357,y-81,116,y+66,1090,y-389],R,33)}
   else{text('問',0,y,624,K,'Microsoft YaHei')}
   pop()
  }else if(kind===3||kind===7){
   let q=abs(p*2-1),r=2+1497*sm(q);
   iris(960,540,r,kind===3?K:A);
   dot(960,540,r+19,null,Y,24);dot(960,540,r+46,null,R,15)
   if(r<884)archBulbs(960,540,r+87,r+87,24,11,p*1.7,p*1.7+TAU-TAU/24)
  }else if(kind===4){gear(x,554,928,27,.86*p,Y);
  }else if(kind===5){
   for(let i=0;i<13;i++){let x=960+(i-6)*166,h=172*pow(s,6);box(x-h*.5,-40,h,1180,Y,K,6);line(x,-40,x,1149,O,h*.16)}
  }else if(kind===6){
   within(960,540,1,.51);let d=lerp(-2244,2244,p);box(d-1198,-1251,2396,2502,A,K,22);for(let i=-6;i<=6;i++)line(d,i*211,d,i*211+129,Y,47);pop()
  }
 }
}
function draw(ctx,time,quality=true){
 c=ctx;T=time;frame=Math.round(T*30);beat=(T+.002)*2.2;hit=pow(1-frac(beat),4);bob=wave();
 [bass,amp,snap]=score[min(score.length-1,Math.round(T*100))].map(x=>x/255)
 idx=cuts.findLastIndex(z=>frame>=Math.round(z[0]*30));let cut=cuts[idx];shot=cut[1];t=T-cut[0];u=sat(t/((cuts[idx+1]?.[0]||156.66667)-cut[0]));
 c.save();c.scale(c.canvas.width/W,c.canvas.height/H);c.lineCap='round';c.lineJoin='round';bg(K);
 within(noise(floor(T*12))*1.18,noise(floor(T*12)+272)*.82);
 if(typeof scenes[shot]!=='function')throw new Error(shot+' is missing');scenes[shot]();
splice();pop();if(quality)texture();c.restore()
}
if(typeof window!=='undefined'){
 const canvas=document.getElementById('gate'),ctx=canvas.getContext('2d',{alpha:false})
 window.paintScore=time=>draw(ctx,Math.max(0,time));
 window.addEventListener('hf-seek',e=>window.paintScore(e.detail.time))
 if(window.gsap){
   const clock={s:0},tl=window.gsap.timeline({paused:true})
   tl.to(clock,{s:4700/30,duration:4700/30,ease:'none',onUpdate:()=>window.paintScore(clock.s)},0)
   window.__timelines=window.__timelines||{}
   window.__timelines['the-show']=tl
 }
 window.paintScore(0)
}
