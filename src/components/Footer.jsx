import { seal, contact, university } from '../data/content.js'
import { official } from '../data/explore.js'
import { Icon } from './UI.jsx'

export default function Footer(){
  return <footer className="footer">
    <div className="foot-content">
      <div><a className="brand" href="#top"><img src={seal} width="44" height="44" alt=""/>University of Manila</a>
        <p>{university.closingLine}</p></div>
      <div><h2>Study at UM</h2><a href="#programs">Programs</a><a href="#admissions">Admissions</a><a href="#tuition">Tuition & scholarships</a></div>
      <div><h2>Resources</h2><a href="#services">Student services</a><a href="#events">Academic calendar</a><a href={official.alumni}>Alumni ↗</a></div>
      <div><h2>Get in touch</h2><a href="#contact">Visit campus</a><a href="#directory">Office directory</a><a href={'mailto:'+contact.email}>{contact.email}</a></div>
    </div>
    <div className="footer-base"><span>HCI student redesign, independent of the official university website. Photos and content © <a href="https://www.um.edu.ph/">University of Manila</a>.</span>
      <button className="text-btn" onClick={()=>{window.scrollTo(0,0);document.querySelector('.brand').focus({preventScroll:true})}}>Back to top <Icon name="up" size={16}/></button></div>
  </footer>
}
