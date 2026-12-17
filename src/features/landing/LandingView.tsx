import { useState, useEffect, useRef } from 'react'
import { sortedEvents } from '../../shared/store/selectors'
import { useGahm } from '../../shared/store/storeContext'
import { communities } from '../../shared/data/demoData'
import EthicsModal from '../../shared/components/EthicsModal'
import CommunityMapView from '../map/CommunityMapView'
import MethodologyView from './MethodologyView'
import logoImg from '../../shared/img/logo.png'
interface LandingViewProps {
  onStartTour: () => void
  onExplore: () => void
}

export default function LandingView({ onStartTour, onExplore }: LandingViewProps) {
  const [currentView, setCurrentView] = useState<'overview' | 'methodology'>(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#methodology') {
      return 'methodology'
    }
    return 'overview'
  })
  const [showEthics, setShowEthics] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  const { state } = useGahm()
  const corridorActivity = communities.map(({ name }) => {
    const active = state.events.filter(event =>
      event.community === name && !['resolved', 'dismissed'].includes(event.status)
    )
    const peak = sortedEvents(active)[0]
    return {
      community: name,
      zone: peak?.sensor_zone ?? name,
      riskLevel: peak?.risk_level ?? 'low',
      count: active.length,
    }
  })

  // Video Background State & Ref
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  const toggleVideoPlay = () => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      void videoRef.current.play().catch(() => setIsVideoPlaying(false))
    } else {
      videoRef.current.pause()
      setIsVideoPlaying(false)
    }
  }

  // Hash sync for deep linking (#methodology)
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#methodology' || window.location.hash.startsWith('#methodology')) {
        setCurrentView('methodology')
      } else if (!window.location.hash) {
        setCurrentView('overview')
      }
    }
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  const handleOpenMethodology = () => {
    window.location.hash = 'methodology'
    setCurrentView('methodology')
  }

  const handleBackFromMethodology = () => {
    window.location.hash = ''
    setCurrentView('overview')
  }

  // Scroll progress indicator for the story's reading position
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!showEthics) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [showEthics])

  if (currentView === 'methodology') {
    return <MethodologyView onBack={handleBackFromMethodology} />
  }

  return (
    <div className="relative min-h-dvh bg-[#FDFBF7] font-sans text-[#1A202C] selection:bg-[#123524] selection:text-white">
      {/* Scroll progress bar */}
      <div className="fixed inset-x-0 top-0 z-[70] h-1 bg-transparent" aria-hidden="true">
        <div
          className="h-full origin-left bg-gradient-to-r from-[#123524] to-[#C05621] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Background Decorative Pattern & Ambient Glows */}
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(#123524_0.8px,transparent_0.8px)] [background-size:28px_28px] opacity-[0.07]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 top-20 z-0 h-96 w-96 rounded-full bg-[#123524]/10 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-1/3 z-0 h-[30rem] w-[30rem] rounded-full bg-[#C05621]/10 blur-[150px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-10 bottom-1/4 z-0 h-[28rem] w-[28rem] rounded-full bg-[#123524]/8 blur-[140px]"
        aria-hidden="true"
      />

      {/* Ethics Modal */}
      {showEthics && <EthicsModal onClose={() => setShowEthics(false)} />}

      {/* Top Header */}
      <header className="sticky top-0 z-50 border-b border-[#E8E2D5] bg-[#FDFBF7]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Lockup with Full Name */}
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="WildSense Logo" className="h-10 w-10 sm:h-11 sm:w-11 object-contain rounded-xl shadow-xs shrink-0" />
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-[#123524] sm:text-2xl leading-none">
                WildSense
              </span>
              <span className="hidden sm:block text-sm font-bold text-[#C05621] leading-tight">
                Wildlife Conflict Risk Engine · by GAHM
              </span>
            </div>
          </div>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setShowEthics(true)}
              className="hidden md:inline-flex items-center gap-1.5 rounded-xl border border-[#E8E2D5] bg-white px-3.5 py-2 text-sm font-bold text-[#123524] shadow-2xs transition-all hover:bg-[#F6F2EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123524]"
            >
              <svg className="h-4 w-4 text-emerald-800 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              <span>Ethics</span>
            </button>

            <button
              type="button"
              onClick={handleOpenMethodology}
              className="hidden md:inline-flex items-center gap-1.5 rounded-xl border border-[#E8E2D5] bg-white px-3.5 py-2 text-sm font-bold text-[#123524] shadow-2xs transition-all hover:bg-[#F6F2EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123524]"
            >
              <svg className="h-4 w-4 text-[#C05621]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
              <span>Methodology</span>
            </button>

              <button
                type="button"
                onClick={onStartTour}
                className="rounded-xl border border-[#123524] bg-[#123524] px-4 py-2 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1B4D3E] sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123524]"
              >
                Guided demo
              </button>
          </div>
        </div>
      </header>

      {/* Hero Section with Video Background and Wave Divider */}
      <section className="relative w-full overflow-hidden bg-[#0A1A12] text-white pt-6 sm:pt-10 pb-28 sm:pb-36 md:pb-44 lg:pb-48">
        {/* Background video */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
          <video
            ref={videoRef}
            onPlay={() => setIsVideoPlaying(true)}
            onPause={() => setIsVideoPlaying(false)}
            autoPlay={!window.matchMedia("(prefers-reduced-motion: reduce)").matches}
            loop
            muted
            playsInline
            className="h-full w-full object-cover opacity-45 sm:opacity-50 transition-opacity duration-700 scale-105"
          >
            <source src={import.meta.env.BASE_URL + "videos/hero-wildlife.webm"} type="video/webm" />
          </video>
          {/* Subtle gradient scrim & vignette overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1A12]/85 via-[#0A1A12]/50 to-[#0A1A12]/95" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,26,18,0.85)_100%)]" />
        </div>

        {/* Video Play/Pause toggle in corner */}
        <button
          type="button"
          onClick={toggleVideoPlay}
          aria-label={isVideoPlaying ? 'Pause background video' : 'Play background video'}
          className="absolute right-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-semibold text-white/80 backdrop-blur-md transition-all hover:bg-black/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          {isVideoPlaying ? (
            <>
              <svg className="h-3.5 w-3.5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
              <span className="hidden sm:inline">Pause Video</span>
            </>
          ) : (
            <>
              <svg className="h-3.5 w-3.5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              <span className="hidden sm:inline">Play Video</span>
            </>
          )}
        </button>

        {/* Hero Content Container */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8 space-y-6">
          {/* Huge Transparent Hero Logo */}
          <div className="flex flex-col items-center justify-center gap-4">
            <img
              src={logoImg}
              alt="WildSense Logo"
              className="h-40 w-auto sm:h-52 md:h-60 max-w-full object-contain select-none transition-transform duration-300 hover:scale-105 filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
            />

            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-black/50 backdrop-blur-md px-4 py-1.5 text-sm font-bold text-emerald-300 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>WildSense: Wildlife Conflict Risk Engine · by GAHM</span>
            </div>
          </div>

          <h1 className="mx-auto max-w-4xl text-3xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.15] drop-shadow-md">
            Assess Human-Wildlife Conflict Risk <br className="hidden sm:inline" />
            <span className="text-[#F6AD55]">Before Encounters Escalate</span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-neutral-200 sm:text-xl drop-shadow-sm">
            Review eight simulated detections in southern India. See why one herd gets priority, then decide how a ranger should respond.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 pt-2">
            <button
              type="button"
              onClick={onStartTour}
              className="w-full rounded-xl bg-emerald-600 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-emerald-950/50 transition-all hover:bg-emerald-500 hover:shadow-emerald-600/30 sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 disabled:opacity-50"
            >
              Start guided demo
            </button>
            <button
              type="button"
              onClick={onExplore}
              className="w-full rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-base font-bold text-white backdrop-blur-md shadow-xs transition-all hover:bg-white/20 hover:border-white/50 sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Open dashboard
            </button>
          </div>

          {/* Key Stats Banner */}
          <div className="mt-14 grid grid-cols-2 gap-4 rounded-3xl border border-[#E8E2D5] bg-white/95 p-6 shadow-2xl backdrop-blur-md sm:grid-cols-4 sm:p-8 text-[#1A202C]">
            <div className="space-y-1 border-r border-[#E8E2D5]/60 pr-2">
              <div className="text-3xl font-black text-[#123524]">14</div>
              <div className="text-sm font-bold text-neutral-500 uppercase tracking-wider">
                Tour steps
              </div>
              <div className="text-xs text-neutral-600">Ranger walkthrough</div>
            </div>

            <div className="space-y-1 border-r border-[#E8E2D5]/60 pr-2">
              <div className="text-3xl font-black text-[#C05621]">8</div>
              <div className="text-sm font-bold text-neutral-500 uppercase tracking-wider">
                Detections
              </div>
              <div className="text-xs text-neutral-600">Simulated incidents</div>
            </div>

            <div className="space-y-1 border-r border-[#E8E2D5]/60 pr-2">
              <div className="text-3xl font-black text-[#123524]">3</div>
              <div className="text-sm font-bold text-neutral-500 uppercase tracking-wider">
                Communities
              </div>
              <div className="text-xs text-neutral-600">Near the reserve</div>
            </div>

            <div className="space-y-1">
              <div className="text-3xl font-black text-[#C05621]">7 Signals</div>
              <div className="text-sm font-bold text-neutral-500 uppercase tracking-wider">
                Multi-Factor Engine
              </div>
              <div className="text-xs text-neutral-600">Transparent 0–100 Scoring</div>
            </div>
          </div>

          {/* Scroll Cue */}
          <div className="pt-6 text-center text-sm font-semibold text-emerald-200/80">
            <span className="inline-flex items-center gap-2">
              Scroll to follow the story
              <span className="animate-bounce" aria-hidden="true">↓</span>
            </span>
          </div>
        </div>

        {/* Wave Divider Effect */}
        <div className="absolute bottom-0 inset-x-0 w-full overflow-hidden leading-none z-10 pointer-events-none translate-y-[1px]">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative block w-full h-12 sm:h-16 md:h-20 lg:h-24"
            preserveAspectRatio="none"
          >
            <path
              d="M0,36 C288,88 576,12 864,52 C1152,92 1344,40 1440,64 L1440,120 L0,120 Z"
              fill="#FDFBF7"
              fillOpacity="0.45"
            />
            <path
              d="M0,64 C360,116 720,32 1080,80 C1260,104 1380,68 1440,84 L1440,120 L0,120 Z"
              fill="#FDFBF7"
            />
          </svg>
        </div>
      </section>

      {/* Main Content Container */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-20">

        <section
          className="rounded-3xl border border-[#E8E2D5] bg-white/95 p-6 sm:p-10 shadow-xl backdrop-blur-md space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E8E2D5] pb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-800 border border-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 inline-block mr-1.5 animate-pulse" />
                  Simulated activity
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#123524] mt-2">
                Corridor activity and community map
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-neutral-600 max-w-2xl leading-relaxed">
                Each area shows its highest active score. The map and all sightings are illustrative.
              </p>
            </div>
          </div>

          {/* Zone Activity Cards Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {corridorActivity.map((zone, idx) => {
              const isHigh = zone.riskLevel === 'high'
              const isMed = zone.riskLevel === 'medium'
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#E8E2D5] bg-[#FDFBF7] p-4 shadow-xs transition-all hover:border-[#123524]/30 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#123524]">{zone.zone}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          isHigh
                            ? 'bg-red-100 text-red-800 border border-red-200'
                            : isMed
                              ? 'bg-amber-100 text-amber-800 border border-amber-200'
                              : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        }`}
                      >
                        {zone.riskLevel.toUpperCase()} RISK
                      </span>
                    </div>
                    <div className="mt-2 text-xs text-neutral-600">
                      Community: <strong className="text-neutral-900">{zone.community}</strong>
                    </div>
                    <div className="mt-0.5 text-xs text-neutral-500">
                      Active detections: <strong className="text-neutral-900">{zone.count}</strong>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[#E8E2D5]/70 pt-2 text-[10px] text-neutral-400">
                    <span>Corridor status</span>
                    <span className="rounded bg-neutral-200/60 px-1.5 py-0.5 text-[9px] font-semibold text-neutral-700">
                      Demo data
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* General Public Community Map View */}
          <CommunityMapView
            corridorActivity={corridorActivity}
          />
        </section>

        {/* Section 2: Where Is This Set? */}
        <section
          className="rounded-3xl border border-[#123524]/25 bg-gradient-to-br from-[#123524] to-[#1B4D3E] p-8 sm:p-10 shadow-xl space-y-6"
        >
          <div className="space-y-2">
            <span className="inline-block rounded-full border border-[#C05621]/40 bg-[#C05621]/15 px-3.5 py-1 text-sm font-bold text-amber-200">
              Where Is This Set?
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              A real landscape, modeled honestly
            </h2>
            <p className="max-w-3xl text-base leading-relaxed text-white/75">
              The demo is modeled on the Bandipur–Nagarhole–Mudumalai elephant corridor in southern
              India. The scenarios use real place names and fictional events.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                name: 'Beechanahalli',
                detail: 'Kabini dam gap · Karnataka',
                lang: 'Kannada',
              },
              {
                name: 'Hangala',
                detail: 'Bandipur forest edge · Karnataka',
                lang: 'Kannada',
              },
              {
                name: 'Masinagudi',
                detail: 'Mudumalai buffer · Tamil Nadu',
                lang: 'Tamil',
              },
            ].map((v) => (
              <div
                key={v.name}
                className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm"
              >
                <div className="text-lg font-bold text-white">{v.name}</div>
                <div className="mt-1 text-sm text-white/70">{v.detail}</div>
                <div className="mt-3 inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-amber-200">
                  Warnings in {v.lang}
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs leading-relaxed text-white/60">
            three reserves. All detections, timestamps, outcomes and map features are simulated.

            only the geography is real.
          </p>
        </section>

        {/* Footer & Final CTA */}
        <footer className="border-t border-[#E8E2D5] pt-12 pb-10 text-center space-y-8">
          <div className="max-w-xl mx-auto space-y-4">
            <h2 className="text-3xl font-extrabold text-[#123524]">Ready to Explore WildSense?</h2>
            <p className="text-sm text-neutral-600">
              Follow an elephant alert through the ranger workflow or explore at your own pace.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onStartTour}
                className="w-full sm:w-auto rounded-xl bg-[#123524] px-7 py-3 text-base font-bold text-white hover:bg-[#1B4D3E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123524] disabled:opacity-50"
              >
                Start guided demo
              </button>
              <button
                type="button"
                onClick={onExplore}
                className="w-full sm:w-auto rounded-xl border border-[#E8E2D5] bg-white px-7 py-3 text-base font-bold text-[#1A202C] hover:bg-[#F6F2EA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123524]"
              >
                Open dashboard
              </button>
            </div>
          </div>

          <div className="border-t border-[#E8E2D5] pt-8 text-sm text-neutral-500 space-y-2.5">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-semibold text-[#123524]">
              <button
                type="button"
                onClick={handleOpenMethodology}
                className="underline hover:text-[#C05621] transition-colors"
              >
                How the score works
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => setShowEthics(true)}
                className="underline hover:text-[#C05621] transition-colors"
              >
                Ethics and limitations
              </button>
            </div>
            <div className="flex items-center justify-center gap-2">
              <img src={logoImg} alt="WildSense Logo" className="h-5 w-5 object-contain rounded-md shrink-0 opacity-80" />
              <span>WildSense — Wildlife Conflict Risk Engine · by GAHM (Global Actions on Habitats and Marine) · Teens in AI Incubator 2026</span>
            </div>
            <div>
              Built by Team GAHM — Harima K. (Project Lead) · Mathew M. (Prototype Lead) · Gabriel L. (Technical Lead)
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
