export function seededRandom(seed){let a=Number(seed)>>>0;return ()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296;};}
export function shuffle(values,random){const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function makeSchulte(seed){const r=seededRandom(seed);const start=1+Math.floor(r()*9999);return {start,board:shuffle(Array.from({length:36},(_,i)=>start+i),r)};}
export function makeMemory(seed){return shuffle(['🍓','🍋','🍇','🥝','🌻','🐳','🦊','🌈'].flatMap(x=>[x,x]),seededRandom(seed));}
export function makeLogic(seed){
  const r=seededRandom(seed),n=()=>1+Math.floor(r()*5);
  return Array.from({length:10},(_,i)=>{
    let prompt,answer,options;const a=n(),b=n();
    switch(i){
      case 0:answer=String(a+4*b);prompt=`找规律：${[0,1,2,3].map(k=>a+k*b).join('、')}、？`;options=[answer,String(a+3*b),String(a+5*b),String(a+6*b)];break;
      case 1:answer=String(a*16);prompt=`每次变成前一个数的两倍：${a}、${a*2}、${a*4}、${a*8}、？`;options=[answer,String(a*10),String(a*12),String(a*18)];break;
      case 2:{const shapes=['●','▲','■','★'];const x=Math.floor(r()*4),s=shapes[x],t=shapes[(x+1)%4];answer=s;prompt=`重复排列：${s} ${t} ${s} ${t} ？`;options=shapes;break;}
      case 3:answer='正方形';prompt='哪一个图形有四条一样长的边，并且有四个直角？';options=['正方形','三角形','圆形','五边形'];break;
      case 4:answer=String(a+b);prompt=`小树向东走 ${a} 格，再向东走 ${b} 格，一共向东走了几格？`;options=[answer,String(a+b+1),String(a+b+2),String(a+b+3)];break;
      case 5:answer=String(a);prompt=`每次减去 ${b}：${a+4*b}、${a+3*b}、${a+2*b}、${a+b}、？`;options=[answer,String(a+b),String(a+2*b),String(a+3*b)];break;
      case 6:answer=String(a*3);prompt=`盒子里每排有 ${a} 颗星星，摆了 3 排，一共有几颗？`;options=[answer,String(a*3+1),String(a*3+2),String(a*3+3)];break;
      case 7:answer='▲';prompt='每一组都是「圆、三角、方块」：● ▲ ■ ｜ ● ？ ■';options=['▲','●','■','★'];break;
      case 8:answer='7';prompt='找出唯一的奇数（不能平均分成两份的整数）：';options=['2','4','6','7'];break;
      default:answer=String(b);prompt=`从家向北走 ${a+b} 格，再向南走 ${a} 格，现在在家北边几格？`;options=[answer,String(b+1),String(b+2),String(b+3)];
    }
    return {prompt,answer,options:shuffle(options,r)};
  });
}
export function gomokuResult(board,x,y){const player=board[y*15+x];if(player===null||player===undefined)return undefined;for(const [dx,dy]of [[1,0],[0,1],[1,1],[1,-1]]){let total=1;for(const sign of [-1,1])for(let step=1;step<15;step++){const nx=x+dx*step*sign,ny=y+dy*step*sign;if(nx<0||ny<0||nx>=15||ny>=15||board[ny*15+nx]!==player)break;total++;}if(total>=5)return player;}return board.every(v=>v!==null&&v!==undefined)?null:undefined;}
export function compareScores(game,scores){if(game!=='schulte'&&scores[0].score!==scores[1].score)return scores[0].score>scores[1].score?0:1;const values=scores.map(s=>s.elapsedMs+s.mistakes*2000);return values[0]===values[1]?null:values[0]<values[1]?0:1;}
