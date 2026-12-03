import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import type { TouchEvent } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import myDataLogo from '../../assets/MyDataLogo.png'

const slides = [
  {
    headline: 'Λύσεις Μηχανογράφησης',
    subheadline: 'Entersoftone · Prosvasis GO · PBS ONE',
    body: 'Εγκατάσταση, παραμετροποίηση και υποστήριξη προγραμμάτων μεγαλύτερων Ελληνικών Software houses.',
    cta: { label: 'Περισσότερα', href: '/mixanografisi' },
    gradient: 'from-blue-950 via-blue-800 to-blue-600',
    visual: {
      badge: '✓ Πιστοποιημένος Συνεργάτης',
      tags: ['Entersoftone', 'Prosvasis GO', 'PBS ONE', 'Εκπαίδευση', 'On-site Support'],
      icon: (<svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" className="w-12 h-12"><path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2v-4M9 21H5a2 2 0 01-2-2v-4m0 0h18" /></svg>),
    },
  },
  {
    headline: 'Ταμειακές μηχανές',
    subheadline: 'Εξουσιοδοτημένο Τεχνικό Τμήμα',
    body: 'Εγκατάσταση, επισκευή και κλείσιμο–παύση ταμειακών μηχανών & φορολογικών μηχανισμών.',
    cta: { label: 'Περισσότερα', href: '/tameiakes' },
    gradient: 'from-slate-900 via-blue-900 to-blue-700',
    visual: {
      badge: '✓ Εξουσιοδοτημένο Service',
      tags: ['Εγκατάσταση', 'Επισκευή', 'Κλείσιμο', 'Παύση', 'Φορολογική Μνήμη'],
      icon: (<svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" className="w-12 h-12"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M7 8h10M7 12h6M7 16h4" /><path d="M17 14l1.5 1.5L21 13" /></svg>),
    },
  },
  {
    headline: 'Service Υπολογιστών',
    subheadline: 'Laptop · Desktop · Server',
    body: 'Έμπειρο τεχνικό τμήμα για αξιόπιστη και αποτελεσματική αντιμετώπιση τεχνικών προβλημάτων.',
    cta: { label: 'Περισσότερα', href: '/computers' },
    gradient: 'from-blue-900 via-blue-700 to-cyan-600',
    visual: {
      badge: '✓ On-site & Απομακρυσμένα',
      tags: ['Laptop', 'Desktop', 'Server', 'Δίκτυα', 'Περιφερειακά'],
      icon: (<svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" className="w-12 h-12"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>),
    },
  },
  {
    headline: 'myDATA',
    subheadline: 'ΑΑΔΕ · ΥΠΑΗΕΣ · E-Invoicing',
    body: 'Πλήρης ενσωμάτωση με την πλατφόρμα myDATA της ΑΑΔΕ. Διαβίβαση παραστατικών, σύνδεση με παρόχους ΥΠΑΗΕΣ και αυτόματη συμμόρφωση για κάθε επιχείρηση.',
    cta: { label: 'Περισσότερα', href: '/mydata' },
    gradient: 'from-indigo-950 via-indigo-800 to-violet-600',
    visual: {
      badge: '✓ Πιστοποιημένη Ενσωμάτωση',
      tags: ['myDATA', 'ΑΑΔΕ', 'ΥΠΑΗΕΣ', 'E-Invoicing', 'Παραστατικά'],
      iconNoBg: true,
      icon: (<img src={myDataLogo} alt="myDATA" className="w-32 h-32 object-contain" />),
    },
  },
  {
    headline: 'Web & Mobile Apps',
    subheadline: 'Websites · Web Apps · Mobile · E-Shop',
    body: 'Σχεδιάζουμε και αναπτύσσουμε σύγχρονες web εφαρμογές, mobile apps, e-shops και εταιρικά websites με έμφαση στην απόδοση.',
    cta: { label: 'Περισσότερα', href: '/webdev' },
    gradient: 'from-emerald-950 via-emerald-800 to-teal-600',
    visual: {
      badge: '✓ Web · Mobile · E-Commerce',
      tags: ['Websites', 'Web Apps', 'Mobile Apps', 'E-Shop'],
      icon: (<svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" className="w-12 h-12"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5v-9Z" /><path d="M8 10l-2 2 2 2M16 10l2 2-2 2M13 9l-2 6" /></svg>),
    },
  },
]

const AUTOPLAY_MS = 4000
const WAVE_MS = 1300
/** Last card keyframe lands at 250ms delay + 1500ms */
const TRANSITION_MS = 1750
const SWIPE_PX = 50

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

/** Clip-path covering everything below a moving wave. `t` runs 0 → 1. */
function waterClip(width: number, height: number, t: number) {
  const progress = easeInOutCubic(t)
  const amp = 26 * Math.sin(Math.PI * progress) + 2
  const level = height + 4 - progress * (height + 8)
  const points: string[] = []
  const steps = Math.ceil(width / 24)
  for (let i = 0; i <= steps; i++) {
    const x = i / steps
    const wave =
      0.7 * Math.sin(2 * Math.PI * 2.4 * x + t * 5) +
      0.3 * Math.sin(2 * Math.PI * 5.2 * x - t * 7)
    points.push(`${(x * 100).toFixed(2)}% ${(level + amp * wave).toFixed(1)}px`)
  }
  return `polygon(${points.join(',')},100% 100%,0% 100%)`
}

function animateContent(incoming: HTMLElement, outgoing: HTMLElement) {
  const animations: Animation[] = []

  // Applied per element rather than on a wrapper: a faded or filtered ancestor
  // would switch off the card's and button's backdrop blur mid-transition.
  outgoing.querySelectorAll('[data-lift]').forEach((el) => {
    animations.push(el.animate(
      [
        { transform: 'translateY(0)', opacity: 1, filter: 'blur(0px)' },
        { transform: 'translateY(-60px)', opacity: 0, filter: 'blur(4px)' },
      ],
      { duration: WAVE_MS, easing: 'cubic-bezier(.4,0,.4,1)', fill: 'both' },
    ))
  })

  incoming.querySelectorAll<HTMLElement>('[data-rise]').forEach((el) => {
    animations.push(el.animate(
      [
        { transform: 'translateY(70px)', opacity: 0 },
        { transform: 'translateY(0)', opacity: 1 },
      ],
      { duration: 1100, delay: Number(el.dataset.rise), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' },
    ))
  })

  const card = incoming.querySelector('[data-float]')
  if (card) {
    animations.push(card.animate(
      [
        { transform: 'translateY(160px) rotate(4deg)', easing: 'cubic-bezier(.25,.6,.35,1)' },
        { transform: 'translateY(-14px) rotate(-1deg)', offset: 0.55, easing: 'ease-in-out' },
        { transform: 'translateY(5px) rotate(0.4deg)', offset: 0.8, easing: 'ease-in-out' },
        { transform: 'translateY(0) rotate(0deg)' },
      ],
      { duration: 1500, delay: 250, fill: 'both' },
    ))
  }

  return animations
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Hero() {
  // `incoming` is only set while a transition is running
  const [{ active, incoming }, setView] = useState<{ active: number; incoming: number | null }>({ active: 0, incoming: null })
  const [hovered, setHovered] = useState(false)
  const current = incoming ?? active

  const sectionRef = useRef<HTMLElement>(null)
  const controlsRef = useRef<HTMLDivElement>(null)
  const layerRefs = useRef<(HTMLDivElement | null)[]>([])
  const slotRefs = useRef<(HTMLDivElement | null)[]>([])
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  const go = (target: (active: number) => number) => {
    const instant = prefersReducedMotion()
    setView((view) => {
      const index = target(view.active)
      if (view.incoming !== null || index === view.active) return view
      return instant ? { active: index, incoming: null } : { active: view.active, incoming: index }
    })
  }

  const prev = () => go((i) => (i - 1 + slides.length) % slides.length)
  const next = () => go((i) => (i + 1) % slides.length)

  // Run the transition. Cleanup happens in the same commit that promotes the incoming slide.
  useLayoutEffect(() => {
    if (incoming === null) return
    const layer = layerRefs.current[incoming]!
    const { clientWidth: width, clientHeight: height } = layer
    const animations = animateContent(layer, layerRefs.current[active]!)
    let start: number | null = null
    let frame = 0

    layer.style.willChange = 'clip-path'
    layer.style.clipPath = waterClip(width, height, 0)

    const clearClip = () => {
      layer.style.clipPath = ''
      layer.style.willChange = ''
    }
    const tick = (now: number) => {
      start ??= now
      const elapsed = now - start
      if (elapsed >= TRANSITION_MS) {
        setView({ active: incoming, incoming: null })
        return
      }
      if (elapsed < WAVE_MS) layer.style.clipPath = waterClip(width, height, elapsed / WAVE_MS)
      else if (layer.style.clipPath) clearClip()
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      animations.forEach((a) => a.cancel())
      clearClip()
    }
  }, [active, incoming])

  // The controls are shared by all slides, but sit right below the current slide's content
  useLayoutEffect(() => {
    const section = sectionRef.current!
    const controls = controlsRef.current!
    const slot = slotRefs.current[current]!
    const place = () => {
      const from = section.getBoundingClientRect()
      const to = slot.getBoundingClientRect()
      controls.style.transform = `translate(${Math.round(to.left - from.left)}px, ${Math.round(to.top - from.top)}px)`
    }
    controls.style.transition = prefersReducedMotion() ? 'none' : `transform ${WAVE_MS}ms cubic-bezier(.65,0,.35,1)`
    place()

    // Follow resizes and late font loading without gliding
    let first = true
    const observer = new ResizeObserver(() => {
      if (first) {
        first = false
        return
      }
      controls.style.transition = 'none'
      place()
    })
    observer.observe(section)
    observer.observe(slot.parentElement!)
    return () => observer.disconnect()
  }, [current])

  useEffect(() => {
    if (hovered) return
    const timer = setInterval(() => {
      // Don't pull a slide away while its link has keyboard focus
      const reading = layerRefs.current[current]?.contains(document.activeElement)
      if (!document.hidden && !reading) next()
    }, AUTOPLAY_MS)
    return () => clearInterval(timer)
  }, [current, hovered])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if ((e.target as HTMLElement).closest?.('input, textarea, select, [contenteditable]')) return
      if (sectionRef.current!.getBoundingClientRect().bottom <= 0) return
      if (e.key === 'ArrowLeft') prev()
      else next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const onTouchStart = (e: TouchEvent) => {
    touchStart.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null
  }
  const onTouchEnd = (e: TouchEvent) => {
    if (!touchStart.current) return
    const dx = e.changedTouches[0].clientX - touchStart.current.x
    const dy = e.changedTouches[0].clientY - touchStart.current.y
    touchStart.current = null
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(dy) * 1.5) return
    if (dx < 0) next()
    else prev()
  }

  return (
    <section
      ref={sectionRef}
      className="relative isolate grid grid-cols-1 min-h-[80vh] overflow-hidden"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {slides.map((slide, i) => {
        // One h1 per page
        const Heading = i === 0 ? 'h1' : 'h2'
        const visible = i === active || i === incoming
        return (
          // All layers share one grid cell, so the section fits the tallest slide
          <div
            key={slide.headline}
            ref={(el) => { layerRefs.current[i] = el }}
            inert={i !== current}
            className={`relative col-start-1 row-start-1 overflow-hidden flex items-center bg-linear-to-br ${slide.gradient} ${visible ? '' : 'invisible'}`}
            style={{ zIndex: i === incoming ? 1 : 0 }}
          >
            {/* Dot grid */}
            <div
              className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)`,
                backgroundSize: '32px 32px',
              }}
            />
            {/* Glow behind text */}
            <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-150 h-150 rounded-full bg-blue-400/20 blur-3xl pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 lg:pt-28 pb-16">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Text */}
                <div>
                  <Heading data-lift data-rise="450" className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-3">
                    {slide.headline}
                  </Heading>
                  <p data-lift data-rise="375" className="text-xl text-cyan-200 font-semibold mb-4">{slide.subheadline}</p>
                  <p data-lift data-rise="300" className="text-white/80 text-lg leading-relaxed mb-8 max-w-lg">
                    {slide.body}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      to="/contact"
                      data-lift
                      data-rise="220"
                      className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/20 transition-all"
                    >
                      Επικοινωνία
                    </Link>
                  </div>
                </div>

                {/* Slide-specific visual card */}
                <div className="hidden lg:flex justify-center">
                  <div data-float className="relative w-80">
                    <div data-lift className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl p-8">
                      {/* Icon */}
                      {slide.visual.iconNoBg ? (
                        <div className="mb-5">
                          {slide.visual.icon}
                        </div>
                      ) : (
                        <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center mb-5 shadow-lg">
                          {slide.visual.icon}
                        </div>
                      )}
                      {/* Title */}
                      <p className="text-white font-extrabold text-xl mb-1">{slide.headline}</p>
                      <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-5">{slide.subheadline}</p>
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {slide.visual.tags.map((tag) => (
                          <span key={tag} className="text-xs font-semibold bg-white/15 text-white px-3 py-1 rounded-full border border-white/20">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    {/* Badge */}
                    <div data-lift className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-xl px-5 py-2 text-sm font-semibold text-blue-700 whitespace-nowrap">
                      {slide.visual.badge}
                    </div>
                  </div>
                </div>
              </div>

              {/* Space for the shared slider controls */}
              <div ref={(el) => { slotRefs.current[i] = el }} className="h-10 mt-16" />
            </div>
          </div>
        )
      })}

      {/* Slider controls */}
      <div ref={controlsRef} className="absolute top-0 left-0 z-10 flex items-center gap-4">
        <button
          onClick={prev}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => go(() => i)}
              className={`rounded-full transition-all ${
                i === current ? 'w-8 h-2.5 bg-white' : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-16">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
