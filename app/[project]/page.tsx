import {notFound} from 'next/navigation'
import Stories from './Stories'
import ReadySetShoot from './ReadySetShoot'
import PostInjury from './PostInjury'
import NonPlaces from './NonPlaces'
import Lightly from './Lightly'
import './case.css'

import {projects} from '../projects'
import Board from './Board'
import {chapters} from './chapters'

type Props = {params:Promise<{project:string}>}
export function generateStaticParams(){return projects.map(([project])=>({project}))}
export const dynamicParams=false
export async function generateMetadata({params}:Props){
  const {project}=await params
  const item=projects.find(([slug])=>slug===project)
  return {title:item?.[1]+' — Junyang Shen',description:item?.[3]}
}

export default async function CasePage({params}:Props){
  const {project}=await params
  const index=projects.findIndex(([slug])=>slug===project)
  if(index<0)notFound()
  if(index<2)return <Stories still={index===1}/>
  if(project==='lightly')return <Lightly/>
  if(project==='non-places')return <NonPlaces/>
  if(project==='post-injury')return <PostInjury/>
  if(project==='ready-set-shoot')return <ReadySetShoot/>
  const [,name,kind,intro]=projects[index]
  const [next,nameNext,kindNext]=projects[(index+1)%projects.length]
  const pages=chapters[project]
  return <main className={'study '+project}>
    <div className="caseNav"><a href="/#work">← All work</a><nav>
      <a href="#process">Process</a><a href={'/'+next}>Next ↗</a>
    </nav></div>
    <div className="cover"><small>[ 0{index+1} / {kind} ]</small><h1>{name}</h1>
      <div className="lead"><p>{intro}</p><a href={'#process'}>{'Explore the project'} ↓</a></div>
      <img src={'/'+index+'.webp'} alt={name}/></div>
    <section id="process" className="contents"><h2>Design process</h2>
      <div>{pages.map(([id,label],i)=><a key={id} href={'#board-'+id}><small>0{i+1}</small>{label} ↘</a>)}</div>
    </section>
    {pages.map(([id,label,title,copy,link],i)=><section key={id} id={'board-'+id}>
      <div className="chapter"><small>0{i+1} / {label}</small><div><h2>{title}</h2>
        <p>{copy}</p>
        {link&&<a className="lineLink" href={link} target="_blank" rel="noopener">{link.startsWith('/')?'Open '+label.split(' / ')[1]:'Watch the film'} ↗</a>}
      </div></div>
      
      <Board id={id} label={label}/>
    </section>)}
    <a className="nextCase" href={'/'+next}><small>Next case / {kindNext}</small><h2>{nameNext} ↗</h2></a>
  </main>
}
