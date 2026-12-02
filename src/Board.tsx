import {useState} from 'react'
import {Badge,Card,IconButton,Row} from './components'
import {artifacts} from './preview-data'
export function Board({project,onDiscussion,onArtifact,onClose}:{project:string,onDiscussion:()=>void,onArtifact:(title:string)=>void,onClose:()=>void}){
 const [expanded,setExpanded]=useState(false)
 return <div className="board"><div className="pane-header"><span>看板</span><IconButton icon="close" label="关闭看板" onClick={onClose}/></div><div className="panel-scroll">
 <Card title="项目"><Row icon="folder" title={project} sub={'C:/Preview/'+project}/><Row icon="branch" title="main" sub="origin/main · 已同步" end={<Badge>main</Badge>}/></Card>
 <Card title="Git" extra={<Badge>3 项更改</Badge>}><Row icon="file" title="工作区更改" sub="1 已暂存 · 2 未暂存" onClick={()=>setExpanded(!expanded)}/>{expanded&&<div className="file-list"><span>README.md <b>+8 −2</b></span><span>src/App.tsx <b>+4 −2</b></span></div>}</Card>
 <Card title="后台任务"><Row icon="terminal" title="构建界面预览" sub="运行中 · 15 秒" end={<Badge tone="info">运行中</Badge>}/><Row icon="check" title="检查源码" sub="已结束 · 30 秒" end={<Badge tone="success">已完成</Badge>}/></Card>
 <Card title="产物" extra={<span className="muted">2</span>}>{artifacts.map(a=><Row key={a.title} icon="file" title={a.title} sub={a.type} onClick={()=>onArtifact(a.title)}/>)}</Card>
 <Card title="插件"><Row icon="list" title="讨论清单" sub="3 条需求 · 5 条任务" onClick={onDiscussion}/></Card></div></div>
}
