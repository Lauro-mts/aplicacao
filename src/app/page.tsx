'use client'
import React, { useState, useEffect, useCallback } from 'react'
import { ALL_SLIDES } from '@/components/slides/AllSlides'
import TopBar from '@/components/ui/TopBar'
import ThumbPanel from '@/components/ui/ThumbPanel'
import DrawingCanvas from '@/components/ui/DrawingCanvas'
import { colors } from '@/components/ui/tokens'

const TOTAL = ALL_SLIDES.length

export default function Presentation() {
  const [current, setCurrent] = useState(1)
  const [drawOpen, setDrawOpen] = useState(false)
  const [thumbsOpen, setThumbsOpen] = useState(false)

  const goTo = useCallback((n: number) => {
    if (n < 1 || n > TOTAL) return
    setCurrent(n)
    setDrawOpen(false) // clear drawing on slide change
  }, [])

  const next = useCallback(() => goTo(current + 1), [current, goTo])
  const prev = useCallback(() => goTo(current - 1), [current, goTo])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); next() }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); prev() }
      if (e.key === 'Escape') setDrawOpen(false)
      if (e.key === 'd' || e.key === 'D') setDrawOpen(v => !v)
      if (e.key === 'f' || e.key === 'F') {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen()
        else document.exitFullscreen()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [next, prev])

  const CurrentSlide = ALL_SLIDES[current - 1]
  const progress = (current / TOTAL) * 100

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', background: '#1a1a2e' }}>

      {/* Top bar */}
      <TopBar
        current={current}
        total={TOTAL}
        onPrev={prev}
        onNext={next}
        onToggleThumbs={() => setThumbsOpen(v => !v)}
        onToggleDraw={() => setDrawOpen(v => !v)}
        drawActive={drawOpen}
        thumbsOpen={thumbsOpen}
      />

      {/* Thumbnail panel */}
      {thumbsOpen && <ThumbPanel total={TOTAL} current={current} onGo={goTo} />}

      {/* Slide area */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '56px 24px 24px',
        marginLeft: thumbsOpen ? 180 : 0,
        transition: 'margin-left .2s',
      }}>
        <div style={{
          width: 1000, height: 562,
          maxWidth: '100%',
          maxHeight: 'calc(100vh - 80px)',
          borderRadius: 12,
          overflow: 'hidden',
          boxShadow: '0 24px 80px rgba(0,0,0,.5)',
          position: 'relative',
        }}>
          <CurrentSlide />
        </div>
      </div>

      {/* Drawing overlay */}
      {drawOpen && <DrawingCanvas onClose={() => setDrawOpen(false)} />}

      {/* Progress bar */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0,
        height: 2, background: colors.violet,
        width: `${progress}%`, transition: 'width .3s',
        zIndex: 100,
      }} />
    </div>
  )
}
