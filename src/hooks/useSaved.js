import { useEffect, useState } from 'react'

// Private browsing and full storage must not block access to a form.
export function useSaved(key, initial) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial } catch { return initial }
  })
  const [saved, setSaved] = useState(true)
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); setSaved(true) }
    catch { setSaved(false) }
  }, [key, value])
  return [value, setValue, saved]
}
