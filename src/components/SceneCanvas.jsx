import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

function lerp(a, b, t) {
  return a + (b - a) * t
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v))
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

export default function SceneCanvas({ scrollProgressRef, reducedMotion }) {
  const containerRef = useRef(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const isLowPower =
      typeof navigator !== 'undefined' &&
      ((navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
        window.innerWidth < 480)

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isLowPower,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setFallback(true)
      return
    }

    const baseDpr = Math.min(window.devicePixelRatio || 1, 2)
    let activeDpr = isLowPower ? 1 : baseDpr
    renderer.setPixelRatio(activeDpr)
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12
    renderer.outputColorSpace = THREE.SRGBColorSpace
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()

    // Procedural HDRI studio reflections via PMREMGenerator + RoomEnvironment
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex

    const camera = new THREE.PerspectiveCamera(
      36,
      window.innerWidth / window.innerHeight,
      0.1,
      50
    )
    camera.position.set(0, 0.4, 6.2)

    // Lighting rig: cool architectural fill + warm key + single #FF6B35 ember rim
    const hemi = new THREE.HemisphereLight(0xf5f5f7, 0x101218, 0.75)
    scene.add(hemi)

    const key = new THREE.DirectionalLight(0xfff4e6, 2.4)
    key.position.set(5, 7, 6)
    scene.add(key)

    const coolRim = new THREE.DirectionalLight(0x88a8cc, 1.35)
    coolRim.position.set(-6, 3, -5)
    scene.add(coolRim)

    const emberPoint = new THREE.PointLight(0xeaa422, 2.4, 12)
    emberPoint.position.set(1.6, 0.6, 2.4)
    scene.add(emberPoint)

    // Master centerpiece group
    const monolith = new THREE.Group()
    scene.add(monolith)

    // 1. Lathe-turned matte obsidian ceramic vessel
    const vesselPts = [
      new THREE.Vector2(0, -0.78),
      new THREE.Vector2(0.76, -0.78),
      new THREE.Vector2(0.95, -0.62),
      new THREE.Vector2(1.38, -0.02),
      new THREE.Vector2(1.5, 0.52),
      new THREE.Vector2(1.4, 0.54),
      new THREE.Vector2(1.26, 0.02),
      new THREE.Vector2(0.72, -0.52),
      new THREE.Vector2(0, -0.54),
    ]
    const vesselMat = new THREE.MeshStandardMaterial({
      color: 0x15171c,
      roughness: 0.38,
      metalness: 0.28,
      side: THREE.DoubleSide,
    })
    const vessel = new THREE.Mesh(new THREE.LatheGeometry(vesselPts, 72), vesselMat)
    monolith.add(vessel)

    // 2. Brushed gold rim torus matching OG dericeiowa.com accent (#EAA422)
    const emberMat = new THREE.MeshStandardMaterial({
      color: 0xeaa422,
      emissive: 0x000000,
      emissiveIntensity: 0,
      roughness: 0.28,
      metalness: 0.82,
    })
    const rimTorus = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.028, 20, 96), emberMat)
    rimTorus.rotation.x = Math.PI / 2
    rimTorus.position.y = 0.53
    monolith.add(rimTorus)

    // 3. Glossy inner broth disc with subtle cobalt-slate sheen
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e2c3a,
      emissive: 0x000000,
      emissiveIntensity: 0,
      roughness: 0.1,
      metalness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    })
    const coreDisc = new THREE.Mesh(new THREE.CircleGeometry(1.33, 64), coreMat)
    coreDisc.rotation.x = -Math.PI / 2
    coreDisc.position.y = 0.24
    monolith.add(coreDisc)

    // 4. Two sculptural orbiting refractive glass rings
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.08,
      metalness: 0.05,
      transmission: isLowPower ? 0 : 0.72,
      thickness: 0.45,
      ior: 1.48,
      transparent: true,
      opacity: isLowPower ? 0.35 : 0.92,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    })

    const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.065, 24, 96), glassMat)
    ringOuter.rotation.set(Math.PI / 3.1, 0.25, 0)
    monolith.add(ringOuter)

    const ringInner = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.03, 18, 84), glassMat)
    ringInner.rotation.set(-Math.PI / 2.6, -0.4, 0.3)
    monolith.add(ringInner)

    // 5. Suspended chamfered obsidian slate bar orbiting beneath
    const slateMat = new THREE.MeshStandardMaterial({
      color: 0x1e2128,
      roughness: 0.45,
      metalness: 0.52,
    })
    const slateBar = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.07, 0.78), slateMat)
    slateBar.position.set(0, -1.08, 0)
    slateBar.rotation.set(0.08, -0.35, -0.05)
    monolith.add(slateBar)

    const slateTrim = new THREE.Mesh(new THREE.BoxGeometry(2.62, 0.015, 0.015), emberMat)
    slateTrim.position.set(0, 0.038, 0.39)
    slateBar.add(slateTrim)

    // Removed glowing floating particles for a clean, dot-free studio silhouette
    const pGeo = null
    const pMat = null

    // Smooth pointer parallax state
    const targetMouse = { x: 0, y: 0 }
    const mouse = { x: 0, y: 0 }
    const onPointerMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const onResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    // Lightweight adaptive performance monitor
    let frameTimes = []
    let lastPerfCheck = performance.now()
    let lastNow = performance.now()
    let rafId

    const renderLoop = (now) => {
      rafId = requestAnimationFrame(renderLoop)
      const dt = Math.min((now - lastNow) / 1000, 0.05)
      lastNow = now

      if (!isLowPower && !reducedMotion) {
        frameTimes.push(dt)
        if (now - lastPerfCheck > 2000 && frameTimes.length > 20) {
          const avg = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length
          if (avg > 0.028 && activeDpr > 1) {
            activeDpr = Math.max(1, activeDpr - 0.25)
            renderer.setPixelRatio(activeDpr)
          }
          frameTimes = []
          lastPerfCheck = now
        }
      }

      const p = clamp01(scrollProgressRef?.current ?? 0)
      const isDesktop = window.innerWidth >= 1024

      // Keyframe timeline synced to page scroll progress (0 -> 1)
      const tWalk = smoothstep(0.14, 0.3, p)
      const tShowcase = smoothstep(0.56, 0.72, p)
      const tFooter = smoothstep(0.84, 0.98, p)

      const heroX = isDesktop ? 1.45 : 0
      let targetX = lerp(heroX, 0, tWalk)
      targetX = lerp(targetX, isDesktop ? -1.4 : 0, tShowcase)
      targetX = lerp(targetX, 0, tFooter)

      let targetY = lerp(0.05, 0.0, tWalk)
      targetY = lerp(targetY, 0.35, tShowcase)
      targetY = lerp(targetY, -0.55, tFooter)

      let targetZ = lerp(isDesktop ? 5.9 : 7.4, 5.2, tWalk)
      targetZ = lerp(targetZ, 7.6, tShowcase)
      targetZ = lerp(targetZ, 6.2, tFooter)

      // Smooth damped mouse parallax
      mouse.x = lerp(mouse.x, reducedMotion ? 0 : targetMouse.x, 0.06)
      mouse.y = lerp(mouse.y, reducedMotion ? 0 : targetMouse.y, 0.06)

      monolith.position.x = lerp(monolith.position.x, targetX, 0.08)
      monolith.position.y = lerp(monolith.position.y, targetY, 0.08)
      camera.position.z = lerp(camera.position.z, targetZ, 0.07)
      camera.position.x = lerp(camera.position.x, mouse.x * 0.45, 0.05)
      camera.position.y = lerp(camera.position.y, 0.45 + mouse.y * 0.25, 0.05)
      camera.lookAt(monolith.position.x * 0.35, monolith.position.y * 0.25, 0)

      // Scroll-driven sculptural rotation & ring expansion
      const rotBase = reducedMotion ? 0.45 : p * Math.PI * 2.2
      const tSec = now * 0.001
      monolith.rotation.y = lerp(
        monolith.rotation.y,
        rotBase + mouse.x * 0.22 + (reducedMotion ? 0 : tSec * 0.14),
        0.08
      )
      monolith.rotation.x = lerp(
        monolith.rotation.x,
        0.26 + Math.sin(p * Math.PI) * 0.38 - mouse.y * 0.18,
        0.08
      )

      const ringSpread = 1 + tWalk * 0.14 - tShowcase * 0.12
      ringOuter.scale.setScalar(ringSpread)
      ringInner.scale.setScalar(1 + tWalk * 0.08)
      if (!reducedMotion) {
        ringOuter.rotation.z = tSec * 0.18 + p * 2.1
        ringInner.rotation.y = -tSec * 0.22 - p * 1.8
      }

      // Clean non-glowing metallic gold rim response
      emberMat.metalness = 0.78 + tWalk * 0.16

      // Gently fade the 3D background out while scrolling across the Showcase food photography
      renderer.domElement.style.opacity = String(1 - tShowcase * 0.92)

      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(renderLoop)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      envTex.dispose()
      pmrem.dispose()
      renderer.dispose()
    }
  }, [scrollProgressRef, reducedMotion])

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[#121210]"
      />
    )
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  )
}
