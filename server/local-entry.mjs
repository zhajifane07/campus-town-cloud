import {run,initialState} from './browser-api.mjs';
const teacherHash='4a680582d2decfe3106aacc179e4cbf0:5a660edc9684e6237d156546a00eb5ee5f90606e9da74291af31728c3de16fbe';
const database=new Promise((resolve,reject)=>{
 const req=indexedDB.open('campus-town-classroom',1);
 req.onupgradeneeded=()=>req.result.createObjectStore('class');
 req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
});
export async function localApi(path,body){
 const db=await database;
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('class','readwrite'),table=tx.objectStore('class'),get=table.get('state');
  let result,nextAuth;
  get.onsuccess=()=>{try{
   const state=get.result||initialState();
   let auth=JSON.parse(sessionStorage.getItem('campusLocalAuth')||'null');
   if(auth?.epoch!==state.epoch || (auth?.role==='student'&&auth.studentEpoch!==state.students.find(s=>s.id===auth.id)?.epoch))auth=null;
   result=run(state,'/api'+path,body,auth,v=>nextAuth=v,teacherHash);
   if(body!==undefined||!get.result)table.put(state,'state');
  }catch(e){tx.abort();reject(e)}};
  tx.oncomplete=()=>{if(nextAuth!==undefined)sessionStorage.setItem('campusLocalAuth',JSON.stringify(nextAuth));resolve(result)};
  tx.onabort=()=>reject(tx.error||Error('本地存档未能保存'));
  tx.onerror=()=>reject(tx.error);
 });
}
