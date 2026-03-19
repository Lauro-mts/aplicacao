'use client'
import React from 'react'
import { colors, SlideVariant } from './tokens'

// ─── Logo ───────────────────────────────────────────────────────────────────
export function LexaLogo({ variant = 'purple', size = 22 }: { variant?: 'purple' | 'white', size?: number }) {
  return (
    <img
      src="/fonts/Lexa logo roxo (1).png"
      alt="Lexa"
      style={{
        height: size * 2,
        display: 'block',
        filter: variant === 'white' ? 'brightness(0) invert(1)' : 'none',
      }}
    />
  )
}

// ─── Tag / Badge ─────────────────────────────────────────────────────────────
type TagVariant = 'white' | 'purple' | 'violet'
export function Tag({ children, variant = 'purple' }: { children: React.ReactNode; variant?: TagVariant }) {
  const styles: Record<TagVariant, React.CSSProperties> = {
    white: { background: 'rgba(255,255,255,.15)', color: 'rgba(255,255,255,.9)' },
    purple: { background: 'rgba(45,42,110,.1)', color: colors.purple },
    violet: { background: 'rgba(108,99,255,.12)', color: colors.violet },
  }
  return (
    <span style={{
      display: 'inline-block',
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      padding: '4px 12px',
      borderRadius: 20,
      marginBottom: 16,
      ...styles[variant],
    }}>
      {children}
    </span>
  )
}

// ─── Slide Shell ─────────────────────────────────────────────────────────────
export function Slide({ variant = 'dark', children }: { variant?: SlideVariant; children: React.ReactNode }) {
  const bg = variant === 'dark' ? colors.purple : variant === 'light' ? colors.bg : colors.white
  return (
    <div style={{
      width: '100%', height: '100%',
      background: bg,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {children}
    </div>
  )
}

// ─── Deco Circle ─────────────────────────────────────────────────────────────
export function DecoCircle({ size, top, bottom, left, right }: {
  size: number; top?: number | string; bottom?: number | string; left?: number | string; right?: number | string
}) {
  return (
    <div style={{
      position: 'absolute',
      width: size, height: size,
      borderRadius: '50%',
      background: colors.violet,
      opacity: .08,
      top, bottom, left, right,
      pointerEvents: 'none',
    }} />
  )
}

// ─── Slide Logo (bottom-right watermark) ─────────────────────────────────────
export function SlideLogo({ onDark = false }: { onDark?: boolean }) {
  return (
    <div style={{ position: 'absolute', bottom: 22, right: 28, opacity: onDark ? .3 : .45 }}>
      <LexaLogo variant={onDark ? 'white' : 'purple'} size={16} />
    </div>
  )
}

// ─── Pad wrapper ─────────────────────────────────────────────────────────────
export function SlidePad({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <div style={{
      padding: '44px 52px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: center ? 'center' : 'flex-start',
      height: '100%',
      position: 'relative',
      zIndex: 1,
    }}>
      {children}
    </div>
  )
}

// ─── Split layout ────────────────────────────────────────────────────────────
export function SplitLayout({ children }: { children: React.ReactNode }) {
  return <div style={{ display: 'flex', height: '100%' }}>{children}</div>
}
export function SplitContent({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ flex: 1, padding: '44px 44px 44px 52px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      {children}
    </div>
  )
}
export function SplitAccent({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      width: 280, background: colors.purple,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '40px 32px', gap: 20, flexShrink: 0,
    }}>
      {children}
    </div>
  )
}

// ─── Typography ──────────────────────────────────────────────────────────────
export function CoverTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 style={{ fontSize: 52, fontWeight: 800, color: 'white', lineHeight: 1.1, letterSpacing: '-.02em', maxWidth: 640 }}>
      {children}
    </h1>
  )
}
export function CoverAccent({ children }: { children: React.ReactNode }) {
  return <span style={{ color: colors.violet }}>{children}</span>
}
export function CoverSub({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontSize: 18, color: 'rgba(255,255,255,.7)', marginTop: 16, fontWeight: 400, maxWidth: 480, lineHeight: 1.5 }}>
      {children}
    </p>
  )
}
export function SectionTitle({ children, size = 44 }: { children: React.ReactNode; size?: number }) {
  return (
    <h2 style={{ fontSize: size, fontWeight: 800, color: 'white', lineHeight: 1.1, letterSpacing: '-.02em' }}>
      {children}
    </h2>
  )
}
export function SlideTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{ fontSize: 32, fontWeight: 700, color: colors.purple, lineHeight: 1.15, letterSpacing: '-.01em' }}>
      {children}
    </h2>
  )
}
export function SlideBody({ children, maxWidth }: { children: React.ReactNode; maxWidth?: number }) {
  return (
    <p style={{ fontSize: 16, color: colors.muted, lineHeight: 1.65, marginTop: 8, maxWidth }}>
      {children}
    </p>
  )
}
export function BigQuote({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <blockquote style={{
      fontSize: dark ? 20 : 26,
      fontWeight: 600,
      color: dark ? colors.purple : 'white',
      lineHeight: 1.45,
      borderLeft: `4px solid ${colors.violet}`,
      paddingLeft: 24,
      marginTop: 24,
    }}>
      {children}
    </blockquote>
  )
}

// ─── Cards ───────────────────────────────────────────────────────────────────
export function Card({ children, accent = false }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <div style={{
      background: 'white',
      border: `1px solid ${accent ? colors.violet : colors.border}`,
      borderRadius: 12,
      padding: '20px 22px',
      ...(accent ? { background: 'rgba(108,99,255,.04)' } : {}),
    }}>
      {children}
    </div>
  )
}
export function CardDark({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,.07)',
      border: '1px solid rgba(255,255,255,.12)',
      borderRadius: 12,
      padding: '20px 22px',
    }}>
      {children}
    </div>
  )
}
export function CardTitle({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <div style={{ fontSize: 15, fontWeight: 600, color: dark ? 'white' : colors.purple, marginBottom: 6 }}>{children}</div>
}
export function CardBody({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <div style={{ fontSize: 13, color: dark ? 'rgba(255,255,255,.6)' : colors.muted, lineHeight: 1.6 }}>{children}</div>
}
export function CardNum({ children }: { children: React.ReactNode }) {
  return <div style={{ fontSize: 36, fontWeight: 800, color: colors.violet, lineHeight: 1 }}>{children}</div>
}

// ─── Cols grid ───────────────────────────────────────────────────────────────
export function Cols2({ children, mt = 24 }: { children: React.ReactNode; mt?: number }) {
  return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginTop: mt }}>{children}</div>
}
export function Cols3({ children, mt = 24 }: { children: React.ReactNode; mt?: number }) {
  return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, marginTop: mt }}>{children}</div>
}

// ─── Check list ──────────────────────────────────────────────────────────────
export function CheckList({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul style={{ listStyle: 'none', marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
      {items.map((item, i) => (
        <li key={i} style={{ fontSize: 15, color: dark ? 'rgba(255,255,255,.85)' : colors.text, display: 'flex', alignItems: 'flex-start', gap: 10, lineHeight: 1.4 }}>
          <span style={{
            minWidth: 20, height: 20, borderRadius: '50%',
            background: dark ? 'rgba(255,255,255,.2)' : colors.violet,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, marginTop: 1, fontSize: 10, color: 'white', fontWeight: 700,
          }}>✓</span>
          {item}
        </li>
      ))}
    </ul>
  )
}

// ─── Step row ────────────────────────────────────────────────────────────────
export function StepRow({ steps }: { steps: { num: string; title: string; body: string }[] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 20 }}>
      {steps.map((s, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'flex-start', gap: 16,
          background: 'rgba(255,255,255,.05)',
          border: '1px solid rgba(255,255,255,.1)',
          borderRadius: 10, padding: '14px 18px',
        }}>
          <div style={{
            minWidth: 28, height: 28, borderRadius: '50%',
            background: colors.violet, color: 'white',
            fontSize: 12, fontWeight: 700,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{s.num}</div>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,.8)', lineHeight: 1.5 }}>
            <strong style={{ color: 'white', display: 'block', fontSize: 15, marginBottom: 2 }}>{s.title}</strong>
            {s.body}
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── Highlight box ───────────────────────────────────────────────────────────
export function HighlightBox({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      background: 'rgba(108,99,255,.1)',
      border: '1px solid rgba(108,99,255,.25)',
      borderRadius: 12,
      padding: '20px 24px',
      marginTop: 20,
      fontSize: 15,
      color: colors.purple,
      lineHeight: 1.6,
    }}>
      {children}
    </div>
  )
}

// ─── Objection card ──────────────────────────────────────────────────────────
export function ObjCard({ question, answer }: { question: string; answer: string }) {
  return (
    <div style={{
      background: 'white', border: `1px solid ${colors.border}`,
      borderRadius: 10, padding: '16px 18px',
      position: 'relative', overflow: 'hidden',
      borderLeft: `3px solid ${colors.violet}`,
    }}>
      <div style={{ fontSize: 13, fontStyle: 'italic', color: colors.muted, marginBottom: 6 }}>{question}</div>
      <div style={{ fontSize: 13, color: colors.text, fontWeight: 500, lineHeight: 1.4 }}>{answer}</div>
    </div>
  )
}

// ─── Accent stat ─────────────────────────────────────────────────────────────
export function AccentStat({ num, label }: { num: string; label: string }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: 44, fontWeight: 800, color: 'white', lineHeight: 1 }}>{num}</div>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,.55)', marginTop: 4, lineHeight: 1.4 }}>{label}</div>
    </div>
  )
}

// ─── Divider ─────────────────────────────────────────────────────────────────
export function AccentDivider() {
  return <div style={{ width: 40, height: 1, background: 'rgba(255,255,255,.2)' }} />
}

// ─── Cover meta row ──────────────────────────────────────────────────────────
export function CoverMeta({ items }: { items: string[] }) {
  return (
    <div style={{ marginTop: 32, display: 'flex', alignItems: 'center', gap: 16 }}>
      {items.map((item, i) => (
        <div key={i} style={{ fontSize: 13, color: 'rgba(255,255,255,.6)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: colors.violet, display: 'block' }} />
          {item}
        </div>
      ))}
    </div>
  )
}
