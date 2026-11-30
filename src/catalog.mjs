export const GAME_META=Object.fromEntries([['gomoku','五子棋','棋星币','#bd8b4e','♟'],['schulte','舒尔特方格','专注币','#55a59b','▦'],['memory','记忆翻翻乐','记忆币','#bc7fbd','✿'],['logic','逻辑侦探','智慧币','#728fce','⌕']].map(([id,name,label,color,icon])=>[id,{id,name,currency:id,label,color,icon}]));
export const SLOT_LABELS={outfit:'套装',top:'上装',bottom:'下装',hat:'帽子',shoes:'鞋子',wings:'翅膀',mount:'坐骑',nameColor:'姓名颜色',nameFrame:'姓名框',nameBackground:'姓名背景',avatar:'头像',avatarFrame:'头像框',accessory:'配饰'};
const palette=['#6da4df','#f5a17d','#a8c87f','#b398dc','#edce78','#7bc4bd','#ec94b9','#99adc3'];
const currencies=Object.keys(GAME_META);export const CATALOG=[];
function add(category,name,style,index,{gender='all',tier=1,theme='校园',free=false,parts}={}){const id=`${category}-${CATALOG.filter(x=>x.category===category).length+1}`;const item={id,name,category,gender,tier,price:free?0:18+tier*22+index*3,currency:currencies[index%4],style,color:palette[index%8],accent:palette[(index+3)%8],effect:tier>=3?'sparkle':'none',description:`${theme}系列：${name}，采用${style}造型，仅改变外观，不影响比赛能力。`,theme,...(parts?{parts}:{})};CATALOG.push(item);return item;}
const school=['航海领','学院针织','运动拉链','飞行夹克','侦探风衣','天文披肩','园艺围裙','乐队礼服','工装背带','街舞卫衣','登山冲锋','篮球队服','棒球夹克','机器人铠甲','宇航训练','骑士短披风','画家罩衫','古风交领','汉服云肩','魔法学院','海洋探险','森林巡护','沙漠旅人','极地科考','赛博机车','节日礼服','星际舰长','中式盘扣','宫廷马甲','雨天斗篷'];
for(const gender of ['boy','girl'])school.forEach((name,i)=>add('outfit',`${name}${gender==='boy'?'男生套装':'女生套装'}`,['sailor','knit','sport','pilot','detective','cape','apron','formal','overalls','hoodie'][i%10],i,{gender,tier:i<10?0:1,free:i<4}));
const forms={top:['立领衬衫','交领短袍','连帽卫衣','双排扣礼服','机能马甲','背带罩衫','绗缝棉衣','条纹针织衫','短披肩','骑士胸甲'],bottom:['百褶裙','阔腿裤','工装短裤','背带长裤','灯笼裤','运动束脚裤','骑士护腿','裙裤','刺绣长裙','登山裤'],hat:['贝雷帽','巫师尖帽','宇航头盔','猫耳头饰','侦探帽','花环','皇冠','飞行护目镜','水手帽','鹿角'],shoes:['高帮球鞋','雨靴','登山靴','芭蕾鞋','骑士靴','帆布鞋','轮滑鞋','木屐','飞行短靴','搭扣皮鞋'],wings:['蝶翼','天使羽翼','机械翼','蝙蝠翼','蜻蜓翼','冰晶翼','火焰翼','纸鸢翼','叶片翼','星环翼'],mount:['独角兽','木马','小龙','滑板','悬浮飞船','南瓜车','纸飞机','云朵','鲸鱼','机械犬'],accessory:['魔法书','星星魔杖','小提琴','探险背包','望远镜','花束','机器人伙伴','卫星背包','灯笼','盾牌']};
const prefixes=['晨光','远航','奇境','星河'];
for(const [slot,shapes]of Object.entries(forms)){const count=['top','bottom','wings','mount','accessory'].includes(slot)?40:30;for(let i=0;i<count;i++){const gender=['top','bottom'].includes(slot)?(i<20?'boy':'girl'):'all';const boyBottom=['学院直筒裤','航海短裤','工装短裤','背带长裤','灯笼裤','运动束脚裤','骑士护腿','机能长裤','盘扣长裤','登山裤'];const shape=slot==='bottom'&&gender==='boy'?boyBottom[i%10]:shapes[i%10];add(slot,`${prefixes[Math.floor(i/10)]}${shape}${gender==='all'?'':gender==='boy'?'·男生':'·女生'}`,`${slot}-${i%10}`,i,{gender,tier:Math.floor(i/10)+1});}}
// The 260 individually modelled items include 40 tops, 40 bottoms, 30 hats,
// 30 shoes, 40 wings, 40 mounts and 40 accessories (260 individual models).
const themes=[['西游','齐天大圣','玄奘法师','天蓬元帅','哪吒莲花','白龙太子','广寒仙子','瑶池仙子','紫霞仙子'],['迪迦·光之英雄','光之战士','银河守卫','闪耀英雄','星云队长','虹光使者','月辉战姬','极光少女','星耀守护'],['小马','彩虹飞马','星光独角兽','苹果骑士','雷霆天马','紫悦魔法师','柔柔花语','珍奇礼服','碧琪派对'],['佩奇','乔治恐龙','泥塘探险家','猪猪船长','森林小骑士','佩奇雨衣','苏西羊羊','瑞贝卡兔兔','艾米丽大象']];
for(const [theme,...names]of themes)for(let i=0;i<10;i++){const gender=i<4?'boy':'girl';const top=add('top',`${names[i%8]}上衣`,theme.includes('西游')?'armor':theme.includes('迪迦')?'hero':theme.includes('小马')?'pony':'pig',i+60,{gender,tier:4,theme});const bottom=add('bottom',`${names[i%8]}下装`,top.style,i+60,{gender,tier:4,theme});add('outfit',`${names[i%8]}典藏套装${i>=8?'·庆典':''}`,top.style,i+60,{gender,tier:4,theme,parts:{top:top.id,bottom:bottom.id}});}
const ornaments=['星轨','花园','海浪','猫咪','像素','书页','皇冠','羽毛','齿轮','水晶','竹叶','火焰','音符','彩虹','雪花','贝壳','蝴蝶','云朵','月亮','太阳','灯笼','银河','蜂巢','橡果'];
for(const slot of ['nameColor','nameFrame','nameBackground','avatar','avatarFrame'])ornaments.forEach((n,i)=>add(slot,`${n}${SLOT_LABELS[slot]}`,`${slot}-${i%8}`,i,{tier:1+Math.floor(i/8)}));
add('wings','校园赠礼·纸鸢初翼','wings-7',0,{tier:0,free:true,theme:'入学赠礼'});
export const getItem=id=>CATALOG.find(x=>x.id===id);

// Append ordinary components after the existing catalog so existing IDs remain stable.
for(const outfit of CATALOG.filter(x=>x.category==='outfit'&&!x.parts)){
 const top=add('top',outfit.name.replace('套装','上衣'),outfit.style,0,{gender:outfit.gender,tier:outfit.tier,theme:outfit.theme,free:outfit.price===0});
 const bottom=add('bottom',outfit.name.replace('套装',outfit.gender==='girl'?'裙裤':'长裤'),outfit.style,0,{gender:outfit.gender,tier:outfit.tier,theme:outfit.theme,free:outfit.price===0});
 outfit.parts={top:top.id,bottom:bottom.id};
}
for(const outfit of CATALOG.filter(x=>x.category==='outfit'&&x.parts)){
 const parts=Object.values(outfit.parts).map(getItem);
 parts.forEach((part,index)=>{part.currency=outfit.currency;part.price=index===0?Math.ceil(outfit.price*.55):outfit.price-Math.ceil(outfit.price*.55);part.color=outfit.color;part.accent=outfit.accent;});
}
// Apex accessories are appended to preserve IDs of every previously issued item.
const apexModels={armor:{hat:6,shoes:4,wings:6,mount:2,nameFrame:2},hero:{hat:2,shoes:8,wings:2,mount:4,nameFrame:4},pony:{hat:9,shoes:3,wings:0,mount:0,nameFrame:5},pig:{hat:8,shoes:1,wings:7,mount:1,nameFrame:1}};
const apexNames={armor:{hat:'祥云宝冠',shoes:'踏云战靴',wings:'三昧火翼',mount:'神龙坐骑',nameFrame:'仙宫金纹框'},hero:{hat:'光能头盔',shoes:'星际战靴',wings:'等离子光翼',mount:'银河巡航艇',nameFrame:'光之能量框'},pony:{hat:'星钻独角冠',shoes:'彩虹舞鞋',wings:'梦幻蝶翼',mount:'星光独角兽',nameFrame:'友谊彩虹框'},pig:{hat:'航海小帽',shoes:'泥塘雨靴',wings:'欢乐纸鸢翼',mount:'童话摇摇马',nameFrame:'童趣绘本框'}};
CATALOG.filter(x=>x.category==='outfit'&&x.tier===4).forEach((outfit,index)=>{
 outfit.price=2400+(index%10)*100+Math.floor(index/10)*100;
 const title=outfit.name.replace('典藏套装','');
 for(const slot of ['hat','shoes','wings','mount','nameFrame']){
  const item=add(slot,`${title}·${apexNames[outfit.style][slot]}`,`${slot}-${apexModels[outfit.style][slot]}`,index,{gender:outfit.gender,tier:4,theme:outfit.theme});
  item.color=outfit.color;item.accent=outfit.accent;item.currency=outfit.currency;outfit.parts[slot]=item.id;
 }
 const weights={top:22,bottom:16,hat:9,shoes:8,wings:14,mount:23,nameFrame:8};let assigned=0;
 for(const [slot,id]of Object.entries(outfit.parts)){const item=getItem(id);item.price=slot==='nameFrame'?outfit.price-assigned:Math.floor(outfit.price*weights[slot]/100);assigned+=item.price;}
});
export function getPurchaseCost(id,inventory=[]){const item=getItem(id);if(!item)return null;const cost={...(item.cost||{[item.currency]:item.price})};for(const partId of Object.values(item.parts||{})){if(!inventory.includes(partId))continue;const part=getItem(partId);for(const [currency,amount]of Object.entries(part.cost||{[part.currency]:part.price})){if(Object.hasOwn(cost,currency))cost[currency]=Math.max(0,cost[currency]-amount);}}return cost;}
