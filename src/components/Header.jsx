import { useIndicator, useReorder } from '../hooks/useMotion.js'
import Assistant from './Assistant.jsx'
import { useEffect, useRef, useState } from 'react'
import { seal } from '../data/content.js'
import { official, pages, searchSite } from '../data/explore.js'
import { Field, Icon, Modal } from './UI.jsx'

const groups = [
  ['Academics',['programs','compare']],
  ['Admissions',['admissions','tuition']],
  ['Campus life',['campus','events','services']],
  ['About UM',['story','ideals','directory','contact']],
]

function Search({close}) {
  const [query,setQuery] = useState('')
  const results = useReorder(query)
  const rows = searchSite(query)
  return <Modal origin=".search-trigger" title="Search UM" close={close}>
    <form onSubmit={e=>{e.preventDefault(); if(rows.length){location.hash=rows[0][2];close()}}}>
      <Field focus label="Search the university" placeholder="Programs, offices, tuition…" value={query} setValue={setQuery}/>
    </form>
    <p className="eyebrow" role="status">{query.trim()?rows.length+' results':'Quick links'}</p>
    {!rows.length && <p>Try a shorter search or <a href="#directory">browse the directory</a>.</p>}
    <div ref={results}>{rows.map(([s,type,link])=><a key={link} href={link} className="result"><span>{s}<small>{type}</small></span><Icon/></a>)}</div>
  </Modal>
}

export default function Header({page,settings,setSettings}) {
  const [menu,setMenu] = useState(false)
  const [drop,setDrop] = useState('')
  const [modal,setModal] = useState('')
  const nav = useIndicator(drop || page, drop ? '.nav-group:has([aria-expanded=true])' : '.nav-group:has(.active)')
  const bar = useRef(null)
  const toggle = useRef(null)
  const closeTimer = useRef(null)
  useEffect(()=>{
    const header = bar.current
    let compact
    const adjust = () => {
      const next = window.scrollY > 90
      if (next !== compact) {
        header.classList.toggle('compact',next)
        compact = next
      }
    }
    adjust()
    window.addEventListener('scroll',adjust,{passive:true})
    return () => window.removeEventListener('scroll',adjust)
  },[])
  useEffect(()=>{if(menu)bar.current?.querySelector('.nav-group button')?.focus()},[menu])
  useEffect(()=>()=>clearTimeout(closeTimer.current),[])
  function closeMenus(){ clearTimeout(closeTimer.current); setMenu(false); setDrop('') }
  function openOnHover(e, name){
    if(menu || e.pointerType!=='mouse') return
    clearTimeout(closeTimer.current)
    setDrop(name)
  }
  function closeOnLeave(e){
    if(menu || e.pointerType!=='mouse') return
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(()=>setDrop(''), 140)
  }
  useEffect(()=>{
    function keyboard(e){
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!document.querySelector('dialog[open]')){
        e.preventDefault()
        closeMenus()
        setModal('search')
      }
      if(e.key==='Escape'){
        if(menu) toggle.current?.focus()
        else if(drop) bar.current?.querySelector('.nav-group [aria-expanded="true"]')?.focus()
        closeMenus()
      }
    }
    const away = e=>{if(!bar.current?.contains(e.target))closeMenus()}
    window.addEventListener('keydown',keyboard)
    document.addEventListener('pointerdown',away)
    document.addEventListener('focusin',away)
    return ()=>{window.removeEventListener('keydown',keyboard); document.removeEventListener('pointerdown',away);document.removeEventListener('focusin',away)}
  },[drop,menu])
  const utilities = <>
    <a href={official.students}>Current students <Icon name="out" size={13}/></a>
    <a href={official.alumni}>Alumni <Icon name="out" size={13}/></a>
    <a href="#directory">Office directory</a>
    <button onClick={()=>{closeMenus();setModal('access')}}><Icon name="access" size={16}/> Accessibility</button>
  </>
  return <>
    <div className="utility"><a href="#contact"><Icon name="pin" size={15}/> Sampaloc, Manila</a><div>{utilities}</div></div>
    <header ref={bar} className="mast" onClick={e=>{if(e.target.closest('a, .assistant'))closeMenus()}}>
      <a className="brand" href="#top"><img width="52" height="52" src={seal} alt=""/>University of Manila</a>
      <nav ref={nav} id="navigation" className={menu?'expanded':''} aria-label="University">
        {groups.map(([name,items])=><div key={name} className="nav-group"
          onPointerEnter={e=>openOnHover(e,name)} onPointerLeave={closeOnLeave}>
          <button aria-expanded={drop===name} className={items.includes(page)?'active':''}
            onClick={()=>setDrop(drop===name?'':name)}>{name}<Icon name="down" size={15}/></button>
          {drop===name && <div className="submenu">{items.map(id=><a key={id} href={'#'+id} aria-current={page===id?'page':undefined}>{pages[id]} <Icon size={16}/></a>)}</div>}
        </div>)}
        <div className="mobile-utilities">{utilities}<a className="btn btn-solid" href="#admissions">Plan my enrollment</a></div>
      </nav>
      <Assistant page={page}/>
      <button className="plain-icon search-trigger" aria-label="Search UM" title="Search UM (Ctrl + K)" onClick={()=>{closeMenus();setModal('search')}}><Icon name="search" size={23}/></button>
      <a className="btn btn-solid mast-action" href="#admissions">Plan enrollment <Icon name="out" size={17}/></a>
      <button ref={toggle} className="plain-icon mobile-toggle" aria-controls="navigation" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} onClick={()=>{setMenu(!menu);setDrop('')}}><svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
          <path d="M3 6H21"/><path d="M3 12H21"/><path d="M3 18H21"/>
        </svg></button>
    </header>
    {modal==='search' && <Search close={()=>setModal('')}/>}
    {modal==='access' && <Modal title="Reading preferences" close={()=>setModal('')}>
      <p>Adjust the site on this device.</p>
      {Object.entries({contrast:'Higher contrast',large:'Larger text',still:'Reduce motion'}).map(([key,label])=>
        <label className="result" key={key}>{label}<input type="checkbox" checked={!!settings[key]} onChange={()=>setSettings({...settings,[key]:!settings[key]})}/></label>)}
      <button className="text-btn" onClick={()=>setSettings({})}>Restore defaults</button>
    </Modal>}
  </>
}
