import { seal, contact, university } from '../data/content.js'
import { official } from '../data/explore.js'
import { useInView } from '../hooks/useInView.js'
import { Icon } from './UI.jsx'

export default function Footer(){
  const [ref,visible] = useInView({threshold:0.05})
  return <footer ref={ref} className="footer" data-visible={visible}>
    <div className="foot-content">
      <div><a className="brand" href="#top"><img src={seal} width="44" height="44" alt=""/>University of Manila</a>
        <p>{university.closingLine}</p></div>
      <div><h2>Study at UM</h2><a href="#programs">Programs</a><a href="#admissions">Admissions</a><a href="#tuition">Tuition & scholarships</a></div>
      <div><h2>Resources</h2><a href="#services">Student services</a><a href="#events">Academic calendar</a><a href={official.alumni}>Alumni ↗</a></div>
      <div><h2>Get in touch</h2><a href="#contact">Visit campus</a><a href="#directory">Office directory</a><a href={'mailto:'+contact.email}>{contact.email}</a></div>
    </div>
    <div className="footer-base"><span>© {new Date().getFullYear()} University of Manila — {university.motto}. All rights reserved.</span>
      <button className="text-btn" onClick={()=>{window.scrollTo(0,0);document.querySelector('.brand').focus({preventScroll:true})}}>Back to top <Icon name="up" size={16}/></button></div>
  </footer>
}
