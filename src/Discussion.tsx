import {useState,Fragment} from 'react'
import {Streamdown} from 'streamdown'
import {requirements,tasks,topic} from './preview-data'
import {Badge,IconButton} from './components'
import './plugin-views.css'
type Detail={type:'requirement'|'item',id:string}
export function Discussion({onClose}:{onClose:()=>void}){
 const [detail,setDetail]=useState<Detail|null>(null),[refresh,setRefresh]=useState(0)
 const req=detail?.type==='requirement'?requirements.find(x=>x.id===detail.id):undefined
 const task=detail?.type==='item'?tasks.find(x=>x.id===detail.id):undefined
 const item=req??task
 const fields=[{label:req?'记录来源':'当前状态',value:req?'用户':task?.status??''},{label:'最新操作',value:'示例时间 · Agent'}]
 const markdown=req?'### 需求详情\n\n'+req.body:task?'### '+(task.opinion?'评审意见（1）':'状态与决议记录')+'\n\n**'+(task.opinion||task.status)+' · Agent**\n\n'+task.body+'\n\n---\n\n### 任务说明\n\n'+task.body:''
 return <div className="kpv"><div className="pane-header"><span>讨论清单</span><IconButton icon="close" label="关闭讨论清单" onClick={onClose}/></div><div className="kpv-bar" data-back={detail?'':undefined}>{detail&&<IconButton icon="back" label="返回清单" onClick={()=>setDetail(null)}/>}<div className="kpv-scope"><span>{topic}</span>{detail&&<span>{req?'用户需求':'任务清单'}</span>}</div><IconButton icon="refresh" label="刷新" onClick={()=>setRefresh(x=>x+1)}/></div>
 <div className="kpv-scroll" data-split={!detail?'':undefined} key={refresh}>
 {item?<div className="kpv-detail"><div className="kpv-card kpv-detail__card"><div className="kpv-detail__head"><div className="kpv-detail__text"><h2 className="kpv-detail__title">{item.title}{task&&task.status!=='已舍弃'&&<Badge tone={task.tone}>{task.status}</Badge>}</h2><div className="kpv-detail__sub">更新于 5 分钟前</div></div></div><dl className="kpv-facts" data-separated="">{fields.map(f=><Fragment key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></Fragment>)}</dl></div><div className="kpv-card kpv-detail__body-card"><div className="kpv-prose markdown"><Streamdown>{markdown}</Streamdown></div></div></div>:<div className="kpv-sections">
 <section className="kpv-section"><div className="kpv-section__head"><span>用户需求</span><span className="kpv-section__count">3 条</span></div><div className="kpv-section__body"><ul className="kpv-list">{requirements.map(r=><li key={r.id} className="kpv-row"><button className="kpv-row__main" onClick={()=>setDetail({type:'requirement',id:r.id})}><span className="kpv-row__text"><span className="kpv-row__top"><span className="kpv-row__title"><span title={r.title}>{r.title}</span></span></span><span className="kpv-row__meta"><span className="kpv-row__sub">用户 · 10 分钟前</span></span></span></button></li>)}</ul></div></section>
 <section className="kpv-section"><div className="kpv-section__head"><span>任务清单</span><span className="kpv-section__count">2 待确认 · 1 通过 · 1 完成 · 1 舍弃</span></div><div className="kpv-section__body"><ul className="kpv-list">{tasks.map(t=><li key={t.id} className="kpv-row"><button className="kpv-row__main" onClick={()=>setDetail({type:'item',id:t.id})}><span className="kpv-row__text"><span className="kpv-row__top"><span className="kpv-row__title"><span title={t.title} data-strike={t.status==='已舍弃'?'':undefined}>{t.title}</span></span></span><span className="kpv-row__meta">{t.status!=='已舍弃'&&<><Badge tone={t.tone}>{t.status}</Badge>{t.opinion&&<Badge tone={t.opinion==='建议'?'info':'warning'}>{t.opinion}</Badge>}</>}<span className="kpv-row__sub">Agent · {t.opinion?'1 条意见 · ':''}5 分钟前</span></span></span></button></li>)}</ul></div></section>
 </div>}</div></div>
}
