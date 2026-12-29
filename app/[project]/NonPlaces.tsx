'use client'

import {useState} from 'react'
import {base,pages} from '../projects'
import {Rail} from './Controls'
import d from './nonplaces.json'
import sizes from './np-sizes.json'
import '@fontsource/kodchasan/latin-300.css'
import '@fontsource/kodchasan/latin-500.css'
import '@fontsource/hind/latin-500.css'
import '@fontsource/lalezar/latin-400.css'
import './nonplaces.css'

const labels=['Overview','Background','Research','Types of non-places','Related concepts','Interview','Making process','Prototype installation','Flow chart','Interactive mode','Final outcome']
function photo(id:string|number,alt='',eager=false){
  const [width,height]=sizes[String(id) as keyof typeof sizes]
  return <img width={width} height={height} loading={eager?'eager':'lazy'} src={base+'/non-places/'+id+'.webp'} alt={alt}/>
}
function Ends(){
  return <div className="ends"><a href={base+'/#work'}>←　All works</a><a href={base+(pages?'/roamline/':'/post-injury/')}>Next　→</a></div>
}
const note=([title,text]:string[])=><div className="np-note"><h3>{title}</h3><p>{text}</p></div>

function Research(){
  return <>
    <section id="background"><h2>{d.sections[0]}</h2>
      <div className="np-two">{photo('collage','Layered photographs of passengers in transit')}
        <div className="np-station">{photo('station')}<p>{d.background}</p></div>
      </div>
    </section>
    <section id="research"><h2>{d.sections[1]}</h2>
      <div className="np-book">{photo(8351,'Book cover by Marc Augé')}<div>
        <h3>{photo(8347,d.book[0])}</h3><p>{d.book[1]}</p><p>{d.book[2]}</p>
      </div></div>
      {note(d.definition)}
      <h3>{d.features}</h3>
      <div className="np-three">{d.traits.map(([title,text],i)=><div className="np-trait" key={title}>
        <h4>{photo(8361+i,title)}</h4><p>{text}</p>
      </div>)}</div>
      <div className="np-paths"><div>{d.steps.map(x=><span key={x}>{x}</span>)}</div>
        <div>{d.paths.map(([path,end])=><div tabIndex={0} key={end}>{path}<b>{end}</b></div>)}</div>
      </div>
      {note(d.summary)}
    </section>
    <section id="types-of-non-places"><h2>{d.sections[2]}</h2>
      {d.types.map(([title,text],i)=><div className="np-two np-type" key={title}>
        {photo([8371,8376,8387,8392,8402][i],title)}
        <div><h3>{photo([8369,8381,8385,8397,8400][i],title)}</h3><p>{text}</p></div>
      </div>)}
    </section>
    <section id="related-concepts"><h2>{d.sections[3]}</h2><h3>{d.question}</h3>
      <div className="np-factors">{d.factors.map(x=><div key={x}>{x}</div>)}</div>
      <p>{d.liquid}</p>
      <div className="np-society">{d.society.map(([name,a,b])=><div key={name}><strong>{name}</strong><p>{a}</p><p>{b}</p></div>)}</div>
      <h3>{d.comparison[0]}</h3>
      <table><thead><tr><th/><th>{d.comparison[1]}</th><th>{photo(8199,d.comparison[2])}</th></tr></thead>
        <tbody>{d.rows.map(([name,a,b])=><tr tabIndex={0} key={name}><th scope="row">{name}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
      </table>
    </section>
    <section id="interview"><h2>{d.sections[4]}</h2>
      {d.interview.map(([q,a])=><div className="np-chat" key={q}>
        <div>{photo(8218,'Interviewer')}<p>{q}</p></div><div>{photo(8242,'Participant')}<p>{a}</p></div>
      </div>)}
      {note(d.conclusion)}
    </section>
  </>
}

function Making(){
  return <>
    <section id="making-process"><h2>{d.sections[5]}</h2>
      <div className="np-two">
        <div><h3>{d.making[0]}</h3>{photo(8141,'Sketch of the projection enclosure')}</div>
        <div><h3>{d.making[1]}</h3><div className="np-model">{photo(8140,'3D installation rendering')}
          <div>{photo(8142)}{photo(8144)}{photo(8143)}</div></div></div>
      </div>
      <h3>{d.making[2]}</h3>
      <div className="np-shots">{[8145,8146].map((id,i)=><div key={id}>
        {photo(id,i?'Storyboard, shots 9–16':'Storyboard, shots 1–8')}
        {Array.from({length:8},(_,j)=><button key={j} aria-label={'Shot '+(8*i+j+1)}
          onClick={e=>e.currentTarget.focus()} onKeyDown={e=>{
            const offset=({ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4} as Record<string,number>)[e.key]
            if(!offset)return
            e.preventDefault()
            e.currentTarget.closest('.np-shots')?.querySelectorAll('button')[8*i+j+offset]?.focus()
          }}/>)}
      </div>)}</div>
    </section>
    <section id="prototype-installation"><h2>{d.sections[6]}</h2>
      <div className="np-two"><p>{d.prototype[0]}</p><p>{d.prototype[1]}</p></div>
      {photo('prototype','Assembly, projection testing, pump wiring and electronics at the shooting site')}
    </section>
  </>
}

function SensorFlow(){
  const [active,set]=useState(-1)
  const [hover,preview]=useState(-1)
  const current=hover<0?active:hover
  const state=(i:number)=>current===i?'selected':current<0?'':'muted'
  return <section id="flow-chart"><h2>{d.sections[7]}</h2>
    <div className="np-tree" onMouseLeave={()=>preview(-1)} onKeyDown={e=>{if(e.key==='Escape'){set(-1);preview(-1)}}}>
      <strong>{d.sensor}</strong>
      <div className={current===0?'muted':''}>{d.approaching}</div>
      {d.choices.map((name,i)=><button key={name} className={state(i)} aria-label={name} aria-pressed={active===i}
        onMouseEnter={()=>preview(i)} onMouseLeave={()=>preview(-1)}
        onFocus={()=>preview(i)} onBlur={()=>preview(-1)}
        onClick={()=>{set(active===i?-1:i);preview(-1)}}>{name}{i>0&&<span>{d.meaning[i-1]}</span>}</button>)}
      <div className={'np-triggers '+(current===0?'muted':'')}>{d.triggers.map(t=><div key={t}>{t}</div>)}</div>
      <div className="np-results">{d.results.map((group,i)=><div className={state(i)} data-path={d.choices[i]} key={i}>
        {group.map(t=><p key={t}>{t}</p>)}
      </div>)}</div>
    </div>
  </section>
}

function InteractiveMode(){
  const [region,set]=useState(-1)
  const caption=(i:number)=><p tabIndex={0} onFocus={()=>set(i)} onBlur={()=>set(-1)}
    onMouseEnter={()=>set(i)} onMouseLeave={()=>set(-1)}>{d.processing[i]}</p>
  return <section id="interactive-mode"><h2>{d.sections[8]}</h2>
    <div className="np-two">{[8089,'pumps'].map((id,i)=><div key={id}>{photo(id,i?'Air pump timing code':'Ultrasonic sensor code')}<p>{d.control[i]}</p></div>)}</div>
    <div className="np-process"><div>{caption(0)}{caption(1)}</div>
      <div data-region={region}>{photo(8078,'TouchDesigner processing network')}{photo(8138,'Projection preview')}</div>
    </div>
    <div className="np-two">{caption(2)}{caption(3)}</div>
    <div className="np-three">{photo(8092,'Noise')}{photo(8094,'Distortion')}{photo(8093,'Colour mapping')}</div>
  </section>
}

function Outcome(){
  const [play,set]=useState(false)
  return <section id="final-outcome">
    <div className="np-film-title"><h2>{d.sections[9]}</h2><span>{d.link}</span><a href={d.film} target="_blank" rel="noopener">{d.film}</a></div>
    {play?<iframe title="Non-Places film" src={'https://www.youtube-nocookie.com/embed/'+d.film.split('/').pop()} allowFullScreen/>:
      <button className="np-poster" onClick={()=>set(true)}>{photo(8062)}<span>Play film　↗</span></button>}
    <div className="np-gallery">{photo(8052,'The illuminated torso in fog')}{photo(8053,'Reflections on the head and body')}
      {photo(8056,'The projection enclosure')}{photo(8063,'Side view of the sculpture')}{photo(8058,'Laser, air tubing and surface details')}</div>
  </section>
}

export default function NonPlaces(){
  return <main className="folio np">
    <Rail labels={labels}/>
    <section id="overview"><Ends/>
      <div className="np-hero"><div>Interactive installation<h1>{d.title}</h1><p>{d.intro}</p></div>
        {photo(8052,'Translucent figure illuminated by blue and magenta light',true)}</div>
      <div className="np-credits"><h3>{d.group}</h3><div className="np-three">
        {d.credits.map(c=>{const [name,role]=c.split('\n');return <div key={name}><strong>{name}</strong><p>{role}</p></div>})}
      </div></div>
    </section>
    <Research/><Making/><SensorFlow/><InteractiveMode/><Outcome/><Ends/>
  </main>
}
