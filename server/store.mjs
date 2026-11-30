import {mkdir,readFile,writeFile,rename} from 'node:fs/promises';import path from 'node:path';import {randomUUID} from 'node:crypto';
export class MemoryStore{
 constructor(initial=null){this.state=initial;this.storage='local';this.queue=Promise.resolve();}
 async read(){await this.queue;return structuredClone(this.state);}
 transaction(fn){const run=this.queue.then(async()=>{const draft=structuredClone(this.state);const result=await fn(draft);await this.persist(draft);this.state=draft;return result;});this.queue=run.catch(()=>{});return run;}
 async persist(){}
 async initialize(factory){if(!this.state){this.state=factory();await this.persist(this.state);}}
}
export class FileStore extends MemoryStore{
 constructor(directory){super();this.directory=directory;this.file=path.join(directory,'campus-town.json');}
 async initialize(factory){await mkdir(this.directory,{recursive:true});try{this.state=JSON.parse(await readFile(this.file,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;this.state=factory();await this.persist(this.state);}}
 async persist(state){const temp=`${this.file}.${randomUUID()}.tmp`;await writeFile(temp,JSON.stringify(state),{mode:0o600});await rename(temp,this.file);}
}
export class PostgresStore{
 constructor(pool){this.pool=pool;this.storage='postgres';}
 async initialize(factory){await this.pool.query('CREATE TABLE IF NOT EXISTS campus_town_state (id integer PRIMARY KEY CHECK(id=1), version bigint NOT NULL DEFAULT 0, data jsonb NOT NULL)');await this.pool.query('INSERT INTO campus_town_state(id,data) VALUES(1,$1) ON CONFLICT(id) DO NOTHING',[JSON.stringify(factory())]);}
 async read(){return (await this.pool.query('SELECT data FROM campus_town_state WHERE id=1')).rows[0].data;}
 async transaction(fn){const client=await this.pool.connect();try{await client.query('BEGIN');const {data}= (await client.query('SELECT data FROM campus_town_state WHERE id=1 FOR UPDATE')).rows[0];const result=await fn(data);await client.query('UPDATE campus_town_state SET data=$1, version=version+1 WHERE id=1',[JSON.stringify(data)]);await client.query('COMMIT');return result;}catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();}}
}
