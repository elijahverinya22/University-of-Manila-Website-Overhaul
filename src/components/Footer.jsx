import { seal, contact, university } from '../data/content.js'
import { useInView } from '../hooks/useInView.js'
import { Icon } from './UI.jsx'

export default function Footer(){
  const [ref,visible] = useInView({threshold:0.05})
  return <footer ref={ref} className="footer" data-visible={visible}>
    <div className="foot-content">
      <div><a className="brand" href="#top"><img src={seal} width="44" height="44" alt=""/>University of Manila</a>
        <p>{university.closingLine}</p></div>
      <div><h2>Study at UM</h2><a href="#programs">Programs</a><a href="#colleges">Colleges & Schools</a><a href="#research">Research</a><a href="#admissions">Admissions</a><a href="#tuition">Tuition & Scholarships</a></div>
      <div><h2>Campus & Community</h2><a href="#students">Students</a><a href="#services">Student Services</a><a href="#community">Community Development</a><a href="#events">Academic Calendar</a><a href="#alumni">Alumni & UMAA</a></div>
      <div><h2>About & Connect</h2><a href="#ideals">About Us</a><a href="#linkages">Linkages</a><a href="#contact">Visit Campus</a><a href="#directory">Office Directory</a><a href={'mailto:'+contact.email}>{contact.email}</a></div>
    </div>
    <div className="footer-base"><span>© {new Date().getFullYear()} University of Manila — {university.motto}. All rights reserved.</span>
      <button className="text-btn" onClick={()=>{window.scrollTo(0,0);document.querySelector('.brand').focus({preventScroll:true})}}>Back to Top <Icon name="up" size={16}/></button></div>
  </footer>
}
