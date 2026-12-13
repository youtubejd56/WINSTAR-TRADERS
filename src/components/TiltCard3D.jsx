import { useRef, useState } from 'react'

export default function TiltCard3D({
  children,
  className = '',
  glowColor = 'rgba(56, 189, 248, 0.25)',
  disabled = false,
  onClick,
}) {
  const cardRef = useRef(null)
  const [transformStyle, setTransformStyle] = useState(
    'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  )
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 })

  const handlePointerMove = (e) => {
    if (disabled) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = cardRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    const rotateY = (x - 0.5) * 16
    const rotateX = (0.5 - y) * 14

    setTransformStyle(
      `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`
    )
    setGlarePos({ x: x * 100, y: y * 100, opacity: 1 })
  }

  const handlePointerLeave = () => {
    setTransformStyle('rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)')
    setGlarePos((prev) => ({ ...prev, opacity: 0 }))
  }

  return (
    <div className="perspective-1200">
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={onClick}
        style={{ transform: transformStyle }}
        className={`preserve-3d relative transition-transform duration-200 ease-out will-change-transform ${className}`}
      >
        {/* Dynamic cursor specular highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(circle 240px at ${glarePos.x}% ${glarePos.y}%, ${glowColor}, transparent 70%)`,
          }}
        />
        {children}
      </div>
    </div>
  )
}
