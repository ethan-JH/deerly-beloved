'use client'

import { useState, useRef, useEffect, useLayoutEffect } from 'react'
import { DraggableWindow } from '@/components/DraggableWindow'
import { Taskbar } from '@/components/Taskbar'
import { LoadingScreen } from '@/components/LoadingScreen'
import { BreakoutGame } from '@/components/BreakoutGame'
import { RsvpForm } from '@/components/RsvpForm'
import { COPY } from '@/content/copy'
import { renderCopy, flow } from '@/content/render'
import { PLACE_PHOTOS, PLACE_PHOTO_SRCS } from '@/lib/place-photos'
import { roomInfo } from '@/lib/rooms'

interface WinState {
  id: string
  label: string
  icon: string
  title: string
  isOpen: boolean
  zIndex: number
  spawnPosition: { x: number; y: number }
}

interface GuestMember {
  id: string
  first_name: string
  last_name: string
  rsvp_submitted_at: string | null
  attending_saturday: boolean | null
  attending_friday: boolean | null
  attending_sunday: boolean | null
  dietary: string | null
  song_request: string | null
  message: string | null
}

interface InviteData {
  id: string
  display_name: string
  email: string | null
  room_counts: Record<string, number>
  room_accepted: Record<string, (boolean | null)[]>
  // Display name of the invite sharing this room, when there is one
  room_share_with: string | null
  friday_invited: boolean
  guests: GuestMember[]
  sunday_venue_short: string | null
  sunday_venue_address: string | null
}



const FALLBACK_POSITIONS: Record<string, { x: number; y: number }> = {
  home:      { x: 200, y: 80  },
  rsvp:      { x: 240, y: 110 },
  stay:      { x: 160, y: 130 },
  itinerary: { x: 220, y: 100 },
  travel:    { x: 180, y: 120 },
  faq:       { x: 260, y: 90  },
  whattodo:  { x: 200, y: 140 },
  secret:    { x: 140, y: 100 },
}

const STAGGER: Record<string, { x: number; y: number }> = {
  home:      { x: 0,   y: 0  },
  rsvp:      { x: 40,  y: 30 },
  stay:      { x: -40, y: 50 },
  itinerary: { x: 20,  y: 20 },
  travel:    { x: -20, y: 40 },
  faq:       { x: 60,  y: 10 },
  whattodo:  { x: -30, y: 60 },
  secret:    { x: -60, y: 20 },
}

// Mobile: offsets from x=40 (centre of 80px total margin); y is absolute from top
const MOBILE_STAGGER: Record<string, { x: number; y: number }> = {
  home:      { x:   0, y: 50 },
  rsvp:      { x:  15, y: 75 },
  stay:      { x: -15, y: 95 },
  itinerary: { x:  18, y: 65 },
  travel:    { x: -18, y: 85 },
  faq:       { x:  10, y: 70 },
  whattodo:  { x: -10, y: 80 },
  secret:    { x:   0, y: 60 },
}

const WINDOWS_CONFIG = [
  { id: 'home',      label: 'HOME',      icon: '/icons/home.png',      title: 'CONGRATS!'      },
  { id: 'rsvp',      label: 'RSVP',      icon: '/icons/rsvp.png',      title: 'RSVP'           },
  { id: 'stay',      label: 'STAY',      icon: '/icons/stay.png',      title: 'STAY'            },
  { id: 'itinerary', label: 'ITINERARY', icon: '/icons/itinerary.png', title: 'ITINERARY'       },
  { id: 'travel',    label: 'TRAVEL',    icon: '/icons/travel.png',    title: 'TRAVEL'          },
  { id: 'faq',       label: 'FAQ',       icon: '/icons/faq.png',       title: 'FAQ'             },
  { id: 'whattodo',  label: 'GUIDEBOOK',  icon: '/icons/whattodo.png', title: 'GUIDEBOOK'       },
  { id: 'secret',    label: 'SECRET',    icon: '/icons/secret.png',    title: 'BREAKOUT!'       },
]

function getWidth(id: string): number {
  return id === 'home' ? 560 : id === 'secret' ? 440 : 480
}

// Fixed positions/delays avoid SSR hydration mismatch from Math.random()
const CONFETTI_PIECES = [
  { left: '5%',  delay: '-0.2s', color: '#E07B5A', size: 8  },
  { left: '15%', delay: '-0.9s', color: '#1760B0', size: 6  },
  { left: '25%', delay: '-0.4s', color: '#FFF5EE', size: 10 },
  { left: '35%', delay: '-1.1s', color: '#E07B5A', size: 7  },
  { left: '45%', delay: '-0.7s', color: '#1760B0', size: 9  },
  { left: '55%', delay: '-1.3s', color: '#E07B5A', size: 6  },
  { left: '65%', delay: '-0.5s', color: '#FFF5EE', size: 8  },
  { left: '75%', delay: '-1.0s', color: '#1760B0', size: 7  },
  { left: '85%', delay: '-0.3s', color: '#E07B5A', size: 9  },
  { left: '92%', delay: '-1.2s', color: '#1760B0', size: 6  },
  { left: '10%', delay: '-0.8s', color: '#E07B5A', size: 7  },
  { left: '30%', delay: '-1.5s', color: '#1760B0', size: 8  },
  { left: '50%', delay: '-0.6s', color: '#FFF5EE', size: 6  },
  { left: '70%', delay: '-1.4s', color: '#E07B5A', size: 9  },
  { left: '90%', delay: '-0.1s', color: '#1760B0', size: 7  },
  { left: '20%', delay: '-1.6s', color: '#E07B5A', size: 8  },
]

const CHROME_BTN = {
  background: 'var(--color-chrome)',
  boxShadow: '2px 2px 0 rgba(0,0,0,0.2), 0 0 0 1px rgba(0,0,0,0.15)',
} as const

// Full-screen block dissolve that erases the loading screen's backdrop to reveal
// the desktop underneath — same visual language as the loading slideshow transition
function PixelDissolveOut({ onDone }: { onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const doneRef = useRef(onDone)
  doneRef.current = onDone

  // Layout effect, not a plain effect: the backdrop has to be painted in the same
  // frame the loading screen unmounts, or the desktop flashes through for a beat
  useLayoutEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const w = window.innerWidth
    const h = window.innerHeight
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Repaint the loading screen's exact backdrop so the handover is seamless
    ctx.fillStyle = '#FAF4C6'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(13,31,60,0.1)'
    for (let y = 0; y < h; y += 8) {
      for (let x = 0; x < w; x += 8) ctx.fillRect(x, y, 2, 2)
    }

    const BLOCK = 24
    const cols = Math.ceil(w / BLOCK)
    const rows = Math.ceil(h / BLOCK)
    const order = Array.from({ length: cols * rows }, (_, i) => i)
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[order[i], order[j]] = [order[j], order[i]]
    }

    const DURATION = 550
    const start = performance.now()
    let cleared = 0
    let raf = 0

    function frame(now: number) {
      const t = Math.min(1, (now - start) / DURATION)
      const target = Math.ceil(t * order.length)
      for (let i = cleared; i < target; i++) {
        const b = order[i]
        ctx!.clearRect((b % cols) * BLOCK, Math.floor(b / cols) * BLOCK, BLOCK, BLOCK)
      }
      cleared = target
      if (t >= 1) { doneRef.current(); return }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 z-[99998] pointer-events-none" />
}

// The Win95 wireframe zoom: a dotted outline stepping outward into the window's
// final position before the window itself appears
function WireframeZoom({ to, onDone }: { to: { x: number; y: number; w: number; h: number }; onDone: () => void }) {
  const [step, setStep] = useState(0)
  const doneRef = useRef(onDone)
  doneRef.current = onDone
  const STEPS = 4

  useEffect(() => {
    let i = 0
    const id = setInterval(() => {
      i++
      if (i >= STEPS) { clearInterval(id); doneRef.current() }
      else setStep(i)
    }, 45)
    return () => clearInterval(id)
  }, [])

  const t = (step + 1) / STEPS
  const cx = to.x + to.w / 2
  const cy = to.y + to.h / 2
  const w = Math.max(40, to.w * t)
  const h = Math.max(28, to.h * t)

  return (
    <div
      className="fixed pointer-events-none z-[9998]"
      style={{
        left: cx - w / 2,
        top: cy - h / 2,
        width: w,
        height: h,
        border: '2px dotted var(--color-text)',
        borderRadius: 8,
      }}
    />
  )
}

function TopBar({ clock, invite }: { clock: string | null; invite: InviteData | null }) {
  return (
    <>
      <div
        className="fixed top-3 left-3 z-[9999] flex items-center px-3 py-1 rounded-lg"
        style={CHROME_BTN}
      >
        <span className="font-[family-name:var(--font-vt323)] text-sm text-[var(--color-text)] tracking-widest leading-none">
          {invite ? `WELCOME, ${invite.display_name.toUpperCase()}` : 'BECHAN & ETHAN'}
        </span>
      </div>
      {clock && (
        <div
          className="fixed top-3 right-3 z-[9999] flex items-center px-3 py-1 rounded-lg"
          style={CHROME_BTN}
        >
          <span className="font-[family-name:var(--font-vt323)] text-sm text-[var(--color-text)] tracking-widest leading-none">
            {clock}
          </span>
        </div>
      )}
    </>
  )
}

function StayCard({
  name, price, tag, query, url, children,
}: {
  name: string; price: string; tag: string; query: string; url: string | null; children: React.ReactNode
}) {
  return (
    <div
      className="mb-3 rounded-md overflow-hidden border border-[var(--color-text)]/15"
      style={{ boxShadow: '2px 2px 0 rgba(13,31,60,0.08)' }}
    >
      <div className="flex items-center justify-between gap-2 bg-[var(--color-chrome)] px-3 py-1.5">
        <span className="crispy font-[family-name:var(--font-playfair)] text-base text-[var(--color-text)] min-w-0 truncate">
          {name}
        </span>
        <span className="font-[family-name:var(--font-vt323)] text-sm tracking-widest text-[var(--color-accent)] shrink-0">
          {price}
        </span>
      </div>
      <div className="px-3 py-2.5">
        <span className="font-[family-name:var(--font-vt323)] text-[11px] tracking-widest text-[var(--color-muted)]">
          {tag.toUpperCase()}
        </span>
        <p className="crispy font-[family-name:var(--font-playfair)] text-sm text-[var(--color-muted)] leading-relaxed mt-1 mb-2">
          {children}
        </p>
        {/* Their own site for booking, Google Maps for getting there. Some
            places have no website of their own, so that link is optional. */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-[family-name:var(--font-vt323)] text-xs tracking-widest text-[var(--color-primary)] underline underline-offset-2"
            >
              🔗 WEBSITE
            </a>
          )}
          <MapLink query={query} label="DIRECTIONS" />
        </div>
      </div>
    </div>
  )
}

function AlternativeAccommodation() {
  return (
    <>
      {COPY.stay.options.map(o => (
        <StayCard key={o.name} name={o.name} price={o.price} tag={o.tag} query={o.mapQuery} url={o.url}>
          {flow(o.description)}
        </StayCard>
      ))}

      <div className="mt-4 px-3 py-2.5 border-l-4 rounded-r-md" style={{ borderColor: 'var(--color-primary)', background: 'rgba(23,96,176,0.06)' }}>
        <span className="font-[family-name:var(--font-vt323)] text-[11px] tracking-widest text-[var(--color-primary)]">
          ALSO WORTH A LOOK
        </span>
        <p className="crispy font-[family-name:var(--font-playfair)] text-sm text-[var(--color-muted)] leading-relaxed mt-1">
          {flow(COPY.stay.alsoWorthALook)}
        </p>
      </div>
    </>
  )
}

function MapLink({ query, label }: { query: string; label: string }) {
  const href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-[family-name:var(--font-vt323)] text-xs tracking-widest text-[var(--color-primary)] underline underline-offset-2"
    >
      📍 {label}
    </a>
  )
}

function FaqItem({ q, a }: { q: string; a: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-[var(--color-text)]/10 py-3 last:border-0">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-start gap-2 text-left cursor-pointer"
      >
        <span className="font-[family-name:var(--font-vt323)] text-sm text-[var(--color-muted)] w-4 shrink-0 mt-1">
          {open ? '▼' : '►'}
        </span>
        <span className="crispy font-[family-name:var(--font-playfair)] text-lg text-[var(--color-primary)] leading-snug">
          {q}
        </span>
      </button>
      {open && (
        <p className="crispy font-[family-name:var(--font-playfair)] text-sm text-[var(--color-muted)] leading-relaxed mt-2 pl-6">
          {a}
        </p>
      )}
    </div>
  )
}

function EmbeddedMap({ query, label }: { query: string; label: string }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div
      className="mb-2 rounded-lg overflow-hidden border-2 border-[var(--color-chrome)]"
      style={{ boxShadow: '2px 2px 0 rgba(0,0,0,0.2), 0 0 0 1px rgba(0,0,0,0.15)' }}
    >
      <div className="bg-[var(--color-chrome)] px-3 py-1">
        <span className="font-[family-name:var(--font-vt323)] text-sm tracking-widest text-[var(--color-text)]">
          📍 {label}
        </span>
      </div>
      <div className="relative overflow-hidden bg-[var(--color-chrome)]" style={{ aspectRatio: '16/9' }}>
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-[family-name:var(--font-vt323)] text-sm tracking-widest text-[var(--color-muted)] animate-pulse">
              LOADING MAP...
            </span>
          </div>
        )}
        <iframe
          src={`https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
          className="w-full h-full relative"
          style={{
            border: 0,
            filter: 'sepia(0.25) saturate(0.85) hue-rotate(-6deg) contrast(1.05)',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 250ms ease',
          }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setLoaded(true)}
          title={`Map of ${query}`}
        />
      </div>
    </div>
  )
}

function DayBadge({ label, variant }: { label: string; variant: 'main' | 'optional' }) {
  return (
    <span
      className="font-[family-name:var(--font-vt323)] text-xs tracking-widest px-2 py-0.5"
      style={{
        background: variant === 'main' ? 'var(--color-accent)' : 'var(--color-muted)',
        color: 'var(--color-bg)',
      }}
    >
      {label}
    </span>
  )
}

function TimelineRow({ time, event }: { time: string; event: string }) {
  return (
    <div className="flex gap-3 py-1.5 border-b border-[var(--color-text)]/10 last:border-0">
      <span className="font-[family-name:var(--font-vt323)] text-sm tracking-widest text-[var(--color-primary)] w-24 shrink-0">
        {time}
      </span>
      <span className="crispy font-[family-name:var(--font-playfair)] text-sm text-[var(--color-text)] leading-snug">
        {flow(event)}
      </span>
    </div>
  )
}

function DaySection({
  day, dateLabel, badge, location, children,
}: {
  day: string; dateLabel: string; badge: 'main' | 'optional'; location: string; children: React.ReactNode
}) {
  return (
    <div className="mb-6">
      <div className="flex items-center flex-wrap gap-2 mb-0.5">
        <h3 className="font-[family-name:var(--font-vt323)] text-2xl tracking-widest text-[var(--color-primary)]">
          {day}
        </h3>
        <DayBadge label={flow(badge === 'main' ? COPY.itinerary.mainEventBadge : COPY.itinerary.optionalBadge)} variant={badge} />
      </div>
      <p className="font-[family-name:var(--font-vt323)] text-xs tracking-widest text-[var(--color-muted)] mb-0.5">
        {dateLabel}
      </p>
      <p className="crispy font-[family-name:var(--font-playfair)] italic text-sm text-[var(--color-text)] mb-2">
        {location}
      </p>
      {children}
    </div>
  )
}

function WindowContent({ id, invite, onOpenWindow }: { id: string; invite: InviteData | null; onOpenWindow: (id: string) => void }) {
  switch (id) {
    case 'home':
      return (
        <div className="relative overflow-hidden text-center" style={{ minHeight: 340 }}>
          <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
            {CONFETTI_PIECES.map((c, i) => (
              <div
                key={i}
                className="confetti-piece"
                style={{ left: c.left, width: c.size, height: c.size, backgroundColor: c.color, animationDelay: c.delay }}
              />
            ))}
          </div>
          <div className="relative z-10 flex flex-col items-center gap-3 px-6 py-5">
            <div className="flex items-center justify-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icons/home.png" width={24} height={24} alt="" className="shrink-0" />
              <span className="font-[family-name:var(--font-vt323)] text-2xl md:text-3xl tracking-widest text-[var(--color-primary)] leading-none">
                {invite ? `CONGRATULATIONS ${invite.display_name.toUpperCase()}!` : 'CONGRATULATIONS!'}
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icons/home.png" width={24} height={24} alt="" className="shrink-0" />
            </div>
            <div className="w-8 h-0.5 bg-[var(--color-accent)]" />
            <p className="crispy font-[family-name:var(--font-playfair)] italic text-sm text-[var(--color-text)]">
              {COPY.home.invitedLine}
            </p>
            <h1 className="crispy font-[family-name:var(--font-playfair)] italic font-normal text-4xl text-[var(--color-primary)] leading-tight">
              {COPY.home.names}
            </h1>
            <div className="relative overflow-hidden rounded" style={{ aspectRatio: '4/3', width: '100%', maxWidth: 280 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PLACE_PHOTOS.deerParkHouse.src}
                alt={PLACE_PHOTOS.deerParkHouse.label}
                className="w-full h-full object-cover"
                style={{ objectPosition: PLACE_PHOTOS.deerParkHouse.pos, imageRendering: 'pixelated' }}
              />
              <div
                className="absolute inset-0 flex flex-col items-center justify-center gap-1"
                style={{ background: 'rgba(13,31,60,0.5)' }}
              >
                <p className="font-[family-name:var(--font-vt323)] text-sm tracking-[0.2em] text-[var(--color-bg)]">
                  {COPY.home.photoDate}
                </p>
                <p className="crispy font-[family-name:var(--font-playfair)] italic text-xs text-[var(--color-bg)]/80">
                  {COPY.home.photoVenue}
                </p>
              </div>
            </div>
            <button
              onClick={() => onOpenWindow('rsvp')}
              className="bg-[var(--color-primary)] text-[var(--color-bg)] text-xl tracking-widest px-10 py-3 transition-transform hover:-translate-y-px active:translate-y-0 cursor-pointer font-[family-name:var(--font-vt323)]"
              style={{ boxShadow: '4px 4px 0 var(--color-accent)' }}
            >
              {COPY.home.rsvpButton}
            </button>
          </div>
        </div>
      )
    case 'rsvp':
      return <RsvpForm invite={invite} onOpenItinerary={() => onOpenWindow('itinerary')} />
    case 'stay': {
      const assignedTypes = Object.entries(invite?.room_counts ?? {})
        .filter(([, n]) => n > 0)
        .map(([type]) => type)
      const assignedRooms = assignedTypes.flatMap(type => {
        const info = roomInfo(type)
        return info ? [{ label: info.label as string, price: info.price as string, count: invite!.room_counts[type] }] : []
      })
      return assignedRooms.length > 0 ? (
        <div className="p-8">
          <h2 className="crispy font-[family-name:var(--font-playfair)] italic text-4xl text-[var(--color-primary)] mb-4">{COPY.stay.titleWithRoom}</h2>

          {/* Reserved room, framed as its own little keepsake card */}
          <div
            className="rounded-lg overflow-hidden border-2 border-[var(--color-accent)] mb-4"
            style={{ boxShadow: '3px 3px 0 rgba(224,123,90,0.25)' }}
          >
            <div className="relative" style={{ aspectRatio: '16/9' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PLACE_PHOTOS.deerParkAerial.src}
                alt={PLACE_PHOTOS.deerParkAerial.label}
                className="w-full h-full object-cover"
                style={{ objectPosition: PLACE_PHOTOS.deerParkAerial.pos, imageRendering: 'pixelated' }}
              />
              <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(13,31,60,0.55)' }}>
                <span className="font-[family-name:var(--font-vt323)] text-xl tracking-[0.2em] text-[var(--color-bg)] text-center px-4">
                  {COPY.stay.reservedBadge}
                </span>
              </div>
            </div>
            <div className="px-4 py-3 bg-[var(--color-surface)]">
              <p className="crispy font-[family-name:var(--font-playfair)] text-base text-[var(--color-muted)] leading-relaxed mb-3">
                {flow(COPY.stay.reservedIntro)}
              </p>
              {/* Room and rate on one line each, same hairline rows as the
                  rest of the site. The price is simply stated rather than
                  boxed off, but it is never more than a glance away. */}
              {assignedRooms.map((r, i) => (
                <div
                  key={i}
                  className="flex items-baseline justify-between gap-3 py-1.5 border-t border-[var(--color-text)]/10"
                >
                  <span className="crispy font-[family-name:var(--font-playfair)] text-base text-[var(--color-text)] min-w-0">
                    {r.label}{r.count > 1 ? ` × ${r.count}` : ''}
                  </span>
                  <span className="font-[family-name:var(--font-vt323)] text-base tracking-widest text-[var(--color-accent)] shrink-0">
                    {r.price.toUpperCase()}
                  </span>
                </div>
              ))}
              <p className="crispy font-[family-name:var(--font-playfair)] italic text-xs text-[var(--color-muted)] leading-snug mt-2">
                {flow(COPY.stay.rateNote)}
              </p>
            </div>
          </div>

          <p className="crispy font-[family-name:var(--font-playfair)] text-base text-[var(--color-muted)] leading-relaxed mb-5">
            {flow(COPY.stay.rateClosing)}
          </p>

          <h3 className="font-[family-name:var(--font-vt323)] text-xl tracking-widest text-[var(--color-primary)] mb-1">
            {COPY.stay.elsewhereHeading}
          </h3>
          <p className="crispy font-[family-name:var(--font-playfair)] text-sm text-[var(--color-muted)] leading-relaxed mb-4">
            {flow(COPY.stay.elsewhereIntro)}
          </p>
          <AlternativeAccommodation />
        </div>
      ) : (
        <div className="p-8">
          <h2 className="crispy font-[family-name:var(--font-playfair)] italic text-4xl text-[var(--color-primary)] mb-4">{COPY.stay.titleWithoutRoom}</h2>
          <p className="crispy font-[family-name:var(--font-playfair)] text-base text-[var(--color-muted)] mb-5 leading-relaxed">
            {flow(COPY.stay.noRoomIntro)}
          </p>
          <AlternativeAccommodation />
        </div>
      )
    }
    case 'itinerary':
      return (
        <div className="p-8">
          <h2 className="crispy font-[family-name:var(--font-playfair)] italic text-4xl text-[var(--color-primary)] mb-2">{COPY.itinerary.title}</h2>
          <p className="crispy font-[family-name:var(--font-playfair)] italic text-xs text-[var(--color-muted)] mb-5">
            {flow(COPY.itinerary.disclaimer)}
          </p>

          <DaySection day="FRIDAY" dateLabel="11TH JUNE" badge="optional" location={COPY.itinerary.friday.location}>
            {COPY.itinerary.friday.events.map(e => (
              <TimelineRow key={e.time} time={e.time} event={e.event} />
            ))}
          </DaySection>

          <DaySection day="SATURDAY" dateLabel="12TH JUNE" badge="main" location={COPY.itinerary.saturday.location}>
            <div className="mb-2 px-3 py-2 border-l-4" style={{ borderColor: 'var(--color-accent)', background: 'rgba(224,123,90,0.08)' }}>
              <p className="font-[family-name:var(--font-vt323)] text-xs tracking-widest leading-snug text-[var(--color-accent)]">
                {flow(COPY.itinerary.lunchWarning)}
              </p>
            </div>
            {COPY.itinerary.saturday.events.map(e => (
              <TimelineRow key={e.time} time={e.time} event={e.event} />
            ))}
          </DaySection>

          <DaySection day="SUNDAY" dateLabel="13TH JUNE" badge="optional" location={invite?.sunday_venue_short ?? COPY.itinerary.sunday.locationFallback}>
            {COPY.itinerary.sunday.events.map(e => (
              <TimelineRow key={e.time} time={e.time} event={e.event} />
            ))}
          </DaySection>
        </div>
      )
    case 'travel':
      return (
        <div className="p-8">
          <h2 className="crispy font-[family-name:var(--font-playfair)] italic text-4xl text-[var(--color-primary)] mb-4">{COPY.travel.title}</h2>

          <EmbeddedMap query="Deer Park Country House, Honiton, Devon" label="FIND DEER PARK" />
          <p className="text-center mb-5">
            <MapLink query="Deer Park Country House, Honiton, Devon" label="OPEN DEER PARK IN MAPS" />
          </p>

          <div className="mb-5">
            <h3 className="font-[family-name:var(--font-vt323)] text-xl tracking-widest text-[var(--color-primary)] mb-1">
              {COPY.travel.britainHeading}
            </h3>
            <p className="crispy font-[family-name:var(--font-playfair)] text-sm text-[var(--color-muted)] leading-relaxed mb-2">
              {renderCopy(COPY.travel.britainTrains)}
            </p>
            <p className="crispy font-[family-name:var(--font-playfair)] text-sm text-[var(--color-muted)] leading-relaxed mb-2">
              {renderCopy(COPY.travel.britainWales)}
            </p>
            <div className="flex gap-3 flex-wrap">
              <MapLink query="Tiverton Parkway railway station" label="TIVERTON PARKWAY" />
              <MapLink query="Honiton railway station" label="HONITON STATION" />
              <MapLink query="Cranbrook railway station Devon" label="CRANBROOK STATION" />
            </div>
          </div>

          <div className="mb-5">
            <h3 className="font-[family-name:var(--font-vt323)] text-xl tracking-widest text-[var(--color-primary)] mb-1">
              {COPY.travel.irelandHeading}
            </h3>
            <p className="crispy font-[family-name:var(--font-playfair)] text-sm text-[var(--color-muted)] leading-relaxed mb-2">
              {renderCopy(COPY.travel.ireland)}
            </p>
            <div className="flex gap-3 flex-wrap">
              <MapLink query="Bristol Airport" label="BRISTOL AIRPORT" />
              <MapLink query="Exeter Airport" label="EXETER AIRPORT" />
            </div>
          </div>

          <div>
            <h3 className="font-[family-name:var(--font-vt323)] text-xl tracking-widest text-[var(--color-primary)] mb-1">
              {COPY.travel.elsewhereHeading}
            </h3>
            <p className="crispy font-[family-name:var(--font-playfair)] text-sm text-[var(--color-muted)] leading-relaxed">
              {renderCopy(COPY.travel.elsewhere)}
            </p>
          </div>

          <div className="mt-5">
            <h3 className="font-[family-name:var(--font-vt323)] text-xl tracking-widest text-[var(--color-primary)] mb-1">
              {COPY.travel.taxisHeading}
            </h3>
            <p className="crispy font-[family-name:var(--font-playfair)] text-sm text-[var(--color-muted)] leading-relaxed mb-3">
              {renderCopy(COPY.travel.taxisIntro)}
            </p>
            <div className="border border-[var(--color-text)]/15 rounded-md overflow-hidden">
              {COPY.travel.taxis.map((t, i) => (
                <div
                  key={t.name}
                  className={`flex items-baseline justify-between gap-3 px-3 py-2 ${i === 0 ? 'bg-[var(--color-accent)]/10' : ''} ${i > 0 ? 'border-t border-[var(--color-text)]/10' : ''}`}
                >
                  <span className="min-w-0">
                    <span className="crispy font-[family-name:var(--font-playfair)] text-base text-[var(--color-text)]">
                      {t.name}
                    </span>
                    <span className="block font-[family-name:var(--font-vt323)] text-[11px] tracking-widest text-[var(--color-muted)]">
                      {t.note.toUpperCase()}
                    </span>
                  </span>
                  <a
                    href={`tel:${t.tel.replace(/\s/g, '')}`}
                    className="font-[family-name:var(--font-vt323)] text-sm tracking-widest text-[var(--color-primary)] underline underline-offset-2 shrink-0"
                  >
                    {t.tel}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    case 'faq':
      return (
        <div className="p-8">
          <h2 className="crispy font-[family-name:var(--font-playfair)] italic text-4xl text-[var(--color-primary)] mb-4">{COPY.faq.title}</h2>
          {COPY.faq.questions.map(item => (
            <FaqItem key={item.q} q={item.q} a={renderCopy(item.a)} />
          ))}
        </div>
      )
    case 'whattodo':
      return (
        <div className="p-8">
          <h2 className="crispy font-[family-name:var(--font-playfair)] italic text-4xl text-[var(--color-primary)] mb-2">{COPY.whatToDo.title}</h2>
          <p className="crispy font-[family-name:var(--font-playfair)] text-sm text-[var(--color-muted)] leading-relaxed mb-5">
            {flow(COPY.whatToDo.intro)}
          </p>

          {COPY.whatToDo.sections.map(section => (
            <div key={section.heading} className="mb-5 last:mb-0">
              <h3 className="font-[family-name:var(--font-vt323)] text-xl tracking-widest text-[var(--color-primary)] mb-1">
                {section.heading.toUpperCase()}
              </h3>
              <p className="crispy font-[family-name:var(--font-playfair)] text-sm text-[var(--color-muted)] leading-relaxed mb-2">
                {renderCopy(section.body)}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {section.places.map(place => (
                  <MapLink key={place.name} query={place.mapQuery} label={place.name.toUpperCase()} />
                ))}
                {section.heading === 'Walks' && COPY.whatToDo.walkLinks.map(link => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-[family-name:var(--font-vt323)] text-xs tracking-widest text-[var(--color-primary)] underline underline-offset-2"
                  >
                    🥾 {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      )
    case 'secret':
      return <BreakoutGame invite={invite} />
    default:
      return null
  }
}

export default function DesktopPage() {
  const [windows, setWindows] = useState<WinState[]>(
    WINDOWS_CONFIG.map((w) => ({
      ...w,
      isOpen: false,
      zIndex: 0,
      spawnPosition: FALLBACK_POSITIONS[w.id],
    }))
  )
  const maxZRef = useRef(1)
  const [phase, setPhase] = useState<'loading' | 'dissolving' | 'done'>('loading')
  const [zooming, setZooming] = useState<Record<string, { x: number; y: number; w: number; h: number }>>({})
  const [clock, setClock] = useState<string | null>(null)
  const [invite, setInvite] = useState<InviteData | null>(null)

  useEffect(() => {
    function tick() {
      const now = new Date()
      const dd   = String(now.getDate()).padStart(2, '0')
      const mm   = String(now.getMonth() + 1).padStart(2, '0')
      const yyyy = now.getFullYear()
      const hh   = String(now.getHours()).padStart(2, '0')
      const min  = String(now.getMinutes()).padStart(2, '0')
      setClock(`${dd}_${mm}_${yyyy} ${hh}:${min}`)
    }
    tick()
    const id = setInterval(tick, 60000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    fetch('/api/me')
      .then((r) => (r.ok ? (r.json() as Promise<InviteData>) : null))
      .then((data) => {
        if (!data) return
        setInvite(data)
      })
      .catch(() => {})
  }, [])

  // Warm the cache for in-window photos and taskbar icons while the loading screen runs
  useEffect(() => {
    const srcs = [...PLACE_PHOTO_SRCS, ...WINDOWS_CONFIG.map((w) => w.icon)]
    srcs.forEach((src) => { const img = new Image(); img.src = src })
  }, [])

  useEffect(() => {
    const W = window.innerWidth
    const isMobile = W < 768

    maxZRef.current = 1
    setWindows((ws) =>
      ws.map((w) => {
        let x: number, y: number
        if (isMobile) {
          // With max-width: calc(100vw - 80px), the window is 80px narrower than
          // the viewport, leaving 80px total horizontal room. Centre is at x=40.
          // Offsets of ±20 keep both edges at least 20px from the screen boundary.
          x = 40 + MOBILE_STAGGER[w.id].x
          y = MOBILE_STAGGER[w.id].y
        } else {
          x = Math.max(10, (W - getWidth(w.id)) / 2 + STAGGER[w.id].x)
          y = Math.max(20, 60 + STAGGER[w.id].y)
        }
        return {
          ...w,
          isOpen: false,
          zIndex: 0,
          spawnPosition: { x, y },
        }
      })
    )
  }, [])

  function focusWindow(id: string) {
    maxZRef.current += 1
    const next = maxZRef.current
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, zIndex: next } : w)))
  }

  // Rough target for the wireframe to expand into. The real window sizes itself
  // to its content, so this only needs to be close enough to read as the effect.
  function zoomTarget(id: string, spawn: { x: number; y: number }) {
    const availH = window.innerHeight - spawn.y - 96
    const h = Math.max(220, Math.min(id === 'home' ? 460 : 520, availH))
    return { x: spawn.x, y: spawn.y, w: getWidth(id), h }
  }

  function openWindow(id: string) {
    const win = windows.find((w) => w.id === id)
    if (!win) return
    setZooming((z) => ({ ...z, [id]: zoomTarget(id, win.spawnPosition) }))
  }

  function finishZoom(id: string) {
    setZooming((z) => {
      const next = { ...z }
      delete next[id]
      return next
    })
    maxZRef.current += 1
    const z = maxZRef.current
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, isOpen: true, zIndex: z } : w)))
  }

  function toggleWindow(id: string) {
    const win = windows.find((w) => w.id === id)
    if (win?.isOpen) {
      setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, isOpen: false } : w)))
    } else if (!zooming[id]) {
      openWindow(id)
    }
  }

  function closeWindow(id: string) {
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, isOpen: false } : w)))
  }

  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{
        backgroundImage: "url('/background/pacific-breeze.png')",
        backgroundRepeat: 'repeat',
        imageRendering: 'pixelated',
      }}
    >
      {phase === 'loading' && <LoadingScreen onComplete={() => setPhase('dissolving')} />}

      {phase === 'dissolving' && (
        <PixelDissolveOut
          onDone={() => {
            setPhase('done')
            openWindow('home')
          }}
        />
      )}

      {Object.entries(zooming).map(([id, to]) => (
        <WireframeZoom key={id} to={to} onDone={() => finishZoom(id)} />
      ))}

      {phase !== 'loading' && (
        <>
          <TopBar clock={clock} invite={invite} />
          <div className="absolute inset-0 pt-7 pb-20 overflow-hidden">
            {windows.map((w) =>
              !w.isOpen ? null : (
                <DraggableWindow
                  key={w.id}
                  id={w.id}
                  title={w.title}
                  icon={w.icon}
                  initialPosition={w.spawnPosition}
                  zIndex={w.zIndex}
                  onClose={() => closeWindow(w.id)}
                  onFocus={() => focusWindow(w.id)}
                  width={getWidth(w.id)}
                  noScroll={w.id === 'secret'}
                >
                  <WindowContent id={w.id} invite={invite} onOpenWindow={toggleWindow} />
                </DraggableWindow>
              )
            )}
          </div>
          <Taskbar
            items={windows.map((w) => ({ id: w.id, label: w.label, icon: w.icon, isOpen: w.isOpen }))}
            onToggle={toggleWindow}
          />
        </>
      )}
    </div>
  )
}
