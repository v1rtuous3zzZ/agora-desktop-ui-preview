import './preview-host'
import './styles/globals.css'
import { emit, info } from './preview-host'
async function start(){
 const { useWebHostStore }=await import('./stores/web-host')
 useWebHostStore.setState({info:info as any})
 const {bootstrap}=await import('./app/bootstrap')
 const {renderApp}=await import('./app/render')
 await bootstrap()
 renderApp(document.getElementById('root')!)
 setTimeout(()=>emit({type:'plugins.dataChanged',pluginId:'discussion-board',sessionId:'preview-1'}),800)
}
void start()
