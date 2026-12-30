'use client'

import {useRef,useState} from 'react'
import {base} from '../projects'
import {Rail} from './Controls'
import copy from './post-injury.json'
import sizes from './pi-sizes.json'
import '@fontsource/source-sans-3/latin-400.css'
import '@fontsource/source-sans-3/latin-600.css'
import '@fontsource/sigmar-one/latin-400.css'
import './post-injury.css'

// Keys correspond to the original Figma layers on the 3:1 page.
const t:Record<number,string>=copy
const dimensions:Record<number,number[]>=sizes
const labels=['Overview','Background','Research','Observation','Define','Problem statement','Training technologies','Ideate','Development','Modules','Interactive process','Hi-fi','Fabrication','Final output']
const film=t[8040].split(' ').pop()!
function photo(id:number,alt='',eager=false){
  const [width,height]=dimensions[id]
  return <img width={width} height={height} src={base+'/post-injury/'+id+'.webp'} loading={eager?'eager':'lazy'} alt={alt}/>
}
function Ends(){
  return <div className="ends"><a href={base+'/#work'}>←　All works</a><a href={base+'/ready-set-shoot/'}>Next　→</a></div>
}
function strip(ids:number[],name:string){
  return <div className="pi-strip">{ids.map((id,i)=><div key={id}>{photo(id,name+' '+(i+1))}</div>)}</div>
}
function Chart({second=false}:{second?:boolean}){
  const [active,set]=useState(-1)
  const data=second?[[7815,25,'#70aaa6'],[7813,20,'#b8d5d3'],[7805,55,'#7bb8b4']]:
    [[7814,20,'#8faa6d'],[7806,15,'#cedbbe'],[7804,65,'#b5cb9b']]
  const start=second?-172:-125
  return <div className="pi-chart" onMouseLeave={()=>set(-1)}>
    <h4>{t[second?7816:7802]}</h4>
    <svg viewBox="-105 -105 210 210" aria-hidden="true">
      {data.map(([id,value,color],i)=>{
        const angle=start+data.slice(0,i).reduce((sum,v)=>sum+Number(v[1])*3.6,0)
        const mid=(angle+Number(value)*1.8)*Math.PI/180
        return <g key={id} opacity={active===-1||active===i?1:.38} onClick={()=>set(i)} onMouseEnter={()=>set(i)}>
          <circle r="48" fill="none" stroke={String(color)} strokeWidth="93" pathLength="100" strokeDasharray={value+' 100'} transform={'rotate('+angle+')'}/>
          <text x={62*Math.cos(mid)} y={62*Math.sin(mid)+5} fontSize="15" textAnchor="middle">{value}%</text>
        </g>
      })}
    </svg>
    {data.map(([id,value,color],i)=><button key={id} onFocus={()=>set(i)} onClick={()=>set(i)} onBlur={()=>set(-1)} onMouseEnter={()=>set(i)}>
      <i style={{background:String(color)}}/>{t[Number(id)]} <span>{value}%</span>
    </button>)}
  </div>
}

function Research(){
  return <>
    <section id="background"><h2>{t[7833]}</h2>
      <div className="pi-pair"><div><h3>{t[7825]}</h3><p>{t[7820]}</p>{photo(7841)}</div>
        <div className="pi-grid two"><Chart/><Chart second/></div>
      </div>
      <div className="pi-pair ruled"><div><h3>{t[7834]}</h3>{strip([7835,7838],'Background research')}</div>{photo(7803,t[7803])}</div>
      <div className="pi-call ruled"><h3>{t[7832]}</h3><p>{t[7817]}</p></div>
    </section>
    <section id="research"><h2>{t[7826]}</h2>
      <div className="pi-pair">{photo(8018,'Police officers on duty')}<div>
        <h3><b>{t[7937]}</b>{t[7934]}</h3>
        <div className="pi-grid two">{[7939,7950,7961,7972].map((id,i)=><div key={id}>{photo(id)}{t[[7983,7985,7984,7986][i]]}</div>)}</div>
      </div></div>
      <div className="pi-pair ruled"><h3>{t[7992]}</h3><h3><b>{t[7938]}</b>{t[7987]}</h3></div>
      <div className="pi-grid four">{[7944,7955,7966,7977].map((id,i)=><div key={id}>{photo(id)}{t[7988+i]}</div>)}</div>
      <div className="pi-call"><h3>{t[7993]}</h3><div>{[8001,8007].map((id,i)=><div className="pi-line" key={id}>{photo(id)}{t[7994+i]}</div>)}</div></div>
    </section>
    <section id="observation"><h2>{t[7831]}</h2>
      <div className="pi-pair"><div><h3>{t[7828]}</h3><ul>{[7821,7822,7823,7824].map(k=><li key={k}>{t[k]}</li>)}</ul></div>
        {photo(7796,'Observations at the rehabilitation centre')}</div>
      <h3>{t[7827]}</h3>
      <div className="pi-grid three">{[7879,7891,7895,7898,7901,7888].map((id,i)=><div className="pi-line" key={id}>
        {photo(id)}{t[7882+i]}{i<5&&<span aria-hidden="true">→</span>}
      </div>)}</div>
      <div className="pi-pair ruled"><div><h3>{t[7829]}</h3>{strip([7852,7855],'Interview')}</div>
        <div><h3>{t[7830]}</h3>{[7818,7819,8011].map(k=><p key={k}>{t[k]}</p>)}</div></div>
      <div className="pi-call pi-insight"><h3>{t[7849]}</h3><p>{t[8010]}</p></div>
    </section>
  </>
}

function Define(){
  return <>
    <section id="define"><h2>{t[7615]}</h2>
      <div className="pi-effects"><div><h3>{t[7684]}</h3><ul>{[7694,7695,7696,7697,7698].map(k=><li key={k}>{t[k]}</li>)}</ul></div>
        {photo(7688,[7689,7690,7691,7692,7693].map(k=>t[k]).join(', '))}
        <div>{photo(7687)}{t[7686]}</div></div>
      <h3 className="ruled">{t[7707]}</h3>
      <div className="pi-grid four pi-stages">{[0,2,4,6,1,3,5,7].map(i=><div tabIndex={0} key={i}><h4>{t[7724+i]}</h4>{t[7716+i]}</div>)}</div>
      <div className="pi-pair pi-brain">{[7662,7733].map((id,i)=><div key={id}>{photo(id)}<div>{photo(7705+i)}{t[i?7732:7704]}</div></div>)}</div>
      <div className="pi-white"><h2>{t[7739]}</h2>
        <div className="pi-grid two pi-techniques">{[7740,7741,7737,7742].map((id,i)=><div key={id}>{photo(id)}<p>{t[[7734,7735,7736,7738][i]]}</p></div>)}</div>
        <div className="pi-pair ruled"><div><h3>{t[7743]}</h3>{photo(7746,'1-back exercise')}<p>{t[7744]}</p>{strip([7661,7660],'Attention study')}</div>
          <div>{photo(7747,'Yerkes-Dodson curve')}<p>{t[7745]}</p>{photo(7675,'Training with a headset')}</div></div>
      </div>
    </section>
    <section id="problem-statement"><div className="pi-pair"><div><h2>{t[7616]}</h2><p>{t[7618]}</p></div>{photo(7663,'Brain and cognition')}</div>
      <div className="pi-band">{[7608,7609,7610].map(k=><strong key={k}>{t[k]}</strong>)}</div>
      <div className="pi-needs">{[7788,7635,7632,7634,7633].map(k=><div key={k}>{t[k]}</div>)}</div>
      <div className="pi-call ruled"><h2>{t[7617]}</h2><p>{t[7655]}</p></div>
    </section>
    <section id="training-technologies">{[7767,7768].map((title,i)=><div key={title}><h2>{t[title]}</h2>
      <div className="pi-grid three">{(i?[7784,7785,7787]:[7774,7778,7781]).map((id,j)=>{
        const k=(i?[7757,7759,7758]:[7765,7763,7761])[j]
        return <div key={id}>{photo(id)}<h3>{t[k]}</h3><p>{t[i?k-3:k-1]}</p></div>
      })}</div></div>)}</section>
    <section id="ideate"><h2>{t[7611]}</h2><div className="pi-grid three">
      {[7657,7598,7658].map((id,i)=><div key={id}>{photo(id)}<h3>{t[7748+i*2]}</h3><p>{t[7749+i*2]}</p></div>)}
    </div></section>
  </>
}

function Viewer({ids,names,captions=false}:{ids:number[],names:string[],captions?:boolean}){
  const dialog=useRef<HTMLDialogElement>(null)
  const [index,select]=useState(0)
  const [zoom,setZoom]=useState(false)
  function move(by:number){
    select((index+by+ids.length)%ids.length)
    setZoom(false)
    dialog.current?.querySelector('.pi-view')?.scrollTo(0,0)
  }
  return <>
    {ids.map((id,i)=><button className="pi-open" key={id} aria-label={names[i]} aria-haspopup="dialog"
      onClick={()=>{select(i);setZoom(false);dialog.current?.showModal()}}>
      {photo(id)}{captions&&names[i]}</button>)}
    <dialog ref={dialog} aria-label={names[index]} onKeyDown={e=>{
      if(e.key==='ArrowRight')move(1)
      if(e.key==='ArrowLeft')move(-1)
    }} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <div className="pi-view"><button aria-label="Zoom" aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>
        {captions?photo(ids[index],names[index]):<img loading="lazy" alt={names[index]} src={base+'/post-injury/'+ids[index]+'-detail.webp'}/>}
      </button></div>
      <div className="pi-tools">
        {ids.length>1&&<button aria-label="Previous" onClick={()=>move(-1)}>←</button>}
        <span aria-live="polite">{names[index]}</span>
        {ids.length>1&&<button aria-label="Next" onClick={()=>move(1)}>→</button>}
        <button aria-label="Close" onClick={()=>dialog.current?.close()}>×</button>
      </div>
    </dialog>
  </>
}

const parts=[
  [7527,7495,7485],[7529,7496,7486],[7490,7497,7487],[7491,7498,7488],
  [7481,7502,7500],[7525,7494,7484],[7521,7591,7590],[7478,7503,7501],
  [7510,7493,7483],[7504,7593,7592],[7534,7499,7489],[7519,7492,7482]
]
function Hardware(){
  const [active,set]=useState(-1)
  return <>
    <section id="development"><h2>{t[7536]}</h2>
      <div className="pi-pair"><div><p>{t[7535]}</p>{photo(7505,'Control circuit')}</div>
        <div className="pi-grid two">{[7539,7540,7541,7542].map((id,i)=><div key={id}>{photo(id,'CAD model '+(i+1))}</div>)}</div>
      </div>
      <div className="pi-pair ruled"><div><h3>{t[7537]}</h3>{photo(7594,'Testing the brainwave signal')}</div>
        <Viewer ids={[7571]} names={['Circuit diagram']}/></div>
    </section>
    <section id="modules"><h2>{t[7538]}</h2><div className="pi-grid three pi-parts">
      {parts.map(([id,k,j])=><div key={id} id={'part-'+id} tabIndex={0}>{photo(id)}<h3>{t[k]}</h3><p>{t[j]}</p></div>)}
    </div>
    <div className="pi-white"><h2>{t[7543]}</h2><div className="pi-grid three pi-code">
      {[[7556],[7557,7558,7559],[7560,7561]].map((tags,i)=><div key={i} onMouseLeave={()=>set(-1)}>
        <div className="pi-code-image"><Viewer ids={[7568+i]} names={['Control code '+(i+1)]}/>
        {tags.includes(active)&&<i style={{top:([19,4,30,59,7,59][active-7556])+'%',height:([36,23,26,37,49,34][active-7556])+'%'}}/>}</div>
        {tags.map(k=><button key={k} onFocus={()=>set(k)} onBlur={()=>set(-1)} onClick={()=>set(k)} onMouseEnter={()=>set(k)}
          style={{borderColor:['#d77978','#789eb7','#d5b869','#81bfaf','#81bfaf','#789eb7'][k-7556]}}>{t[k]}</button>)}
      </div>)}
    </div></div></section>
  </>
}

// Each input addresses one or more rows of the corresponding output column.
const modes=[
  {screen:7453,device:7303,name:7326,description:7307,eeg:7359,report:7459,
    inputs:[[7379,7398,7373,7529]],outputs:[[7387,7405,7377,7481]],targets:[[0]]},
  {screen:7454,device:7450,name:7346,description:7314,eeg:7358,report:7457,
    inputs:[[7380,7399,7374,7490],[7381,7400,7415,7527]],outputs:[[7391,7406,7378,7481],[7394,7410,7425,7478]],targets:[[0],[1]]},
  {screen:7455,device:7451,name:7327,description:7308,eeg:7360,report:7458,
    inputs:[[7382,7407,7375,7481],[7383,7401,7426,7527],[7384,7402,7428,7534]],
    outputs:[[7392,7408,7430,7478],[7395,7411,7432,7481],[7396,7412,7431,7478]],targets:[[0,1],[2],[1]]},
  {screen:7456,device:7452,name:7328,description:7309,report:7414,
    inputs:[[7385,7403,7429,7534],[7386,7404,7427,7527]],outputs:[[7393,7409,7435,7478],[7397,7413,7434,7521]],targets:[[1],[0]]}
]
function Mode({i}:{i:number}){
  const m=modes[i]
  const [selected,set]=useState<number[]>([])
  return <article id={'mode-'+(i+1)} className="pi-mode" onMouseLeave={()=>set([])}>
    <h3><span>{t[7321+i]}</span>{t[m.name]}</h3>
    <div className="pi-device">{photo(m.screen,t[7321+i])}<span>→</span>{photo(m.device,t[m.name])}
      <div><p>{t[m.description]}</p>
        {m.eeg&&<><h4>{t[[7347,7325,7348][i]]}{photo(m.eeg)}</h4><p>{t[7315+i]}</p></>}</div>
    </div>
    <div className="pi-grid three pi-signals ruled">
      {[m.inputs,m.outputs].map((rows,col)=><div key={col}>{rows.map(([k,j,img,part],r)=>{
        const inputs=col?m.targets.flatMap((a,n)=>a.includes(r)?[n]:[]):[r]
        const lit=selected.some(n=>inputs.includes(n))
        return <a key={k} href={'#part-'+part} className={!selected.length?'':lit?'lit':'dim'}
          onMouseMove={()=>{if(!lit||selected.length!==inputs.length)set(inputs)}} onFocus={()=>set(inputs)} onBlur={()=>set([])}>
          {photo(img)}<span><strong>{t[k]}</strong>{t[j]}</span>
        </a>
      })}</div>)}
      <div className="pi-report"><div>{photo(m.report,'Training report')}{i<3&&t[7388+i]}</div><h4>{t[7342+i]}</h4><p>{t[7310+i]}</p></div>
    </div>
  </article>
}
function Process(){
  return <>
    <section id="interactive-process"><h2>{t[7302]}</h2><p>{t[7424]}</p>
      <div className="pi-setup"><div>{photo(7305)}<h4>{t[7318]}</h4><p>{t[7319]}</p></div><span>→</span>
        <div>{photo(7437)}<h4>{t[7320]}</h4></div><span>→</span><div>{photo(7304)}<p>{t[7306]}</p></div>
      </div>
      <nav aria-label="Training modes">{modes.map((m,i)=><a key={i} href={'#mode-'+(i+1)}>{t[7321+i]}<span>↓</span></a>)}</nav>
      {modes.map((_,i)=><Mode key={i} i={i}/>)}
    </section>
    <section id="hi-fi"><h2>{t[7436]}</h2><div className="pi-grid four">
      <Viewer ids={[7440,7441,7439,7442,7443,7444,7445,7447,7446,7449,7448,7438]}
        names={[7329,7330,7331,7337,7332,7338,7333,7339,7334,7336,7340,7341].map(k=>t[k])} captions/>
    </div></section>
  </>
}

const build=[
  {title:6886,images:[6870,6893,6896,6871,6874,6877],details:[]},
  {title:6887,images:[6880,6883,6900,6905,6912],details:[[7070,7011],[7073,7015],[7058,7020]]},
  {title:6899,images:[6919,6924,6929,6947,6936],details:[[7076,7012],[7059,7016],[7079,7021]]},
  {title:6888,images:[6956,6963,6970,6979],details:[[7050,7014],[7052,7019],[7060,7022],[7051,7013],[7057,7018],[7061,7017]]}
]
function Fabrication(){
  return <section id="fabrication">
    {build.map(({title,images,details})=><div key={title}>
      <h2>{t[title]}</h2>
      <div className="pi-grid three">{images.map((id,i)=><div key={id}>{photo(id,t[title]+' '+(i+1))}</div>)}
        {[0,3].map(n=>details.length>n&&<div key={n} className="pi-details">
          {details.slice(n,n+3).map(([id,k])=><div key={id}>{photo(id)}{t[k]}</div>)}
        </div>)}
      </div>
    </div>)}
    <div className="pi-guide"><h2>{t[7041]}</h2><div className="pi-grid four">
      {[7037,7062,7063,7064,7067,6999,7068,7069].map((id,i)=><div key={id}>{photo(id)}
        <strong>{t[[7029,7033,7030,7034,7031,7035,7032,7036][i]]}</strong><p>{t[[7009,7025,7010,7026,7023,7027,7024,7028][i]]}</p></div>)}
    </div></div>
  </section>
}

function Outcome(){
  return <section id="final-output">
    <div className="pi-pair"><div><h2>{t[6795]}</h2><p>{t[6797]}</p>
      <h3>{t[6796]}</h3><a href={film} target="_blank" rel="noopener">{t[6798]}</a></div>
      {photo(6799,'Assembled attention training apparatus')}</div>
    <iframe id="film" title="Post-Injury training film" src={'https://www.youtube-nocookie.com/embed/'+film.split('=').pop()} allowFullScreen/>
    <div className="pi-testing"><div className="pi-pair">{photo(6810,'Fitting the EEG headset')}{photo(6831,'Training platform and instructions')}</div>
      {strip([6804,6834,6837,6840],'Sensor fitting')}{strip([6843,6846,6807,6800,6849],'Prototype test')}
      <div className="pi-pair">{photo(6825,'Disc, controls and case')}<div><h2>{t[6832]}</h2><p>{t[6833]}</p></div></div>
    </div>
    {photo(6790,'Complete installation')}
    <div className="pi-call"><h2>{t[6791]}</h2><p>{t[6792]}</p></div>
  </section>
}

export default function PostInjury(){
  return <main className="folio pi"><Rail labels={labels}/>
    <section id="overview"><Ends/><div className="pi-hero">
      <div>Rehabilitation system<h1>{t[7793]}</h1><p>{t[7801]}</p><a href="#film">{t[8040]}</a></div>
      {photo(7791,'Acrylic training discs and pointer',true)}
    </div></section>
    <Research/><Define/><Hardware/><Process/><Fabrication/><Outcome/><Ends/>
  </main>
}
