'use client'

import {useState} from 'react'
import {base,pages} from '../projects'
import {Rail} from './Controls'
import d from './lightly.json'
import '@fontsource/kodchasan/latin-700.css'
import '@fontsource/noto-sans/latin-400.css'
import '@fontsource/kode-mono/latin-400.css'
import './lightly.css'

const labels=['Overview',...d.headings.filter((_,i)=>i!==0&&i!==2).map(String)]
const img=(name:string,alt='',eager=false)=><img src={base+'/lightly/'+name+'.webp'} alt={alt} loading={eager?'eager':'lazy'}/>
const copy=([title,text]:string[])=><div><h3>{title}</h3><p>{text}</p></div>
const heading=(i:number)=><h2>{d.headings[i]}</h2>

function Vision(){
  const [zoom,setZoom]=useState('')
  return <div className="vision" onPointerLeave={()=>setZoom('')}>
    {d.visions.map((label,i)=><button key={label} aria-label={'Magnify '+label} aria-pressed={!!zoom}
      onPointerMove={e=>{
        const r=e.currentTarget.lastElementChild!.getBoundingClientRect()
        if(e.pointerType==='mouse')setZoom((e.clientX-r.left)/r.width*100+'% '+Math.max(0,(e.clientY-r.top)/r.height*100)+'%')
      }} onClick={()=>setZoom(zoom?'':'center')} onBlur={()=>setZoom('')} onKeyDown={e=>{if(e.key==='Escape')setZoom('')}}>
      {label}<span style={{transformOrigin:zoom||'center'}}>{img('1-'+(6+i*2))}</span>
    </button>)}
  </div>
}

function Comparison(){
  const [col,setCol]=useState(-1)
  return <section id="existing-approaches">{heading(3)}
    <div className="ly-grid methods">{d.methods.map((pair,i)=>
      <div key={pair[0]} tabIndex={0} onFocus={()=>setCol(i+1)} onBlur={()=>setCol(-1)}
        onPointerEnter={()=>setCol(i+1)} onPointerLeave={()=>setCol(-1)}>
        {img('3-'+(1+i*3))}{copy(pair)}
      </div>)}</div>
    <h3>{d.compare}</h3>
    <div className="ly-scroll"><table aria-label={d.compare} onPointerLeave={()=>setCol(-1)}>
      <tbody>{d.table.map((row,j)=><tr key={row[0]}>{row.map((v,i)=>{
        const Cell=i&&j?'td':'th'
        return <Cell key={i} className={col===i?'lit':''} onPointerEnter={()=>setCol(i)}>{v}</Cell>
      })}</tr>)}</tbody>
    </table></div>
  </section>
}

function Interview(){
  const [night,highlight]=useState(false)
  return <section id="interview">{heading(4)}
    <div className="profiles"><div><h3>{d.profile[0]}</h3>
      <div className="ly-grid">{[1,3].map(k=><div key={k}><strong>{d.profile[k]}</strong><p>{d.profile[k+1]}</p></div>)}</div>
    </div>{copy(d.question)}</div>
    <div className="day"><h3>{d.day[0]}</h3><ol>{[1,3,5,7,9,11,13].map(k=>
      <li key={k}>{k===11?<button onPointerEnter={()=>highlight(true)} onPointerLeave={()=>highlight(false)}
        onFocus={()=>highlight(true)} onBlur={()=>highlight(false)} onClick={()=>highlight(true)}>{d.day[k]}</button>
        :<strong>{d.day[k]}</strong>}<p>{d.day[k+1]}</p></li>)}</ol></div>
    <div className="profiles answers"><div><h3>{d.interview[0]}</h3>
      {[1,3,5].map(k=><div key={k} className={night&&k===3?'lit':''}><strong>{d.interview[k]}</strong><p>{d.interview[k+1]}</p></div>)}
    </div>{img('4-6','Living room and dining area')}</div>
  </section>
}

function Trigger(){
  const [inside,set]=useState(true)
  const t=d.trigger
  return <div className="trigger" onKeyDown={e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();set(e.key==='ArrowRight')}
  }}>
    <h3>{t[0]}</h3><div>{[false,true].map((v,i)=><button key={i} aria-pressed={inside===v}
      onPointerEnter={()=>set(v)} onClick={()=>set(v)}>{t[i*2+1]} <b>{t[i*2+2]}</b>
      <span aria-hidden>●　→　→　→</span></button>)}</div>
    <small>● {t[5]}　　 □ {t[6]}　　 → {t[7]}</small><p>{t[8]}</p>
  </div>
}

// Each range is expressed in quarter-day columns, in the same order as the service labels.
const bars=[[[.46,2],[3,7]],[ [1,2],[3,5] ],[[0,8]],[[0,1],[2,3.5]],[[5,8]],[[0,1],[2,2.7],[5,6.55]],[[5,8]]]
function Blueprint({half}:{half:number}){
  const [col,set]=useState(-1)
  const [places,tasks,back,support]=d.blueprint[half]
  const l=d.blueLabels
  return <div className="ly-scroll"><div className="blueprint" onPointerLeave={()=>set(-1)}>
    <div className="daylight">{l[0]}<i/></div><div className="types">{l[1]}<i/></div>
    <div className="bp-labels"><b>{l[2]}</b><b>{l[3]}</b><div><b>{l[4]}</b>
      <div>{d.services.map((v,j)=><span key={v} className={'service s'+j}>{v}</span>)}</div></div>
      <b>{l[5]}</b><b>{l[6]}</b></div>
    {tasks.map((name,i)=><div key={name} className={'bp-col '+(col===i?'lit':'')} tabIndex={0}
      onPointerEnter={()=>set(i)} onFocus={()=>set(i)} onBlur={()=>set(-1)}>
      <span>{places[i]}</span><strong>{name}</strong>
      <div>{bars.map((ranges,j)=>{
        const pos=half*4+i
        const interval=ranges.find(([a,b])=>a<pos+1&&b>pos)
        if(!interval)return <span key={j}/>
        const [a,b]=interval
        return <span key={j} className={'service s'+j} title={d.services[j]} aria-label={d.services[j]} role="img"
          style={{marginLeft:Math.max(0,a-pos)*100+'%',marginRight:Math.max(0,pos+1-b)*100+'%'}}/>
      })}</div><p>{back[i]}</p><p>{support[i]}</p>
    </div>)}
  </div></div>
}

function Hardware(){
  const [active,set]=useState(-1)
  return <section id="hardware">{heading(10)}<div className="hardware" onPointerLeave={()=>set(-1)}>
    <div>{img('hall','Wayfinding lights in a residential corridor')}
      {['projector','band','strip'].map((v,i)=><button key={v} className={v} aria-label={d.hardware[i][0]}
        aria-pressed={i===active} onClick={()=>set(i)} onPointerEnter={()=>set(i)} onFocus={()=>set(i)} onBlur={()=>set(-1)}>{img(v)}{img(v)}</button>)}</div>
    <div>{d.hardware.map((pair,i)=><div key={i} tabIndex={0} className={i===active?'lit':''}
      onPointerEnter={()=>set(i)} onFocus={()=>set(i)} onBlur={()=>set(-1)}>{copy(pair)}</div>)}</div>
  </div></section>
}

export default function Lightly(){
  const links=<div className="ends"><a href={base+'/#work'}>←　All works</a>
    <a href={base+(pages?'/roamline/':'/non-places/')}>Next　→</a></div>
  return <main className="folio ly">
    <Rail labels={labels}/>
    <section id="overview">{links}<div className="ly-hero">
      <div><small>Wayfinding system</small><h1>{img('0-4','Lightly',true)}</h1><p>{d.intro}</p></div>
      {img('0-6','Floor arrows at a junction',true)}
    </div></section>
    <section id="background">{heading(1)}
      <div className="ly-grid">{copy(d.context[0])}{img('1-3','Population aged 65 and older in China and worldwide, 2020–2025')}</div>
      <Vision/><div className="ly-grid">{copy(d.context[1])}{copy(d.context[2])}</div>
      <div className="ly-grid opportunity">{img('2-0','Design opportunity diagram')}{copy(d.context[3])}</div>
    </section>
    <Comparison/><Interview/>
    <section id="research-basis">{heading(5)}<div className="ly-grid basis">
      {d.basis.map((pair,i)=><div key={i}>{copy(pair)}
        {i===1&&<><div>{img('5-9','Line of sight')}{img('5-10','Non-line of sight')}</div><small>{d.figure}</small></>}
        {i===3&&img('5-13','UWB positioning using multiple anchors')}</div>)}
    </div></section>
    <section id="design-goals">{heading(6)}{d.goals.map((pair,i)=>
      <div className="ly-grid goal" key={i}>{copy(pair)}{img('6-'+(3+i*4),pair[0])}</div>)}</section>
    <section id="test-plan">{heading(7)}{d.studies.map((pair,i)=>
      <div className="ly-grid study-row" key={i}>{copy(pair)}<div>{img('7-'+(3+i*4),d.studyNotes[i].join('. '))}
        {!i&&d.studyNotes[0].slice(0,3).map((v,j)=><span tabIndex={0} role="img" aria-label={v} key={v} style={{left:j*34+'%'}}/>)}</div></div>)}</section>
    <section id="system-design">{heading(8)}{d.system.map(pair=><div className="principle" key={pair[0]}>{copy(pair)}</div>)}
      <div className="ly-grid system"><div>{img('8-8','UWB module')}{img('8-9','Two-way ranging')}</div><Trigger/></div>
    </section>
    <section id="service-blueprint">{heading(9)}<Blueprint half={0}/><Blueprint half={1}/></section>
    <Hardware/>
    <section id="product-showcase">{heading(11)}<div className="ly-grid scenes">{d.scenes.map((pair,i)=>
      <div key={i}>{img('11-'+(1+3*i),pair[0])}{copy(pair)}</div>)}</div></section>
    {links}
  </main>
}

