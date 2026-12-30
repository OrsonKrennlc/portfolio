'use client'

import {useState,type CSSProperties} from 'react'
import '@fontsource/inter/latin-400.css'
import {projects,base} from './projects'

const number = (i:number) => String(i).padStart(2,'0')
const home = 'https://www.orsonkrennlc.cc.cd/'
const repo = 'https://github.com/OrsonKrennlc/portfolio'

function Arrow({icon='external'}:{icon?:'external'|'down'|'project'}) {
  return <img className={'arrow '+icon} src={base+'/overview/'+icon+'.svg'} alt=""/>
}

function Cover({slug,index}:{slug:string,index:number}) {
  if(slug==='roamline')return <span className="cover mountain">
    <img src={base+'/stories/rm-mountain.webp'} alt=""/>
    <img src={base+'/stories/rm0-7.webp'} alt=""/>
  </span>
  if(slug==='lightly')return <span className="cover path">
    <img src={base+'/lightly/0-4.webp'} alt=""/>
    <img src={base+'/lightly/0-6.webp'} alt=""/>
  </span>
  return <span className="cover"><img src={base+'/'+index+'.webp'} alt=""/></span>
}

export default function Home(){

  const [grid,setGrid]=useState(true)
  const [hover,setHover]=useState<number|null>(null)
  return <main className="overview">
    <section className="hero" id="top">
      <header>
        <a href="#top" className="brand">Junyang Shen<small lang="zh">沈俊阳</small></a>
        <a href={home}>Back to Home <Arrow/></a>
      </header>
      <div className="stage">
        <div className="deck" onMouseLeave={()=>setHover(null)}>
          {projects.map(([slug,title],i)=><a href={base+'/'+slug+'/'} key={title} className="print"
            style={{'--n':i-2.5,'--lift':Math.pow(i-2.5,2)} as CSSProperties}
            aria-label={'Preview '+title} onMouseEnter={()=>setHover(i)}
            onFocus={()=>setHover(i)} onBlur={()=>setHover(null)}>
              <Cover slug={slug} index={i}/>
          </a>)}
        </div>
        <span className="caption">{hover===null?'':number(hover+1)+' / '+projects[hover][0]}</span>
      </div>
      <h1><svg viewBox="0 0 1200 164" role="img" aria-label="Portfolio">
        <text x="5" y="134" textLength="1176" lengthAdjust="spacingAndGlyphs">[PORTFOLIO]</text>
      </svg></h1>
      <div className="bar"><a href="#work"><Arrow icon="down"/> Explore work</a></div>
    </section>
    <section id="work">
      <div className="toolbar"><h2>Works<sup>{number(projects.length)}</sup></h2>
        <div>{['Gallery','Index'].map((v,i)=><button key={v} aria-pressed={grid===(i===0)} onClick={()=>setGrid(i===0)}>{v}</button>)}</div>
      </div>
      <div className={grid?'gallery':'index'} key={String(grid)}>
        {projects.map(([slug,title,kind],i)=><a href={base+'/'+slug+'/'} key={title}>
          <span className="picture"><Cover slug={slug} index={i}/></span>
          <span className="num">{number(i+1)}</span><strong>{title}</strong><span className="kind">{kind}</span><Arrow icon="project"/>
        </a>)}
      </div>
    </section>
    <footer id="about">
      <h2>About</h2>
      <p>I’m Junyang Shen.<br/>I shape spaces<br/>and collect perspectives.</p>
      <nav><a href={home}>Home <Arrow/></a><a href={repo}>Github Repo <Arrow/></a></nav>
      <a href="#top">Back to top ↑</a>
    </footer>
  </main>
}
