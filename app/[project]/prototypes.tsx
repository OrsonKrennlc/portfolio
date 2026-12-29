'use client'

import {base} from '../projects'
import {useRef,useState} from 'react'

import {pendant} from './story.json'

const signals=['Ping','Flame','Heart']
export function Pendant(){
  const [docked,setDocked]=useState(true)
  const [sent,setSent]=useState({id:0,index:-1})
  const audio=useRef<AudioContext|null>(null)
  function send(index:number){
    setSent(last=>({id:last.id+1,index}))
    if(!docked || !window.AudioContext)return
    const ctx=audio.current??=new AudioContext()
    void ctx.resume()
    const tone=ctx.createOscillator()
    const gain=ctx.createGain()
    const t=ctx.currentTime
    tone.frequency.value=[680,460,540][index]
    gain.gain.setValueAtTime(0,t)
    gain.gain.linearRampToValueAtTime(.055,t+.02)
    gain.gain.exponentialRampToValueAtTime(.0001,t+.62)
    tone.connect(gain).connect(ctx.destination)
    tone.start()
    tone.stop(t+.65)
  }
  return <>
    <div><small>{pendant[0]}</small><h2>{pendant[1]}</h2><p>{pendant[2]}</p>
      <div className="modes">{['Worn','Docked'].map((label,i)=>
        <button key={label} aria-pressed={docked===!!i} onClick={()=>{setDocked(!!i);setSent({id:0,index:-1})}}>{label}</button>)}</div>
      <div className="signals">{signals.map((label,i)=><button key={label} aria-pressed={sent.index===i} onClick={()=>send(i)}>{label}</button>)}</div>
      <div role="status" className="receipt">{sent.id>0&&signals[sent.index]+(docked?' · Light and tone':' · Vibration preview')+' / '+sent.id}</div>
    </div>
    <div className={'receiver '+(docked?'dock':'worn')}>
      <img src={docked?base+'/cases/4749-5.webp':base+'/cases/4749-1.webp'} alt={docked?'Pendant on its base':'Pendant worn in transit'}/>
      {sent.id>0&&<i key={sent.id} className={'signal'+sent.index}/>}
    </div>
  </>
}
