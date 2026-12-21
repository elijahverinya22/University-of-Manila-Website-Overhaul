import { useLayoutEffect, useState, useEffect } from 'react'
import { Motion, useMotionMode, changeView } from './hooks/useMotion.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Timeline from './components/Timeline.jsx'
import Ideals from './components/Ideals.jsx'
import Campus from './components/Campus.jsx'
import Colleges from './components/Colleges.jsx'
import AdmissionsHelper from './components/AdmissionsHelper.jsx'
import EventsCalendar from './components/EventsCalendar.jsx'
import DevDataToggle from './components/DevDataToggle.jsx'
import Footer from './components/Footer.jsx'
import Assistant from './components/Assistant.jsx'
import ScrollThumb from './components/ScrollThumb.jsx'
import { Directory, Services, CurrentStudents, Alumni, Visit } from './components/Resources.jsx'
import { Research, CommunityDevelopment, Linkages } from './components/Institutional.jsx'
import { pages } from './data/explore.js'
import { collegeById } from './data/colleges.js'
import { useSaved } from './hooks/useSaved.js'

export default function App() {
  const [hash,setHash] = useState(location.hash)
  const [settings,setSettings] = useSaved('um-reading',{})
  const motion = useMotionMode(settings.still)
  const [raw,detail] = hash.slice(1).split('/')
  const page = Object.hasOwn(pages,raw) ? raw : (raw==='programs' || raw==='compare' ? 'colleges' : 'top')
  const college = page==='colleges' && collegeById(detail)
  useEffect(()=>{
    const change = ()=>changeView('page', () => setHash(location.hash))
    window.addEventListener('hashchange',change)
    return ()=>window.removeEventListener('hashchange',change)
  },[])
  useLayoutEffect(()=>{
    document.title=(college?.name||pages[page])+' | University of Manila'
    document.getElementById('main').focus({preventScroll:true})
    window.scrollTo({top:0,behavior:'instant'})
  },[hash])
  useLayoutEffect(()=>{
    for(const k of ['contrast','large'])document.documentElement.classList.toggle(k,!!settings[k])
  },[settings])
  const content = {
    top:<Hero/>, story:<Timeline/>, ideals:<Ideals/>, research:<Research/>, community:<CommunityDevelopment/>, linkages:<Linkages/>, campus:<Campus/>, events:<EventsCalendar/>,
    colleges:<Colleges college={college}/>,
    admissions:<AdmissionsHelper initial={detail}/>, tuition:<AdmissionsHelper tuitionOnly/>,
    directory:<Directory detail={detail}/>, services:<Services/>, students:<CurrentStudents/>, alumni:<Alumni/>, contact:<Visit/>,
  }
  return <Motion.Provider value={motion}>
    <a className="skip-link" href="#main" onClick={e=>{e.preventDefault();document.getElementById('main').focus()}}>Skip to Content</a>
    <Header page={page} settings={settings} setSettings={setSettings}/>
    <main id="main" tabIndex={-1}>
      {page!=='top' && !college && <nav className="crumb" aria-label="Breadcrumb"><a href="#top">Home</a><span>/</span><span className="crumb-current" aria-current="page">{pages[page]}</span></nav>}
      {content[page]}
    </main>
    <Footer/>
    <Assistant page={page}/>
    <ScrollThumb/>
    {new URLSearchParams(location.search).has('data') && <DevDataToggle/>}
  </Motion.Provider>
}
