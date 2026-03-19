'use client'
import React, { useRef, useEffect, useState, useCallback } from 'react'
import { colors } from './tokens'

type Tool = 'pen' | 'line' | 'rect' | 'circle' | 'text' | 'eraser'

const COLORS = [
  { hex: colors.purple, label: 'Roxo' },
  { hex: colors.violet, label: 'Violeta' },
  { hex: '#EF4444', label: 'Vermelho' },
  { hex: '#F59E0B', label: 'Amarelo' },
  { hex: '#10B981', label: 'Verde' },
  { hex: '#111111', label: 'Preto' },
]

const SIZES = [
  { label: 'Fina', value: 2 },
  { label: 'Média', value: 4 },
  { label: 'Grossa', value: 8 },
  { label: 'Extra', value: 16 },
]

interface DrawingCanvasProps {
  onClose: () => void
}

export default function DrawingCanvas({ onClose }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [tool, setTool] = useState<Tool>('pen')
  const [color, setColor] = useState(colors.purple)
  const [size, setSize] = useState(4)
  const [isDrawing, setIsDrawing] = useState(false)
  const startPos = useRef({ x: 0, y: 0 })
  const snapshot = useRef<ImageData | null>(null)
  const history = useRef<ImageData[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight - 48

    const onResize = () => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      const saved = canvas.width > 0 && canvas.height > 0
        ? ctx.getImageData(0, 0, canvas.width, canvas.height)
        : null
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight - 48
      if (saved) ctx.putImageData(saved, 0, 0)
    }

    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current!
    const rect = canvas.getBoundingClientRect()
    if ('touches' in e) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top }
    }
    return { x: (e as React.MouseEvent).clientX - rect.left, y: (e as React.MouseEvent).clientY - rect.top }
  }

  const saveHistory = () => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    history.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height))
  }

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    if (tool === 'text') {
      const pos = getPos(e)
      const text = prompt('Digite o texto:')
      if (text) {
        ctx.font = `${size * 5 + 12}px Outfit, sans-serif`
        ctx.fillStyle = color
        ctx.fillText(text, pos.x, pos.y)
        saveHistory()
      }
      return
    }
    setIsDrawing(true)
    const pos = getPos(e)
    startPos.current = pos
    snapshot.current = ctx.getImageData(0, 0, canvas.width, canvas.height)
    ctx.beginPath()
    ctx.moveTo(pos.x, pos.y)
  }

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const pos = getPos(e)

    if (tool === 'pen') {
      ctx.lineWidth = size
      ctx.strokeStyle = color
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.lineTo(pos.x, pos.y)
      ctx.stroke()
    } else if (tool === 'eraser') {
      ctx.lineWidth = size * 4
      ctx.lineCap = 'round'
      ctx.globalCompositeOperation = 'destination-out'
      ctx.lineTo(pos.x, pos.y)
      ctx.stroke()
      ctx.globalCompositeOperation = 'source-over'
    } else {
      ctx.putImageData(snapshot.current!, 0, 0)
      ctx.lineWidth = size
      ctx.strokeStyle = color
      ctx.lineCap = 'round'

      if (tool === 'line') {
        ctx.beginPath()
        ctx.moveTo(startPos.current.x, startPos.current.y)
        ctx.lineTo(pos.x, pos.y)
        ctx.stroke()
      } else if (tool === 'rect') {
        ctx.strokeRect(startPos.current.x, startPos.current.y, pos.x - startPos.current.x, pos.y - startPos.current.y)
      } else if (tool === 'circle') {
        const rx = Math.abs(pos.x - startPos.current.x) / 2
        const ry = Math.abs(pos.y - startPos.current.y) / 2
        const cx = startPos.current.x + (pos.x - startPos.current.x) / 2
        const cy = startPos.current.y + (pos.y - startPos.current.y) / 2
        ctx.beginPath()
        ctx.ellipse(cx, cy, rx, ry, 0, 0, 2 * Math.PI)
        ctx.stroke()
      }
    }
  }

  const handleMouseUp = () => {
    if (!isDrawing) return
    setIsDrawing(false)
    saveHistory()
    canvasRef.current!.getContext('2d')!.beginPath()
  }

  const undo = () => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    history.current.pop()
    if (history.current.length > 0) ctx.putImageData(history.current[history.current.length - 1], 0, 0)
    else ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  const clear = () => {
    const canvas = canvasRef.current!
    canvas.getContext('2d')!.clearRect(0, 0, canvas.width, canvas.height)
    history.current = []
  }

  const cursorStyle = tool === 'eraser' ? 'cell' : tool === 'text' ? 'text' : 'crosshair'

  const tbBtn = (active: boolean): React.CSSProperties => ({
    width: 34, height: 34, border: `1px solid ${active ? colors.purple : colors.border}`,
    borderRadius: 8, background: active ? colors.purple : 'white', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 16, color: active ? 'white' : colors.text, transition: 'all .15s',
    flexShrink: 0,
  })

  return (
    <>
      {/* Canvas layer */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 48,
          left: 0,
          zIndex: 200,
          cursor: cursorStyle,
          touchAction: 'none',
          background: 'white',
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={handleMouseDown}
        onTouchMove={handleMouseMove}
        onTouchEnd={handleMouseUp}
      />

      {/* Toolbar */}
      <div style={{
        position: 'fixed',
        bottom: 24,
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'white',
        border: `1px solid ${colors.border}`,
        borderRadius: 14,
        padding: '8px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        boxShadow: '0 8px 32px rgba(0,0,0,.25)',
        zIndex: 300,
        whiteSpace: 'nowrap',
      }}>
        {(['pen', 'line', 'rect', 'circle', 'text', 'eraser'] as Tool[]).map(t => (
          <button key={t} style={tbBtn(tool === t)} onClick={() => setTool(t)} title={t}>
            {{ pen: '✏️', line: '↗', rect: '▭', circle: '○', text: 'T', eraser: '⌫' }[t]}
          </button>
        ))}

        <div style={{ width: 1, height: 24, background: colors.border, flexShrink: 0 }} />

        {COLORS.map(c => (
          <div
            key={c.hex}
            onClick={() => setColor(c.hex)}
            style={{
              width: 24, height: 24, borderRadius: '50%', background: c.hex, cursor: 'pointer',
              border: color === c.hex ? `2px solid ${colors.text}` : '2px solid transparent',
              transition: '.15s', flexShrink: 0,
            }}
          />
        ))}

        <div style={{ width: 1, height: 24, background: colors.border, flexShrink: 0 }} />

        <select
          value={size}
          onChange={e => setSize(Number(e.target.value))}
          style={{
            height: 34, border: `1px solid ${colors.border}`, borderRadius: 8,
            padding: '0 8px', fontFamily: 'Outfit, sans-serif', fontSize: 13,
            background: 'white', cursor: 'pointer',
          }}
        >
          {SIZES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>

        <div style={{ width: 1, height: 24, background: colors.border, flexShrink: 0 }} />

        <button style={tbBtn(false)} onClick={undo} title="Desfazer">↩</button>
        <button style={{ ...tbBtn(false), color: '#EF4444' }} onClick={clear} title="Limpar">🗑</button>

        <div style={{ width: 1, height: 24, background: colors.border, flexShrink: 0 }} />

        <button
          onClick={onClose}
          style={{ ...tbBtn(false), width: 'auto', padding: '0 12px', fontSize: 12, color: '#EF4444' }}
        >
          Fechar
        </button>
      </div>
    </>
  )
}
