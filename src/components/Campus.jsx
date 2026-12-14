import { useState } from 'react'
import { campus } from '../data/content.js'
import { Icon, Modal, PageTitle } from './UI.jsx'
import PhotoLens from './PhotoLens.jsx'

export default function Campus() {
  const [group,setGroup] = useState('All')
  const [index,setIndex] = useState(null)
  const [lens,setLens] = useState(false)
  const shots=campus.filter(s=>group==='All'||group===s.group)
  const photo=shots[index]
  const move=d=>setIndex((index+d+shots.length)%shots.length)
  return <section className="page">
    <PageTitle title="Sampaloc, up close">Explore the buildings and student life at UM.</PageTitle>
    <div className="split">
      <div className="chips">{['All',...new Set(campus.map(p=>p.group))].map(g=>
        <button key={g} aria-pressed={group===g} className={'chip '+(group===g?'is-on':'')} onClick={()=>setGroup(g)}>{g}</button>)}</div>
      <a href="#contact" className="text-btn">Visit campus <Icon/></a>
    </div>
    <div className="scenes gallery">{shots.map((s,i)=><button key={s.src} onClick={()=>setIndex(i)}>
      <img src={s.src} alt={s.alt} loading="lazy"/><span>{s.title}<Icon name="plus"/></span></button>)}</div>
    <p className="hint">Photos courtesy of the University of Manila.</p>
    {photo && <Modal title={photo.title} close={()=>{setIndex(null);setLens(false)}}
      onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>
        <div className="enlarged"><img src={photo.src} alt={photo.alt}/>{lens && <PhotoLens src={photo.src} fit="contain"/>}</div>
        <div className="split"><button className="icon-btn" aria-label="Previous photo" onClick={()=>move(-1)}><Icon name="left"/></button>
          <span aria-live="polite">{index+1} / {shots.length}</span>
          <button className="text-btn lens-control" aria-pressed={lens} onClick={()=>setLens(!lens)}>{lens?'Disable':'Enable'} magnifier</button>
          <button className="icon-btn" aria-label="Next photo" onClick={()=>move(1)}><Icon/></button></div>
    </Modal>}
  </section>
}
