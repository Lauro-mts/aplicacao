'use client'
import React from 'react'
import { colors } from './tokens'
import { LexaLogo } from './SlideComponents'

interface TopBarProps {
  current: number
  total: number
  onPrev: () => void
  onNext: () => void
  onToggleThumbs: () => void
  onToggleDraw: () => void
  drawActive: boolean
  thumbsOpen: boolean
}

const btn = (active = false, danger = false): React.CSSProperties => ({
  height: 32, padding: '0 14px',
  border: `1px solid ${active ? (danger ? '#EF4444' : colors.purple) : colors.border}`,
  borderRadius: 8,
  background: active ? (danger ? '#EF4444' : colors.purple) : 'white',
  color: active ? 'white' : danger ? '#EF4444' : colors.text,
  fontFamily: 'Outfit, sans-serif', fontSize: 13, fontWeight: 500,
  cursor: 'pointer', transition: 'all .15s',
  display: 'flex', alignItems: 'center', gap: 6,
})

export default function TopBar({ current, total, onPrev, onNext, onToggleThumbs, onToggleDraw, drawActive, thumbsOpen }: TopBarProps) {
  const toggleFS = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen()
    else document.exitFullscreen()
  }

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      height: 48, background: 'rgba(255,255,255,0.97)',
      borderBottom: `1px solid ${colors.border}`,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 20px', gap: 12, backdropFilter: 'blur(8px)',
    }}>
      <LexaLogo variant="purple" size={20} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button style={btn(thumbsOpen)} onClick={onToggleThumbs}>☰ Slides</button>

        <div style={{ width: 1, height: 24, background: colors.border, margin: '0 4px' }} />

        <button style={btn()} onClick={onPrev}>← Anterior</button>
        <span style={{ fontSize: 13, color: colors.muted, fontWeight: 500, minWidth: 60, textAlign: 'center' }}>
          {current} / {total}
        </span>
        <button style={btn()} onClick={onNext}>Próximo →</button>

        <div style={{ width: 1, height: 24, background: colors.border, margin: '0 4px' }} />

        <button style={btn(drawActive)} onClick={onToggleDraw}>✏️ Desenhar</button>
        <button style={{ ...btn(), background: colors.violet, color: 'white', border: `1px solid ${colors.violet}` }} onClick={toggleFS}>
          ⛶ Tela cheia
        </button>
      </div>
    </div>
  )
}
