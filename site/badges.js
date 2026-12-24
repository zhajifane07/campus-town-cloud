const types = ['nameFrame','nameBackground','avatar','avatarFrame','nameColor'];
const inks = ['#2643ab','#a21c63','#00688d','#ad4512','#317104','#6a399d','#8b4c00','#215b87','#704128','#7634bb','#116943','#bc3017','#9f2b7e','#2956a3','#17678d','#9d435e','#7534a1','#2b668c','#443790','#a35306','#b52c2d','#384385','#745202','#673f23'];
function art(id) {

  return 'url("./art/badges/'+id+'.webp")';
}
export function portrait(student) {
  const node=document.createElement('span');
  node.className='portrait-badge';
  node.setAttribute('aria-label',student.name+'的头像');
  const {avatar,avatarFrame}=student.equipped||{};
  if(avatar)node.style.backgroundImage=art(avatar);
  else node.textContent=student.name.slice(0,1);
  if(avatarFrame){
    node.classList.add('framed-face');
    node.style.setProperty('--portrait-rim',art(avatarFrame));
  }
  return node;
}
export function decorate(node,student) {
  const {nameFrame,nameBackground,nameColor}=student.equipped||{};
  if(nameBackground || nameFrame || nameColor) node.classList.add('illustrated');
  if(nameFrame){
    node.classList.add('with-rim');
    node.style.setProperty('--rim',art(nameFrame));
  }
  if(nameBackground)node.style.setProperty('--scenery',art(nameBackground));
  if(nameColor){
    const i=Number(nameColor.split('-').pop())-1;
    node.style.color=inks[i];
    if(i>=16)node.classList.add('ink-glow');
  }
  return node;
}
export function nameplate(student) {
  const node=document.createElement('span');
  node.className='nameplate';
  const name=document.createElement('strong');
  name.textContent=student.name;
  node.append(portrait(student),name);
  return decorate(node,student);
}
export function cardArt(item,student) {
  if(!types.includes(item.category))return null;
  const model={...student,equipped:{...student.equipped,[item.category]:item.id}};
  return item.category.startsWith('avatar')?portrait(model):nameplate(model);
}
export function selectMode(panel,category){
  panel.classList.toggle('badge-mode',types.includes(category));
  panel.classList.toggle('portrait-mode',category==='avatar'||category==='avatarFrame');
}
