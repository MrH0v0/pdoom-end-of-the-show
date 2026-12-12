const fs=require('fs'),path=require('path'),cp=require('child_process')
const {Worker,isMainThread,parentPort,workerData}=require('worker_threads')

const root=__dirname
const read=p=>fs.readFileSync(path.join(root,p),'utf8')
function init(w){
 const sk=require('@napi-rs/canvas')
 const makeSurface=(a,b)=>sk.createCanvas(a,b)
 const code=['score','cues','ink','cast','one','two','three','four','project'].map(k=>read('src/'+k+'.js')).join('\n')
 const {draw,cuts}=new Function('Path2D','makeSurface',code+'\nreturn {draw,cuts}')(sk.Path2D,makeSurface)
 let a=makeSurface(w,w*9/16), c=a.getContext('2d')
 function paint(f){draw(c,f/30,true);return a}
 return {paint,cuts,makeSurface}
}
if(!isMainThread){
 let {paint}=init(workerData.w)
 parentPort.on('message',f=>{
   const buff=new Uint8Array(paint(f).data());parentPort.postMessage({f,buff},[buff.buffer])
 })
}else{
 process.chdir(root)
 fs.mkdirSync('review',{recursive:true})
 let [what='sheet',...args]=process.argv.slice(2)
 if(what==='film'||what==='silent'){
   const [start=0,end=4700,w=1920,workers=4]=args.map(Number)
   if(![start,end,w,workers].every(Number.isSafeInteger) || start<0 || start>=end || end>4700 ||
      w<32 || w%32 || workers<1 || workers>32) throw Error('Expected frames within [0,4700), width divisible by 32, 1-32 workers')
   const filename=what==='silent'?'review/silent.mp4':'review/reel-'+start+'-'+end+'.mp4'
   let ff=cp.spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pixel_format','rgba','-video_size',w+'x'+w*9/16,'-framerate','30','-i','pipe:0','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-an','-c:v','libx264','-crf','17.5','-preset','fast','-threads','6','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',filename],{windowsHide:true,stdio:['pipe','ignore','inherit']})
   let work=[],next=start,out=start,ready=new Map(),waiting=false,begin=Date.now()
   ff.on('error',err=>{console.error(err);process.exit(1)})
   ff.stdin.on('error',err=>{console.error(err);process.exit(1)})
   ff.on('close',code=>{console.log('encoded',filename,'exit',code,'at',out);process.exitCode=code||+(out!==end)})
   function assign(child){if(next<end)child.postMessage(next++);else child.terminate()}
   function pump(){
     if(waiting)return
     while(ready.has(out)){
       let [b,child]=ready.get(out);ready.delete(out);out++;assign(child)
       if(out%150===0||out===end)console.log('painted',out,'of',end,Math.round((Date.now()-begin)/100)/10+'s', (1000*(out-start)/(Date.now()-begin)).toFixed(1)+' fps')
       let ok=ff.stdin.write(b);if(out===end){ff.stdin.end();return}
       if(!ok){waiting=true;ff.stdin.once('drain',()=>{waiting=false;pump()});break}
     }
   }
   for(let i=0;i<workers;i++){let child=new Worker(__filename,{workerData:{w}});work.push(child);child.on('message',({f,buff})=>{ready.set(f,[buff,child]);pump()});assign(child)}
 }else{
   let [name,width,x,...times]=args; let w=Number(width)||448, cols=Number(x)||4
   if(!/^[a-z0-9_.-]+$/i.test(name||''))throw Error('Supply an output basename')
   let {paint,cuts,makeSurface}=init(w)
   if(!times.length)times=cuts.map(([t],i)=>t+((cuts[i+1]?.[0]||156.66)-t)*.57)
   if(what==='still')for(let time of times){fs.writeFileSync('review/'+name+'-'+time+'.png',paint(Math.round(time*30)).toBuffer('image/png'))}
   else if (what==='bench'){let s=Date.now();for(let j=0;j<times.length;j++)paint(Math.round(times[j]*30)).data();console.log(times.length,(Date.now()-s)/times.length,'ms/frame')}
   else {
     let h=w*9/16,b=makeSurface(w*cols,(h+25)*Math.ceil(times.length/cols)),g=b.getContext('2d')
     g.fillStyle='#221e26';g.fillRect(0,0,b.width,b.height)
     times.forEach((z,i)=>{let l=i%cols*w,v=Math.floor(i/cols)*(h+25),f=Math.round(z*30);g.drawImage(paint(f),l,v);g.fillStyle='white';g.font='16px Arial';g.fillText(f+'   '+z+'   '+cuts.findLast(([t])=>t<=f/30+.01667)[1],l+5,v+h+18)})
     fs.writeFileSync('review/'+name+'.jpg',b.toBuffer('image/jpeg',93))
   }
 }
}
