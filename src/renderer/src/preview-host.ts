
import { DEFAULT_SETTINGS } from '@shared/settings'
import { boardView, chats, reply } from './preview-data'
const now=Date.now()
const projects=[{path:'C:/Preview/Agora',name:'Agora',missing:false,lastOpenedAt:now,pinnedAt:null,archivedAt:null},{path:'C:/Preview/Demo App',name:'Demo App',missing:false,lastOpenedAt:now-1000,pinnedAt:null,archivedAt:null}]
const sessions=chats.map((title,i)=>({id:'preview-'+(i+1),agentId:'codex',projectPath:projects[i===2?1:0].path,scratch:false,title,status:'ready',attention:'none',permissionCount:0,createdAt:now-i*3600000,updatedAt:now-i*3600000,parentId:null,origin:'user',routine:null,description:null,missing:false,branch:'main',pr:null,cache:null,model:null,pinnedAt:i===0?now:null,archivedAt:null,acpSessionId:null}))
const agent=(id:string,name:string)=>({id,name,harnessId:id,harnessName:name,isDefault:true,registered:true,capabilities:{},hidden:false,apiKey:null,state:'ready',version:'Preview',detail:null,installUrl:null,progress:[],launchCommand:id,binaryOverride:null,binaryCommand:id,package:null,signIn:'signed-in',authMethods:[],canLogout:false,account:null,limits:[{window:'five_hour',label:'5-hour',usedPercent:24,resetsAt:now+3600000,state:'ok',observedAt:now},{window:'seven_day',label:'Weekly',usedPercent:38,resetsAt:now+86400000,state:'ok',observedAt:now}]})
const agents=[agent('codex','Codex'),agent('antigravity','Antigravity'),agent('deepseek','DeepSeek')]
const messages:Record<string,any[]> = Object.fromEntries(sessions.map(s=>[s.id,[{kind:'user',id:s.id+'-u',content:[{type:'text',text:s.title}],at:now-500000},{kind:'tool',id:s.id+'-t',title:'检查项目结构',toolKind:'read',status:'completed',content:[{type:'markdown',markdown:'已读取预览工作区。'}],locations:[],permission:null,permissionResult:null},{kind:'agent',id:s.id+'-a',markdown:reply,attachments:[],streaming:false,at:now-400000}]]))
const seq:Record<string,number>={}
const listeners=new Set<(e:any)=>void>()
const emit=(e:any)=>listeners.forEach(f=>f(e))
const subscribe=(f:(e:any)=>void)=>{listeners.add(f);return ()=>{listeners.delete(f)}}
const plugin={id:'discussion-board',source:{kind:'folder',path:'C:/Preview/plugins/discussion-board'},development:false,enabled:true,installedAt:now,updatedAt:now,revision:'preview',origin:null,kept:{skills:[],servers:[],workflows:[]},values:{},secretsSet:[],contents:{name:'discussion-board',title:'讨论清单',description:'讨论清单预览',version:'0.5.0',author:null,homepage:null,repository:null,license:null,titles:{'zh-CN':'讨论清单',en:'Discussion board'},descriptions:{},kettu:null,icon:null,skills:[],servers:[],commands:[],roles:[],workflows:[],themes:[],templates:[],script:{entry:'main.js',api:1},permissions:[],events:[],settings:[],tools:[],views:[{id:'board',kind:'list',title:{'zh-CN':'讨论清单',en:'Discussion board'},icon:'list',pane:true},{id:'requirement',kind:'detail',title:{en:'Requirement','zh-CN':'需求详情'}},{id:'item',kind:'detail',title:{en:'Task','zh-CN':'任务详情'}}],actions:[],mentions:[],links:[],hooks:false,warnings:[]}}
const figures={input:120000,output:18000,reasoning:2200,cacheRead:50000,cacheWrite:0,requests:20,turns:8,cost:0,unpricedTokens:0,cacheSaved:0}
let settings=structuredClone(DEFAULT_SETTINGS)
Object.assign(settings.general,{language:'zh-CN',restoreLastSession:true})
Object.assign(settings.onboarding,{done:true})
Object.assign(settings.cloud,{enabled:false})
const settingsListeners=new Set<(s:any)=>void>()
const info={name:'Agora',version:'0.1.30-preview',system:'Windows 11 x64',userDataPath:'C:/Preview/Agora',isPackaged:true,platform:'win32',arch:'x64',sharing:false,updates:false,remoteSwitch:false,remoteReset:false,thumbnails:false,artifactRecords:[]}
const snapshot=(id:string)=>({session:{...(sessions.find(s=>s.id===id)||sessions[0]),config:[],commands:[],usage:null,error:null,turnStartedAt:null,turnStartUsed:null,subagent:null,queue:[],queuePaused:false,background:[{id:'b1',kind:'shell',title:'构建界面预览',status:'running',startedAt:now-15000,endedAt:null,summary:null},{id:'b2',kind:'shell',title:'检查源码',status:'completed',startedAt:now-60000,endedAt:now-30000,summary:'检查完成'}]},entries:messages[id]||[],seq:seq[id]||0,older:null,plan:null})
const requests:string[]=[]
;(window as any).__previewRequests=requests
async function request(method:string,p:any={}) {
 p=p||{}; requests.push(method)
 switch(method) {
 case 'files.list':return {paths:['README.md','src/App.tsx'],folders:[],ignored:[],ignoredFolders:[],truncated:false}
 case 'bots.list':return {bots:[],requests:[],channels:[]}
 case 'plugins.refs':return {plugins:[]}
 case 'commands.list':return {commands:[]}
 case 'roles.list':return {roles:[]}
 case 'sessions.outline':return {entries:[]}
 case 'sessions.outlineTitles':return {titles:[]}
 case 'browser.tabs':return {tabs:[]}
 case 'sessions.attachments':return []
 case 'memory.overview':return {enabled:false,global:[],projects:[],importable:0}
 case 'memory.list':return []
 case 'agents.lightAgents':return {agents:[]}
 case 'workflows.settings':return {suggest:false,agents:[]}
 case 'projects.list':return projects
 case 'projects.noProject':return {pinnedAt:null}
 case 'sessions.list':return sessions
 case 'sessions.open':case 'sessions.snapshot':return snapshot(p.sessionId)
 case 'sessions.page':return {entries:[],older:null}
 case 'sessions.prompt':{const id=p.sessionId;const a={kind:'user',id:crypto.randomUUID(),content:p.content,at:Date.now()};const b={kind:'agent',id:crypto.randomUUID(),markdown:'这是离线预览的模拟回复。\n\n已记录你的消息，可以继续调整界面。',attachments:[],streaming:false,at:Date.now()};messages[id]??=[];for(const entry of [a,b]){messages[id].push(entry);seq[id]=(seq[id]||0)+1;emit({type:'session.patches',batch:{sessionId:id,seq:seq[id],patches:[{op:'entry.add',entry}]}})}return}
 case 'agents.list':case 'agents.check':return agents
 case 'agents.environment':return {source:'inherited',shell:null,resolvedAt:now,durationMs:0,warning:null,nodeVersion:'24',npmPath:null}
 case 'agents.options':return []
 case 'plugins.list':return {plugins:[plugin]}
 case 'plugins.surfaces':return [plugin]
 case 'plugins.viewData':return {ok:true,view:boardView(p.viewId,p.params)}
 case 'git.status':return {projectPath:p.projectPath,repo:{root:p.projectPath,gitDir:p.projectPath+'/.git'},head:{branch:'main',oid:'abcdef0123456789',detached:false},upstream:{name:'origin/main',ahead:0,behind:0},base:null,changes:{staged:1,unstaged:2,untracked:0,conflicted:0,insertions:12,deletions:4},operation:null,commits:[],remote:null,defaultBranch:'main',push:null,lastFetchedAt:now,updatedAt:now,stale:false}
 case 'git.currentPullRequest':return null
 case 'git.tools':return {git:{found:true,version:'Preview'},gh:{state:'signed-out',version:null,account:null}}
 case 'artifacts.list':return p.deleted?[]:[{id:'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',title:'Agora 界面优化方案.md',project:projects[0].path,scratch:false,sessionId:'preview-1',version:1,pages:1,canvas:false,files:1,size:1024,createdAt:now,updatedAt:now,deletedAt:null,editing:[],type:null,seen:null}]
 case 'usage.status':return {fromComputer:false,scanning:null,recordSince:now-86400000*7,logs:[],unavailable:false}
 case 'usage.total':return {...figures,total:190200,byAgent:{codex:190200}}
 case 'usage.summary':return {days:Array.from({length:7},(_,day)=>({...figures,day,agentId:'codex'})),clock:[],models:[{...figures,agentId:'codex',model:'Preview'}],projects:[{...figures,agentId:'codex',project:projects[0].path,scratch:false}],sources:{codex:'kettu'},first:now-86400000*7,agents:['codex'],pricesAsOf:'2026-12-02'}
 case 'market.catalog':return {plugins:[],agents:[],skills:[],servers:[],items:[],entries:[],updatedAt:now}
 case 'market.community':return {listings:[],items:[],next:null}
 case 'sessions.runningWork':case 'sessions.usages':return {sessions:[]}
 case 'sessions.returned':return []
 case 'host.load.watch':return null
 }
 if(/watch|show|unwatch|mark|sync|close|stop|save/i.test(method))return undefined
 return []
}
const noop=()=>()=>{}
const branch=(values:Record<string,any>={})=>new Proxy(values,{get(t,k:string){if(k in t)return t[k];if(k.startsWith('on'))return noop;return async()=>null}})
const api={client:'desktop',systemLocale:'zh-CN',platform:'win32',hostPlatform:()=> 'win32',hosted:false,relayPage:false,clientVersion:'0.1.30-preview',agents:branch({request,onEvent:subscribe,onConnection:(f:any)=>{f('connected');return ()=>{}}}),terminals:branch({request:async()=>[],onConnection:noop}),settings:branch({get:async()=>settings,onChanged:(f:any)=>{settingsListeners.add(f);return ()=>settingsListeners.delete(f)},update:async(p:any)=>{for(const k of Object.keys(p)){Object.assign((settings as any)[k],p[k])}settings=structuredClone(settings);settingsListeners.forEach(f=>f(settings));return settings}}),themes:branch({get:async()=>({installed:[],chosen:'kettu',failed:null})}),app:branch({getInfo:async()=>info,info:async()=>info}),remote:branch({status:async()=>null}),hosts:branch({status:async()=>({self:{name:'Preview PC',platform:'win32',version:'0.1.30-preview',model:'Windows PC'},hosts:[],plainTextKey:false,keyFailed:false})}),account:branch({status:async()=>({state:'signed-out'})}),artifacts:branch(),media:branch(),clipboard:branch(),dialogs:branch(),shell:branch(),island:branch({status:async()=>({state:'off'})}),updates:branch({getStatus:async()=>({state:{kind:'off',reason:'development'},mode:'link',readOnly:false,current:'0.1.30-preview',updatedFrom:null,dismissed:null,restartWhenIdle:null})}),debug:branch({get:async()=>({on:false,cdp:null,inspectors:[],file:null})}),browser:branch(),devices:branch({request:async()=>[],onConnection:(f:any)=>{f('connected');return ()=>{}}}),notifications:branch()}
window.kettu=new Proxy(api,{get(t,k:string){return (t as any)[k]??branch()}}) as unknown as Window['kettu']
localStorage.setItem('view:v1',JSON.stringify({lastSessionId:'preview-1',projectPath:projects[0].path}))
export {emit,request,info}
