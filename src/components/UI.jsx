import { useLayoutEffect, useRef } from 'react'

const paths = {
  right:'M4 12h16m-7-7 7 7-7 7', left:'M20 12H4m7-7-7 7 7 7',
  up:'M5 12l7-7 7 7m-7-7v15', out:'M5 19 19 5M6 5h13v13',
  down:'m6 9 6 6 6-6', search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
  close:'M5 5l14 14M5 19 19 5', menu:'M3 6h18M3 12h18M3 18h18',
  pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
  cap:'m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v8',
  list:'M8 5H4v17h16V5h-4M8 3h8v4H8zM8 12l1 1 2-2m2 1h3m-8 5 1 1 2-2m2 1h3',
  wallet:'M21 9V6H4a2 2 0 0 1 0-4h13v4M2 4v15q0 2 2 2h17v-5m1-6h-6a3 3 0 0 0 0 6h6zM16 13h.5',
  calendar:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M7 14h1m4 0h1m4 0h.1M7 17h1m4 0h1',
  hall:'m2 8 10-6 10 6H2Zm2 11h16M2 22h20M6 11v5m4-5v5m4-5v5m4-5v5',
  chat:'M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4v-4a2 2 0 0 1-1-2V5a2 2 0 0 1 2-2ZM7 9h10M7 13h6',
  check:'m4 12 5 5L20 6', plus:'M4 12h16M12 4v16',
  access:'M14 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM3 8l9 2 9-2m-9 2v5m-5 7 5-7 5 7',
}

export function Icon({ name = 'right', size = 20 }) {
  return <svg data-icon={name} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path pathLength={name==='check'?1:undefined} d={paths[name]} /></svg>
}

export function Modal({ title, close, children, origin, onKeyDown }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    el.showModal()
    const trigger = origin && document.querySelector(origin)
    if (trigger) {
      const from = trigger.getBoundingClientRect()
      const to = el.getBoundingClientRect()
      el.style.setProperty('--origin', (from.x+from.width/2-to.x)+'px '+(from.y+from.height/2-to.y)+'px')
    }
    el.querySelector('input[type=search]')?.focus()
    return () => el.close()
  }, [origin])
  return <dialog onKeyDown={onKeyDown} ref={ref} className="overlay" aria-label={title} onCancel={e=>{e.preventDefault();close()}}
    onClick={e => { if (e.target === ref.current || e.target.closest('a')) close() }}>
    <div className="dialog-body">
      <div className="split"><h2>{title}</h2><button className="icon-btn" aria-label="Close" onClick={close}><Icon name="close"/></button></div>
      {children}
    </div>
  </dialog>
}

export function PageTitle({ title, children }) {
  return <div className="page-title"><h1 className="display">{title}</h1>{children && <p className="lede">{children}</p>}</div>
}

export function Field({ label, value, setValue, placeholder, focus }) {
  return <label className="find-field">
    <Icon name="search" size={23}/><span className="sr-only">{label}</span>
    <input type="search" autoFocus={focus} value={value} onChange={e=>setValue(e.target.value)} placeholder={placeholder}/>
  </label>
}
