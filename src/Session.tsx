import {useState,useRef,useEffect} from 'react'
import {Streamdown} from 'streamdown'
import {Icon,IconButton,Badge} from './components'
import {reply} from './preview-data'
export type ChatMessage={id:number,text:string}
export function Session({title,messages,onSend}:{title:string,messages:ChatMessage[],onSend:(text:string)=>void}){
 const [input,setInput]=useState(''),[agent,setAgent]=useState('Codex'),[model,setModel]=useState('默认模型')
 const end=useRef<HTMLDivElement>(null)
 useEffect(()=>{if(messages.length)end.current?.scrollIntoView({block:'end',behavior:'smooth'})},[messages.length])
 function send(){if(input.trim()){onSend(input.trim());setInput('')}}
 return <div className="session"><div className="thread-scroll"><div className="thread-column">
 <div className="ks-user"><div className="ks-user__bubble">{title}</div><small>今天 10:42</small></div>
 <details className="tool-block"><summary><Icon name="check" size={14}/> 检查项目结构 <span>已完成</span></summary><div className="tool-content"><code>读取 README.md 和 src/App.tsx</code><p>已检查预览工作区，未调用真实工具。</p></div></details>
 <div className="assistant"><div className="assistant-label">{agent}</div><div className="markdown"><Streamdown>{reply}</Streamdown></div><div className="message-actions"><IconButton icon="more" label="更多操作"/><span>已完成</span></div></div>
 {messages.map(m=><div key={m.id}><div className="ks-user"><div className="ks-user__bubble">{m.text}</div></div><div className="assistant"><div className="assistant-label">{agent}</div><div className="markdown">这是离线预览的模拟回复。已记录你的消息，可以继续调整界面。</div></div></div>)}<div ref={end}/>
 </div></div><div className="composer-wrap"><div className="composer"><textarea aria-label="消息" placeholder="给 Agent 发送消息…" value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}}}/><div className="composer-bottom"><IconButton icon="plus" label="添加附件"/><select aria-label="Agent" value={agent} onChange={e=>setAgent(e.target.value)}>{['Codex','Antigravity','DeepSeek'].map(a=><option key={a}>{a}</option>)}</select><select aria-label="模型" value={model} onChange={e=>setModel(e.target.value)}><option>默认模型</option><option>快速</option><option>高推理</option></select><span className="spacer"/><button className="send" aria-label="发送消息" disabled={!input.trim()} onClick={send}><Icon name="send" size={18}/></button></div></div><div className="composer-hint"><Badge>main</Badge><span>仅模拟交互 · 不连接真实 Agent</span></div></div></div>
}
