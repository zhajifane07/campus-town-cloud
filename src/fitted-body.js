// Deform contiguous source pixels in anatomical bands; preserve cloth, skin and shoe detail.
const fittedBodies = new Map();
function drawFittedBody(ctx, source, slot, girl, mount, scale, phase, colors) {
  const presets = [
    [.08,.46,.18,.12], [.15,.52,.22,.22], [.23,.44,.27,.28],
    [-.08,.87,.22,.13], [.18,.34,.15,.23], [.04,.40,.09,.08],
    [.17,.48,.16,.25], [-.09,.52,.08,.06], [.10,.49,.19,.15], [.16,.56,.21,.20]
  ];
  const [lean, legLength, spread, reach] = presets[mount] || [0,1,0,0];
  const key = [girl,mount,slot,...colors,phase].join('|');
  const w=source.width,h=source.height, hip=girl?.675:.665;
  const stand=mount<0 || mount===3;
  const seat=mount<0?-(1-hip)*1.5:mount===3?-.45:-.57;
  const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
  function point(x,y) {
    const n=y/h, side=(x/w-.5)*2, leg=smooth((n-hip)/(.99-hip));
    const outer=smooth((Math.abs(side)-.30)/.40);
    const arm=smooth((n-.30)/.18)*(1-smooth((n-.60)/.08))*outer;
    const shift=lean*Math.max(0,hip-n) + Math.sign(side)*spread*(mount===3?leg*.66:(Math.sin(Math.PI*leg)*.56+leg*.34)) + reach*arm*.42;
    const move=stand?phase*.027*leg*Math.sign(side):0;
    return [(x/w-.5)*1.5*w/h +shift, seat+1.5*(n<=hip?n-hip:Math.min(n-hip,.19)*Math.max(.42,legLength-.12)+Math.max(0,n-hip-.19)*Math.min(1,legLength+.46))-reach*.48*arm+move];
  }
  let art=fittedBodies.get(key);
  if(!art){
    const c=document.createElement('canvas');c.width=300;c.height=490;
    const g=c.getContext('2d'), layer=document.createElement('canvas');layer.width=w;layer.height=h;
    const l=layer.getContext('2d');l.drawImage(source,0,0);
    const im=l.getImageData(0,0,w,h),p=im.data;
    const rgb=colors.map(v=>v?[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)):null);
    for(let y=0;y<h;y++){const n=y/h,col=rgb[n>.89?2:n>.54?1:0];if(n<.27||!col)continue;
      for(let x=0;x<w;x++){let i=(y*w+x)*4;if(p[i+3]<16||p[i+2]-p[i]<12||p[i+2]-p[i+1]<5)continue;
        const v=.27+.72*p[i+2]/255;for(let j=0;j<3;j++)p[i+j]=col[j]*v*.80+p[i+j]*.20;}}
    l.putImageData(im,0,0);
    // Inverse rasterization of a shared-vertex mesh avoids seams between rotated limbs.
    const out=g.createImageData(c.width,c.height),op=out.data;
    const mapped=(x,y)=>{const [a,b]=point(x,y);return [150+a*240,440+b*240,x,y]};
    function triangle(a,b,d){
      const det=(b[1]-d[1])*(a[0]-d[0])+(d[0]-b[0])*(a[1]-d[1]);if(Math.abs(det)<1e-6)return;
      const lowX=Math.max(0,Math.floor(Math.min(a[0],b[0],d[0]))),highX=Math.min(299,Math.ceil(Math.max(a[0],b[0],d[0])));
      const lowY=Math.max(0,Math.floor(Math.min(a[1],b[1],d[1]))),highY=Math.min(489,Math.ceil(Math.max(a[1],b[1],d[1])));
      for(let y=lowY;y<=highY;y++)for(let x=lowX;x<=highX;x++){
        const dx=x+.5-d[0],dy=y+.5-d[1],u=((b[1]-d[1])*dx+(d[0]-b[0])*dy)/det,v=((d[1]-a[1])*dx+(a[0]-d[0])*dy)/det,z=1-u-v;
        if(Math.min(u,v,z)<-1e-7)continue;
        const sx=Math.min(w-1,Math.max(0,Math.floor(u*a[2]+v*b[2]+z*d[2]))),sy=Math.min(h-1,Math.max(0,Math.floor(u*a[3]+v*b[3]+z*d[3]))),i=4*(sy*w+sx),j=4*(y*300+x);
        if(p[i+3]){op[j]=p[i];op[j+1]=p[i+1];op[j+2]=p[i+2];op[j+3]=p[i+3];}
      }
    }
    for(let y=0;y<h;y+=22)for(let x=0;x<w;x+=18){const xx=Math.min(w,x+18),yy=Math.min(h,y+22),a=mapped(x,y),b=mapped(xx,y),d=mapped(x,yy),e=mapped(xx,yy);triangle(a,b,e);triangle(a,e,d);}
    g.putImageData(out,0,0);art=c;if(fittedBodies.size>=160)fittedBodies.delete(fittedBodies.keys().next().value);fittedBodies.set(key,c);
  }
  ctx.drawImage(art,-150*scale/240,-440*scale/240,300*scale/240,490*scale/240);
  const at=(x,y)=>point(x*w,y*h).map(v=>v*scale);
  return {neck:at(.5,.27),wristL:at(.085,.59),wristR:at(.915,.59),ankleL:at(.28,.94),ankleR:at(.72,.94),footRotL:0,footRotR:0};
}
