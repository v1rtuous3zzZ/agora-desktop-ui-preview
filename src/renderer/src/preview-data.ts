export const requirements = [
 {id:'01',title:'R01 保留真实桌面前端',body:'复用现有 React 页面、组件、主题和交互，只替换宿主通信。'},
 {id:'02',title:'R02 手机端独立预览',body:'按 Android 视觉规范还原页面，支持深浅色与全屏。'},
 {id:'03',title:'R03 隔离所有测试数据',body:'不连接真实 Agent、服务或账号，所有记录均为虚构。'}
]
export const tasks = [
 {id:'01',title:'#01 优化会话输入栏',status:'○ 待确认',opinion:'建议',tone:'neutral',body:'建议统一输入区间距和 Agent 选择入口。'},
 {id:'02',title:'#02 讨论面板是否自动展开',status:'○ 待确认',opinion:'反驳',tone:'neutral',body:'反对每次自动展开，建议只在首次讨论时展开。'},
 {id:'03',title:'#03 统一主题色板',status:'已通过',opinion:'',tone:'success',body:'已同意复用原始色板，分别维护浅色和深色。'},
 {id:'04',title:'#04 整理测试数据',status:'已完成',opinion:'',tone:'success',body:'已整理虚构会话、任务和产物数据。'},
 {id:'05',title:'#05 新增额外导航入口',status:'已舍弃',opinion:'',tone:'neutral',body:'决议：现有导航足够，不增加重复入口。'}
]
export const topic = '讨论一下 Agora 下一步计划'
export const chats = [topic,'优化手机端交互','检查 Demo App 构建']
export const artifacts = [{title:'Agora 界面优化方案.md',type:'Markdown'},{title:'设计规范.html',type:'HTML'}]
export const reply = '建议分三个阶段完成：\n\n- 保留现有前端组件。\n- 完成讨论清单预览。\n- 验证桌面和手机端构建。\n\n```ts\nconst mode = "preview"\n```'
export function boardView(viewId:string, params:Record<string,string> = {}) {
 const open=(view:string, params:Record<string,string>)=>[{id:'open-'+view,label:'查看详情',open:{view,params}}]
 if(viewId==='board') return {kind:'list',scope:[topic],rows:[],sections:[
 {id:'requirements',title:'用户需求',count:'3 条',rows:requirements.map(r=>({id:'req-'+r.id,title:r.title,subtitle:'用户 · 10 分钟前',actions:open('requirement',{id:r.id})}))},
 {id:'tasks',title:'任务清单',count:'2 待确认 · 1 通过 · 1 完成 · 1 舍弃',rows:tasks.map(t=>({id:'task-'+t.id,title:t.title,subtitle:'Agent · '+(t.opinion?'1 条意见 · ':'')+'5 分钟前',strikethrough:t.status==='已舍弃',badges:t.status==='已舍弃'?[]:[{text:t.status,tone:t.tone},...(t.opinion?[{text:t.opinion,tone:t.opinion==='建议'?'info':'warning'}]:[])],actions:open('item',{item:t.id})}))}]}
 const isReq=viewId==='requirement'
 const item=isReq?requirements.find(r=>r.id===params.id):tasks.find(r=>r.id===params.item)
 if(!item)return {kind:'detail',title:'未找到条目',body:'测试条目不存在。'}
 const task=tasks.find(t=>t===item)
 return {kind:'detail',scope:[topic,isReq?'用户需求':'任务清单'],title:item.title,subtitle:'更新于 5 分钟前',fields:[{label:isReq?'记录来源':'当前状态',value:isReq?'用户':task!.status},{label:'最新操作',value:'示例时间 · Agent'}],body:(isReq?'### 需求详情':('### '+(task!.opinion?'评审意见（1）':'状态与决议记录')+'\n\n**'+(task!.opinion||task!.status)+' · Agent**\n\n'+item.body+'\n\n---\n\n### 任务说明'))+'\n\n'+item.body}
}
