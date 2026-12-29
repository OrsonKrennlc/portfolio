'use client'

import {base} from '../projects'
import {useEffect,useState} from 'react'
import {flows,colors} from './story.json'

export function Rail({labels}:{labels:string[]}){
  const [active,setActive]=useState(0)
  useEffect(()=>{
    const sections=Array.from(document.querySelectorAll('.folio > section'))
    let frame=0
    function measure(){
      frame=0
      const index=sections.findIndex(el=>el.getBoundingClientRect().bottom>innerHeight*.4)
      setActive(index<0?sections.length-1:index)
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(measure)}
    const observer=new ResizeObserver(schedule)
    sections.forEach(el=>observer.observe(el))
    measure()
    window.addEventListener('scroll',schedule,{passive:true})
    window.addEventListener('resize',schedule)
    return ()=>{
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll',schedule)
      window.removeEventListener('resize',schedule)
    }
  },[])
  return <nav className="rail" aria-label="Project sections">
    {labels.map((label,i)=><a key={label} href={'#'+label.toLowerCase().replaceAll(' ','-')}
      aria-current={i===active?'location':undefined} aria-label={label}><span>{label}</span></a>)}
  </nav>
}

const screens=[[3,4],[3,4,5],[3,5,7],[3,6,9],[3,4],[5,6,7,8],[3,4,5],[6,7]]
const steps=[5,6,8,12,8,10,9,8]
const switches=[[],[],[],['Current','Upcoming','Past'],['List','Map'],['Activity','Flight / Rail / Ferry'],['1','2','3'],[]]
export function Flow({index:i}:{index:number}){
  const [selected,select]=useState(0)
  const f=flows[i],step=steps[i], options=switches[i]
  const titles=[[],[],[f[4],f[6],''],[f[4],f[7],f[10]],options,f.slice(13,17),options,[f[1],f[3]]][i]
  return <div className="flow" id={'step-'+i}>
    <div><small>A{i+1}　/　{f[step]}</small>
      {i===5?f.slice(1,5).map(v=><p key={v}>{v}</p>):<>
        <h3>{i===6?f[12]:f[1]}</h3><p>{i===6?f[1]:f[2]}</p>
        {i===6&&<p>{f[2]}</p>}
        {i===7&&<><h3>{f[3]}</h3><p>{f[4]}</p><p>{f[5]}</p></>}
      </>}
      {options.length>0&&<div className="choices"><small>{f[[0,0,0,15,12,24,9][i]]}</small>
        {options.map((v,k)=><button key={v} aria-pressed={selected===k} onClick={()=>select(k)}>{v}</button>)}
      </div>}
      {i===4?<div className="choices"><small>{f[10]}</small>{[1,2,3].map(k=><a href={'#detail-'+k} key={k}>{k}</a>)}</div>:
        <a className="continue" href={i===7?'#live-demo':'#step-'+(i+1)}>{f[step+2]} →</a>}
    </div>
    <div className="wireframes">
      {screens[i].map((n,k)=>{
        if(i===5&&k>=2&&k!==2+selected)return null
        const current=options.length>0&&k===selected+(i===5?2:0)
        return <div key={n} id={i===6?'detail-'+(k+1):undefined} className={current?'chosen':''}>
          <img src={base+'/stories/rm'+(10+i)+'-'+n+'.webp'} alt={f[step]+' '+(k+1)} loading="lazy" width="240" height="520"/>
          <strong>{titles[k]}</strong>{i===3&&<p>{f[5+3*k]}</p>}
        </div>
      })}
    </div>
  </div>
}

export function Swatches(){
  const [message,setMessage]=useState('')
  return <div className="swatches">{colors.map(color=><button key={color} style={{backgroundColor:color}}
    aria-label={'Copy '+color} onClick={async()=>{
      try{await navigator.clipboard.writeText(color);setMessage('Copied '+color)}
      catch{setMessage(color)}
    }}/>)}
    <span role="status">{message}</span></div>
}
