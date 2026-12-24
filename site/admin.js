function node(tag,cls='',text=''){
  const el=document.createElement(tag)
  el.className=cls
  el.textContent=text
  return el
}
function button(label,click,cls=''){
  const el=node('button',cls,label)
  el.type='button'
  el.onclick=click
  return el
}
function field(label,value='',type='text'){
  const wrap=node('label','',label), input=node('input')
  input.type=type
  input.value=value
  if(type==='number'){input.min=0;input.max=1e9;input.inputMode='numeric'}
  if(type==='password')input.autocomplete='new-password'
  wrap.append(input)
  return {wrap,input}
}
function select(options,value){
  const el=node('select')
  for(const [key,name] of options)el.add(new Option(name,key))
  if(value)el.value=value
  return el
}
const sections=['资料','密码','代币','战绩','衣柜','重置账号']
const actions={profile:'修改资料',password:'指定密码',unlock:'重设密码',wallet:'调整余额',stats:'校正战绩',give:'赠送',take:'移除',reset:'重置账号'}
export async function renderAdmin(host,data,{api,refresh,toast,confirm,prompt}){
  const {games,catalog,slots}=await api('/bootstrap')
  const types=Object.values(games)
  let id=data.students[0].id,tab=0,game=types[0].id,busy=false,category='',owned=false,keyword=''
  const root=node('div','account-desk'),aside=node('aside'),list=node('div','account-list'),main=node('div','account-detail')
  const search=node('input'),filter=select([['all','全部账号'],['new','待设密码'],['set','已设密码']])
  search.placeholder='搜索姓名'
  search.type='search'
  aside.append(search,filter,list)
  root.append(aside,main)
  host.append(root)
  search.oninput=filter.onchange=()=>names(true)
  function names(auto=false){
    const rows=data.students.filter(x=>x.name.includes(search.value.trim())&&(filter.value==='all'||(filter.value==='new')===(x.passwordSet===false)))
    if(auto&&!rows.some(x=>x.id===id)){id=rows[0]?.id;tab=0;detail()}
    const top=list.scrollTop
    list.replaceChildren()
    for(const x of rows){
      const b=button(x.name,()=>{if(!busy&&x.id!==id){id=x.id;tab=0;names();detail()}})
      b.setAttribute('aria-pressed',x.id===id)
      b.append(node('small','',x.passwordSet===false?'待设置':'已设置'))
      list.append(b)
    }
    if(!rows.length)list.append(node('p','','没有匹配的账号'))
    list.scrollTop=auto?0:top
    if(auto)list.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'})
  }
  function detail(){
    main.replaceChildren()
    const s=data.students.find(x=>x.id===id)
    if(!s)return
    const head=node('div','account-row'),tabs=node('div','account-row'),body=node('div','account-body')
    head.append(node('strong','',s.name),node('span','', (s.gender==='boy'?'男生':'女生')+' · '+s.inventory.length+' 件装扮'))
    if(data.undoId===id)head.append(button('撤销上一步',()=>save('undo',{},'恢复上次编辑前的账号数据和密码。'),'undo'))
    sections.forEach((label,i)=>tabs.append(button(label,()=>{tab=i;detail()},i===tab?'current':'')))
    main.append(head,tabs,body)
    const fields=node('div','account-fields')
    const hint=t=>body.append(node('p','',t))
    const submit=(label,handler,cls='save')=>body.append(button(label,handler,cls))
    async function save(action,payload,msg){
      if(busy)return
      busy=true
      try{
        if(!await confirm(s.name+' · '+(actions[action]||'撤销上一步'),msg))return
        root.inert=true
        await api('/teacher/edit',{studentId:s.id,version:data.version,action,...payload})
        data=await api('/teacher/state')
        filter.value='all'
        if(action==='profile'||action==='undo')search.value=''
        if(action==='reset'||action==='undo')tab=0
        names();detail()
        list.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'})
        toast('已保存 · '+s.name)
        await refresh()
      }catch(e){toast(e.message,true)}
      finally{busy=false;root.inert=false}
    }
    if(tab===0){
      const name=field('姓名',s.name),gender=select([['boy','男生'],['girl','女生']],s.gender),label=node('label','','衣柜性别')
      label.append(gender)
      fields.append(name.wrap,label)
      body.append(fields)
      submit('保存资料',()=>save('profile',{name:name.input.value,gender:gender.value},name.input.value+' · '+gender.selectedOptions[0].textContent+'。不适配的装扮会卸下，物品保留。'))
      hint('最近操作 · 下一次数据变更前，可撤销最近一次单人编辑。')
      const logs=data.records.filter(r=>r.studentId===id&&['student-edit','undo-edit'].includes(r.type)).slice(-4).reverse()
      for(const r of logs)hint(new Date(r.at).toLocaleString('zh-CN')+'　'+(actions[r.action]||'撤销编辑')+' '+(r.note||''))
    }else if(tab===1){
      hint('忘记密码？让学生下次进入个人中心时自行设置。代币、衣柜和战绩都会保留。')
      if(s.passwordSet!==false)submit('让学生重新设置密码',()=>save('unlock',{},'下次进入无需旧密码，请让本人立即完成设置。'))
      else hint('当前状态 · 等待学生设置密码')
      const pass=field('指定新密码（6–128 位）','','password'),again=field('再次输入','','password')
      fields.append(pass.wrap,again.wrap)
      body.append(fields)
      submit('保存指定密码',()=>pass.input.value!==again.input.value?toast('两次输入不一致',true):save('password',{password:pass.input.value},'原密码将失效，其他数据保留。'))
    }else if(tab===2){
      const inputs=types.map(t=>field(t.label,s.wallet[t.id],'number')),reason=field('调整原因','教师校正')
      fields.append(...inputs.map(x=>x.wrap))
      body.append(fields,reason.wrap)
      submit('保存新余额',()=>{
        const wallet=Object.fromEntries(types.map((t,i)=>[t.id,inputs[i].input.valueAsNumber]))
        const diff=types.filter(t=>wallet[t.id]!==s.wallet[t.id]).map(t=>t.label+' '+s.wallet[t.id]+' → '+wallet[t.id])
        if(!diff.length)return toast('余额没有变化')
        save('wallet',{wallet,reason:reason.input.value},diff.join('，'))
      })
      for(const r of s.ledger.slice(-5).reverse())hint(r.at.slice(0,10)+'　'+games[r.currency].label+' '+(r.amount>0?'+':'')+r.amount+'　'+(r.reason||''))
    }else if(tab===3){
      const g=select(types.map(t=>[t.id,t.name]),game),v=s.stats[game]||{}
      g.onchange=()=>{game=g.value;detail()}
      const inputs=[field('总场次',v.played||0,'number'),field('胜场',v.wins||0,'number'),field('最佳得分',v.bestScore??Math.max(0,v.best||0),'number'),field('最佳用时（秒，含罚时）',(v.bestTime??Math.max(0,-v.best||0))/1000,'number')]
      inputs[3].input.step='.001'
      fields.append(...inputs.map(x=>x.wrap))
      body.append(g,fields)
      submit('校正战绩',()=>{
        const [played,wins,score,sec]=inputs.map(x=>x.input.valueAsNumber)
        save('stats',{game,played,wins,score,time:Math.round(sec*1000)},games[game].name+' · '+played+' 场 '+wins+' 胜。原对局明细保留，校正前的该项比赛将不能单独撤销。')
      })
      hint('仅修改本人的统计，不发放奖励，也不影响对手。清零请将四项全部填 0。')
    }else if(tab===4){
      const bar=node('div','account-row'),q=node('input'),cat=select([['','全部分类'],...Object.entries(slots)],category),items=node('div','account-items')
      q.placeholder='搜索装扮';q.value=keyword
      bar.append(q,cat,button(owned?'查看可赠送':'查看已拥有',()=>{owned=!owned;detail()}))
      body.append(bar)
      hint(owned?'已拥有 · 移除套装会保留单品，已穿戴的物品移除时会卸下。':'可赠送 · 套装包含配套单品，不扣代币。')
      body.append(items)
      function show(){
        keyword=q.value;category=cat.value
        items.replaceChildren()
        const matches=catalog.filter(x=>(!category||x.category===category)&&x.name.includes(keyword.trim())&&(owned?s.inventory.includes(x.id):!s.inventory.includes(x.id)&&['all',s.gender].includes(x.gender)))
        let i=0
        function more(){
          for(const x of matches.slice(i,i+24))items.append(button((owned?'移除 · ':'赠送 · ')+x.name,()=>save(owned?'take':'give',{itemId:x.id},x.name+(owned?'，移除后不返还代币。':'，免费赠送。'))))
          i+=24
          if(i<matches.length)items.append(button('显示更多',e=>{e.target.remove();more()}))
        }
        more()
        if(!matches.length)items.textContent='暂无匹配的装扮'
      }
      q.oninput=cat.onchange=show;show()
    }else{
      hint('仅在需要重新开始时使用。清空此账号的余额、战绩、流水和个人装扮，恢复初始衣柜。姓名和性别保留。忘记密码请用「密码」。')
      submit('重置整个账号',async()=>{
        const confirmation=await prompt('重置 '+s.name,'请输入完整姓名确认')
        if(confirmation===s.name)save('reset',{confirmation},'清空个人数据并取消进行中的比赛？')
        else if(confirmation!==null)toast('姓名不符，未重置',true)
      },'erase')
    }
  }
  names();detail()
}
