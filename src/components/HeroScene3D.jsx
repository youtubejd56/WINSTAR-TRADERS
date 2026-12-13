import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import logoLight from '../asset/winstar-logo-light.png'

export default function HeroScene3D({ isMotionPaused = false }) {
  const containerRef = useRef(null)
  const pausedRef = useRef(isMotionPaused)
  const [webglFailed, setWebglFailed] = useState(false)

  useEffect(() => {
    pausedRef.current = isMotionPaused
  }, [isMotionPaused])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let renderer
    let animId

    try {
      const width = container.clientWidth || window.innerWidth
      const height = container.clientHeight || window.innerHeight

      const scene = new THREE.Scene()
      scene.fog = new THREE.FogExp2('#040712', 0.032)

      const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100)
      camera.position.set(0, 0, 11.5)

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setSize(width, height)
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.2
      container.appendChild(renderer.domElement)

      // Studio-grade 3D Lighting
      const ambient = new THREE.AmbientLight('#dbeafe', 0.75)
      scene.add(ambient)

      const keyLight = new THREE.DirectionalLight('#38bdf8', 2.4)
      keyLight.position.set(6, 7, 8)
      scene.add(keyLight)

      const rimLight = new THREE.DirectionalLight('#ef4444', 2.2)
      rimLight.position.set(-7, -4, 6)
      scene.add(rimLight)

      const topLight = new THREE.PointLight('#ffffff', 22, 30)
      topLight.position.set(0, 6, 5)
      scene.add(topLight)

      // Centerpiece 3D Group (Right-aligned on desktop split, centered & fit-to-frame on mobile stage)
      const centerpiece = new THREE.Group()
      const updateCenterpieceOffset = (w, h) => {
        const isDesktop = window.innerWidth >= 1024
        const aspect = w / Math.max(h, 1)
        if (isDesktop) {
          centerpiece.position.set(2.55, 0.1, 0)
          centerpiece.scale.setScalar(1)
        } else {
          centerpiece.position.set(0, 0, 0)
          // Fit full outer orbital rings comfortably inside narrow portrait or compact landscape stage
          const mobileScale = Math.min(1.06, Math.max(0.72, aspect * 0.78))
          centerpiece.scale.setScalar(mobileScale)
        }
      }
      updateCenterpieceOffset(width, height)
      scene.add(centerpiece)

      // Core 3D Obsidian & Glass Medallion
      const coreGeo = new THREE.CylinderGeometry(2.15, 2.15, 0.34, 48)
      coreGeo.rotateX(Math.PI / 2)
      const coreMat = new THREE.MeshPhysicalMaterial({
        color: '#0b132b',
        metalness: 0.75,
        roughness: 0.18,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
      })
      const coreMesh = new THREE.Mesh(coreGeo, coreMat)
      centerpiece.add(coreMesh)

      // Glowing Metallic Rim Bezel
      const bezelGeo = new THREE.TorusGeometry(2.2, 0.08, 24, 96)
      const bezelMat = new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        emissive: '#0284c7',
        emissiveIntensity: 0.65,
        metalness: 0.9,
        roughness: 0.2,
      })
      const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat)
      centerpiece.add(bezelMesh)

      // Brand Logo Texture mounted on both Front & Back faces of the 3D Medallion
      const textureLoader = new THREE.TextureLoader()
      const logoTexture = textureLoader.load(logoLight)
      logoTexture.colorSpace = THREE.SRGBColorSpace
      const logoPlaneGeo = new THREE.PlaneGeometry(2.85, 1.76)
      const logoPlaneMat = new THREE.MeshBasicMaterial({
        map: logoTexture,
        transparent: true,
        alphaTest: 0.05,
        side: THREE.FrontSide,
      })
      const frontLogo = new THREE.Mesh(logoPlaneGeo, logoPlaneMat)
      frontLogo.position.z = 0.2
      centerpiece.add(frontLogo)

      const backLogo = new THREE.Mesh(logoPlaneGeo, logoPlaneMat)
      backLogo.position.z = -0.2
      backLogo.rotation.y = Math.PI
      centerpiece.add(backLogo)

      // Tilted 3D Orbital Rings (Cobalt + Crimson)
      const ring1Geo = new THREE.TorusGeometry(3.05, 0.045, 20, 120)
      const ring1Mat = new THREE.MeshStandardMaterial({
        color: '#0ea5e9',
        emissive: '#0ea5e9',
        emissiveIntensity: 0.5,
        metalness: 0.85,
        roughness: 0.15,
      })
      const ring1 = new THREE.Mesh(ring1Geo, ring1Mat)
      ring1.rotation.set(Math.PI / 3, Math.PI / 7, 0)
      centerpiece.add(ring1)

      const ring2Geo = new THREE.TorusGeometry(3.55, 0.038, 20, 120)
      const ring2Mat = new THREE.MeshStandardMaterial({
        color: '#f43f5e',
        emissive: '#e11d48',
        emissiveIntensity: 0.55,
        metalness: 0.85,
        roughness: 0.2,
      })
      const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
      ring2.rotation.set(-Math.PI / 3.4, -Math.PI / 5, 0)
      centerpiece.add(ring2)

      // Orbiting 3D Geometric Polyhedra (symbolizing Winstar Star & 5 product pillars)
      const satelliteGroup = new THREE.Group()
      centerpiece.add(satelliteGroup)

      const satellites = []
      const satConfigs = [
        { geo: new THREE.OctahedronGeometry(0.32, 0), color: '#38bdf8', radius: 3.1, speed: 0.8, yAmp: 0.7 },
        { geo: new THREE.IcosahedronGeometry(0.28, 0), color: '#f43f5e', radius: 3.55, speed: -0.65, yAmp: 0.9 },
        { geo: new THREE.DodecahedronGeometry(0.26, 0), color: '#f59e0b', radius: 2.85, speed: 0.95, yAmp: 0.5 },
        { geo: new THREE.BoxGeometry(0.34, 0.34, 0.34), color: '#22d3ee', radius: 3.85, speed: -0.5, yAmp: 1.1 },
        { geo: new THREE.TetrahedronGeometry(0.33, 0), color: '#818cf8', radius: 3.3, speed: 0.72, yAmp: 0.8 },
      ]

      const satDisposables = []
      satConfigs.forEach((cfg, idx) => {
        const mat = new THREE.MeshStandardMaterial({
          color: cfg.color,
          emissive: cfg.color,
          emissiveIntensity: 0.3,
          metalness: 0.7,
          roughness: 0.22,
        })
        const mesh = new THREE.Mesh(cfg.geo, mat)
        satelliteGroup.add(mesh)
        satellites.push({
          mesh,
          ...cfg,
          phase: (idx / satConfigs.length) * Math.PI * 2,
        })
        satDisposables.push(cfg.geo, mat)
      })

      // Ambient 3D Particle Starfield
      const particleCount = 650
      const pPos = new Float32Array(particleCount * 3)
      const pCol = new Float32Array(particleCount * 3)
      const starColors = [
        new THREE.Color('#38bdf8'),
        new THREE.Color('#f43f5e'),
        new THREE.Color('#e2e8f0'),
      ]

      for (let i = 0; i < particleCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 30
        pPos[i * 3 + 1] = (Math.random() - 0.5) * 20
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 22 - 4

        const c = starColors[i % starColors.length]
        pCol[i * 3] = c.r
        pCol[i * 3 + 1] = c.g
        pCol[i * 3 + 2] = c.b
      }

      const particleGeo = new THREE.BufferGeometry()
      particleGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
      particleGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3))

      const particleMat = new THREE.PointsMaterial({
        size: 0.085,
        vertexColors: true,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      const starfield = new THREE.Points(particleGeo, particleMat)
      scene.add(starfield)

      // Pointer Parallax & Drag-to-Orbit state
      let targetRotX = 0
      let targetRotY = 0
      let dragOffsetX = 0
      let dragOffsetY = 0
      let isDragging = false
      let lastX = 0
      let lastY = 0
      let scrollRatio = 0

      const onPointerMove = (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1
        const ny = (e.clientY / window.innerHeight) * 2 - 1
        targetRotY = nx * 0.35
        targetRotX = -ny * 0.25

        if (isDragging) {
          const dx = e.clientX - lastX
          const dy = e.clientY - lastY
          dragOffsetY += dx * 0.01
          dragOffsetX += dy * 0.008
          lastX = e.clientX
          lastY = e.clientY
        }
      }

      const onPointerDown = (e) => {
        isDragging = true
        lastX = e.clientX
        lastY = e.clientY
      }

      const onPointerUp = () => {
        isDragging = false
      }

      const onScroll = () => {
        scrollRatio = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5)
      }

      window.addEventListener('pointermove', onPointerMove, { passive: true })
      container.addEventListener('pointerdown', onPointerDown)
      window.addEventListener('pointerup', onPointerUp)
      window.addEventListener('scroll', onScroll, { passive: true })

      const clock = new THREE.Clock()
      let simTime = 0

      const renderFrame = () => {
        animId = requestAnimationFrame(renderFrame)
        const delta = Math.min(clock.getDelta(), 0.05)

        if (!pausedRef.current && !prefersReduced) {
          simTime += delta
        }

        // Smooth camera parallax + scroll depth
        camera.position.x += (targetRotY * 1.4 - camera.position.x) * 0.05
        camera.position.y += (-targetRotX * 0.9 - scrollRatio * 1.2 - camera.position.y) * 0.05
        camera.position.z += (11.5 + scrollRatio * 2.2 - camera.position.z) * 0.05
        camera.lookAt(0, -scrollRatio * 0.5, 0)

        // Medallion gentle 3D sway + user drag rotation
        const autoSpin = pausedRef.current || prefersReduced ? 0 : Math.sin(simTime * 0.75) * 0.35
        const autoTilt = pausedRef.current || prefersReduced ? 0 : Math.cos(simTime * 0.6) * 0.14
        centerpiece.rotation.y += (autoSpin + targetRotY * 0.6 + dragOffsetY - centerpiece.rotation.y) * 0.08
        centerpiece.rotation.x += (autoTilt + targetRotX * 0.5 + dragOffsetX - centerpiece.rotation.x) * 0.08

        // Orbiting rings
        if (!pausedRef.current && !prefersReduced) {
          ring1.rotation.z = simTime * 0.45
          ring2.rotation.z = -simTime * 0.38
          starfield.rotation.y = simTime * 0.03
        }

        // Satellites orbital paths
        satellites.forEach((sat) => {
          const t = simTime * sat.speed + sat.phase
          sat.mesh.position.set(
            Math.cos(t) * sat.radius,
            Math.sin(t * 1.3) * sat.yAmp,
            Math.sin(t) * (sat.radius * 0.48)
          )
          sat.mesh.rotation.x = simTime * 0.9 + sat.phase
          sat.mesh.rotation.y = simTime * 1.1
        })

        renderer.render(scene, camera)
      }
      renderFrame()

      const handleResize = () => {
        if (!container) return
        const w = container.clientWidth || window.innerWidth
        const h = container.clientHeight || window.innerHeight
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
        updateCenterpieceOffset(w, h)
      }
      window.addEventListener('resize', handleResize)
      const resizeObserver = new ResizeObserver(handleResize)
      resizeObserver.observe(container)

      return () => {
        resizeObserver.disconnect()
        window.removeEventListener('resize', handleResize)
        window.removeEventListener('pointermove', onPointerMove)
        container.removeEventListener('pointerdown', onPointerDown)
        window.removeEventListener('pointerup', onPointerUp)
        window.removeEventListener('scroll', onScroll)
        cancelAnimationFrame(animId)

        coreGeo.dispose()
        coreMat.dispose()
        bezelGeo.dispose()
        bezelMat.dispose()
        logoPlaneGeo.dispose()
        logoPlaneMat.dispose()
        logoTexture.dispose()
        ring1Geo.dispose()
        ring1Mat.dispose()
        ring2Geo.dispose()
        ring2Mat.dispose()
        particleGeo.dispose()
        particleMat.dispose()
        satDisposables.forEach((d) => d.dispose())
        renderer.dispose()
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement)
        }
      }
    } catch {
      setWebglFailed(true)
      return undefined
    }
  }, [])

  if (webglFailed) {
    return (
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-24">
        <div className="animate-hero-float rounded-3xl border border-sky-400/25 bg-slate-900/70 p-10 shadow-2xl backdrop-blur-xl">
          <img src={logoLight} alt="Winstar Traders Emblem" className="h-32 w-auto object-contain" />
        </div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D Winstar Traders Sculpture — drag to rotate"
      className="h-full w-full touch-pan-y cursor-grab active:cursor-grabbing"
    />
  )
}
