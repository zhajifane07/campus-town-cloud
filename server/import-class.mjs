import {readFile} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
import {validateBackup} from './domain.mjs';

// Use only with a teacher-exported snapshot and a freshly provisioned database.
export async function importClass(store, snapshot) {
  validateBackup(snapshot);
  if (!snapshot.matches || Array.isArray(snapshot.matches) || !Array.isArray(snapshot.archives) ||
      !snapshot.weatherSeeds || !Array.isArray(snapshot.records)) throw Error('班级完整备份缺少字段');
  return store.transaction(state => {
    if (state.migratedAt || state.records.length || Object.keys(state.matches).length ||
        state.students.some(s=>s.passwordSet || s.ledger.length || s.history.length)) {
      throw Error('目标库已有班级活动，停止导入');
    }
    const migrated=structuredClone(snapshot);
    migrated.epoch=randomUUID();
    migrated.migratedAt=new Date().toISOString();
    for (const key of Object.keys(state)) delete state[key];
    Object.assign(state,migrated);
    return {students:state.students.length, matches:Object.keys(state.matches).length};
  });
}
