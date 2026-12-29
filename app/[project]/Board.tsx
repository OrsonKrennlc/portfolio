'use client'
import {useRef,useState} from 'react'

export default function Board({id,label}:{id:number,label:string}){
  const dialog=useRef<HTMLDialogElement>(null)
  const stage=useRef<HTMLDivElement>(null)
  const [scale,setScale]=useState(0)
  const drag=useRef<number[]|null>(null)
  const src='/boards/'+id
  function zoom(level:number){
    const el=stage.current!
    const x=(el.scrollLeft+el.clientWidth/2)/el.scrollWidth
    const y=(el.scrollTop+el.clientHeight/2)/el.scrollHeight
    setScale(level)
    requestAnimationFrame(()=>{
      el.scrollLeft=x*el.scrollWidth-el.clientWidth/2
      el.scrollTop=y*el.scrollHeight-el.clientHeight/2
    })
  }
  return <>
    <button className="plate" aria-label={'Enlarge '+label} onClick={()=>{
      setScale(1)
      dialog.current?.showModal()
      stage.current?.scrollTo(0,0)
    }}>
      <img src={src+'.webp'} width="1800" height="600" loading="lazy" alt={label}/>
      <span>View full board ＋</span>
    </button>
    <dialog ref={dialog} className="reader" aria-label={label} onClose={()=>setScale(0)}>
      <div className="readerBar">
        <strong>{label}</strong>
        <button onClick={()=>zoom(0.5)}>Fit</button>
        <button aria-label="Zoom out" disabled={scale<=.5} onClick={()=>zoom(Math.max(.5,scale-.5))}>−</button>
        <button aria-label="Zoom in" disabled={scale>=3} onClick={()=>zoom(scale+.5)}>＋</button>
        <button onClick={()=>dialog.current?.close()}>Close ×</button>
      </div>
      <div ref={stage} className="canvas" tabIndex={0} onPointerDown={e=>{
        if(e.pointerType!=='mouse')return
        e.currentTarget.setPointerCapture(e.pointerId)
        drag.current=[e.clientX+e.currentTarget.scrollLeft,e.clientY+e.currentTarget.scrollTop]
      }} onPointerMove={e=>{
        if(!drag.current)return
        e.currentTarget.scrollTo(drag.current[0]-e.clientX,drag.current[1]-e.clientY)
      }} onLostPointerCapture={()=>drag.current=null}>
        {scale>0&&<img draggable={false} src={src+'-large.webp'} alt={label} style={{width:scale===.5?'min(100%, calc(300dvh - 240px))':'max(100%, '+scale*2160+'px)'}}/>}
      </div>
    </dialog>
  </>
}
