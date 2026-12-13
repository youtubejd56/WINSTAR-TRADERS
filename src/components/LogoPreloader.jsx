import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { ArrowRight, Sparkles } from 'lucide-react'
import logoLight from '../asset/winstar-logo-light.png'
import { BUSINESS_INFO } from '../data/businessData'

export default function LogoPreloader({ onComplete }) {
  const canvasRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)

  // WebGL 3D cosmic tunnel & orbital dust behind the 3D logo stage
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = canvasRef.current
    if (!canvas || prefersReduced) return

    let renderer
    let animId
    try {
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        100
      )
      camera.position.z = 12

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(window.innerWidth, window.innerHeight)

      // 3D particle star tunnel
      const count = 420
      const positions = new Float32Array(count * 3)
      const colors = new Float32Array(count * 3)
      const palette = [
        new THREE.Color('#38bdf8'), // sky
        new THREE.Color('#ef4444'), // crimson
        new THREE.Color('#e2e8f0'), // pearl
      ]

      for (let i = 0; i < count; i++) {
        const radius = 2.4 + Math.random() * 10
        const angle = Math.random() * Math.PI * 2
        positions[i * 3] = Math.cos(angle) * radius
        positions[i * 3 + 1] = Math.sin(angle) * radius
        positions[i * 3 + 2] = (Math.random() - 0.5) * 28

        const col = palette[i % palette.length]
        colors[i * 3] = col.r
        colors[i * 3 + 1] = col.g
        colors[i * 3 + 2] = col.b
      }

      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

      const mat = new THREE.PointsMaterial({
        size: 0.11,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })

      const points = new THREE.Points(geo, mat)
      scene.add(points)

      // Subtle wireframe 3D icosahedron halo
      const haloGeo = new THREE.IcosahedronGeometry(4.2, 1)
      const haloMat = new THREE.MeshBasicMaterial({
        color: '#0ea5e9',
        wireframe: true,
        transparent: true,
        opacity: 0.12,
      })
      const halo = new THREE.Mesh(haloGeo, haloMat)
      scene.add(halo)

      const clock = new THREE.Clock()

      const animate = () => {
        animId = requestAnimationFrame(animate)
        const elapsed = clock.getElapsedTime()

        const posArr = geo.attributes.position.array
        for (let i = 0; i < count; i++) {
          posArr[i * 3 + 2] += 0.14
          if (posArr[i * 3 + 2] > 14) {
            posArr[i * 3 + 2] = -14
          }
        }
        geo.attributes.position.needsUpdate = true

        points.rotation.z = elapsed * 0.18
        halo.rotation.x = elapsed * 0.25
        halo.rotation.y = elapsed * 0.35

        renderer.render(scene, camera)
      }
      animate()

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight
        camera.updateProjectionMatrix()
        renderer.setSize(window.innerWidth, window.innerHeight)
      }
      window.addEventListener('resize', handleResize)

      return () => {
        window.removeEventListener('resize', handleResize)
        cancelAnimationFrame(animId)
        geo.dispose()
        mat.dispose()
        haloGeo.dispose()
        haloMat.dispose()
        renderer.dispose()
      }
    } catch {
      return undefined
    }
  }, [])

  // Smooth loading progression & 3D curtain exit (auto-skip for search crawlers)
  useEffect(() => {
    const isCrawler = /bot|googlebot|crawler|spider|bingbot|slurp|duckduckbot|yandex|lighthouse/i.test(
      navigator.userAgent
    )
    if (isCrawler) {
      onComplete?.()
      return undefined
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const totalDuration = prefersReduced ? 450 : 1750
    const start = performance.now()
    let rafId
    let exitTimer

    const tick = (now) => {
      const ratio = Math.min((now - start) / totalDuration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - ratio, 3)
      setProgress(Math.round(eased * 100))

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setExiting(true)
        exitTimer = setTimeout(() => {
          onComplete?.()
        }, prefersReduced ? 200 : 620)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(exitTimer)
    }
  }, [onComplete])

  const handleSkip = () => {
    setExiting(true)
    setTimeout(() => onComplete?.(), 320)
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Winstar Traders 3D Experience"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#030612] transition-all duration-700 ease-out ${
        exiting ? 'pointer-events-none scale-110 opacity-0 blur-sm' : 'scale-100 opacity-100'
      }`}
    >
      {/* Ambient radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(14,165,233,0.22),transparent_52%),radial-gradient(circle_at_70%_60%,rgba(239,68,68,0.16),transparent_45%)]"
      />

      {/* WebGL 3D Tunnel Canvas */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

      {/* Center 3D Perspective Stage */}
      <div className="perspective-1200 relative z-10 flex flex-col items-center px-6">
        <div className="preserve-3d relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
          {/* Orbiting 3D Rings */}
          <div
            aria-hidden="true"
            className="animate-orbit-a absolute inset-2 rounded-full border-2 border-sky-400/55 shadow-[0_0_28px_rgba(56,189,248,0.35)]"
          />
          <div
            aria-hidden="true"
            className="animate-orbit-b absolute inset-6 rounded-full border-2 border-rose-500/55 shadow-[0_0_24px_rgba(244,63,94,0.35)]"
          />
          <div
            aria-hidden="true"
            className="animate-orbit-c absolute inset-0 rounded-full border border-white/20 border-dashed"
          />

          {/* 3D Floating Emblem Core */}
          <div className="animate-logo-3d-reveal preserve-3d relative flex h-40 w-52 items-center justify-center sm:h-48 sm:w-64">
            <div className="animate-logo-float-3d preserve-3d relative flex h-full w-full items-center justify-center rounded-3xl border border-white/15 bg-slate-900/70 p-6 shadow-[0_25px_70px_-15px_rgba(14,165,233,0.45)] backdrop-blur-xl overflow-hidden">
              {/* Sweeping metallic light sheen */}
              <div
                aria-hidden="true"
                className="animate-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <img
                src={logoLight}
                alt="Winstar Traders Emblem"
                width={668}
                height={413}
                fetchPriority="high"
                className="relative z-10 max-h-24 w-auto object-contain drop-shadow-[0_0_24px_rgba(255,255,255,0.45)] sm:max-h-28"
              />
            </div>
          </div>
        </div>

        {/* Brand Identity & Dynamic Progress */}
        <div className="mt-6 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-300">
            <Sparkles className="h-3 w-3" />
            <span>Initializing 3D Experience</span>
          </div>

          <p className="font-display mt-3 text-2xl font-bold tracking-[0.18em] text-white uppercase sm:text-3xl">
            {BUSINESS_INFO.name}
          </p>
          <p className="mt-1 text-xs tracking-widest text-slate-400 uppercase">
            Kottayam • Kerala • Wholesale Hub
          </p>

          {/* Progress Bar + Percentage */}
          <div className="mt-6 w-60 sm:w-72">
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-300">
              <span>Loading 3D Stage</span>
              <span className="font-mono text-sky-400">{progress}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90 ring-1 ring-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-rose-500 transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <span>Enter Site</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
