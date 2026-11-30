import {importClass} from './import-class.mjs';
import http from 'node:http';import {StringDecoder} from 'node:string_decoder';import {constants as bufferConstants} from 'node:buffer';import {createHmac,timingSafeEqual,randomUUID} from 'node:crypto';import {readFile,stat} from 'node:fs/promises';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {CATALOG,GAME_META,SLOT_LABELS} from '../src/catalog.mjs';import {VERSION,currencies,chinaDay,recomputeStats,expandOutfitInventory,initialState,newStudent,fullStudent,publicStudent,getStudent,checkPassword,hashPassword,fail,audit,purchase,equip,startMatch,settle,validateBackup,validateSettings} from './domain.mjs';import {FileStore,PostgresStore} from './store.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export function createApp({store,teacherPassword,sessionSecret,production=false}={}){
 if(!store||!teacherPassword||!sessionSecret)throw Error('Storage, TEACHER_PASSWORD and SESSION_SECRET are required');
 const ready=store.initialize(initialState).then(()=>store.transaction(state=>{state.students.forEach(s=>{expandOutfitInventory(s);recomputeStats(s);});})),attempts=new Map();
 function sign(data){return createHmac('sha256',sessionSecret).update(data).digest('base64url');}
 function token(payload){const data=Buffer.from(JSON.stringify({...payload,exp:Date.now()+12*3600e3})).toString('base64url');return `${data}.${sign(data)}`;}
 function session(req,state){try{const raw=req.headers.authorization?.match(/^Bearer ([A-Za-z0-9_.-]+)$/)?.[1]||req.headers.cookie?.split(';').map(x=>x.trim()).find(x=>x.startsWith('campus_session='))?.slice(15);if(!raw)return null;const [data,sig]=raw.split('.');const expected=sign(data);if(!sig||sig.length!==expected.length||!timingSafeEqual(Buffer.from(sig),Buffer.from(expected)))return null;const s=JSON.parse(Buffer.from(data,'base64url'));if(s.exp<Date.now()||s.epoch!==state.epoch)return null;if(s.role==='student'&&state.students.find(x=>x.id===s.id)?.epoch!==s.studentEpoch)return null;return s;}catch{return null;}}
 function cookie(res,value){res.setHeader('X-Campus-Session',value||'cleared');res.setHeader('Set-Cookie',`campus_session=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${value?43200:0}${production?'; Secure':''}`);}
 function throttle(req,key){const now=Date.now(),id=`${req.socket.remoteAddress}:${key}`,old=attempts.get(id);if(old&&old.until>now&&old.count>=10)fail('尝试过于频繁，请稍后再试',429);if(!old||old.until<=now)attempts.set(id,{count:1,until:now+5*60e3});else old.count++;if(attempts.size>10000)for(const [k,v]of attempts)if(v.until<now)attempts.delete(k);}
 async function body(req,restore=false){let length=0,text='';const decoder=new StringDecoder('utf8');const byteLimit=restore?bufferConstants.MAX_STRING_LENGTH*3:8*1024*1024;for await(const chunk of req){length+=chunk.length;if(length>byteLimit)fail('请求内容过大',413);const decoded=decoder.write(chunk);if(text.length+decoded.length>bufferConstants.MAX_STRING_LENGTH)fail('请求超出JSON解析容量',413);text+=decoded;}text+=decoder.end();try{return text?JSON.parse(text):{};}catch{fail('JSON格式错误');}}
 function send(res,data,status=200){res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'});res.end(JSON.stringify(data));}
 const server=http.createServer(async(req,res)=>{try{await ready;const url=new URL(req.url,'http://localhost'),route=url.pathname;
 const origin=req.headers.origin, allowed=Boolean(origin && origin===process.env.FRONTEND_ORIGIN);
 if(allowed){res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Vary','Origin');res.setHeader('Access-Control-Expose-Headers','X-Campus-Session');if(req.method==='OPTIONS'){res.writeHead(204,{'Access-Control-Allow-Headers':'Authorization, Content-Type','Access-Control-Allow-Methods':'GET, POST, OPTIONS'});return res.end();}}
 if(!route.startsWith('/api/')){if(!['GET','HEAD'].includes(req.method))return send(res,{error:'不存在'},404);const requested=decodeURIComponent(route);let file=path.resolve(root,'site',`.${requested}`);const dist=path.resolve(root,'site');if(file!==dist&&!file.startsWith(dist+path.sep))fail('非法路径',403);try{if((await stat(file)).isDirectory())file=path.join(file,'index.html');}catch{file=path.join(dist,'index.html');}try{const bytes=await readFile(file);res.writeHead(200,{'content-type':({'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2'})[path.extname(file)]||'application/octet-stream','x-content-type-options':'nosniff'});return res.end(req.method==='HEAD'?undefined:bytes);}catch{return send(res,{error:'请先运行 npm run build'},404);}}
 if(req.method==='POST'&&req.headers.origin&&!allowed&&req.headers.origin!==`${req.headers['x-forwarded-proto']?.split(',')[0]||'http'}://${req.headers.host}`)fail('跨站请求已拒绝',403);
 if(req.method==='GET'){
 if(route==='/api/bootstrap'){const day=chinaDay();const current=await store.read();if(!Object.hasOwn(current.weatherSeeds,day))await store.transaction(s=>{s.weatherSeeds[day]=Number(day.replaceAll('-',''));});}
 const state=await store.read(),auth=session(req,state);
 if(route==='/api/health')return send(res,{ok:true,version:VERSION,storage:store.storage});
 if(route==='/api/bootstrap')return send(res,{settings:state.settings,students:state.students.map(publicStudent),catalog:CATALOG,games:GAME_META,slots:SLOT_LABELS,version:state.version,storage:store.storage,weatherSeed:state.weatherSeeds[chinaDay()]||Number(chinaDay().replaceAll('-',''))});
 if(route==='/api/me'){if(!auth)fail('请先登录',401);if(auth.role!=='student')fail('需要学生登录',403);return send(res,{student:fullStudent(getStudent(state,auth.id))});}
 if(route.startsWith('/api/teacher/')){if(!auth)fail('请先登录',401);if(auth.role!=='teacher')fail('需要教师权限',403);if(route==='/api/teacher/state')return send(res,{students:state.students.map(fullStudent),settings:state.settings,records:state.records,matches:Object.values(state.matches),version:state.version,storage:store.storage});if(route==='/api/teacher/backup'){res.setHeader('Content-Disposition',`attachment; filename="campus-town-${chinaDay()}.json"`);return send(res,state);}}
 fail('接口不存在',404);
 }
 if(route==='/api/teacher/import-class'&&req.method==='POST'){
 const current=await store.read(), user=session(req,current);
 if(user?.role!=='teacher')fail('需要教师权限',403);
 const backup=await body(req,true);return send(res,await importClass(store,backup));
 }
 if(req.method!=='POST')fail('不支持的方法',405);if(route==='/api/teacher/restore'){const current=await store.read(),auth=session(req,current);if(!auth)fail('请先登录',401);if(auth.role!=='teacher')fail('需要教师权限',403);}const b=await body(req,route==='/api/teacher/restore');
 const data=await store.transaction(async state=>{
 const auth=session(req,state),teacher=()=>{if(!auth)fail('请先登录',401);if(auth.role!=='teacher')fail('需要教师权限',403);},student=()=>{if(!auth)fail('请先登录',401);if(auth.role!=='student')fail('需要学生权限',403);return getStudent(state,auth.id);};
 if(route==='/api/account/setup'){
 const s=getStudent(state,b.studentId);
 if(s.passwordSet!==false)fail('该账号已设置密码',409);
 validatePassword(b.password);
 if(b.password!==b.confirm||!['boy','girl'].includes(b.gender))fail('请确认性别和密码');
 s.passwordHash=hashPassword(b.password);s.passwordSet=true;s.gender=b.gender;
 const base=newStudent(s.name,s.gender,0,s.id);for(const part of base.inventory)if(!s.inventory.includes(part))s.inventory.push(part);
 for(const [slot,id] of Object.entries(s.equipped)){const item=CATALOG.find(x=>x.id===id);if(!item||!['all',s.gender].includes(item.gender))delete s.equipped[slot];}
 if(!s.equipped.outfit&&!s.equipped.top)s.equipped.outfit=base.equipped.outfit;
 s.epoch=randomUUID();cookie(res,token({role:'student',id:s.id,epoch:state.epoch,studentEpoch:s.epoch}));return {student:fullStudent(s)};
 }
 if(route==='/api/account/password'){const s=student();if(!checkPassword(b.oldPassword,s.passwordHash))fail('原密码错误',403);validatePassword(b.newPassword);if(b.newPassword!==b.confirm)fail('两次密码不一致');s.passwordHash=hashPassword(b.newPassword);s.passwordSet=true;s.epoch=randomUUID();cookie(res,token({role:'student',id:s.id,epoch:state.epoch,studentEpoch:s.epoch}));return {student:fullStudent(s)};}
 if(route==='/api/login'){throttle(req,b.studentId);const s=state.students.find(x=>x.id===b.studentId);if(!s||!checkPassword(b.password,s.passwordHash))fail('账号或密码错误',401);cookie(res,token({role:'student',id:s.id,epoch:state.epoch,studentEpoch:s.epoch}));return {student:fullStudent(s)};}
 if(route==='/api/teacher/login'){throttle(req,'teacher');if(typeof b.password!=='string'||!timingEqual(b.password,teacherPassword))fail('教师密码错误',401);cookie(res,token({role:'teacher',epoch:state.epoch}));return {ok:true};}
 if(route==='/api/logout'){cookie(res,'');return {ok:true};}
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
 if(route==='/api/teacher/restore'){if(b.confirmation!=='恢复班级数据')fail('请输入恢复班级数据确认');const imported=validateBackup(b.backup);archive(state,'restore');const archives=state.archives;Object.keys(state).forEach(k=>delete state[k]);Object.assign(state,imported,{archives});audit(state,'restore',{});return {ok:true};}
 }
 fail('接口不存在',404);
 });send(res,data);
 }catch(e){if(!res.headersSent)send(res,{error:e.status?e.message:'服务暂时不可用'},e.status||500);else res.end();}});
 server.ready=ready;return server;
}
function timingEqual(a,b){const aa=Buffer.from(a),bb=Buffer.from(b);return aa.length===bb.length&&timingSafeEqual(aa,bb);}
function validatePassword(value){if(typeof value!=='string'||value.length<6||value.length>128)fail('密码长度应为6至128位');}
function archive(state,reason,studentId){const {archives,...snapshot}=state;state.archives.push({id:randomUUID(),at:new Date().toISOString(),reason,studentId,snapshot:structuredClone(snapshot)});if(state.archives.length>30)state.archives.shift();}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const production=process.env.NODE_ENV==='production';if(production&&!process.env.DATABASE_URL)throw Error('Production requires DATABASE_URL; local files are not cloud persistence');if(!process.env.TEACHER_PASSWORD||!process.env.SESSION_SECRET)throw Error('Set TEACHER_PASSWORD and SESSION_SECRET on the server');let store;if(process.env.DATABASE_URL){const {Pool}=await import('pg');store=new PostgresStore(new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.PGSSLMODE==='require'?{rejectUnauthorized:true}:undefined}));}else store=new FileStore(process.env.DATA_DIR||path.join(root,'data'));const server=createApp({store,teacherPassword:process.env.TEACHER_PASSWORD,sessionSecret:process.env.SESSION_SECRET,production});await server.ready;server.listen(Number(process.env.PORT||5000),'0.0.0.0',()=>console.log(`Campus Town ${VERSION} listening; storage=${store.storage}`));
}
