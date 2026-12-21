import { useEffect, useRef, useState } from 'react'
import { useMotion } from '../hooks/useMotion.js'
import { Icon } from './UI.jsx'
import { reply, suggestions } from '../data/assistant.js'

const GREETING = {
  from: 'bot',
  text: 'Magandang araw! I’m the UM campus assistant. What would you like to know?',
}

export default function Assistant({page}) {
  const mode = useMotion()
  const launcher=useRef(null)
  const prompts = {admissions:['Requirements','Transferee','How do I apply?'],tuition:['Scholarships','Magkano ang tuition?','Contact'],colleges:['Graduate programs','Requirements','Tuition'],campus:['Where are you?','Contact'],events:['Next event','Contact']}
  useEffect(()=>{setOpen(false)},[page])
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [messages, setMessages] = useState([GREETING])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const pending = useRef(0)
  const logRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: mode === 'full' ? 'smooth' : 'instant' })
  }, [messages, mode, typing])

  useEffect(() => () => clearTimeout(pending.current), [])

  useEffect(() => {
    if (open && mounted) inputRef.current?.focus()
  }, [open,mounted])

  useEffect(() => {
    if (open) { setMounted(true); return }
    if (mode !== "full") { setMounted(false); return }
    const gone = setTimeout(() => setMounted(false), 400)
    return () => clearTimeout(gone)
  }, [open, mode])

  useEffect(() => {
    const onKey = e => { if(open && e.key==='Escape'&&!document.querySelector('dialog[open]')){setOpen(false);launcher.current?.focus()} }
    if(!open)return
    const away=e=>{if(!launcher.current?.parentElement.contains(e.target))setOpen(false)}
    document.addEventListener('pointerdown',away)
    document.addEventListener('focusin',away)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown',away)
      document.removeEventListener('focusin',away)
    }
  }, [open])

  const send = (text) => {
    const t = text.trim()
    if (!t) return
    setMessages((m) => [...m, { from: 'me', text: t }])
    setInput('')
    setTyping(true)
    clearTimeout(pending.current)
    pending.current = setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', ...reply(t) }])
      setTyping(false)
    }, mode === 'still' ? 250 : 650)
  }

  const [compact, setCompact] = useState(false)
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < 12) return
      setCompact(y > last && y > 240)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`assistant${open ? ' is-open' : ''}${compact && !open ? ' is-compact' : ''}`}>
      <button ref={launcher} className="fab" title={open?'Close campus assistant':'Ask UM'}
        onClick={()=>setOpen(o=>!o)} aria-expanded={open}
        aria-label={open?'Close campus assistant':'Ask UM campus assistant'}>
        <Icon name={open?'close':'chat'} size={20}/>
        <span>{open?'Close':'Ask UM'}</span>
      </button>
      {mounted && (
        <div className={`chat${open ? '' : ' is-closing'}`} role="dialog" aria-label="UM campus assistant" inert={!open}>
          <div className="chat-head">
            <div>
              <strong>Campus Assistant</strong>
              <span className="small">UM information guide</span>
            </div>
            <button className="text-btn" onClick={()=>{clearTimeout(pending.current);setTyping(false);setMessages([GREETING])}}>Clear</button>
          </div>

          <div className="chat-log" ref={logRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`bubble ${m.from}`}>
                <p>{m.text}</p>
                {m.link && (
                  <a href={m.link} className="bubble-link" onClick={() => setOpen(false)}>Open page</a>
                )}
              </div>
            ))}
            {typing && <div className="bubble bot is-typing" aria-label="Assistant is typing">
              <p aria-hidden="true"><i/><i/><i/></p>
            </div>}
          </div>

          <div className="chat-suggest">
            {(prompts[page]||suggestions).map((s) => (
              <button key={s} className="chip small-chip" onClick={() => send(s)}>{s}</button>
            ))}
          </div>

          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
          >
            <label htmlFor="chat-text" className="sr-only">Your question</label>
            <input
              id="chat-text"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about enrollment, fees…"
              autoComplete="off"
            />
            <button type="submit" className="btn btn-solid" disabled={!input.trim()}>Send</button>
          </form>
        </div>
      )}

    </div>
  )
}
