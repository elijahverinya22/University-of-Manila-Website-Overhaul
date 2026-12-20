import { useState } from 'react'
import { useIndicator, useReorder } from '../hooks/useMotion.js'
import { programs } from '../data/content.js'
import { catalog, findPrograms, programLink } from '../data/explore.js'
import { collegeForProgram } from '../data/colleges.js'
import { useSaved } from '../hooks/useSaved.js'
import CollegeMark, { COLLEGES } from './CollegeMark.jsx'
import { Field, Icon, PageTitle } from './UI.jsx'
import { Office } from './Resources.jsx'

function Mark({item,draw}) {
  const name=item.graduate?'School of Graduate Studies':item.name
  return COLLEGES[name]?<CollegeMark key={name} draw={draw} name={name} variant="compact" className="emblem"/>:<Icon name="book" size={36}/>
}

function NextSteps({item}) {
  const college = collegeForProgram(item)
  return <div className="actions">
    {college && <a className="btn btn-solid" href={`#colleges/${college.slug}`}>View Full College Profile <Icon/></a>}
    {item.level==='Basic Education'?<a className="btn btn-ghost" href="#directory/7">Contact the Principal <Icon/></a>:
      <a className="btn btn-ghost" href={'#admissions/'+item.id}>Plan Enrollment <Icon/></a>}
    <a className="text-btn" href="#tuition">Tuition & Aid <Icon/></a>
  </div>
}

export default function Programs({program,compare,selected,setSelected}) {
  const [q,setQ]=useState('')
  const [level,setLevel]=useState('Undergraduate')
  const [previous,setPrevious]=useSaved('um-recent',[])
  const filters=useIndicator(program?.id || (compare ? 'compare' : q.trim() ? '' : level))
  const list=useReorder(q+'|'+level+'|'+(program?.id || compare || 'list'))
  const items=catalog.filter(p=>selected.includes(p.id))
  const results=q.trim()?findPrograms(q):catalog.filter(p=>p.level===level)
  const toggle=p=>setSelected(selected.includes(p.id)?selected.filter(id=>id!==p.id):[...selected,p.id])
  const remember=p=>setPrevious([p.id,...previous.filter(id=>id!==p.id)].slice(0,3))
  const selector=p=>{
    const on=selected.includes(p.id)
    return <button className="pick" aria-pressed={on} disabled={!on&&items.length>=3}
      aria-label={'Compare '+p.name} onClick={()=>toggle(p)}><Icon name={on?'check':'plus'} size={17}/>{on?'Selected':'Compare'}</button>
  }
  const compareLink=<a className="text-btn" href="#compare">Compare ({items.length}/3) <Icon/></a>

  if(compare)return <section className="page">
    <PageTitle title="Compare Programs">Choose two or three interests to compare their focus and the offices to contact.</PageTitle>
    <div className="split"><a className="text-btn" href="#programs"><Icon name="left"/> {items.length?'Edit Selection':'Choose Programs'}</a>
      {items.length>0 && <button className="text-btn" onClick={()=>setSelected([])}>Clear Selection</button>}</div>
    {items.length===1 && <p className="hint">Choose one more entry to compare.</p>}
    <div className="comparisons">{items.map(p=><article key={p.id}>
      <div className="split"><Mark item={p}/><button className="icon-btn" aria-label={'Remove '+p.name} onClick={()=>toggle(p)}><Icon name="close"/></button></div>
      <h2><a href={programLink(p)}>{p.name}</a></h2>
      <dl>{[['Level',p.level],['Focus',p.focus],['Contact',p.office.title],['Location',p.office.location]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <NextSteps item={p}/>
    </article>)}</div>
  </section>

  if(program)return <section className="page detail">
    <div className="split"><span className="eyebrow">{program.level}</span>{compareLink}</div>
    <div className="details-grid">
      <div><Mark draw item={program}/><h1>{program.name}</h1>
        <p className="lede">{program.focus}</p>
        <p>{program.note} {program.college?'Contact the college office for degree specializations and curriculum details.':'Contact the department office for current curriculum details.'}</p>
        <NextSteps item={program}/></div>
      <aside><Office office={program.office}/>{selector(program)}</aside>
    </div>
    <div className="split"><a className="text-btn" href="#programs"><Icon name="left"/> Back to Results</a>
      <a className="text-btn" href="#ideals">Mission & Graduate Ideals <Icon/></a></div>
  </section>

  return <section className="page">
    <PageTitle title="Program Finder">Explore UM’s schools, colleges, and graduate degrees.</PageTitle>
    <div className="split finder">
      <Field label="Search all levels" placeholder="Search all levels, e.g. BSCS, law, MBA" value={q} setValue={setQ}/>
      <div className="split" style={{gap:18}}>
        <a className="text-btn" href="#colleges">All Colleges & Schools <Icon/></a>
        {compareLink}
      </div>
    </div>
    <div ref={filters} className="chips">
      {programs.map(g=><button key={g.level} className={'chip '+(!q.trim()&&g.level===level?'is-on':'')}
        aria-pressed={!q.trim()&&g.level===level} onClick={()=>{setLevel(g.level);setQ('')}}>{g.level} ({g.items.length})</button>)}
    </div>
    <p className="hint" role="status">{results.length} {results.length===1?'result':'results'}{q.trim()?' across all levels':''} · {items.length===3?'Comparison full. Deselect one to add another.':'Select up to three to compare.'}</p>
    {!results.length && <p>No match found. <button className="text-btn" onClick={()=>setQ('')}>Clear Search</button> or <a href="#directory">ask an office</a>.</p>}
    <div ref={list}>{results.map(p=><div className="course" key={p.id}>
      <a href={programLink(p)} onClick={()=>remember(p)}><Mark item={p}/>
        <span>{p.name}<small>{p.level} · {p.focus}</small></span><Icon/></a>
      {selector(p)}
    </div>)}</div>
    {previous.length>0 && <div className="recent"><div className="split"><h2>Recently Viewed</h2><button className="text-btn" onClick={()=>setPrevious([])}>Clear History</button></div>
      {previous.map(id=>catalog.find(p=>p.id===id)).filter(Boolean).map(p=><a key={p.id} className="result" href={programLink(p)}>{p.name}<Icon/></a>)}</div>}
  </section>
}
