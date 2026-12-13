import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Timeline from './components/Timeline.jsx'
import Ideals from './components/Ideals.jsx'
import Campus from './components/Campus.jsx'
import Programs from './components/Programs.jsx'
import AdmissionsHelper from './components/AdmissionsHelper.jsx'
import EventsCalendar from './components/EventsCalendar.jsx'
import DevDataToggle from './components/DevDataToggle.jsx'
import Footer from './components/Footer.jsx'
import Assistant from './components/Assistant.jsx'
import ScrollThumb from './components/ScrollThumb.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <ScrollThumb />
      <main id="main">
        <Hero />
        <Timeline />
        <Ideals />
        <Campus />
        <Programs />
        <AdmissionsHelper />
        <EventsCalendar />
      </main>
      <Footer />
      <Assistant />
      <DevDataToggle />
    </>
  )
}
