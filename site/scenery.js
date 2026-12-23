// World coordinates use the same isometric axes as the walking paths.
const cos = Math.sqrt(3)/2;
function model(ctx,scale,x,y,cam) {
  const point=(u,v,h=0)=>[x+cos*(u-cam.x-v+cam.z)*scale,y+((u-cam.x+v-cam.z)/2-h)*scale];
  function path(vertices) {
    ctx.beginPath();
    for(const v of vertices)ctx.lineTo(...point(...v));
  }
  function face(color,...vertices) {
    path(vertices);
    ctx.closePath();
    ctx.fillStyle=color;
    ctx.fill();
  }
  function line(color,width,...vertices) {
    path(vertices);
    ctx.strokeStyle=color;
    ctx.lineWidth=width*scale;
    ctx.stroke();
  }
  function box(a,b,c,d,low,high,top,front,side) {
    face(front,[a,d,low],[c,d,low],[c,d,high],[a,d,high]);
    face(side,[c,b,low],[c,d,low],[c,d,high],[c,b,high]);
    face(top,[a,b,high],[c,b,high],[c,d,high],[a,d,high]);
  }
  return {point,face,line,box};
}

export function landscape(ctx,s,x,y,cam,paths,buildings) {
  const {box,face,line}=model(ctx,s,x,y,cam);
  ctx.save();
  box(-55,-49,55,40,-5.2,-1.6,'#9ab576','#bb7952','#895543');
  box(-55,-49,55,40,-2,-.7,'#b0d476','#789c47','#497752');
  box(-55,-49,55,40,-.8,0,'#98cf65','#a6ce61','#77ad50');
  // Cut stone retaining walls under the lawn.
  for(let side=0;side<2;side++){
    const edge=(u,h)=>side?[55,u,h]:[u,40,h];
    for(let row=0;row<3;row++){
      const base=-5.15+row*1.16;
      for(let u=(side?-49:-55);u<(side?40:55);){
        const end=Math.min(side?40:55,u+(row%2===0?3.75:4.25));
        face(side?'#86553b':'#ba8050',edge(u,base),edge(end,base),edge(end,base+1.12),edge(u,base+1.12));
        line('#ffd29365',.07,edge(u,base+1.12),edge(end,base+1.12));
        u=end;
      }
    }
  }
  ctx.translate(x,y);
  ctx.transform(cos*s,.5*s,-cos*s,.5*s,0,0);
  ctx.translate(-cam.x,-cam.z);
  const rect=(color,u,v,w,h)=>{ctx.fillStyle=color;ctx.fillRect(u,v,w,h)};
  const ring=(u,v,r)=>{ctx.beginPath();ctx.arc(u,v,r,0,Math.PI*2);ctx.stroke()};
  const lawn=ctx.createLinearGradient(-55,-49,40,45);
  lawn.addColorStop(0,'#a6d864');lawn.addColorStop(.6,'#93ca60');lawn.addColorStop(1,'#6eb568');
  rect(lawn,-55,-49,110,89);
  let seed=932;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<2200;i++){
    const u=rnd()*109-54.5,v=rnd()*88-48.5;
    rect(i%2?'#eafb9380':'#3c924540',u,v,.12+rnd()*.33,.13);
    if(i%14===0)rect('#fff3b8',u+.22,v+.17,.24,.22);
  }
  for(const [i,p] of paths.entries()){
    if(i===5||i===7)continue;
    const {x1:a,z1:b,x2:c,z2:d}=p;
    rect('#e0ba90',a-.2,b-.2,c-a+.4,d-b+.4);
    rect('#fae4bb',a,b,c-a,d-b);
    for(let u=a;u<c;u+=1.8)for(let v=b;v<d;v+=1.8)
      rect(rnd()>.5?'#efd3aa':'#f4dab2',u,v,Math.min(1.74,c-u),Math.min(1.74,d-v));
  }
  // Links between the upper school blocks and the main avenue.
  rect('#f2d7ae',-48,-24,66,2.3);
  rect('#f2d7ae',13,-24,5,12);
  rect('#f2d7ae',-48,-24,3,14);
  rect('#f2d7ae',-12,25,4,15);
  rect('#f2d7ae',-1,-12,2.4,21);
  rect('#f2d7ae',0,-3,14,2.5);
  for(const z of [-37,-34.5,-32]){
    for(let u=-48;u<12;u+=3.5)rect('#639d40',u,z,2.85,1.1);
  }
  for(const b of buildings){
    const {x0,z0,x1,z1}=b;
    rect('#39574545',x0+2,z0-2,x1-x0+1,z1-z0+2.5);
    rect('#34504b44',x0-.3,z0-.5,x1-x0+1.6,z1-z0+1.2);
  }
  // Stadium with semicircular ends and a regulation-style striped pitch.
  function track(inset,color){
    ctx.beginPath();
    ctx.roundRect(19.3+inset,-29+inset,15.4-2*inset,50-2*inset,7.7-inset);
    ctx.fillStyle=color;ctx.fill();
  }
  track(0,'#ffe7bf');track(.32,'#d95a42');
  ctx.lineWidth=.09;ctx.strokeStyle='#ffe6cb';
  for(let j=.5;j<2.9;j+=.58){track(j,'#e86a4d');ctx.stroke()}
  track(3,'#62b668');
  for(let i=0;i<14;i++)rect(i%2?'#76c25d':'#65b958',22.5,-21.5+i*2.5,9,2.5);
  ctx.lineWidth=.16;ctx.strokeStyle='#fffce2';
  ctx.strokeRect(22.8,-20.8,8.4,33.6);ring(27,-4,2.3);
  rect('#fffce2',22.8,-4,8.4,.14);
  for(const v of [-20.8,8.8])ctx.strokeRect(24.3,v,5.4,4);
  for(let v of [-25,-8,9]){
    rect('#fdf2d3',40.4,v,11,16);
    rect('#2d9eac',40.65,v+.25,10.5,15.5);
    for(let side of [0,1]){
      const zone=v+.3+side*12.2;
      rect('#f39962',44,zone,3.8,3.2);ctx.strokeRect(44,zone,3.8,3.2);
      ring(45.9,zone+(side?0:3.2),1.65);
    }
    rect('#fffbe2',40.65,v+8,10.5,.13);ring(45.9,v+8,1.65);
  }
  ctx.restore();
}

const roofs=[
 ['#f48057','#c64e36','#883525'],['#5db6bc','#287e91','#235470'],
 ['#ffb952','#de7942','#a7492e'],['#84acc7','#47769b','#35536d']
];
export function school(ctx,s,x,y,cam,a,b,c,d,h,index) {
  const {box,face,line,point}=model(ctx,s,x,y,cam);
  const [light,mid,dark]=roofs[[0,0,0,1,0,1,2,0,3,1,2,0,1,3,0][index]??0];
  const center=(a+c)/2, ridge=(b+d)/2;
  const floors=h>6.3?3:h>4?2:1;
  ctx.save();ctx.lineJoin='round';
  box(a-.22,b-.22,c+.22,d+.22,0,.48,'#fff2c9','#dfb682','#ab8366');
  box(a,b,c,d,.48,h,'#fff5d2','#ffe6b5','#d7a778');
  for(let axis=0;axis<2;axis++){
    const start=axis?b:a,end=axis?d:c;
    const wall=(u,z,depth=.02)=>axis?[c+depth,u,z]:[u,d+depth,z];
    function panel(from,to,lo,hi,color,depth){
      face(color,wall(from,lo,depth),wall(to,lo,depth),wall(to,hi,depth),wall(from,hi,depth));
    }
    const count=Math.max(3,Math.floor((end-start)/2.25)),span=(end-start)/count;
    for(let floor=0;floor<floors;floor++){
      const base=.5+floor*(h-.5)/floors;
      const ceiling=.5+(floor+1)*(h-.5)/floors;
      panel(start,end,base,base+.17,axis?'#a57459':'#cf8051');
      for(let i=0;i<count;i++){
        const left=start+i*span+.26,right=start+(i+1)*span-.26;
        const low=base+.43,high=ceiling-.28;
        panel(left-.1,right+.1,low-.13,high+.12,axis?'#99654c':'#be825c');
        panel(left,right,low,high,axis?'#225774':'#236582');
        panel(left+.06,right-.06,low+.08,high-.32,axis?'#4494a4':'#69c7d1');
        panel(left+.07,left+.22,low+.14,high-.34,'#b4edf0');
        panel((left+right)/2-.045,(left+right)/2+.045,low,high,'#fff5d8');
        panel(left-.14,right+.14,low-.12,low+.04,'#fff9dc',.12);
      }
    }
    for(const u of [start,end-.29])panel(u,u+.29,.5,h,axis?'#945339':'#dd754b');
    panel(start,end,h-.48,h,'#6d392c65');
    for(let u=start+.45;u<end-.3;u+=1.25)panel(u,u+.16,h-.32,h,'#fff2cc');
    if(index%2===0 && floors>1){
      const balcony=.5+(h-.5)/floors;
      panel(start+.18,end-.18,balcony-.12,balcony+.16,'#fff6d6',.22);
      panel(start+.18,end-.18,balcony+.53,balcony+.62,'#597771',.22);
      for(let u=start+.25;u<end-.2;u+=.62)panel(u,u+.06,balcony+.14,balcony+.55,'#476968',.22);
    }
  }
  // Pitched tile roof, separate fascia and ridge cap.
  const rise=Math.min(3.2,(d-b)*.31),z=h+rise;
  const left=a-.45,right=c+.45,front=d+.48,back=b-.48;
  face('#dda476',[c,b,h],[c,d,h],[c,ridge,z]);
  face(dark,[left,front,h-.32],[right,front,h-.32],[right,front,h],[left,front,h]);
  face(mid,[left,back,h],[right,back,h],[right,ridge,z],[left,ridge,z]);
  const roofShade=ctx.createLinearGradient(...point(center,ridge,z),...point(center,front,h));
  roofShade.addColorStop(0,light);
  roofShade.addColorStop(.73,mid);
  roofShade.addColorStop(1,dark);
  face(roofShade,[left,ridge,z],[right,ridge,z],[right,front,h],[left,front,h]);
  for(let u=left+.25;u<right;u+=.67){
    const offset=.12*Math.sin(u*73);
    line(offset>0?'#ffdab231':'#62312730',.22,[u,ridge,z],[u,front,h]);
  }
  for(let j=1;j<10;j++){
    const v=ridge+(front-ridge)*j/10,k=z-rise*j/10;
    line('#77332646',.085,[left,v,k],[right,v,k]);
  }
  for(let u=left+.35;u<right;u+=.55)line('#ffedbd50',.075,[u,ridge,z],[u,front,h]);
  line(dark,.3,[right,back,h],[right,ridge,z],[right,front,h]);
  line(mid,.33,[left,ridge,z],[right,ridge,z]);
  line('#ffe5ab',.1,[left,ridge,z+.12],[right,ridge,z+.12]);
  // Glazed skylights and raised vents break up the roofline.
  if(index!==1 && index%3!==0){
    const start=left+1.5;
    for(let u=start;u<right-2;u+=3.8){
      const top=ridge+.8,bottom=ridge+2.25;
      const pane=(u,v)=>[u,v,z-(v-ridge)*rise/(front-ridge)+.1];
      face('#fff1d8',pane(u,top),pane(u+1.65,top),pane(u+1.65,bottom),pane(u,bottom));
      face('#3f758b',pane(u+.12,top+.11),pane(u+1.52,top+.11),pane(u+1.52,bottom-.11),pane(u+.12,bottom-.11));
      line('#aedede',.13,pane(u+.2,bottom-.23),pane(u+1.4,bottom-.23));
    }
  }
  if(index%3===0 || index===7){
    box(a+1.2,ridge-.7,a+2.55,ridge+.45,z-.8,z+.85,'#fff5df','#eab784','#b27457');
    box(a+1,ridge-.9,a+2.75,ridge+.65,z+.8,z+1.1,'#f6e2be','#a66044','#804830');
  }
  const tower=index===1;
  if(tower){
    const top=h+5.6;
    box(center-2,d-3.5,center+2,d+.35,0,top,'#fff0bc','#fff3d6','#e6ab78');
    box(center-2.3,d-3.8,center+2.3,d+.65,top-.42,top,'#ffe3a6','#b95a34','#783833');
    const peak=[center,d-1.5,top+3.3];
    face('#288f92',[center-2.3,d+.65,top],[center+2.3,d+.65,top],peak);
    face('#1f586a',[center+2.3,d+.65,top],[center+2.3,d-3.8,top],peak);
    line('#ffe28b',.18,peak,[center,d-1.5,top+5.5]);
    face('#ff5540',[center,d-1.5,top+5.5],[center+2.5,d-1.5,top+5.2],[center,d-1.5,top+4.4]);
    ctx.save();ctx.translate(...point(center,d+.38,top-2.6));ctx.transform(cos*s,.5*s,0,s,0,0);
    ctx.beginPath();ctx.arc(0,0,1.39,0,Math.PI*2);ctx.fillStyle='#fffbea';ctx.fill();
    ctx.lineWidth=.22;ctx.strokeStyle='#205067';ctx.stroke();
    ctx.beginPath();ctx.moveTo(-.75,-.52);ctx.lineTo(0,0);ctx.lineTo(.66,-.93);ctx.stroke();ctx.restore();
  }
  for(let j=0;j<3;j++)box(center-1.7+j*.12,d,center+1.7-j*.12,d+1.55-j*.3,j*.15,(j+1)*.15,'#fff4d3','#c6a47f','#978066');
  box(center-1.1,d,center+1.1,d+.45,.45,2.65,'#e0b875','#225673','#143d59');
  for(const u of [center-.95,center+.1])face('#69c1cb',[u,d+.46,.6],[u+.85,d+.46,.6],[u+.85,d+.46,2.35],[u,d+.46,2.35]);
  box(center-1.65,d-.1,center+1.65,d+1.18,2.56,2.9,light,mid,dark);
  ctx.restore();
}

let grove;
export async function loadGarden(){
  const image=new Image();
  image.src='./art/grove.webp';
  await image.decode();
  const tile=document.createElement('canvas');
  tile.width=image.width;
  tile.height=image.height;
  const ctx=tile.getContext('2d');
  ctx.drawImage(image,0,0);
  const pixels=ctx.getImageData(0,0,tile.width,tile.height);
  for(let i=3;i<pixels.data.length;i+=4){
    pixels.data[i]=(pixels.data[i]-158)*3.5;
  }
  ctx.putImageData(pixels,0,0);
  grove=tile;
}

export function tree(ctx,s,x,y,cam,u,v,options){
  const {point}=model(ctx,s,x,y,cam);
  const [px,py]=point(u,v);
  const variation=Math.sin(u*37+v*19);
  const id=options.bush ?? (options.pink ? (u>0?4:5) : Math.abs(Math.round(u*11+v*7))%4);
  const h=options.bush ? options.h : (options.h||6)*1.26+variation*.8;
  const w=h*(id>=8?1.2:1);
  ctx.save();ctx.translate(px,py);ctx.scale(s,s);
  const shadow=ctx.createRadialGradient(0,0,0,0,0,w*.58);
  shadow.addColorStop(0,'#19432e85');shadow.addColorStop(1,'#19432e00');
  ctx.save();ctx.translate(w*.17,.25);ctx.scale(1,.47);
  ctx.fillStyle=shadow;ctx.fillRect(-w,-w,2*w,2*w);ctx.restore();
  ctx.drawImage(grove,id%4*320+2,Math.floor(id/4)*320+2,316,316,-w/2,-h+.35,w,h);
  ctx.restore();
}

export function garden(ctx,s,x,y,cam) {
  const {point,box,line,face}=model(ctx,s,x,y,cam);
  const [u,v]=point(.1,-1.6);
  ctx.save();ctx.translate(u,v);ctx.scale(s,s);
  function oval(color,height,r){
    ctx.beginPath();ctx.ellipse(0,-height,r,r*.56,0,0,Math.PI*2);
    ctx.fillStyle=color;ctx.fill();
  }
  oval('#56815488',-.35,7.1);oval('#edc697',0,6.8);oval('#ffecc3',.24,6.7);
  oval('#b08a72',.32,5.1);oval('#ffefcc',.93,5.1);oval('#268baf',.94,4.58);oval('#51d7db',.97,4.26);
  oval('#b4fbef',1,3);oval('#3fbbc9',1.04,2.8);
  ctx.fillStyle='#fff2ce';ctx.fillRect(-.6,-3.7,1.2,2.7);
  oval('#b47d53',3.5,2.3);oval('#fff0bf',3.85,2.4);oval('#52ced4',3.9,1.95);
  ctx.lineWidth=.19;ctx.strokeStyle='#eefffe';
  for(let i=-2;i<=2;i++){
    ctx.beginPath();ctx.moveTo(0,-4);ctx.quadraticCurveTo(i*.4,-8+Math.abs(i),i*.75,-4);ctx.stroke();
    ctx.beginPath();ctx.moveTo(i,-3.7);ctx.quadraticCurveTo(i*1.7,-3.3,i*1.6,-1.1);ctx.stroke();
  }
  ctx.restore();
}

export function entrance(ctx,s,x,y,cam){
  const {box,face,line}=model(ctx,s,x,y,cam);
  for(const a of [-15.5,-5.5]){
    box(a,37,a+1.35,38.5,0,5.2,'#fff5d3','#e8985c','#a65535');
    box(a-.2,36.8,a+1.55,38.7,4.9,5.45,'#fff2ca','#ffc781','#cf854a');
  }
  box(-16,37,-3.6,38.5,5.3,6.9,'#fff2cf','#176979','#134c62');
  box(-16.5,36.65,-3.1,38.85,6.9,7.35,'#e86842','#ae432b','#82392c');
  const [px,py]=model(ctx,s,x,y,cam).point(-9.8,38.54,6.08);
  ctx.save();ctx.translate(px,py);ctx.transform(cos*s,.5*s,0,s,0,0);
  ctx.fillStyle='#fff7ce';ctx.font='bold 1.15px Microsoft YaHei';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('校 园 小 镇',0,0);ctx.restore();
}
