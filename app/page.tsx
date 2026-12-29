'use client'

import {useState,type CSSProperties} from 'react'
import {projects,base,pages} from './projects'

const number = (i:number) => String(i).padStart(2,'0')
const email = 'junyangshen@hotmail.com'

function Arrow({down=false}) {
  return <svg aria-hidden="true" width="1.1em" height="1.1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
    <path d={down?'M12 2v19m-8-8 8 8 8-8':'M4 20 20 4M5 4h15v15'}/>
  </svg>
}

export default function Home(){

  const [grid,setGrid]=useState(true)
  const [hover,setHover]=useState<number|null>(null)
  return <main>
    <section className="hero" id="top">
      <header>
        <a href="#top" className="brand">Junyang Shen<small lang="zh">沈俊阳</small></a>
        <p>Digital products, objects<br/>and installations</p>
        <nav><a href="#work">Work<sup>{number(projects.length)}</sup></a><a href="#about">About</a><a href={'mailto:'+email}>Contact <Arrow/></a></nav>
      </header>
      <div className="stage">
        <div className={pages?'deck four-deck':'deck'} onMouseLeave={()=>setHover(null)}>
          {projects.map(([slug,title],i)=><a href={base+'/'+slug+'/'} key={title} className="print"
            style={{'--n':pages?(i-1.5)*1.45:i-2.5,'--lift':pages?Math.pow(i-1.5,2):Math.pow(i-2.5,2)} as CSSProperties}
            aria-label={'Preview '+title} onMouseEnter={()=>setHover(i)}
            onFocus={()=>setHover(i)} onBlur={()=>setHover(null)}>
              <img src={base+'/'+i+'.webp'} alt=""/>
          </a>)}
        </div>
        <span className="caption">{hover===null?'':number(hover+1)+' / '+projects[hover][0]}</span>
      </div>
      <h1><svg viewBox="0 0 1200 164" role="img" aria-label="Portfolio">
        <text x="-8" y="134" textLength="1200" lengthAdjust="spacingAndGlyphs">[PORTFOLIO]</text>
      </svg></h1>
      <div className="bar"><a href="#work"><Arrow down/> Explore work</a><span>Interaction Design</span><span>[ 01 — {number(projects.length)} ]</span></div>
    </section>
    <section id="work">
      <div className="toolbar"><h2>Selected works<sup>{number(projects.length)}</sup></h2>
        <div>{['Gallery','Index'].map((v,i)=><button key={v} aria-pressed={grid===(i===0)} onClick={()=>setGrid(i===0)}>{v}</button>)}</div>
      </div>
      <div className={grid?'gallery':'index'} key={String(grid)}>
        {projects.map(([slug,title,kind],i)=><a href={base+'/'+slug+'/'} key={title}>
          <span className="picture"><img src={base+'/'+i+'.webp'} alt=""/></span>
          <span className="num">{number(i+1)}</span><strong>{title}</strong><span className="kind">{kind}</span><Arrow/>
        </a>)}
      </div>
    </section>
    <footer id="about">
      <h2>About</h2>
      <p>I’m Junyang Shen <span lang="zh">沈俊阳</span>, an interaction designer exploring how people connect with each other and navigate the world through screens, objects and spaces.</p>
      <a href={'mailto:'+email}>{email} <Arrow/></a>
      <a href="#top">Back to top ↑</a>
    </footer>
  </main>
}
