import { useEffect, useRef, useState } from 'react'
import { reply, suggestions } from '../data/assistant.js'

const GREETING = {
  from: 'bot',
  text: 'Magandang araw! I’m the UM campus assistant. What would you like to know?',
}

export default function Assistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([GREETING])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const logRef = useRef(null)
  const inputRef = useRef(null)
  const timer = useRef(null)

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  // The chat stays mounted for the length of its closing animation, then goes.
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    if (open) { setMounted(true); return }
    const gone = setTimeout(() => setMounted(false), 400)
    return () => clearTimeout(gone)
  }, [open])

  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const send = (text) => {
    const t = text.trim()
    if (!t || typing) return
    setMessages((m) => [...m, { from: 'me', text: t }])
    setInput('')
    setTyping(true)
    // A short "typing" pause makes the bot feel conversational.
    timer.current = setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', ...reply(t) }])
      setTyping(false)
    }, 550)
  }

  return (
    <div className={`assistant${open ? ' is-open' : ''}`}>
      {mounted && (
        <div className={`chat${open ? '' : ' is-closing'}`} role="dialog" aria-label="UM campus assistant" inert={!open}>
          <div className="chat-head">
            <div>
              <strong>Campus Assistant</strong>
              <span className="small"><i className="online" /> Answers from official UM info</span>
            </div>
          </div>

          <div className="chat-log" ref={logRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`bubble ${m.from}`}>
                <p>{m.text}</p>
                {m.link && (
                  <a href={m.link} className="bubble-link" onClick={() => setOpen(false)}>Show me →</a>
                )}
              </div>
            ))}
            {typing && <div className="bubble bot typing" aria-label="Assistant is typing"><span /><span /><span /></div>}
          </div>

          <div className="chat-suggest">
            {suggestions.map((s) => (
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

      <button
        className={`fab${open ? ' is-open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? 'Close campus assistant' : 'Open campus assistant'}
      >
        {/* Both faces are always present; CSS grows one and collapses the other, so the pill and the circle morph into each other. */}
        <span className="fab-slot fab-slot-label"><span className="fab-slot-in"><span className="fab-dot" />Ask UM</span></span>
        <span className="fab-slot fab-slot-x"><span className="fab-slot-in"><span className="fab-x" aria-hidden="true">✕</span></span></span>
      </button>
    </div>
  )
}
