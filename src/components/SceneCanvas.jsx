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

function buildPhotoMedallionDish(textureLoader, imageUrl, kind) {
  const group = new THREE.Group()
  const tex = textureLoader.load(imageUrl)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4

  if (kind === 'curry') {
    // Coaster
    const wood = new THREE.Mesh(
      new THREE.CylinderGeometry(1.86, 1.94, 0.1, 48),
      new THREE.MeshStandardMaterial({ color: 0x5c3010, roughness: 0.7 })
    )
    wood.position.y = -0.8
    group.add(wood)

    // Sculpted ceramic lathe bowl
    const pts = [
      new THREE.Vector2(0, -0.76),
      new THREE.Vector2(0.84, -0.76),
      new THREE.Vector2(1.04, -0.58),
      new THREE.Vector2(1.48, -0.02),
      new THREE.Vector2(1.62, 0.56),
      new THREE.Vector2(1.52, 0.58),
      new THREE.Vector2(1.36, 0.04),
      new THREE.Vector2(0.8, -0.48),
      new THREE.Vector2(0, -0.52),
    ]
    const bowl = new THREE.Mesh(
      new THREE.LatheGeometry(pts, 72),
      new THREE.MeshStandardMaterial({
        color: 0x1b1916,
        roughness: 0.42,
        metalness: 0.22,
        side: THREE.DoubleSide,
      })
    )
    group.add(bowl)

    // Warm brushed gold rim
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(1.57, 0.028, 16, 80),
      new THREE.MeshStandardMaterial({ color: 0xd4a24c, roughness: 0.26, metalness: 0.84 })
    )
    rim.rotation.x = Math.PI / 2
    rim.position.y = 0.57
    group.add(rim)

    // Real De Rice Thai red curry photo mapped onto glossy domed liquid surface
    const surface = new THREE.Mesh(
      new THREE.CircleGeometry(1.44, 64),
      new THREE.MeshPhysicalMaterial({
        map: tex,
        roughness: 0.14,
        metalness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      })
    )
    surface.rotation.x = -Math.PI / 2
    surface.position.y = 0.34
    group.add(surface)

    // Subtle rising steam wisps
    const puffs = []
    for (let i = 0; i < 10; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xf4efe6,
        transparent: true,
        opacity: 0.08,
        depthWrite: false,
      })
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), mat)
      puff.position.set((Math.random() - 0.5) * 1.1, 0.5 + Math.random() * 1.4, (Math.random() - 0.5) * 1.1)
      puff.userData = { speed: 0.36 + Math.random() * 0.22, phase: Math.random() * Math.PI * 2, baseX: puff.position.x }
      group.add(puff)
      puffs.push(puff)
    }

    return {
      group,
      animate: (t, dt) => {
        for (const p of puffs) {
          p.position.y += p.userData.speed * dt
          p.position.x = p.userData.baseX + Math.sin(t + p.userData.phase) * 0.12
          const life = (p.position.y - 0.5) / 1.8
          if (life > 1) {
            p.position.y = 0.5
            p.material.opacity = 0
          } else {
            p.material.opacity = Math.sin(life * Math.PI) * 0.09
            const s = 0.7 + life * 1.05
            p.scale.set(s, s, s)
          }
        }
      },
    }
  }

  if (kind === 'sushi') {
    // Chamfered dark slate platter with real De Rice nigiri photography inlay
    const slate = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 0.22, 2.55),
      new THREE.MeshStandardMaterial({ color: 0x1c1e22, roughness: 0.78, metalness: 0.12 })
    )
    slate.position.y = -0.16
    group.add(slate)

    const photoPlate = new THREE.Mesh(
      new THREE.PlaneGeometry(3.52, 2.28),
      new THREE.MeshPhysicalMaterial({
        map: tex,
        roughness: 0.18,
        metalness: 0.05,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
      })
    )
    photoPlate.rotation.x = -Math.PI / 2
    photoPlate.position.y = -0.04
    group.add(photoPlate)

    // Brushed gold frame accent
    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(3.82, 0.025, 0.025),
      new THREE.MeshStandardMaterial({ color: 0xd4a24c, roughness: 0.28, metalness: 0.82 })
    )
    trim.position.set(0, -0.05, 1.26)
    group.add(trim)

    // Lacquered chopsticks resting cleanly beside the photo tray
    const stickMat = new THREE.MeshStandardMaterial({ color: 0x2c1a10, roughness: 0.3 })
    for (let i = 0; i < 2; i++) {
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.032, 3.0, 12), stickMat)
      stick.rotation.z = Math.PI / 2
      stick.position.set(0, 0.02, 1.48 + i * 0.13)
      group.add(stick)
    }

    return { group, animate: null }
  }

  // Iced Thai Tea glass with rich amber body & real swirling condensed milk aesthetics
  const coaster = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.22, 0.12, 36),
    new THREE.MeshStandardMaterial({ color: 0x623410, roughness: 0.7 })
  )
  coaster.position.y = -1.25
  group.add(coaster)

  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.84, 0.62, 2.75, 40),
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.06,
      metalness: 0.04,
      transparent: true,
      opacity: 0.26,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    })
  )
  glass.position.y = 0.18
  group.add(glass)

  const tea = new THREE.Mesh(
    new THREE.CylinderGeometry(0.76, 0.56, 2.15, 36),
    new THREE.MeshPhysicalMaterial({
      color: 0xc25114,
      roughness: 0.16,
      clearcoat: 0.8,
    })
  )
  tea.position.y = -0.05
  group.add(tea)

  const milkMat = new THREE.MeshStandardMaterial({ color: 0xf8ecda, roughness: 0.3 })
  const milkCap = new THREE.Mesh(new THREE.CylinderGeometry(0.77, 0.73, 0.3, 36), milkMat)
  milkCap.position.y = 0.96
  group.add(milkCap)

  const swirlGroup = new THREE.Group()
  for (let i = 0; i < 3; i++) {
    const ribbon = new THREE.Mesh(
      new THREE.TorusGeometry(0.67 - i * 0.04, 0.055, 10, 32, Math.PI * 1.45),
      milkMat
    )
    ribbon.position.y = 0.12 + i * 0.32
    ribbon.rotation.set(Math.PI / 2 + 0.18 * (i % 2 ? 1 : -1), i * 1.15, 0.24)
    swirlGroup.add(ribbon)
  }
  group.add(swirlGroup)

  const iceMat = new THREE.MeshPhysicalMaterial({
    color: 0xeaf6ff,
    roughness: 0.08,
    transparent: true,
    opacity: 0.65,
    clearcoat: 0.95,
  })
  const cubes = []
  for (let i = 0; i < 5; i++) {
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.28, 0.32), iceMat)
    const ang = (i / 5) * Math.PI * 2
    cube.position.set(Math.cos(ang) * 0.26, 0.96 + (i % 2) * 0.14, Math.sin(ang) * 0.26)
    cube.rotation.set(0.28 * i, 0.6 * i, 0.2)
    cube.userData = { baseY: cube.position.y, phase: i * 1.3 }
    group.add(cube)
    cubes.push(cube)
  }

  const straw = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 3.35, 16),
    new THREE.MeshStandardMaterial({ color: 0xcaa05e, roughness: 0.55 })
  )
  straw.position.set(0.28, 0.85, 0)
  straw.rotation.z = -0.2
  group.add(straw)

  return {
    group,
    animate: (t) => {
      swirlGroup.rotation.y = t * 0.32
      for (const c of cubes) {
        c.position.y = c.userData.baseY + Math.sin(t * 1.5 + c.userData.phase) * 0.03
      }
    },
  }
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

    renderer.setPixelRatio(isLowPower ? 1 : Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    renderer.outputColorSpace = THREE.SRGBColorSpace
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex

    const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 50)
    camera.position.set(0, 2.05, 6.4)

    // Enhanced 3-point warm culinary lighting rig
    scene.add(new THREE.HemisphereLight(0xfff4df, 0x16120e, 0.9))

    const key = new THREE.DirectionalLight(0xffeed0, 2.6)
    key.position.set(5, 8, 5)
    scene.add(key)

    const rim = new THREE.DirectionalLight(0xd4a24c, 1.8)
    rim.position.set(-5, 3.5, -5)
    scene.add(rim)

    const coolAccent = new THREE.PointLight(0x7ca2c8, 1.1, 14)
    coolAccent.position.set(-3, 2, 4)
    scene.add(coolAccent)

    const loader = new THREE.TextureLoader()
    const stage = new THREE.Group()
    scene.add(stage)

    // Based directly on the real De Rice food photographs
    const curry = buildPhotoMedallionDish(loader, './images/derice/hero-sushi.jpg', 'curry')
    const sushi = buildPhotoMedallionDish(loader, './images/derice/hero-curry.jpg', 'sushi')
    const tea = buildPhotoMedallionDish(loader, './images/derice/story-sushi.jpg', 'tea')
    stage.add(curry.group)
    stage.add(sushi.group)
    stage.add(tea.group)

    const targetMouse = { x: 0, y: 0 }
    const mouse = { x: 0, y: 0 }
    const onPointerMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    let lastNow = performance.now()
    let rafId

    const renderLoop = (now) => {
      rafId = requestAnimationFrame(renderLoop)
      const dt = Math.min((now - lastNow) / 1000, 0.05)
      lastNow = now
      const tSec = now * 0.001

      const p = clamp01(scrollProgressRef?.current ?? 0)
      const isDesktop = window.innerWidth >= 1024

      stage.position.x = lerp(stage.position.x, isDesktop ? 1.85 : 0, 0.08)
      stage.position.y = lerp(stage.position.y, isDesktop ? 0.1 : -1.0, 0.08)

      const wCurry = 1 - smoothstep(0.2, 0.28, p)
      const wSushi = smoothstep(0.2, 0.28, p) * (1 - smoothstep(0.36, 0.44, p))
      const wTea = smoothstep(0.36, 0.44, p)

      curry.group.scale.setScalar(Math.max(0.001, wCurry))
      curry.group.visible = wCurry > 0.02
      sushi.group.scale.setScalar(Math.max(0.001, wSushi))
      sushi.group.visible = wSushi > 0.02
      tea.group.scale.setScalar(Math.max(0.001, wTea))
      tea.group.visible = wTea > 0.02

      // Cleanly fade out before Menu & Gallery so it never cuts across text
      renderer.domElement.style.opacity = String(1 - smoothstep(0.45, 0.54, p))

      mouse.x = lerp(mouse.x, reducedMotion ? 0 : targetMouse.x, 0.06)
      mouse.y = lerp(mouse.y, reducedMotion ? 0 : targetMouse.y, 0.06)

      stage.rotation.y = lerp(
        stage.rotation.y,
        mouse.x * 0.24 + (reducedMotion ? 0.25 : tSec * 0.2 + p * Math.PI * 1.1),
        0.07
      )
      stage.rotation.x = lerp(stage.rotation.x, 0.2 - mouse.y * 0.12, 0.07)

      camera.lookAt(stage.position.x * 0.35, stage.position.y * 0.15, 0)

      if (!reducedMotion) {
        if (curry.group.visible && curry.animate) curry.animate(tSec, dt)
        if (tea.group.visible && tea.animate) tea.animate(tSec, dt)
      }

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

  if (fallback) return null

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  )
}
