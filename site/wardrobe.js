const sheets = {};
const variants = new Map();
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const styles = {
  sailor:0,knit:7,sport:2,pilot:4,detective:3,cape:8,apron:5,
  formal:3,overalls:5,hoodie:2,armor:9,hero:9,pony:8,pig:6
};
const style = item => styles[item?.style] ?? Number(item?.style?.split("-").at(-1) || 0) % 10;
const suits = [0,4,5,1,2,3,4,0,7,6];

// Resolve sets and individual pieces through their shared catalog references.
const collectorArt = new Map();
const setBottoms = new Map();
const layers = {top:'coat', bottom:'hem', hat:'crown', shoes:'boot', wings:'plume', mount:'ride'};
let manifest;
const pending = new Map();

export async function loadWardrobe(catalog, students) {
  for (const outfit of catalog.filter(item => item.category === 'outfit' && item.tier === 4)) {
    const index = Number(outfit.id.split('-')[1]) - 61;
    if (index < 0 || index >= 40) continue;
    const page = Math.floor(index / 20);
    for (const [slot, prefix] of Object.entries(layers)) {
      const id = outfit.parts[slot];
      if (id) collectorArt.set(id, [prefix + page, index % 20]);
    }
    collectorArt.set(outfit.id, collectorArt.get(outfit.parts.top));
    setBottoms.set(outfit.id, collectorArt.get(outfit.parts.bottom));
  }
  manifest = await (await fetch("./art/atlas.json")).json();
  await prepareStudents(students);
}

export async function prepareStudents(students) {
  const names = new Set(['heads','tops','legs','extras']);
  for (const {equipped} of students) {
    for (const [slot,id] of Object.entries(equipped || {})) {
      const special = collectorArt.get(id);
      if (special) names.add(special[0]);
      else if (slot === 'mount' || slot === 'wings') names.add('mounts');
      else if (slot === 'accessory') names.add('props');
      if (setBottoms.has(id)) names.add(setBottoms.get(id)[0]);
    }
  }
  await loadSheets([...names]);
}

export function prepareStore() {
  return loadSheets(Object.keys(manifest));
}

async function loadSheets(names) {
  await Promise.all(names.map(name => {
    if (sheets[name]) return;
    if (!pending.has(name)) {
      const task = decodeSheet(name, manifest[name]).finally(() => pending.delete(name));
      pending.set(name,task);
    }
    return pending.get(name);
  }));
}

async function decodeSheet(name, boxes) {
  const image = new Image();
  image.src = './art/' + name + '.webp';
  await image.decode();
  sheets[name] = boxes.map(([x,y,w,h,seat]) => {
    if (!/\d$/.test(name)) return {image,x,y,w,h};
    const tile = document.createElement('canvas');
    tile.width = w;
    tile.height = h;
    tile.getContext('2d').drawImage(image,x,y,w,h,0,0,w,h);
    return {image:tile,x:0,y:0,w,h,seat};
  });
}

function sprite(name, index, item) {
  const custom = name === 'legs' && item?.category === 'outfit'
    ? setBottoms.get(item.id) : collectorArt.get(item?.id);
  if (custom) {
    return sheets[custom[0]][custom[1]];
  }
  const source = sheets[name][index];
  const tint = item?.color;
  if (!tint || !item.tier) return source;
  const key = [name,index,tint].join(':');
  if (variants.has(key)) return variants.get(key);
  const {image,x,y,w,h} = source;
  const tile = document.createElement('canvas');
  tile.width = w;
  tile.height = h;
  const ctx = tile.getContext('2d');
  ctx.drawImage(image,x,y,w,h,0,0,w,h);
  ctx.globalCompositeOperation = 'source-atop';
  ctx.globalAlpha = 0.24;
  ctx.fillStyle = tint;
  ctx.fillRect(0,0,w,h);
  const result = {image:tile,x:0,y:0,w,h};
  if (variants.size > 120) variants.delete(variants.keys().next().value);
  variants.set(key,result);
  return result;
}

function paint(ctx, art, cx, base, width, height = width * art.h / art.w) {
  ctx.drawImage(art.image,art.x,art.y,art.w,art.h,cx-width/2,base-height,width,height);
}

// Saddle height, horizontal offset, stance, foot height and lean in model units.
const poses = [
  [54,-6,18,28,3],[49,-5,17,22,2],[51,-7,20,30,5],
  [45,0,16,13,-4],[46,-3,17,29,4],[48,0,12,28,0],
  [43,-4,15,16,5],[44,0,12,20,-2],[49,-8,19,27,2],[49,-5,17,24,4]
];

export function drawStudent(ctx, student, gear, options={}) {
  const {scale=1,t=0,walking=true,dir=1,shadow=.2,alpha=1} = options;
  const girl = student.gender === 'girl';
  const offset = girl ? 10 : 0;
  const {mount,wings,hat,accessory,shoes,outfit} = gear;
  const top = outfit || gear.top;
  const bottom = gear.bottom || outfit;
  const vehicle = mount ? style(mount) : -1;
  const mountArt = mount && sprite('mounts',vehicle,mount);
  const fitted = mountArt && mountArt.seat;
  const [seat,x,stance,foot,lean] = fitted || poses[vehicle] || [34,0,9,0,0];
  const time = reducedMotion.matches ? 0 : t;
  const swing = walking ? Math.sin(time*6) : 0;
  const breath = Math.sin(time*2.5);
  const hip = -seat;
  const headX = x + lean;
  const chin = hip - 29;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.scale(dir < 0 ? -scale/100 : scale/100,scale/100);
  if (shadow) {
    ctx.fillStyle = 'rgba(37,49,56,'+shadow+')';
    ctx.beginPath();
    ctx.ellipse(0,0,mount?48:28,6,0,0,Math.PI*2);
    ctx.fill();
  }
  const float = [4,6,7,8].includes(vehicle);
  ctx.translate(0,float ? Math.sin(time*3)*2-2 : -Math.abs(swing)*(mount?1.1:2.2));
  if (wings) {
    const wing = sprite('mounts',10+style(wings),wings);
    const height = Math.min(74,126*wing.h/wing.w);
    const flutter = Math.sin(time*4.2);
    paint(ctx,wing,x,hip-24+height*.52+flutter*1.5,128+7*flutter,height-2*flutter);
  }
  if (mount) {
    const heights = [82,77,80,24,46,67,45,57,69,75];
    const widths = [112,98,105,104,115,108,112,108,116,104];
    paint(ctx,mountArt,0,0,fitted?.[5] ?? widths[vehicle],fitted?.[6] ?? heights[vehicle]);
  }
  const pants = bottom?.style in styles ? suits[style(bottom)] : style(bottom);
  const riding = mount && vehicle!==3;
  for (const side of [-1,1]) {
    const step = mount ? 0 : side*swing;
    const ankleX = x + side*stance + step*2;
    const ankleY = -foot - Math.max(0,step)*5;
    const kneeX = x + side*(riding?stance+2:8);
    const sock = ctx.createLinearGradient(kneeX-5,0,kneeX+5,0);
    sock.addColorStop(0,'#b57958');
    sock.addColorStop(.45,'#ffe0be');
    sock.addColorStop(1,'#edaa82');
    ctx.beginPath();
    ctx.moveTo(x+side*6-5,hip-2);
    ctx.lineTo(x+side*6+5,hip-2);
    ctx.lineTo(kneeX+5,hip+12);
    ctx.lineTo(ankleX+4,ankleY-5);
    ctx.lineTo(ankleX-4,ankleY-5);
    ctx.lineTo(kneeX-5,hip+12);
    ctx.closePath();
    ctx.fillStyle=sock;
    ctx.fill();
    ctx.save();
    ctx.translate(ankleX,ankleY);
    ctx.scale(side,1);
    ctx.rotate(riding?-.13:step*.09);
    const boot = sprite('extras',10+style(shoes),shoes);
    const customBoot = collectorArt.has(shoes?.id);
    const bootHeight = customBoot ? Math.min(17,17*boot.h/boot.w) : [12,17,14,8,17,10,15,9,15,10][style(shoes)];
    paint(ctx,boot,1,0,customBoot?18:16,bootHeight);
    ctx.restore();
  }
  const specialHem = collectorArt.has(bottom?.id);
  const skirt = girl && (specialHem || [0,1,3,6,7,8].includes(pants));
  const hemLengths = girl ? [20,22,18,21,19,29,23,22,28,18] : [19,18,19,29,26,29,29,29,29,19];
  const length = riding ? (skirt ? 19 : 17) : specialHem ? (girl ? 23 : 20) : hemLengths[pants];
  paint(ctx,sprite('legs',offset+pants,bottom),x,hip+length-6,skirt?43:riding?40:32,length);
  ctx.translate(0,breath*.9);
  ctx.rotate(swing*.018);
  paint(ctx,sprite('tops',offset+style(top),top),x+lean*.45,hip+2,48,38);
  const face = Array.from(String(student.id)).reduce((sum,c)=>sum+c.charCodeAt(0),0)%2;
  const customHat = collectorArt.has(hat?.id);
  const helmet = hat && !customHat && style(hat)===2;
  paint(ctx,sprite('heads',(girl?2:0)+face),headX,chin-(helmet?6:0),helmet?52:girl&&face?73:67,helmet?50:64);
  if (customHat) {
    const crown = sprite('extras',0,hat);
    const height = Math.min(48,62*crown.h/crown.w);
    const width = Math.min(63,height*crown.w/crown.h);
    // Open arches sit lower over the fringe than solid crowns.
    const [page, index] = collectorArt.get(hat.id);
    const overlap = page === 'crown0'
      ? [28,30,29,27,29,30,29,26,26,29,27,32,28,28,33,30,29,28,31,28]
      : [31,30,26,27,22,32,30,17,21,29,30,25,27,32,26,31,25,29,31,23];
    paint(ctx,crown,headX,chin-64+overlap[index],width,height);
  } else if (hat) {
    const index = style(hat);
    const [width,height,drop] = [[53,26,19],[72,47,17],[87,84,76],[65,32,15],[65,31,21],[62,22,24],[42,29,9],[57,20,27],[55,27,17],[68,37,13]][index];
    paint(ctx,sprite('extras',index,hat),headX,chin-64+drop,width,height);
  }
  if (accessory) {
    const index = style(accessory);
    const art = sprite('props',index,accessory);
    const width = [24,23,20,23,26,24,26,25,19,24][index];
    paint(ctx,art,x+27,hip+7+(index===6?Math.sin(time*3)*3:0),width,Math.min(38,width*art.h/art.w));
  }
  ctx.restore();
}

export function itemPreview(item, student, lookup) {
  const index = style(item);
  const offset = (item.gender==='girl'||item.gender==='all'&&student?.gender==='girl')?10:0;
  const parts = {hat:['extras',index],shoes:['extras',index+10],accessory:['props',index],
    top:['tops',offset+index],bottom:['legs',offset+(item.style in styles?suits[index]:index)],
    mount:['mounts',index],wings:['mounts',10+index]};
  const slot = parts[item.category];
  if (!slot && item.category!=='outfit') return null;
  const canvas = document.createElement('canvas');
  canvas.width=canvas.height=192;
  canvas.style.width='96px';
  canvas.style.height='96px';
  const ctx=canvas.getContext('2d');
  if (!slot) {
    ctx.translate(96,182);
    const gear = {outfit:item};
    for (const [slot,id] of Object.entries(item.parts || {})) {
      gear[slot] = lookup(id);
    }
    const size = gear.hat || gear.mount ? 99 : 134;
    drawStudent(ctx,{id:student?.id||'1',gender:item.gender},gear,{scale:size,walking:false});
  } else {
    const art=sprite(...slot,item);
    const ratio=162/Math.max(art.w,art.h);
    paint(ctx,art,96,96+art.h*ratio/2,art.w*ratio);
  }
  return canvas;
}
