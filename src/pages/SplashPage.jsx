import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'
import Footer from '../components/Footer'

/* ── Pinned scroll steps ── */
const STEPS = [
  { num: '01', icon: '🗺️', heading: 'Open Findy',        desc: 'Launch the app and let it sense your location — instantly see what is alive around you.' },
  { num: '02', icon: '🔍', heading: 'Browse & Discover',  desc: 'Filter by food, workers, live vendors. Every result is real, local, and near.' },
  { num: '03', icon: '🤝', heading: 'Connect & Go',       desc: 'Message directly, read community reviews, get directions. Discovery becomes connection.' },
  { num: '04', icon: '⭐', heading: 'Rate & Share',       desc: 'Leave reviews, save favourites, share hidden gems. Together we map authenticity.' },
]

const FEATURES = [
  { num: '01', title: 'Real-time Location Broadcast',   desc: 'Vendors go live with one tap. Geolocation places them on the discovery feed for everyone nearby, instantly.' },
  { num: '02', title: 'Community Reviews',               desc: 'Ratings from real neighbours. Not inflated, not anonymous — trusted local opinions.' },
  { num: '03', title: 'Skill Marketplace',               desc: 'Electricians, plumbers, painters — find skilled workers by proximity and profession instantly.' },
  { num: '04', title: 'No Algorithms. Pure Discovery.', desc: 'No paid placements, no hidden boosts. Your distance is the only ranking factor. Local wins.' },
]

export default function SplashPage() {
  const revealRef   = useScrollReveal()
  const pinnedRef   = useRef(null)
  const splitRef    = useRef(null)
  const pbarRef     = useRef(null)
  const [activeStep, setActiveStep] = useState(0)

  /* ── progress bar ── */
  useEffect(() => {
    const onScroll = () => {
      const st = window.scrollY
      const max = document.body.scrollHeight - window.innerHeight
      if (pbarRef.current) pbarRef.current.style.width = (st / max * 100) + '%'
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── pinned section driver ── */
  useEffect(() => {
    const onScroll = () => {
      const el = pinnedRef.current
      if (!el) return
      const rect      = el.getBoundingClientRect()
      const scrolled  = Math.max(0, -rect.top)
      const totalScroll = el.offsetHeight - window.innerHeight
      const prog      = Math.min(1, scrolled / totalScroll)
      setActiveStep(Math.min(STEPS.length - 1, Math.floor(prog * STEPS.length)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── split-text word lighter ── */
  useEffect(() => {
    const el = splitRef.current
    if (!el) return
    // Wrap words
    const raw = el.textContent
    const words = raw.split(/\s+/).filter(Boolean)
    el.innerHTML = words.map((w, i) =>
      `<span class="split-word${w === 'bridges' ? ' accent' : ''}" data-i="${i}">${w}</span>`
    ).join(' ')

    const spans = [...el.querySelectorAll('.split-word')]
    const onScroll = () => {
      const r    = el.getBoundingClientRect()
      const prog = Math.max(0, Math.min(1, (window.innerHeight - r.top) / (window.innerHeight + r.height)))
      const lit  = Math.floor(prog * spans.length * 1.6)
      spans.forEach((s, i) => s.classList.toggle('lit', i < lit))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── counter ── */
  useEffect(() => {
    let done = false
    const counters = document.querySelectorAll('[data-count]')
    const onScroll = () => {
      if (done) return
      const first = counters[0]
      if (!first) return
      if (first.getBoundingClientRect().top < window.innerHeight * 0.85) {
        done = true
        counters.forEach(el => {
          const target = +el.dataset.count
          const start  = performance.now()
          const dur    = 1600
          const tick = (now) => {
            const p    = Math.min(1, (now - start) / dur)
            const ease = 1 - Math.pow(1 - p, 3)
            el.textContent = Math.round(ease * target).toLocaleString()
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        })
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div ref={revealRef} style={{ fontFamily: 'DM Sans, sans-serif' }}>
      <div className="progress-bar" ref={pbarRef} />

      {/* ══ HERO ══════════════════════════════════════════════════ */}
      <section style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '120px 40px 80px',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* bg shapes */}
        <div style={{ position: 'absolute', width: 520, height: 520, borderRadius: '50%', background: 'var(--mint)', opacity: 0.05, top: -180, right: -120, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', width: 320, height: 320, borderRadius: '50%', background: 'var(--mint)', opacity: 0.06, bottom: -80, left: -80, pointerEvents: 'none' }} />

        {/* tag */}
        <div style={{
          fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
          color: 'var(--muted)', marginBottom: 32,
          display: 'flex', alignItems: 'center', gap: 12,
          opacity: 0, transform: 'translateY(20px)',
          animation: 'fadeUp 0.8s 0.2s forwards',
        }}>
          <span style={{ display: 'block', width: 32, height: 1, background: 'var(--muted)' }} />
          Location-based discovery
          <span style={{ display: 'block', width: 32, height: 1, background: 'var(--muted)' }} />
        </div>

        {/* hero title — word-by-word */}
        <h1 style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: 'clamp(56px, 11vw, 128px)',
          lineHeight: 0.9, letterSpacing: '-0.04em',
          color: 'var(--ink)', marginBottom: 0,
        }}>
          {[
            { words: ['Find'], delay: [0.3] },
            { words: ["what's", 'near'],    delay: [0.45, 0.55] },
            { words: ['you.'],              delay: [0.65] },
          ].map((line, li) => (
            <span key={li} style={{ display: 'block', overflow: 'hidden' }}>
              {line.words.map((w, wi) => (
                <span key={wi} style={{
                  display: 'inline-block',
                  color: w === "what's" ? 'var(--mint)' : 'var(--ink)',
                  marginRight: wi < line.words.length - 1 ? '0.25em' : 0,
                  opacity: 0, transform: 'translateY(110%)',
                  animation: `wordUp 0.9s cubic-bezier(0.16,1,0.3,1) ${line.delay[wi]}s forwards`,
                }}>{w}</span>
              ))}
            </span>
          ))}
        </h1>

        <p style={{
          fontSize: 16, color: 'var(--muted)', maxWidth: 380,
          lineHeight: 1.65, marginTop: 40,
          opacity: 0, animation: 'fadeUp 0.8s 0.9s forwards',
        }}>
          Discover local vendors, skilled workers, and hidden gems — all within walking distance.
        </p>

        <div style={{
          display: 'flex', gap: 12, marginTop: 40, flexWrap: 'wrap', justifyContent: 'center',
          opacity: 0, animation: 'fadeUp 0.8s 1.1s forwards',
        }}>
          <Link to="/home" className="btn-primary" style={{ fontSize: 15, padding: '14px 30px' }}>Explore Now</Link>
          <Link to="/signup" className="btn-outline" style={{ fontSize: 15, padding: '14px 30px' }}>Join Findy</Link>
        </div>

        {/* scroll hint */}
        <div style={{
          position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          opacity: 0, animation: 'fadeUp 0.8s 1.4s forwards',
        }}>
          <span style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--muted)' }}>Scroll</span>
          <div style={{ width: 1, height: 52, background: 'var(--border)', position: 'relative', overflow: 'hidden' }}>
            <div className="scroll-line" style={{ position: 'absolute', inset: 0 }} />
          </div>
        </div>
      </section>

      {/* ══ MARQUEE ════════════════════════════════════════════════ */}
      <div style={{
        padding: '28px 0',
        borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)',
        overflow: 'hidden', background: 'var(--bg)',
      }}>
        <div className="marquee-track" style={{ display: 'flex', gap: 48, whiteSpace: 'nowrap' }}>
          {['Findy', '·', 'Vendors', '·', 'Workers', '·', 'Discover', '·', 'Near You', '·',
            'Findy', '·', 'Vendors', '·', 'Workers', '·', 'Discover', '·', 'Near You', '·'].map((item, i) => (
            <span key={i} style={{
              fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 28,
              color: item === '·' ? 'var(--mint)' : item === 'Findy' || item === 'Discover' ? 'var(--ink)' : 'transparent',
              WebkitTextStroke: item === '·' || item === 'Findy' || item === 'Discover' ? 'none' : '1px var(--border)',
              letterSpacing: '-0.02em', flexShrink: 0,
            }}>{item}</span>
          ))}
        </div>
      </div>

      {/* ══ REVEAL SECTION 1 ═══════════════════════════════════════ */}
      <section style={{ padding: '120px 40px' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 60, alignItems: 'center', maxWidth: 960, margin: '0 auto',
        }}>
          <div>
            <div className="section-label sr" style={{ marginBottom: 16 }}>For explorers</div>
            <h2 className="sr d1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 'clamp(32px,5vw,52px)', letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 20 }}>
              Your city.<br />Fully explored.
            </h2>
            <p className="sr d2" style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 28 }}>
              Browse listings, see who's live near you, and discover authentic local experiences that big platforms miss. Every street has a story.
            </p>
            <Link to="/home" className="btn-primary sr d3">Start Exploring</Link>
          </div>
          <div className="card sr-scale d2" style={{
            aspectRatio: '4/3', display: 'flex', alignItems: 'center',
            justifyContent: 'center', flexDirection: 'column', gap: 12,
            background: 'var(--mint-soft)',
          }}>
            <div style={{ fontSize: 52 }}>📍</div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--ink)', fontSize: 15 }}>12 places nearby</div>
            <div style={{ fontSize: 13, color: 'var(--muted)' }}>within 800m</div>
          </div>
        </div>
      </section>

      {/* ══ PINNED SCROLL STEPS ════════════════════════════════════ */}
      <section ref={pinnedRef} style={{ minHeight: '400vh', position: 'relative' }}>
        <div style={{
          position: 'sticky', top: 0, height: '100vh', overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'var(--surface)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)',
        }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: 700, padding: '0 40px', textAlign: 'center', minHeight: 400 }}>
            {STEPS.map((step, i) => (
              <div
                key={i}
                style={{
                  position: i === 0 ? 'relative' : 'absolute',
                  inset: 0,
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  padding: '0 40px',
                }}
                className={`pin-step${activeStep === i ? ' active' : activeStep > i ? ' exit' : ''}`}
              >
                <div style={{ fontSize: 52, marginBottom: 20 }}>{step.icon}</div>
                <div className="section-label" style={{ marginBottom: 14 }}>Step {step.num}</div>
                <h2 style={{
                  fontFamily: 'Syne, sans-serif', fontWeight: 800,
                  fontSize: 'clamp(36px, 7vw, 76px)',
                  letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: 20, color: 'var(--ink)',
                }}>{step.heading}</h2>
                <p style={{ fontSize: 16, color: 'var(--muted)', maxWidth: 460, lineHeight: 1.65 }}>{step.desc}</p>
              </div>
            ))}

            {/* step dots */}
            <div style={{
              position: 'absolute', bottom: -60, left: '50%', transform: 'translateX(-50%)',
              display: 'flex', gap: 8,
            }}>
              {STEPS.map((_, i) => (
                <div key={i} style={{
                  height: 6, borderRadius: 3,
                  background: activeStep === i ? 'var(--mint)' : 'var(--border)',
                  width: activeStep === i ? 24 : 6,
                  transition: 'width 0.3s, background 0.3s',
                }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ SPLIT TEXT ════════════════════════════════════════════ */}
      <section style={{ padding: '120px 40px', maxWidth: 900, margin: '0 auto' }}>
        <p
          ref={splitRef}
          style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 700,
            fontSize: 'clamp(26px, 4.5vw, 50px)',
            lineHeight: 1.25, letterSpacing: '-0.02em',
          }}
        >
          Findy bridges the gap between curious people and the authentic local world that surrounds them every single day.
        </p>
      </section>

      
      {/* ══ HORIZONTAL CARDS ══════════════════════════════════════ */}
      <section style={{ padding: '80px 0' }}>
        <h2 className="sr" style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 700,
          fontSize: 'clamp(28px, 4vw, 42px)',
          letterSpacing: '-0.02em',
          padding: '0 40px', marginBottom: 36,
        }}>Everything near you</h2>
        <div style={{
          display: 'flex', gap: 20, padding: '0 40px',
          overflowX: 'auto', scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
        }}>
          {[
            { title: 'Food Stalls',   desc: 'Authentic street food, local dhabas, and neighbourhood cafes you won\'t find on delivery apps.',  tag: 'Eat local'  },
            {  title: 'Electricians',  desc: 'Verified, rated, available. Hire skilled electricians within minutes of your location.',            tag: 'Hire now'   },
            {  title: 'Parks & Places',desc: 'Discover parks, hidden courtyards, game zones, and cultural spots no map app highlights.',          tag: 'Explore'    },
            {title: 'Plumbers',      desc: 'Community-vetted plumbers with real reviews from your actual neighbours.',                          tag: 'Hire now'   },
            {  title: 'Local Shops',  desc: 'Boutique stores, family-run businesses, and specialty shops — all going live on Findy.',            tag: 'Shop local' },
            {  title: 'Health & Care', desc: 'Clinics, pharmacies, and wellness centres within walking distance, mapped in real time.',           tag: 'Stay safe'  },
          ].map((card, i) => (
            <div key={i} className="card" style={{
              flex: '0 0 288px', scrollSnapAlign: 'start', padding: 28,
            }}>
              <div style={{ fontSize: 36, marginBottom: 18 }}>{card.icon}</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 20, letterSpacing: '-0.02em', marginBottom: 10 }}>{card.title}</div>
              <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 16 }}>{card.desc}</p>
              <span className="badge-mint">{card.tag}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ══ REVEAL SECTION 2 — VENDORS ════════════════════════════ */}
      <section style={{ padding: '120px 40px' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 60, alignItems: 'center', maxWidth: 960, margin: '0 auto',
        }}>
          <div className="card sr-scale d1" style={{
            aspectRatio: '4/3', display: 'flex', alignItems: 'center',
            justifyContent: 'center', flexDirection: 'column', gap: 12,
            background: 'var(--mint-soft)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="live-dot" /><span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15, color: 'var(--ink)' }}>You are Live</span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--muted)' }}>38 people nearby can see you</div>
          </div>
          <div>
            <div className="section-label sr" style={{ marginBottom: 16 }}>For vendors</div>
            <h2 className="sr d1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 'clamp(32px,5vw,52px)', letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 20 }}>
              Go Live.<br />Get Seen.
            </h2>
            <p className="sr d2" style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 28 }}>
              Hit Go Live — your shop broadcasts to everyone nearby in real time. No algorithms, no pay-to-rank. Just pure local visibility.
            </p>
            <Link to="/vendor-register" className="btn-primary sr d3">Register Your Shop</Link>
          </div>
        </div>
      </section>

      {/* ══ FEATURE LIST ══════════════════════════════════════════ */}
      <section style={{ padding: '60px 40px 100px', maxWidth: 900, margin: '0 auto' }}>
        {FEATURES.map((f, i) => (
          <div
            key={i}
            className="feat-item"
            style={{
              display: 'flex', alignItems: 'flex-start', gap: 32,
              padding: '32px 0',
              borderBottom: '1px solid var(--line)',
              opacity: 0, transform: 'translateX(-30px)',
              transition: `opacity 0.7s ${i * 0.08}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s`,
            }}
          >
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 13, color: 'var(--mint)', width: 28, flexShrink: 0, paddingTop: 3 }}>{f.num}</div>
            <div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em', marginBottom: 8 }}>{f.title}</div>
              <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65 }}>{f.desc}</div>
            </div>
          </div>
        ))}
      </section>

      {/* ══ CTA ═══════════════════════════════════════════════════ */}
      <section style={{ padding: '140px 40px', textAlign: 'center', background: 'var(--ink)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'var(--mint)', opacity: 0.07, top: -200, left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 className="sr" style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 800,
            fontSize: 'clamp(40px, 8vw, 90px)',
            letterSpacing: '-0.04em', lineHeight: 0.95, marginBottom: 32,
            color: 'var(--bg)',
          }}>
            <span style={{ color: 'var(--mint)' }}>Discover</span><br />your block.
          </h2>
          <p className="sr d2" style={{ fontSize: 16, color: 'rgba(255,255,255,0.45)', maxWidth: 400, margin: '0 auto 40px', lineHeight: 1.65 }}>
            Join thousands already exploring what's real, what's local, what's near.
          </p>
          <Link to="/signup" className="btn-primary sr d3" style={{ fontSize: 15, padding: '16px 36px' }}>
            Start Exploring Free
          </Link>
        </div>
      </section>

      <div style={{ background: 'var(--ink)' }}>
        <Footer />
      </div>

      <style>{`
        @keyframes wordUp  { to { opacity:1; transform:translateY(0); } }
        @keyframes fadeUp  { to { opacity:1; transform:translateY(0); } }
        .feat-item.visible { opacity:1 !important; transform:translateX(0) !important; }
        section:has(.sr) { overflow: visible; }
      `}</style>
    </div>
  )
}