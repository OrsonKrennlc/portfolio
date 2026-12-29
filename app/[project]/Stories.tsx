import {base,pages} from '../projects'
import data from './story.json'
import sizes from './sizes.json'
import {Rail,Flow,Swatches} from './Controls'
import {Pendant} from './prototypes'
import '@fontsource/jost/latin-400.css'
import '@fontsource/jost/latin-500.css'
import '@fontsource/jost/latin-700.css'
import '@fontsource/marcellus-sc/latin-400.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/playfair-display/latin-400-italic.css'
import './stories.css'

const roam=['Overview','Background','Decision Roadmap','Research','Questionnaire','Personas','User Journey Map','Design Strategy','Site Map','Low-Fi','Live Demo','Interface Screens','Visual Design','Technical Concept']
const here=['Overview','Closeness at a distance','Existing products','Everyday contact','Design approach','Five trials','Pendant design','Light prototypes','Form studies','Product views','Phone Watch','Prototype','Storyboard']
function art(file:string,alt:string,wide=false){
  const [width,height]=sizes[file as keyof typeof sizes]
  const img=<img src={base+'/stories/'+file+'.webp'} width={width} height={height} loading="lazy" alt={alt}/>
  return wide?<div className="diagram">{img}</div>:img
}

export default function Stories({still}:{still:boolean}){
  const links=<div className="ends"><a href={base+"/#work"}>←　All works</a><a href={base+(still?(pages?'/roamline/':'/lightly/'):'/stillhere/')}>Next　→</a></div>
  return <main className={'folio '+(still?'sh':'rm')}>
    <Rail labels={still?here:roam}/>
    <section id="overview">
      {links}
      <div className="opening">
        <small>{still?'02　 /　 Wearable device':'01　 /　 Travel app'}</small>
        <h1><img src={still?base+'/stories/sh0-7.webp':base+'/stories/rm-mountain.webp'} alt={still?'Stillhere':'Roamline'}/></h1>
        <p>{data.intro[Number(still)]}</p>
      </div>
      {!still&&<img className="coverPhone" src={base+"/stories/rm0-7.webp"} alt="Roamline itinerary for Shanghai"/>}
    </section>
    <div id="process"/>
    {still?<Still/>:<Roam/>}
    {links}
  </main>
}

function Roam(){
  const targets=[[0,1,2,3],[3,4,5,6],[6,7,7,3]]
  return <>
    <section id="background"><h2>Background</h2>
      {art('rm1-2','Travel indicators, visitor satisfaction and daily travel patterns',true)}
      {art('rm1-3','Local travel experiences and how travelers discover them',true)}
    </section>
    <section id="decision-roadmap">{art('rm2-0','Decision roadmap from choosing an interest to departure',true)}</section>
    <section id="research"><h2>{data.research[0]}</h2><h3>{data.research[1]}</h3>
      {art('rm-economy','Tourism growth and regional recovery',true)}
      <h3>{data.research[2]}</h3>
      {data.pain.map(([title,copy,response],i)=><div className="issue" key={title}>
        {art('rm-pain'+i,'')}<div><h4>{title}</h4><p>{copy}</p><strong>{response}</strong></div>
      </div>)}
      <h3>{data.comparison}</h3>
      <div className="pair">{data.companies.map(([name,tag,copy],i)=><div key={name}>
        <div className="company">{art('rm-comp'+i,'')}<div><h4>{name}</h4><small>{tag}</small></div></div><p>{copy}</p>
      </div>)}</div>
    </section>
    <section id="questionnaire"><h2>Questionnaire</h2>
      <div className="pair">{art('rm4-2','Survey participants')}{art('rm4-3','Survey results')}</div>
      {art('rm4-4','Trip planning habits and difficulties',true)}{art('rm4-5','Survey findings',true)}
    </section>
    <section id="personas"><h2>Personas</h2><div className="pair">{art('rm5-2','Traveler persona 1')}{art('rm5-3','Traveler persona 2')}</div></section>
    <section id="user-journey-map"><h2>User Journey Map</h2>{art('rm-graph','Actions, questions, feelings and pain points across five stages of travel',true)}</section>
    <section id="design-strategy"><h2>Design Strategy</h2><div className="pair">
      {data.strategy.map(([title,p],i)=><div key={title}><h3>{title}</h3><p>{p}</p>
        {i%2===0&&<img loading="lazy" src={base+'/cases/1489-'+(1+i/2)+'.webp'} alt={title}/>}</div>)}
    </div></section>
    <section id="site-map"><h2>Site Map</h2><div className="diagram"><div className="sitemap">
      {art('rm-site','Roamline navigation hierarchy')}
      {data.site.map(({name,x,y,w,h},i)=><span key={i} title={name} style={{left:x/12.8+'%',top:y/19.2+'%',width:w/12.8+'%',height:h/19.2+'%'}}/>)}
    </div></div></section>
    <section id="low-fi"><h2>Low-Fi</h2>
      {data.routes.map(([scene,...links],i)=><div className="route" key={scene}><h4>{scene}</h4>
        {links.map((v,k)=><a key={v} href={'#step-'+targets[i][k]}>{v}</a>)}</div>)}
      {data.flows.map((_,i)=><Flow key={i} index={i}/>)}
    </section>
    <section id="live-demo"><div id="demo"><small>Prototype</small>
      <h2>Interface<br/>Design<br/>Mock-up</h2><p>{data.demo}</p>
      <a href={base+"/roamline-demo/index.html"} target="_blank" rel="noopener">Open in new tab ↗</a></div>
      <iframe title="Roamline planner" src={base+"/roamline-demo/index.html"}/>
    </section>
    <section id="interface-screens"><h3>Interface screens</h3><div className="screens">
      {Array.from({length:8},(_,i)=><div key={i}>{art('rm19-'+i,'Roamline interface '+(i+1))}</div>)}</div></section>
    <section id="visual-design"><div className="trio"><div>{art('rm-palette','Color palette')}<Swatches/></div>
      {art('rm-type','Typography')}{art('rm20-2','Add item menu')}</div></section>
    <section id="technical-concept"><h2>Technical Concept</h2>
      {art('rm21-2','System layers',true)}{art('rm-layer','On-device processing, privacy and testing the concept',true)}
    </section>
  </>
}

function Still(){
  const s=data.still
  function heading(i:number,k=1){
    return <><h2>{s[i][k]}</h2>{s[i][k+1]&&<p>{s[i][k+1]}</p>}</>
  }
  function paragraph(str:string){
    const [title,...rest]=str.split('\n')
    return <div><h3>{title}</h3><p>{rest.join('\n')}</p></div>
  }
  return <>
    <section id="closeness-at-a-distance">
      {heading(1)}{art('sh1-3','Couples sharing time over video calls')}
      <hr/>{heading(1,5)}{art('sh1-7','Touch and everyday gestures')}
      <div className="question">{data.question}<span>🤔</span></div>
    </section>
    <section id="existing-products">{heading(2)}{art('sh2-3','Ambient communication and video calls')}
      <hr/>{heading(2,5)}<div className="trio">{data.products.map(([name,p,note],i)=>
        <div key={name}>{art('sh-prod'+i,name)}<h3>{name}</h3><p>{p}</p><hr/><p>{note}</p></div>)}</div>
    </section>
    <section id="everyday-contact">{heading(3,2)}
      {[5,8,13].map((k,i)=><div className="pair alternate" key={k}>
        {art('sh3-'+[4,10,12][i],s[3][k])}<div><h3>{s[3][k]}</h3><p>{s[3][k+1]}</p></div></div>)}
    </section>
    <section id="design-approach">{heading(4)}<div className="pair">{[3,5].map(k=>
      <div key={k}><h3>{s[4][k]}</h3><p>{s[4][k+1]}</p></div>)}</div></section>
    <section id="five-trials">{heading(4,8)}
      {data.trials.map(([title,...rest],i)=>{
        const [question,method,copy,response,p,notes]=rest.slice(-6)
        return <div key={title}>
          {(i===0||i===3)&&<small>{s[i+5][1]}</small>}
          <div className="trial"><div><div className="tags">{rest.slice(0,-6).map(tag=><small key={tag}>{tag}</small>)}</div>
            <h3>{title}</h3><p>{question}</p></div>
            <div className="pair"><div><h4>{method}</h4><p>{copy}</p><h4>{response}</h4><p>{p}</p></div>
            <div><h4>{notes}</h4>{art('sh-trial'+i,title)}</div></div>
          </div>
        </div>
      })}
    </section>
    <section id="pendant-design"><h2>{s[10][2]}</h2>
      <div className="pair">{paragraph(s[10][3])}{art('sh10-4','Wrist and pendant sketches')}</div>
      <hr/><div className="pair">{art('sh10-6','Worn and docked')}{paragraph(s[10][7])}</div>
    </section>
    <section id="light-prototypes">{heading(11)}
      <div className="pair">{art('sh11-2','Light test 1')}{art('sh11-3','Light test 2')}</div>
      {art('sh11-4','Circuit prototype',true)}{art('sh11-5','Light behavior code',true)}
    </section>
    <section id="form-studies"><h2>{s[12][1]}</h2><h3>{s[12][2]}</h3>
      <div className="pair">{art('sh12-3','Rhino model')}{art('sh12-4','Pendant and base models')}</div>
      <h3>{s[12][6]}</h3>{art('sh12-7','3D printed prototype')}
    </section>
    <section id="product-views">{art('sh13-1','Pendant and magnetic base')}
      <div className="pair"><div>{art('sh13-2','Pendant detail')}{art('sh13-3','Base detail')}</div>{art('sh13-4','Product view')}</div>
    </section>
    <section id="phone-watch">{heading(14)}{art('sh14-2','Phone and watch interface',true)}
      <div className="pair">{[4,6].map(k=><div key={k}>{art('sh14-'+k,'')}<p>{s[14][k+1]}</p></div>)}</div>
    </section>
    <section id="prototype"><div id="demo"><Pendant/></div></section>
    <section id="storyboard">{heading(16)}
      {data.scenes.map(([title,p],i)=><div className="pair" key={title}>{art('sh-scene'+i,title)}
        <div><h3>{title}</h3><p>{p}</p></div></div>)}
    </section>
  </>
}

