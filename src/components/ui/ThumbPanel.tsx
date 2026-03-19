'use client'
import React from 'react'
import { colors } from './tokens'

interface ThumbPanelProps {
  total: number
  current: number
  onGo: (n: number) => void
}

const SLIDE_LABELS = [
  'Capa', 'A dor', 'O mercado mudou', 'A absolvição', 'Segredo 1',
  'Segredo 2', 'Segredo 3', 'A virada', 'O que você recebe', 'Diagnóstico',
  'Para quem é', 'Q&A', 'Urgência', 'CTA', 'Encerramento',
]

export default function ThumbPanel({ total, current, onGo }: ThumbPanelProps) {
  return (
    <div style={{
      position: 'fixed', left: 0, top: 48, bottom: 0, width: 180,
      background: 'rgba(15,15,30,.95)', borderRight: '1px solid rgba(255,255,255,.08)',
      overflowY: 'auto', padding: '12px 8px', zIndex: 50,
    }}>
      {Array.from({ length: total }, (_, i) => i + 1).map(n => (
        <div
          key={n}
          onClick={() => onGo(n)}
          style={{
            width: 164, height: 92, borderRadius: 6, overflow: 'hidden',
            marginBottom: 8, cursor: 'pointer',
            border: `2px solid ${n === current ? colors.violet : 'transparent'}`,
            transition: '.15s', background: '#1a1a2e',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            gap: 4, padding: '0 8px',
          }}
        >
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,.3)', fontFamily: 'Outfit,sans-serif' }}>
            {n}
          </span>
          <span style={{
            fontSize: 11, color: n === current ? 'rgba(255,255,255,.8)' : 'rgba(255,255,255,.4)',
            fontFamily: 'Outfit,sans-serif', textAlign: 'center', lineHeight: 1.3,
          }}>
            {SLIDE_LABELS[n - 1]}
          </span>
        </div>
      ))}
    </div>
  )
}
