import { useState, useRef } from 'react'
import { changeView, useMotion } from '../hooks/useMotion.js'
import { campus } from '../data/content.js'
import { Icon, Lightbox, PageTitle } from './UI.jsx'

export default function Campus() {
  const [index,setIndex] = useState(null)
  const mode = useMotion()
  const gallery = useRef(null)
  const opener = useRef(null)
  const photo = campus[index]

  function open(i, button) {
    opener.current = button
    button.focus({preventScroll:true})
    const frame = button.querySelector('.photo-frame')
    if (frame) frame.style.viewTransitionName = 'campus-photo'
    changeView('gallery', () => {
      if (frame) frame.style.viewTransitionName = ''
      setIndex(i)
    })
  }

  function close() {
    const tile = gallery.current?.children[index]
    const frame = tile?.querySelector('.photo-frame')
    const visible = tile && tile.getBoundingClientRect().bottom > 84 && tile.getBoundingClientRect().top < innerHeight
    const finished = changeView('gallery', () => {
      setIndex(null)
      if (visible && mode === 'full' && frame) frame.style.viewTransitionName = 'campus-photo'
    })
    Promise.resolve(finished).then(() => {
      if (frame) frame.style.viewTransitionName = ''
      if (opener.current?.isConnected && !document.querySelector('dialog[open]')) {
        opener.current.focus({preventScroll:true})
      }
    })
  }

  return <section className="page">
    <PageTitle title="Sampaloc, Up Close">Explore the buildings and student life at UM.</PageTitle>
    <div ref={gallery} className="scenes gallery">{campus.map((s,i)=><button key={s.src} onClick={e=>open(i,e.currentTarget)}>
      <div className="photo-frame">
        <img src={s.src} alt={s.alt} loading="lazy"/>
        <span className="photo-cue" aria-hidden="true"><Icon name="expand" size={16}/></span>
      </div>
      <span>{s.title}<Icon name="plus"/></span>
    </button>)}</div>
    {photo && <Lightbox photos={campus} index={index} onChange={setIndex} onClose={close} />}
  </section>
}
