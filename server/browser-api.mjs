import {CATALOG,GAME_META,SLOT_LABELS} from '../src/catalog.mjs';import {VERSION,currencies,chinaDay,recomputeStats,expandOutfitInventory,initialState,newStudent,fullStudent,publicStudent,getStudent,checkPassword,hashPassword,fail,audit,purchase,equip,startMatch,settle,validateBackup,validateSettings} from './browser-domain.mjs';
const randomUUID=()=>crypto.randomUUID();
function validatePassword(value){if(typeof value!=='string'||value.length<6||value.length>128)fail('密码长度应为6至128位');}
function archive(state,reason,studentId){const {archives,...snapshot}=state;state.archives.push({id:randomUUID(),at:new Date().toISOString(),reason,studentId,snapshot:structuredClone(snapshot)});if(state.archives.length>30)state.archives.shift();}


export function run(state,route,b,auth,setAuth,teacherHash){

if(!b){
 if(route==='/api/bootstrap')return {settings:state.settings,students:state.students.map(publicStudent),catalog:CATALOG,games:GAME_META,slots:SLOT_LABELS,version:state.version,storage:'browser',weatherSeed:Number(chinaDay().replaceAll('-',''))};
 if(route==='/api/me'&&auth?.role==='student')return {student:fullStudent(getStudent(state,auth.id))};
 if(auth?.role==='teacher'&&route==='/api/teacher/backup')return structuredClone(state);
 if(auth?.role==='teacher'&&route==='/api/teacher/state')return {students:state.students.map(fullStudent),settings:state.settings,records:state.records,matches:Object.values(state.matches),version:state.version,storage:'browser'};
 fail('请先登录',401);
}

 const teacher=()=>{if(!auth)fail('请先登录',401);if(auth.role!=='teacher')fail('需要教师权限',403);},student=()=>{if(!auth)fail('请先登录',401);if(auth.role!=='student')fail('需要学生权限',403);return getStudent(state,auth.id);};
 if(route==='/api/account/setup'){
 const s=getStudent(state,b.studentId);
 if(s.passwordSet!==false)fail('该账号已设置密码',409);
 validatePassword(b.password);
 if(b.password!==b.confirm||!['boy','girl'].includes(b.gender))fail('请确认性别和密码');
 s.passwordHash=hashPassword(b.password);s.passwordSet=true;s.gender=b.gender;
 const base=newStudent(s.name,s.gender,0,s.id);for(const part of base.inventory)if(!s.inventory.includes(part))s.inventory.push(part);
 for(const [slot,id] of Object.entries(s.equipped)){const item=CATALOG.find(x=>x.id===id);if(!item||!['all',s.gender].includes(item.gender))delete s.equipped[slot];}
 if(!s.equipped.outfit&&!s.equipped.top)s.equipped.outfit=base.equipped.outfit;
 s.epoch=randomUUID();setAuth({role:'student',id:s.id,epoch:state.epoch,studentEpoch:s.epoch});return {student:fullStudent(s)};
 }
 if(route==='/api/account/password'){const s=student();if(!checkPassword(b.oldPassword,s.passwordHash))fail('原密码错误',403);validatePassword(b.newPassword);if(b.newPassword!==b.confirm)fail('两次密码不一致');s.passwordHash=hashPassword(b.newPassword);s.passwordSet=true;s.epoch=randomUUID();setAuth({role:'student',id:s.id,epoch:state.epoch,studentEpoch:s.epoch});return {student:fullStudent(s)};}
 if(route==='/api/login'){const s=state.students.find(x=>x.id===b.studentId);if(!s||!checkPassword(b.password,s.passwordHash))fail('账号或密码错误',401);setAuth({role:'student',id:s.id,epoch:state.epoch,studentEpoch:s.epoch});return {student:fullStudent(s)};}
 if(route==='/api/teacher/login'){if(typeof b.password!=='string'||!checkPassword(b.password,teacherHash))fail('教师密码错误',401);setAuth({role:'teacher',epoch:state.epoch});return {ok:true};}
 if(route==='/api/logout'){setAuth(null);return {ok:true};}
 if(route==='/api/shop/buy'){const s=student();purchase(state,s,b.itemId);return {student:fullStudent(s)};}
 if(route==='/api/equip'){const s=student();equip(s,b.itemId);audit(state,'equip',{studentId:s.id,itemId:b.itemId});return {student:fullStudent(s)};}
 if(route==='/api/unequip'){const s=student();if(!Object.hasOwn(SLOT_LABELS,b.slot))fail('装备位置无效');delete s.equipped[b.slot];audit(state,'unequip',{studentId:s.id,slot:b.slot});return {student:fullStudent(s)};}
 if(route==='/api/matches/start')return {match:startMatch(state,b.game,b.players)};
 const matchPath=route.match(/^\/api\/matches\/([^/]+)\/(finish|cancel)$/);if(matchPath){const m=(Object.hasOwn(state.matches,matchPath[1])&&state.matches[matchPath[1]])||fail('比赛不存在',404);if(matchPath[2]==='cancel'){if(m.result)fail('比赛已结算',409);m.cancelled=true;return {ok:true};}const result=settle(state,m.id,b);return {result,students:m.players.map(id=>publicStudent(getStudent(state,id)))};}
 if(route.startsWith('/api/teacher/')){
 teacher();
 if(route==='/api/teacher/roster'){if(!Array.isArray(b.students)||b.students.length<1||b.students.length>100)fail('名单应为1至100人');const seen=new Set();const students=b.students.map(x=>{if(typeof x.name!=='string'||!x.name.trim()||x.name.trim().length>30||!['boy','girl'].includes(x.gender))fail('姓名或性别无效');const existing=x.id?state.students.find(s=>s.id===x.id):null;if(x.id&&!existing)fail('学生编号不存在');const s=existing?structuredClone(existing):newStudent(x.name.trim(),x.gender);if(seen.has(s.id))fail('学生编号重复');seen.add(s.id);s.name=x.name.trim();s.gender=x.gender;if(x.password!==undefined){validatePassword(x.password);s.passwordHash=hashPassword(x.password);s.passwordSet=true;s.epoch=randomUUID();}for(const [slot,id]of Object.entries(s.equipped)){const item=CATALOG.find(x=>x.id===id);if(item?.gender!=='all'&&item?.gender!==s.gender)delete s.equipped[slot];}return s;});archive(state,'roster');state.students=students;state.matches={};audit(state,'roster',{count:students.length});return {students:students.map(fullStudent)};}
 if(route==='/api/teacher/password'){const s=getStudent(state,b.studentId);validatePassword(b.password);s.passwordHash=hashPassword(b.password);s.passwordSet=true;s.epoch=randomUUID();audit(state,'password',{studentId:s.id});return {ok:true};}
 if(route==='/api/teacher/reset'){const s=getStudent(state,b.studentId);if(b.confirmation!==s.name)fail('请输入学生姓名确认重置');archive(state,'reset',s.id);const index=state.students.indexOf(s);state.students[index]=newStudent(s.name,s.gender,index,s.id);for(const m of Object.values(state.matches))if(m.players.includes(s.id)&&!m.result)m.cancelled=true;audit(state,'reset',{studentId:s.id});return {student:fullStudent(state.students[index])};}
 if(route==='/api/teacher/settings'){state.settings=validateSettings(b);audit(state,'settings',{});return {settings:state.settings};}
 if(route==='/api/teacher/grant'){if(!Number.isSafeInteger(b.amount)||b.amount<1||b.amount>10000||!['all',...currencies].includes(b.currency)||typeof b.reason!=='string'||!b.reason.trim()||b.reason.length>200)fail('请填写1至10000的整数、代币种类与发放原因');const targets=b.studentId==='all'?state.students:[getStudent(state,b.studentId)],keys=b.currency==='all'?currencies:[b.currency];for(const s of targets)for(const currency of keys){if(s.wallet[currency]+b.amount>1e9)fail('余额超过上限');s.wallet[currency]+=b.amount;s.ledger.push({type:'grant',currency,amount:b.amount,reason:b.reason,at:new Date().toISOString()});}audit(state,'grant',{studentId:b.studentId,currency:b.currency,amount:b.amount,reason:b.reason});return {students:targets.map(fullStudent)};}
 if(route==='/api/teacher/void-match'){const m=state.matches[b.matchId];if(!m?.result)fail('找不到已结算比赛',404);if(m.voided)fail('该比赛已撤销',409);for(const r of m.result.rewards){const s=state.students.find(x=>x.id===r.studentId);if(!s)fail('参赛账号已移除，无法安全撤销',409);if(!s.history.some(h=>h.matchId===m.id))fail('参赛账号已重置，不能从新账户扣回旧奖励',409);if(s.wallet[r.currency]<r.amount)fail('奖励已消费，余额不足以撤销',409);}for(const r of m.result.rewards){const s=getStudent(state,r.studentId);s.wallet[r.currency]-=r.amount;s.ledger.push({type:'void-match',matchId:m.id,currency:r.currency,amount:-r.amount,at:new Date().toISOString()});s.history=s.history.filter(x=>x.matchId!==m.id);recomputeStats(s);}m.voided=true;audit(state,'void-match',{matchId:m.id});return {ok:true};}
 if(route==='/api/teacher/restore'){if(b.confirmation!=='恢复班级数据')fail('请输入恢复班级数据确认');validateBackup(b.backup);const imported=structuredClone(b.backup);imported.epoch=randomUUID();archive(state,'restore');const archives=state.archives;Object.keys(state).forEach(k=>delete state[k]);Object.assign(state,imported,{archives:[...(imported.archives||[]),...archives].slice(-30)});audit(state,'restore',{});return {ok:true};}
 }
 fail('接口不存在',404);
 }
export {initialState};