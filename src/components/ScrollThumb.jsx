import { useEffect, useRef } from 'react'
import { useMotion } from '../hooks/useMotion.js'

// UM Wildfire Scrollbar:
// - Default (over light surfaces): molten UM Emerald Green thumb + emerald/orange-gold fire.
// - Over green/dark sections: exact edge-split Solar Gold slice inside the thumb; once >=35%
//   overlaps (exiting at <=25% hysteresis), triggers an ignition shockwave + spark burst and
//   shifts the entire fire plume and thumb aura to blazing Solar Gold / white-hot inferno.
// - Runs entirely off React state inside a single rAF loop writing to DOM refs & a compact canvas.

const MIN_THUMB = 52
const MAX_FLAMES = 95
const MAX_SPARKS = 75
const MAX_RINGS = 4
const ENTER_GREEN_RATIO = 0.35
const EXIT_GREEN_RATIO = 0.25

const clamp = (v, min, max) => (v < min ? min : v > max ? max : v)
const lerp = (a, b, t) => a + (b - a) * t
const rand = (min, max) => min + Math.random() * (max - min)

const ZONE_SELECTOR = [
  'main section',
  'main .inst-band',
  'main .about-band',
  'main header',
  'main aside',
  'main .cp-hero',
  'main .milestone.is-cta',
  'footer',
].join(', ')

function parseRgbStops(str) {
  if (!str || str === 'none') return []
  const matches = str.match(/rgba?\([^)]+\)/g)
  if (!matches) return []
  return matches
    .map((m) => {
      const nums = m.match(/[\d.]+/g)
      if (!nums || nums.length < 3) return null
      return {
        r: +nums[0],
        g: +nums[1],
        b: +nums[2],
        a: nums[3] !== undefined ? +nums[3] : 1,
      }
    })
    .filter(Boolean)
}

function rgbIsGreenOrDark({ r, g, b, a }) {
  if (a < 0.45) return false
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  const saturatedGreen = g > r + 18 && g > b + 10 && lum < 0.62
  return lum < 0.48 || saturatedGreen
}

function isGreenOrDarkSurface(el) {
  const cs = getComputedStyle(el)
  const bg = cs.backgroundColor.match(/[\d.]+/g)
  if (bg && bg.length >= 3) {
    const color = {
      r: +bg[0],
      g: +bg[1],
      b: +bg[2],
      a: bg[3] !== undefined ? +bg[3] : 1,
    }
    if (color.a >= 0.45) return rgbIsGreenOrDark(color)
  }
  const stops = parseRgbStops(cs.backgroundImage)
  if (!stops.length) return false
  let matches = 0
  for (const s of stops) {
    if (rgbIsGreenOrDark(s)) matches++
  }
  return matches / stops.length >= 0.5
}

export default function ScrollThumb({ routeKey }) {
  const motion = useMotion()
  const canvasRef = useRef(null)
  const railRef = useRef(null)
  const thumbRef = useRef(null)
  const bodyRef = useRef(null)
  const zonesRef = useRef([])
  const rescanRef = useRef(() => {})

  useEffect(() => {
    const canvas = canvasRef.current
    const rail = railRef.current
    const thumb = thumbRef.current
    const body = bodyRef.current
    if (!canvas || !rail || !thumb || !body) return

    const ctx = canvas.getContext('2d')
    const reduced =
      motion === 'still' ||
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)

    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let cw = 120
    let ch = window.innerHeight
    let raf = 0
    let disposed = false
    let hiddenPage = document.hidden

    // Physics & state
    let lastTime = performance.now()
    let lastScrollY = window.scrollY
    let smoothVel = 0
    let prevScrollVel = 0
    let scaleX = 1
    let scaleY = 1
    let velSX = 0
    let velSY = 0
    let overGreen = false
    let colorMix = 0 // 0 = UM Emerald Green, 1 = Solar Gold Inferno
    let isHovered = false
    let isDragging = false
    let dragStart = null
    let lastScrollStamp = 0
    let lastSlamStamp = 0
    let flameAcc = 0
    let emberAcc = 0
    let headerTop = 0
    let trackH = window.innerHeight
    let scrollable = 0
    let thumbH = MIN_THUMB
    let thumbY = 0
    let isScrolling = false

    // Pooled particle arrays
    const flames = []
    const sparks = []
    const rings = []

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect()
      cw = Math.max(16, Math.round(rect.width || (window.innerWidth <= 640 ? 56 : 120)))
      ch = Math.max(100, window.innerHeight)
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(cw * dpr)
      canvas.height = Math.round(ch * dpr)
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const getMetrics = () => {
      const header = document.querySelector('.mast')
      const top = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0
      const tH = Math.max(1, window.innerHeight - top)
      const doc = document.documentElement
      const scr = Math.max(0, doc.scrollHeight - window.innerHeight)
      const h =
        scr <= 0
          ? tH
          : Math.max(MIN_THUMB, Math.min(tH, (tH * window.innerHeight) / Math.max(1, doc.scrollHeight)))
      return { top, trackH: tH, scrollable: scr, thumbH: h }
    }

    const clearZones = () => {
      for (const z of zonesRef.current) z.band.remove()
      zonesRef.current = []
    }

    const scanGreenZones = () => {
      clearZones()
      const vw = window.innerWidth
      const candidates = [...document.querySelectorAll(ZONE_SELECTOR)]
      const next = []
      const seen = new Set()
      for (const el of candidates) {
        if (seen.has(el)) continue
        seen.add(el)
        const r = el.getBoundingClientRect()
        // Only right-edge surfaces tall enough to meaningfully wrap behind the scrollbar.
        if (r.height < 24 || r.right < vw - 36) continue
        if (!isGreenOrDarkSurface(el)) continue
        const band = document.createElement('div')
        band.className = 'um-scroll-band'
        body.appendChild(band)
        next.push({ el, band })
      }
      zonesRef.current = next
    }
    rescanRef.current = scanGreenZones

    const thumbCenterX = () => {
      const mobile = window.innerWidth <= 640
      return cw - (mobile ? 5 : 10)
    }

    const spawnFlame = (x, y, vx, vy, radius, life, goldBias) => {
      if (flames.length >= MAX_FLAMES) flames.shift()
      flames.push({
        x,
        y,
        vx,
        vy,
        r: radius,
        age: 0,
        life,
        gold: goldBias,
        seed: Math.random() * Math.PI * 2,
      })
    }

    const spawnSpark = (x, y, vx, vy, len, life, goldBias) => {
      if (sparks.length >= MAX_SPARKS) sparks.shift()
      sparks.push({ x, y, vx, vy, len, age: 0, life, gold: goldBias })
    }

    const spawnRing = (x, y, maxR, goldBias) => {
      if (rings.length >= MAX_RINGS) rings.shift()
      rings.push({ x, y, r: 6, maxR, age: 0, life: 0.48, gold: goldBias })
    }

    const burst = (centerY, count, power, goldBias, withRing = true) => {
      const cx = thumbCenterX()
      if (withRing) spawnRing(cx, centerY, 44 + power * 28, goldBias)
      for (let i = 0; i < count; i++) {
        const ang = rand(-Math.PI, Math.PI)
        const spd = rand(80, 260) * power
        spawnSpark(
          cx + rand(-4, 4),
          centerY + rand(-thumbH * 0.25, thumbH * 0.25),
          -Math.abs(Math.cos(ang)) * spd * 0.9 - 15,
          Math.sin(ang) * spd * 1.15,
          rand(7, 17),
          rand(0.28, 0.62),
          goldBias,
        )
      }
      const puffCount = Math.max(4, Math.round(count * 0.45))
      for (let i = 0; i < puffCount; i++) {
        spawnFlame(
          cx + rand(-6, 4),
          centerY + rand(-thumbH * 0.3, thumbH * 0.3),
          rand(-95, -18) * power,
          rand(-140, 140) * power,
          rand(10, 20),
          rand(0.28, 0.55),
          goldBias,
        )
      }
    }

    const paintBands = (thumbScreenTop, tH) => {
      let overlapPx = 0
      const thumbScreenBottom = thumbScreenTop + tH
      // Track merged vertical intervals so nested green bands aren't double-counted.
      const intervals = []
      for (const { el, band } of zonesRef.current) {
        if (!el.isConnected) {
          band.style.display = 'none'
          continue
        }
        const r = el.getBoundingClientRect()
        const a = Math.max(r.top, thumbScreenTop)
        const b = Math.min(r.bottom, thumbScreenBottom)
        if (b > a + 0.5) {
          band.style.display = 'block'
          band.style.top = `${a - thumbScreenTop}px`
          band.style.height = `${b - a}px`
          intervals.push([a, b])
        } else {
          band.style.display = 'none'
        }
      }
      if (intervals.length) {
        intervals.sort((p, q) => p[0] - q[0])
        let [curA, curB] = intervals[0]
        for (let i = 1; i < intervals.length; i++) {
          const [na, nb] = intervals[i]
          if (na <= curB) curB = Math.max(curB, nb)
          else {
            overlapPx += curB - curA
            curA = na
            curB = nb
          }
        }
        overlapPx += curB - curA
      }
      return tH > 0 ? overlapPx / tH : 0
    }

    const updateDOM = (now) => {
      const m = getMetrics()
      headerTop = m.top
      trackH = m.trackH
      scrollable = m.scrollable
      thumbH = m.thumbH

      const hide = scrollable <= 1
      rail.hidden = hide
      if (hide) {
        canvas.style.display = 'none'
        return { ratio: 0, speed: 0, rawVel: 0, centerScreenY: 0 }
      }
      canvas.style.display = reduced ? 'none' : 'block'
      rail.style.top = `${headerTop}px`
      thumb.style.height = `${thumbH}px`

      const t = clamp(window.scrollY / scrollable, 0, 1)
      thumbY = t * Math.max(0, trackH - thumbH)
      const thumbScreenTop = headerTop + thumbY
      const ratio = paintBands(thumbScreenTop, thumbH)

      const nextOverGreen = overGreen
        ? ratio > EXIT_GREEN_RATIO
        : ratio >= ENTER_GREEN_RATIO

      if (nextOverGreen !== overGreen) {
        overGreen = nextOverGreen
        const cy = thumbScreenTop + thumbH * 0.5
        rail.dataset.overGreen = String(overGreen)
        thumb.dataset.overGreen = String(overGreen)
        if (!reduced) {
          // Spring pop-pulse + ignition burst when crossing between light and green sections.
          velSX += overGreen ? 5.2 : 3.2
          velSY -= overGreen ? 2.4 : 1.6
          burst(cy, overGreen ? 22 : 13, overGreen ? 1.25 : 0.85, overGreen ? 1 : 0, true)
        }
      }

      isScrolling = now - lastScrollStamp < 170 || isDragging
      thumb.dataset.scrolling = String(isScrolling)

      return { ratio, centerScreenY: thumbScreenTop + thumbH * 0.5 }
    }

    const renderFire = (dt, now, thumbScreenTop, speedNorm, scrollDir) => {
      if (!ctx || reduced) return
      ctx.clearRect(0, 0, cw, ch)
      ctx.globalCompositeOperation = 'source-over'

      const cx = thumbCenterX()
      const mobile = window.innerWidth <= 640
      const intensity = clamp(
        0.5 + (isHovered ? 0.25 : 0) + (isDragging ? 0.65 : 0) + speedNorm * 1.15,
        0.45,
        2.15,
      )

      // Spawn continuous alive flames hugging the thumb.
      flameAcc += dt * (mobile ? 18 : 34) * intensity
      while (flameAcc >= 1) {
        flameAcc -= 1
        const edgePick = Math.random()
        let sy
        let vy
        if (speedNorm > 0.14 && edgePick < 0.62) {
          // Rocket/comet jet plume trailing opposite scroll direction.
          sy =
            scrollDir >= 0
              ? thumbScreenTop + rand(0, thumbH * 0.28)
              : thumbScreenTop + rand(thumbH * 0.72, thumbH)
          vy = -scrollDir * rand(110, 290) * (0.7 + speedNorm)
        } else {
          // Ambient licking wildfire along the full pill height.
          sy = thumbScreenTop + rand(0, thumbH)
          vy = rand(-95, -24) - scrollDir * speedNorm * 110
        }
        spawnFlame(
          cx + rand(-5, 4),
          sy,
          rand(-44, -8) * (mobile ? 0.55 : 1) * (0.85 + speedNorm * 0.5),
          vy,
          rand(mobile ? 5 : 8, mobile ? 10 : 17) * (0.85 + speedNorm * 0.45),
          rand(0.24, 0.54),
          colorMix,
        )
      }

      // Spawn crisp crackling ember sparks.
      emberAcc += dt * (mobile ? 6 : 12) * (0.55 + intensity * 0.9)
      while (emberAcc >= 1) {
        emberAcc -= 1
        const sy =
          speedNorm > 0.12
            ? scrollDir >= 0
              ? thumbScreenTop + rand(0, thumbH * 0.4)
              : thumbScreenTop + rand(thumbH * 0.6, thumbH)
            : thumbScreenTop + rand(0, thumbH)
        spawnSpark(
          cx + rand(-5, 3),
          sy,
          rand(-125, -22) * (mobile ? 0.5 : 1),
          rand(-155, -25) - scrollDir * speedNorm * 240,
          rand(4, 11) + speedNorm * 8,
          rand(0.32, 0.72),
          colorMix,
        )
      }

      // Soft elliptical glow strictly bounded inside canvas width (no clipped left box edge).
      const maxAuraRx = Math.max(12, Math.min(cw - cx - 2 > 0 ? cw - 12 : cw - 8, mobile ? 26 : 56))
      const auraRy = clamp(thumbH * 0.62 + speedNorm * 22, 48, 220)
      const auraCY = thumbScreenTop + thumbH * 0.5
      const aR = Math.round(lerp(42, 255, colorMix))
      const aG = Math.round(lerp(185, 198, colorMix))
      const aB = Math.round(lerp(95, 42, colorMix))
      ctx.save()
      ctx.translate(cx, auraCY)
      ctx.scale(1, auraRy / maxAuraRx)
      const aura = ctx.createRadialGradient(0, 0, 2, 0, 0, maxAuraRx)
      aura.addColorStop(0, `rgba(${aR}, ${aG}, ${aB}, ${0.26 + speedNorm * 0.14})`)
      aura.addColorStop(0.45, `rgba(255, ${Math.round(lerp(116, 146, colorMix))}, 0, ${0.12 + speedNorm * 0.08})`)
      aura.addColorStop(1, 'rgba(255, 100, 0, 0)')
      ctx.fillStyle = aura
      ctx.beginPath()
      ctx.arc(0, 0, maxAuraRx, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      // Draw crisp licking wildfire tongues hugging the thumb silhouette so fire reads clearly on both light & dark.
      const tongueCount = mobile ? 5 : 9
      for (let i = 0; i < tongueCount; i++) {
        const frac = i / Math.max(1, tongueCount - 1)
        const baseY = thumbScreenTop + 8 + frac * Math.max(12, thumbH - 16)
        const phase = now * 0.011 + i * 1.9
        const wave = Math.sin(phase) * 0.5 + 0.5
        const wave2 = Math.cos(phase * 1.7 + i) * 0.5 + 0.5
        const reach = (mobile ? 10 : 18) * (0.62 + wave * 0.65) + speedNorm * (mobile ? 8 : 18)
        const spread = (mobile ? 6 : 11) * (0.75 + wave2 * 0.45)
        const tipLift = -scrollDir * speedNorm * (mobile ? 10 : 22) - (mobile ? 6 : 11) * (0.5 + wave * 0.7)

        const tipX = cx - reach
        const tipY = baseY + tipLift

        // Outer fiery tongue (orange-red / deep amber so it pops cleanly on alabaster paper AND dark green)
        const outR = Math.round(lerp(228, 255, colorMix))
        const outG = Math.round(lerp(76, 102, colorMix))
        const outB = 0
        const fg = ctx.createLinearGradient(cx + 2, baseY, tipX, tipY)
        fg.addColorStop(0, `rgba(${Math.round(lerp(34, 255, colorMix))}, ${Math.round(lerp(186, 224, colorMix))}, ${Math.round(lerp(92, 68, colorMix))}, ${0.86})`)
        fg.addColorStop(0.45, `rgba(${Math.round(lerp(255, 255, colorMix))}, ${Math.round(lerp(148, 166, colorMix))}, ${Math.round(lerp(14, 18, colorMix))}, ${0.72})`)
        fg.addColorStop(1, `rgba(${outR}, ${outG}, ${outB}, 0)`)

        ctx.fillStyle = fg
        ctx.beginPath()
        ctx.moveTo(cx + 1, baseY - spread * 0.75)
        ctx.quadraticCurveTo(cx - reach * 0.42, baseY - spread * 0.55 + tipLift * 0.35, tipX, tipY)
        ctx.quadraticCurveTo(cx - reach * 0.38, baseY + spread * 0.58 + tipLift * 0.25, cx + 1, baseY + spread * 0.75)
        ctx.closePath()
        ctx.fill()

        // Inner hot core tongue
        const coreTipX = cx - reach * 0.58
        const coreTipY = baseY + tipLift * 0.55
        ctx.fillStyle = `rgba(${Math.round(lerp(122, 255, colorMix))}, ${Math.round(lerp(245, 248, colorMix))}, ${Math.round(lerp(148, 184, colorMix))}, ${0.52 + wave * 0.24})`
        ctx.beginPath()
        ctx.moveTo(cx + 1, baseY - spread * 0.36)
        ctx.quadraticCurveTo(cx - reach * 0.26, baseY - spread * 0.24 + tipLift * 0.25, coreTipX, coreTipY)
        ctx.quadraticCurveTo(cx - reach * 0.22, baseY + spread * 0.28 + tipLift * 0.15, cx + 1, baseY + spread * 0.36)
        ctx.closePath()
        ctx.fill()
      }

      // Update & draw rising teardrop flame puffs.
      for (let i = flames.length - 1; i >= 0; i--) {
        const p = flames[i]
        p.age += dt
        if (p.age >= p.life) {
          flames.splice(i, 1)
          continue
        }
        const k = p.age / p.life // 0 -> 1
        const wobble = Math.sin(now * 0.018 + p.seed) * 32 * dt
        p.x += p.vx * dt + wobble
        p.y += p.vy * dt
        p.vy -= 54 * dt * (scrollDir === 0 ? 1 : 0.35) // natural buoyancy
        const rad = p.r * (1 - k * 0.65)
        if (rad < 1.2) continue
        const alpha = (1 - k) * (0.86 - k * 0.24)
        const gMix = p.gold

        // Core color: emerald flame base -> blazing white-gold over green sections.
        const c0r = Math.round(lerp(88, 255, gMix))
        const c0g = Math.round(lerp(232, 248, gMix))
        const c0b = Math.round(lerp(116, 178, gMix))
        // Outer lick: vivid fiery orange-crimson readable on alabaster & dark green.
        const c2r = Math.round(lerp(228, 255, gMix))
        const c2g = Math.round(lerp(86, 102, gMix))
        const c2b = 0

        ctx.save()
        ctx.translate(p.x, p.y)
        const ang = Math.atan2(p.vy, p.vx)
        ctx.rotate(ang)
        const stretch = 1.38 + (1 - k) * 0.45
        const grad = ctx.createRadialGradient(-rad * 0.2, 0, 0, 0, 0, rad * stretch)
        grad.addColorStop(0, `rgba(${c0r}, ${c0g}, ${c0b}, ${alpha})`)
        grad.addColorStop(0.42, `rgba(255, ${Math.round(lerp(150, 184, gMix))}, ${Math.round(lerp(18, 26, gMix))}, ${alpha * 0.85})`)
        grad.addColorStop(0.8, `rgba(${c2r}, ${c2g}, ${c2b}, ${alpha * 0.46})`)
        grad.addColorStop(1, 'rgba(210, 48, 0, 0)')

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.ellipse(0, 0, rad * stretch, rad * 0.72, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      // Update & draw glowing ember streaks.
      ctx.lineCap = 'round'
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.age += dt
        if (s.age >= s.life) {
          sparks.splice(i, 1)
          continue
        }
        const k = s.age / s.life
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.vx *= 0.96
        s.vy *= 0.96
        const mag = Math.hypot(s.vx, s.vy) || 1
        const tx = s.x - (s.vx / mag) * s.len * (1 - k * 0.4)
        const ty = s.y - (s.vy / mag) * s.len * (1 - k * 0.4)
        const sr = Math.round(lerp(60, 255, s.gold))
        const sg = Math.round(lerp(220, 232, s.gold))
        const sb = Math.round(lerp(110, 96, s.gold))
        ctx.strokeStyle = `rgba(${sr}, ${sg}, ${sb}, ${(1 - k) * 0.95})`
        ctx.lineWidth = lerp(2.6, 0.8, k)
        ctx.beginPath()
        ctx.moveTo(tx, ty)
        ctx.lineTo(s.x, s.y)
        ctx.stroke()

        ctx.fillStyle = `rgba(255, ${Math.round(lerp(120, 245, s.gold))}, ${Math.round(lerp(10, 160, s.gold))}, ${(1 - k) * 0.9})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, lerp(2.1, 0.6, k), 0, Math.PI * 2)
        ctx.fill()
      }

      // Update & draw ignition / wall-slam shockwave rings.
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i]
        ring.age += dt
        if (ring.age >= ring.life) {
          rings.splice(i, 1)
          continue
        }
        const k = ring.age / ring.life
        const ease = 1 - Math.pow(1 - k, 3)
        ring.r = lerp(6, ring.maxR, ease)
        const rr = Math.round(lerp(42, 255, ring.gold))
        const rg = Math.round(lerp(205, 206, ring.gold))
        const rb = Math.round(lerp(105, 58, ring.gold))
        ctx.strokeStyle = `rgba(${rr}, ${rg}, ${rb}, ${(1 - k) * 0.78})`
        ctx.lineWidth = lerp(3.4, 0.6, k)
        ctx.beginPath()
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2)
        ctx.stroke()
      }
    }

    const tick = (now) => {
      raf = 0
      if (disposed || hiddenPage) return

      const dt = clamp((now - lastTime) / 1000, 0.001, 0.05)
      lastTime = now

      const curScrollY = window.scrollY
      const rawVel = (curScrollY - lastScrollY) / dt
      if (Math.abs(curScrollY - lastScrollY) > 0.25) lastScrollStamp = now
      smoothVel = lerp(smoothVel, rawVel, 1 - Math.exp(-dt * 12))
      lastScrollY = curScrollY

      const speedNorm = clamp(Math.abs(smoothVel) / 2200, 0, 1.4)
      const scrollDir = Math.abs(smoothVel) > 25 ? Math.sign(smoothVel) : 0

      const { centerScreenY } = updateDOM(now)
      const thumbScreenTop = headerTop + thumbY

      // Smoothly blend flame palette toward target state.
      colorMix = lerp(colorMix, overGreen ? 1 : 0, 1 - Math.exp(-dt * 10))

      if (!reduced && scrollable > 1) {
        // Wall-slam detection on hitting top or bottom edge with high momentum.
        const hitTop = curScrollY <= 1 && prevScrollVel < -240
        const hitBottom = curScrollY >= scrollable - 1 && prevScrollVel > 240
        if ((hitTop || hitBottom) && now - lastSlamStamp > 240) {
          lastSlamStamp = now
          velSX += 6.2
          velSY -= 5.8
          burst(hitTop ? thumbScreenTop + 8 : thumbScreenTop + thumbH - 8, 18, 1.3, colorMix, true)
        }
        prevScrollVel = smoothVel

        // Exaggerated velocity-reactive squash & stretch with damped spring overshoot.
        const targetSY = isDragging ? 1.12 + speedNorm * 0.24 : 1 + speedNorm * 0.28
        const targetSX = isDragging ? 1.18 - speedNorm * 0.14 : 1 - speedNorm * 0.18 + (isHovered ? 0.12 : 0)
        const stiffness = 260
        const damping = 14
        velSX += ((targetSX - scaleX) * stiffness - velSX * damping) * dt
        velSY += ((targetSY - scaleY) * stiffness - velSY * damping) * dt
        scaleX = clamp(scaleX + velSX * dt, 0.72, 1.48)
        scaleY = clamp(scaleY + velSY * dt, 0.72, 1.44)

        thumb.style.transform = `translate3d(0, ${thumbY.toFixed(2)}px, 0) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`
        renderFire(dt, now, thumbScreenTop, speedNorm, scrollDir)
      } else {
        thumb.style.transform = `translate3d(0, ${thumbY.toFixed(2)}px, 0)`
        if (ctx) ctx.clearRect(0, 0, cw, ch)
        void centerScreenY
      }

      if (!reduced && !hiddenPage) {
        raf = requestAnimationFrame(tick)
      }
    }

    const schedule = () => {
      if (!raf && !disposed && !hiddenPage) {
        lastTime = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }

    // Reduced motion updates only on scroll/resize (zero continuous rAF loop).
    const onScrollOrResize = () => {
      if (reduced) {
        updateDOM(performance.now())
        thumb.style.transform = `translate3d(0, ${thumbY.toFixed(2)}px, 0)`
      } else {
        schedule()
      }
    }

    const onResize = () => {
      resizeCanvas()
      scanGreenZones()
      onScrollOrResize()
    }

    const onVisibility = () => {
      hiddenPage = document.hidden
      if (hiddenPage) {
        if (raf) cancelAnimationFrame(raf)
        raf = 0
      } else {
        onScrollOrResize()
      }
    }

    // Pointer drag & track click-to-warp.
    const onThumbDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return
      e.preventDefault()
      e.stopPropagation()
      try { thumb.setPointerCapture(e.pointerId) } catch { /* ignore synthetic events */ }
      dragStart = { y: e.clientY, scroll: window.scrollY, pointerId: e.pointerId }
      isDragging = true
      rail.classList.add('is-drag')
      thumb.classList.add('is-drag')
      document.documentElement.style.scrollBehavior = 'auto'
      if (!reduced) {
        velSX += 3.2
        burst(headerTop + thumbY + thumbH * 0.5, 10, 0.85, colorMix, false)
      }
      onScrollOrResize()
    }

    const onThumbMove = (e) => {
      if (!dragStart) return
      if (e.pointerType === 'mouse' && (e.buttons & 1) === 0) {
        onThumbUp()
        return
      }
      const m = getMetrics()
      const room = m.trackH - m.thumbH
      if (room <= 0) return
      const next = dragStart.scroll + ((e.clientY - dragStart.y) / room) * m.scrollable
      window.scrollTo(0, clamp(next, 0, m.scrollable))
    }

    const onThumbUp = () => {
      if (!dragStart) return
      const pid = dragStart.pointerId
      dragStart = null
      isDragging = false
      if (pid !== undefined) {
        try { if (thumb.hasPointerCapture?.(pid)) thumb.releasePointerCapture(pid) } catch { /* ignore */ }
      }
      rail.classList.remove('is-drag')
      thumb.classList.remove('is-drag')
      document.documentElement.style.scrollBehavior = ''
      if (!reduced) velSX -= 1.8
      onScrollOrResize()
    }

    const onRailClick = (e) => {
      if (e.target === thumb || thumb.contains(e.target)) return
      const m = getMetrics()
      if (m.scrollable <= 1) return
      const room = Math.max(1, m.trackH - m.thumbH)
      const clickRatio = clamp((e.clientY - m.top - m.thumbH * 0.5) / room, 0, 1)
      const targetScroll = clickRatio * m.scrollable
      window.scrollTo({ top: targetScroll, behavior: reduced ? 'instant' : 'smooth' })
      if (!reduced) {
        burst(e.clientY, 16, 1.15, colorMix, true)
      }
    }

    const onEnter = () => { isHovered = true }
    const onLeave = () => { isHovered = false }

    // Initial setup
    rail.dataset.overGreen = 'false'
    thumb.dataset.overGreen = 'false'
    thumb.dataset.scrolling = 'false'
    resizeCanvas()
    scanGreenZones()
    updateDOM(performance.now())
    thumb.style.transform = `translate3d(0, ${thumbY.toFixed(2)}px, 0)`

    if (!reduced) schedule()

    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)

    thumb.addEventListener('pointerdown', onThumbDown)
    window.addEventListener('pointermove', onThumbMove)
    window.addEventListener('pointerup', onThumbUp)
    window.addEventListener('pointercancel', onThumbUp)
    window.addEventListener('blur', onThumbUp)
    rail.addEventListener('click', onRailClick)
    rail.addEventListener('pointerenter', onEnter)
    rail.addEventListener('pointerleave', onLeave)

    const ro = new ResizeObserver(() => {
      scanGreenZones()
      onScrollOrResize()
    })
    ro.observe(document.body)

    const mainEl = document.getElementById('main')
    const mo = mainEl
      ? new MutationObserver(() => {
          scanGreenZones()
          onScrollOrResize()
        })
      : null
    if (mo && mainEl) mo.observe(mainEl, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] })

    return () => {
      disposed = true
      if (raf) cancelAnimationFrame(raf)
      clearZones()
      ro.disconnect()
      if (mo) mo.disconnect()
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      thumb.removeEventListener('pointerdown', onThumbDown)
      window.removeEventListener('pointermove', onThumbMove)
      window.removeEventListener('pointerup', onThumbUp)
      window.removeEventListener('pointercancel', onThumbUp)
      window.removeEventListener('blur', onThumbUp)
      rail.removeEventListener('click', onRailClick)
      rail.removeEventListener('pointerenter', onEnter)
      rail.removeEventListener('pointerleave', onLeave)
      document.documentElement.style.scrollBehavior = ''
    }
  }, [motion])

  // Re-scan green sections whenever the route/hash changes.
  useEffect(() => {
    const id = requestAnimationFrame(() => rescanRef.current())
    return () => cancelAnimationFrame(id)
  }, [routeKey])

  return (
    <>
      <canvas className="um-scroll-fire" ref={canvasRef} aria-hidden="true" />
      <div className="um-scroll-rail" ref={railRef} aria-hidden="true" hidden>
        <div className="um-scroll-track" />
        <div className="um-scroll-thumb" ref={thumbRef}>
          <div className="um-scroll-thumb-body" ref={bodyRef} />
        </div>
      </div>
    </>
  )
}
