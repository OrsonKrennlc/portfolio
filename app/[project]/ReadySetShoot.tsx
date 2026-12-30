'use client'

import {useRef,useState} from 'react'
import {base} from '../projects'
import {Rail} from './Controls'
import d from './shoot.json'
import sizes from './shoot-sizes.json'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/inter/latin-700.css'
import '@fontsource/roboto-mono/latin-500.css'
import './shoot.css'

const labels=['Overview','From a phone to a camera','Challenges','Field interview','Shooting journey','Design priorities','LensPal AR','Try LensPal AR','Pocket Pack','Balancing the bag','Try Pocket Pack','Snap Helper','Exposure decisions','Try Snap Helper']
const tools=['lenspal-ar','pocket-pack','snap-helper']
const dimensions:Record<string,number[]>=sizes
function photo(id:number|string,alt=''){
  const [width,height]=dimensions[id]
  return <img src={base+'/ready-set-shoot/'+id+'.webp'} alt={alt} width={width} height={height} loading={id==='cover'?'eager':'lazy'}/>
}
function Ends(){
  return <div className="ends"><a href={base+'/#work'}>←　All works</a><a href={base+'/roamline/'}>Next　→</a></div>
}
function pair([title,text]:string[]){
  return <div><h3>{title}</h3><p>{text}</p></div>
}

function Gallery({ids,names,numbers=false}:{ids:number[],names:string[],numbers?:boolean}){
  const ref=useRef<HTMLDialogElement>(null)
  const [current,set]=useState(0)
  const start=useRef(0)
  function move(by:number){set(i=>(i+by+ids.length)%ids.length)}
  return <div className={'rs-shots count-'+ids.length}>
    {ids.map((id,i)=><button key={id} aria-haspopup="dialog" onClick={()=>{set(i);ref.current?.showModal()}}>
      {photo(id)}<span>{numbers&&<b>0{i+1} </b>}{names[i]}</span>
    </button>)}
    <dialog ref={ref} aria-label={names[current]} onClick={e=>{if(e.target===ref.current)ref.current.close()}}
      onTouchStart={e=>start.current=e.touches[0].clientX}
      onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-start.current;if(Math.abs(dx)>55)move(dx<0?1:-1)}}
      onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>
      {photo(ids[current],names[current])}
      <div><button aria-label="Previous screen" onClick={()=>move(-1)}>←</button>
        <span aria-live="polite">{names[current]}</span>
        <button aria-label="Next screen" onClick={()=>move(1)}>→</button>
        <button aria-label="Close" onClick={()=>ref.current?.close()}>×</button>
      </div>
    </dialog>
  </div>
}

// The remote apps already render a device. The wrapper clips only their outer gutters.
function Demo({index:i}:{index:number}){
  return <section className={'rs-demo '+tools[i]} id={'try-'+tools[i]}>
    <div><h2>{d.products[i][0]}</h2><p>{d.guides[i]}</p>
      <strong>Try it directly in the phone <span>on the right →</span><span>below ↓</span></strong>
      <a target="_blank" rel="noopener" href={d.urls[i]}>Demo: {d.urls[i]}</a>
    </div>
    <div className="rs-device">
      <iframe title={d.products[i][0]+' demo'} src={base+'/'+tools[i]+'/index.html'} width="420" height="862" allowFullScreen/>
    </div>
  </section>
}

function Opening(){
  return <>
    <section id="overview">{photo('cover')}<Ends/><h1>{d.title}</h1><p>{d.summary}</p></section>
    <section id="from-a-phone-to-a-camera" className="rs-blue">
      <h2>{d.intro[0]}</h2><div className="rs-two"><p>{d.intro[1]}</p>{photo(9145,'Camera body with the top plate removed')}</div>
      <div className="rs-two rs-data">
        <div>{pair(d.shipments)}<div className="rs-bars">
          {d.sales.map(([year,value,change])=><div key={year} tabIndex={0}><span>{year}</span>
            <div><i style={{width:(parseFloat(value)*10)+'%'}}/></div><b>{value}</b><span>{change}</span></div>)}
        </div></div>
        <div>{pair(d.idle)}<div className="rs-shares">{d.shares.map(([value,name])=><div key={value}>
          <b>{value}</b> {name}<div><i style={{width:value}}/></div></div>)}</div></div>
      </div>
    </section>
    <section id="challenges"><h2>{d.challenges}</h2>
      {d.products.map(([name,q,text],i)=><a key={name} href={'#'+tools[i]}>
        {photo([9192,9204,9206][i])}<div><h3>{name}</h3><h4>{q}</h4><p>{text}</p></div>
      </a>)}
      {pair(d.phone)}
    </section>
    <section id="field-interview"><h2>{d.interview}</h2>
      <div className="rs-two"><div>
        <div className="rs-ian">{photo(8985,'Ian Jiang')}<div>{pair(d.ian)}
          <div className="rs-counts">{d.counts.map(([value,name])=><span key={name}><strong>{value}</strong>{name}</span>)}</div>
        </div></div>{pair(d.method)}
      </div>
      <Gallery ids={[8998,9003,9008]} names={d.posts.map(post=>post.join('\n'))}/></div>
    </section>
  </>
}

function Journey(){
  const [active,set]=useState(-1)
  const points=[[298,339,395,329,315,398,352,409,376,388],[298,312,326,294,303,334,308,320,287,296]]
  const stage=(i:number)=>i<4?0:i<6?1:2
  const actions=(i:number)=>({onMouseEnter:()=>set(i),onFocus:()=>set(i),onBlur:()=>set(-1),onClick:()=>set(i)})
  return <>
    <section id="shooting-journey" onMouseLeave={()=>set(-1)}><h2>{d.journey[0]}</h2><p>{d.journey[1]}</p>
      <div className="rs-key">{d.key.map(k=><span key={k}>{k}</span>)}</div>
      <div className="rs-scroll"><div className="rs-plot">
        <div className="rs-zones">{d.stages.map((s,i)=><button key={s} {...actions(i)} aria-pressed={active===i}>{s}</button>)}</div>
        <svg viewBox="0 0 1340 207" role="img" aria-label={d.journey[1]}>
          {[55,100,145].map(y=><path key={y} d={'M0 '+y+'H1340'} stroke="#bbc3c8" strokeDasharray="4 6"/>)}
          {points.map((row,k)=><g key={k} color={k?'#167556':'#c64920'}>
            <polyline points={row.map((v,i)=>[67+134*i,v-251].join(',')).join(' ')} stroke="currentColor" strokeWidth="2.6" fill="none"/>
            {row.map((v,i)=><circle key={i} cx={67+134*i} cy={v-251} r={active===stage(i)?10:6} fill="currentColor"/>)}
          </g>)}
        </svg>
        <div className="rs-ticks">{d.ticks.map((tick,i)=><span key={tick} onMouseEnter={()=>set(stage(i))}>{tick}</span>)}</div>
      </div></div>
      <h3>{d.questions}</h3>
      <div className="rs-three">{d.prompts.map(([q,follow,title,text],i)=><div key={q} tabIndex={0} {...actions(i)} className={active===i?'rs-selected':''}>
        <h4>{q}</h4><p>{follow}</p>{pair([title,text])}</div>)}</div>
    </section>
    <section id="design-priorities" className="rs-dark">
      <div className="rs-two"><h2>{d.brief[0]}</h2><p>{d.brief[1]}</p></div>
      <div className="rs-three">{d.priorities.map((item,i)=><a key={i} href={'#'+tools[i]}>{pair(item)}</a>)}</div><p>{d.tests}</p>
    </section>
  </>
}

function LensPal(){
  const [stop,set]=useState(3)
  return <>
    <section id="lenspal-ar">
      <div className="rs-two"><h2>{d.lens[0]}</h2><p>{d.lens[1]}</p></div>
      {d.exchanges.map(([you,q,answer,lens,title,text])=><div className="rs-exchange" key={q}>
        <div><div>{you}<p>{q}</p></div><div><p>{answer}</p>{lens}</div></div>
        <i/>{pair([title,text])}</div>)}
      <div className="rs-aperture">{pair(d.aperture)}
        <div><div><span style={{opacity:1-stop*.13}}>{d.aperture[2]}</span><span style={{opacity:.61+stop*.13}}>{d.aperture[3]}</span></div>
          <div><button aria-label="Previous aperture" disabled={stop===0} onClick={()=>set(stop-1)}>−</button>
            <input aria-label="Aperture" aria-valuetext={d.stops[stop]} type="range" min="0" max="3" step="1" value={stop} onChange={e=>set(Number(e.target.value))}/>
            <button aria-label="Next aperture" disabled={stop===3} onClick={()=>set(stop+1)}>+</button></div>
          <div>{d.stops.map((s,i)=><button key={s} aria-pressed={stop===i} onClick={()=>set(i)}>{s}</button>)}</div>
        </div>
      </div>
      <h2>{d.setup}</h2>
      <Gallery ids={[8808,8817,8826,8835,8844]} names={d.steps} numbers/>
      <h2>{d.ar}</h2><div className="rs-two"><div>{d.implementation.map(([name,text])=><div className="rs-ar" key={name}><strong>{name}</strong><p>{text}</p></div>)}</div>
        {photo(8804,'LensPal labels over a camera in the field')}</div>
    </section>
    <Demo index={0}/>
  </>
}

function Walkthrough({snap=false}:{snap?:boolean}){
  return <div className={'rs-walk rs-dark '+(snap?'snap-helper':'pocket-pack')}>
    <h2>{snap?d.field:d.checks}</h2>
    <div className="rs-two">
      <Gallery ids={snap?[8548,8549]:[8747,8750]} names={(snap?d.advice:d.packing).map(item=>item[0])}/>
      <div>{(snap?d.advice:d.packing).map(item=><div key={item[0]}>{pair(item)}</div>)}</div>
    </div>
    <Gallery ids={snap?[8582,8585,8588,8612,8637,8664]:[8763,8769,8775,8781,8787,8793]}
      names={snap?d.fieldScreens:d.bagScreens}/>
  </div>
}

function PocketPack(){
  const [focus,set]=useState(-1)
  return <>
    <section id="pocket-pack"><div className="rs-two">
      <div><h2>{d.pack[0]}</h2><h3>{d.pack[1]}</h3><p>{d.pack[2]}</p></div>{photo(8691,'Camera and field kit')}
    </div>
    <h3>{d.linked}</h3>
    <div className="rs-equipment"><div className="rs-three" tabIndex={0}>{d.gear.map(([name,status],i)=><div key={name}>
      {photo(8692+i)}<strong>{name}</strong><span>{status}</span></div>)}</div>{pair(d.planned)}</div>
    </section>
    <section id="balancing-the-bag"><div className="rs-bag">
      <div className="rs-bag-title"><h2>{d.balancing[0]}</h2><div>{d.balancing[1]}<br/>{d.balancing[2]}</div></div>
      <div className="rs-map" onMouseLeave={()=>set(-1)} onKeyDown={e=>{if(e.key==='Escape')set(-1)}}>
        {photo(8710,'Hangzhou Shoot load map')}{photo(8711)}
        {d.hotspots.map(([name,weight],i)=><button key={name} aria-pressed={focus===i}
          className={focus>=0&&focus!==i?'rs-dim':''}
          onFocus={()=>set(i)} onMouseEnter={()=>set(i)} onBlur={()=>set(-1)} onClick={()=>set(i)}>
          {name}<i/>{weight}
        </button>)}
      </div>
      {pair(d.swap)}
      <div className="rs-two">{d.distribution.map(([name,split])=><div className="rs-weight" key={name}>
        <strong>{name}</strong><span>{split}</span><div><i style={{width:parseInt(split)+'%'}}/></div></div>)}</div>
    </div>
    <Walkthrough/></section>
    <Demo index={1}/>
  </>
}

function SnapHelper(){
  const [selected,set]=useState(1)
  return <>
    <section id="snap-helper"><div className="rs-two">
      <div><h2>{d.snap[0]}</h2><h3>{d.snap[1]}</h3><p>{d.snap[2]}</p>{photo(9206,'Clouds moving over the ridge')}</div>
      <div>{d.sequence.map(([name,q,a])=><div className="rs-step" key={name}><b>{name}</b>{pair([q,a])}</div>)}</div>
    </div></section>
    <section id="exposure-decisions" className="rs-blue">
      <div className="rs-decision"><h2>{d.exposure[0]}</h2><p>{d.exposure[1]}</p>
        <div className="rs-two">{d.choice.map(([name,title,text],i)=><div key={name} className="rs-choice"
          onPointerEnter={event=>{if(event.pointerType==='mouse')set(i)}}>
          <button aria-pressed={selected===i} onClick={()=>set(i)} onFocus={()=>set(i)}>{name}</button><span>→</span>{pair([title,text])}
        </div>)}</div>
        {pair(d.example)}
        <div className="rs-scroll"><table>
          <thead><tr><th/>{d.columns.map(c=><th key={c}>{c}</th>)}</tr></thead>
          <tbody>{d.table.map(([setting,before,after,effect])=><tr key={setting}><th scope="row">{setting}</th><td>{before}</td><td>{after}</td><td>{effect}</td></tr>)}</tbody>
        </table></div>
      </div>
      <Walkthrough snap/>
    </section>
    <Demo index={2}/>
  </>
}

export default function ReadySetShoot(){
  return <main className="folio rs">
    <Rail labels={labels}/>
    <Opening/><Journey/><LensPal/><PocketPack/><SnapHelper/><Ends/>
  </main>
}

