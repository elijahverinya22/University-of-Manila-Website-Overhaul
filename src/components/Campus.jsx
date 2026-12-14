import { useState, useRef } from 'react'
import { changeView, useMotion, useIndicator, useReorder } from '../hooks/useMotion.js'
import { campus } from '../data/content.js'
import { Icon, Modal, PageTitle } from './UI.jsx'
import PhotoLens from './PhotoLens.jsx'

export default function Campus() {
  const [group,setGroup] = useState('All')
  const [index,setIndex] = useState(null)
  const [lens,setLens] = useState(false)
  const mode = useMotion()
  const filters = useIndicator(group)
  const gallery = useReorder(group)
  const opener = useRef(null)
  const shots=campus.filter(s=>group==='All'||group===s.group)
  const photo=shots[index]
  const move=d=>setIndex((index+d+shots.length)%shots.length)
  function open(i,button) {
    opener.current = button
    button.focus({preventScroll:true})
    const frame = button.querySelector('.photo-frame')
    frame.style.viewTransitionName = 'campus-photo'
    changeView('gallery', () => {
      frame.style.viewTransitionName = ''
      setIndex(i)
    })
  }
  function close() {
    const tile = gallery.current.children[index]
    const rect = tile.getBoundingClientRect()
    const visible = rect.bottom > 84 && rect.top < innerHeight
    const frame = tile.querySelector('.photo-frame')
    const finished = changeView('gallery', () => {
      setIndex(null)
      setLens(false)
      if (visible && mode === 'full') frame.style.viewTransitionName = 'campus-photo'
    })
    Promise.resolve(finished).then(() => {
      frame.style.viewTransitionName = ''
      if (opener.current?.isConnected && !document.querySelector('dialog[open]')) {
        opener.current.focus({preventScroll:true})
      }
    })
  }
  return <section className="page">
    <PageTitle title="Sampaloc, up close">Explore the buildings and student life at UM.</PageTitle>
    <div className="split">
      <div ref={filters} className="chips">{['All',...new Set(campus.map(p=>p.group))].map(g=>
        <button key={g} aria-pressed={group===g} className={'chip '+(group===g?'is-on':'')} onClick={()=>setGroup(g)}>{g}</button>)}</div>
      <a href="#contact" className="text-btn">Visit campus <Icon/></a>
    </div>
    <div ref={gallery} className="scenes gallery">{shots.map((s,i)=><button key={s.src} onClick={e=>open(i,e.currentTarget)}>
      <div className="photo-frame"><img src={s.src} alt={s.alt} loading="lazy"/></div><span>{s.title}<Icon name="plus"/></span></button>)}</div>
    {photo && <Modal title={photo.title} close={close}
      onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>
        <div className="enlarged"><img key={photo.src} src={photo.src} alt={photo.alt}/>{lens && mode!=="still" && <PhotoLens src={photo.src} fit="contain"/>}</div>
        <div className="split"><button className="icon-btn" aria-label="Previous photo" onClick={()=>move(-1)}><Icon name="left"/></button>
          <span aria-live="polite">{index+1} / {shots.length}</span>
          <button className="text-btn lens-control" aria-pressed={lens} onClick={()=>setLens(!lens)}>{lens?'Disable':'Enable'} magnifier</button>
          <button className="icon-btn" aria-label="Next photo" onClick={()=>move(1)}><Icon/></button></div>
    </Modal>}
  </section>
}
