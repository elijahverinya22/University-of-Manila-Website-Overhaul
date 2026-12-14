import { useState } from 'react'
import { useReorder } from '../hooks/useMotion.js'
import { offices, matches, official, officeLink } from '../data/explore.js'
import { contact } from '../data/content.js'
import { Field, Icon, PageTitle } from './UI.jsx'

export function Office({office}) {
  return <article className="office">
    <h2>{office.title}</h2><p>{office.topic}</p>
    <div><Icon name="pin" size={18}/>{office.location}</div>
    <div className="numbers">{office.phone.split(' / ').map(n=>n.length===9?
      <a key={n} href={'tel:+632'+n.replaceAll('-','')}>(02) {n}</a>:<span key={n}>{n}</span>)}</div>
  </article>
}

export function Directory({detail}){
  const [q,setQ]=useState('')
  const list=useReorder(q+'|'+detail)
  const office=/^\d+$/.test(detail)?offices[detail]:undefined
  const rows=office?[office]:offices.filter(o=>matches(q,o.title,o.location,o.topic))
  return <section className="page">
    <PageTitle title="Office directory">Find the people who handle your request.</PageTitle>
    {office?<a className="text-btn" href="#directory" onClick={()=>setQ('')}><Icon name="left"/> All offices</a>:
      <Field label="Search offices" value={q} setValue={setQ} placeholder="Registrar, tuition, library…"/>}
    <p className="hint" role="status">{rows.length} {rows.length===1?'office':'offices'} · <a href={official.directory}>University directory ↗</a></p>
    {!rows.length && <button className="text-btn" onClick={()=>setQ('')}>Clear search</button>}
    <div ref={list} className="office-grid">{rows.map(o=><Office key={o.title} office={o}/>)}</div>
    <p className="hint">For seven-digit local numbers, call <a href="tel:+63287355085">(02) 8735-5085</a> and ask to be connected to the office.</p>
    <a href="#contact" className="btn btn-solid">Campus directions <Icon/></a>
  </section>
}

export function Services(){
  return <section className="page">
    <PageTitle title="Student services">Start with the office that handles your request.</PageTitle>
    <div className="service-grid">{[0,1,2,13,14,15,16,17].map(i=><a className="result" key={i} href={officeLink(offices[i])}><span>{offices[i].title}<small>{offices[i].topic}</small></span><Icon/></a>)}</div>
    <div className="actions"><a className="btn btn-solid" href="#directory">Office directory <Icon/></a>
      <a href={official.students} className="text-btn">Student portal <Icon name="out"/></a></div>
  </section>
}

export function Visit(){
  const url='https://www.google.com/maps?q='+encodeURIComponent(contact.mapQuery)
  const [map,setMap]=useState(false)
  return <section className="page visit">
    <div><PageTitle title="Visit campus">{contact.address}</PageTitle>
      <h2>General office hours</h2><p>Monday–Saturday, 8:00 AM–7:00 PM<br/>Office hours may vary by department.</p>
      <address><a href="tel:+63287355085">(02) 8735-5085</a>
        {contact.mobiles.map(n=><a key={n} href={'tel:'+n.replaceAll(' ','')}>{n}</a>)}
        <a href={'mailto:'+contact.email}>{contact.email}</a><a href={contact.facebook}>UM on Facebook ↗</a></address>
      <div className="actions"><a className="btn btn-solid" href={url}>Get directions <Icon name="out"/></a>
        <a href="#directory" className="text-btn">Office directory <Icon/></a></div>
    </div>
    <div className="visit-map">{map?<iframe title="University of Manila location" src={url+'&output=embed'}/>:
      <><img src={import.meta.env.BASE_URL+'photos/facade.webp'} alt="University of Manila entrance"/>
      <button className="btn" onClick={()=>setMap(true)}><Icon name="pin"/> Show Google map</button></>}</div>
  </section>
}
