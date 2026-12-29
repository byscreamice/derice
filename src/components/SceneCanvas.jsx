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

function buildCurryScene() {
  const group = new THREE.Group()

  // Warm wood coaster
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b3810, roughness: 0.72 })
  const coaster = new THREE.Mesh(new THREE.CylinderGeometry(1.78, 1.86, 0.1, 48), woodMat)
  coaster.position.y = -0.82
  group.add(coaster)

  // Matte charcoal ceramic lathe bowl
  const pts = [
    new THREE.Vector2(0, -0.78),
    new THREE.Vector2(0.8, -0.78),
    new THREE.Vector2(0.98, -0.62),
    new THREE.Vector2(1.42, -0.02),
    new THREE.Vector2(1.56, 0.54),
    new THREE.Vector2(1.46, 0.56),
    new THREE.Vector2(1.32, 0.04),
    new THREE.Vector2(0.76, -0.52),
    new THREE.Vector2(0, -0.55),
  ]
  const bowlMat = new THREE.MeshStandardMaterial({
    color: 0x1c1b18,
    roughness: 0.5,
    metalness: 0.14,
    side: THREE.DoubleSide,
  })
  group.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 64), bowlMat))

  // Brushed warm gold rim
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4a24c,
    roughness: 0.3,
    metalness: 0.78,
  })
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.51, 0.026, 16, 72), goldMat)
  rim.rotation.x = Math.PI / 2
  rim.position.y = 0.55
  group.add(rim)

  // Rich glossy red-amber Thai curry broth
  const brothMat = new THREE.MeshPhysicalMaterial({
    color: 0xc83e14,
    emissive: 0x3a1004,
    emissiveIntensity: 0.25,
    roughness: 0.12,
    metalness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  })
  const broth = new THREE.Mesh(new THREE.CircleGeometry(1.38, 48), brothMat)
  broth.rotation.x = -Math.PI / 2
  broth.position.y = 0.28
  group.add(broth)

  // Coconut cream swirl
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf7e9cf, roughness: 0.28 })
  const swirl = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.048, 12, 48, Math.PI * 1.55), creamMat)
  swirl.rotation.x = Math.PI / 2
  swirl.position.y = 0.295
  group.add(swirl)

  // Thai basil leaves
  const leafMat = new THREE.MeshStandardMaterial({
    color: 0x2f7d32,
    roughness: 0.42,
    side: THREE.DoubleSide,
  })
  for (let i = 0; i < 7; i++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 8), leafMat)
    leaf.scale.set(1.25, 0.16, 0.7)
    const ang = (i / 7) * Math.PI * 2
    leaf.position.set(Math.cos(ang) * 0.24, 0.34 + (i % 2) * 0.05, Math.sin(ang) * 0.24)
    leaf.rotation.set(0.22 * (i % 2 ? 1 : -1), ang, 0.12)
    group.add(leaf)
  }

  // Sliced red chili rings
  const chiliMat = new THREE.MeshStandardMaterial({ color: 0xd9261c, roughness: 0.22 })
  for (let i = 0; i < 6; i++) {
    const chili = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.024, 8, 16), chiliMat)
    chili.rotation.x = Math.PI / 2
    chili.position.set(-0.55 + i * 0.24, 0.31, 0.45 - (i % 3) * 0.34)
    group.add(chili)
  }

  // Resting cream ceramic soup spoon
  const spoonMat = new THREE.MeshStandardMaterial({ color: 0xf4eee6, roughness: 0.28 })
  const spoon = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.045, 1.38), spoonMat)
  spoon.position.set(0.9, 0.56, 0.8)
  spoon.rotation.set(0.32, 0.5, 0)
  group.add(spoon)

  // Soft rising translucent steam wisps (not glowing dots)
  const steamGroup = new THREE.Group()
  const steamPuffs = []
  for (let i = 0; i < 12; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xf4efe6,
      transparent: true,
      opacity: 0.09,
      depthWrite: false,
    })
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.26 + (i % 3) * 0.1, 10, 10), mat)
    puff.position.set(
      (Math.random() - 0.5) * 1.15,
      0.45 + Math.random() * 1.45,
      (Math.random() - 0.5) * 1.15
    )
    puff.userData = {
      speed: 0.38 + Math.random() * 0.25,
      phase: Math.random() * Math.PI * 2,
      baseX: puff.position.x,
    }
    steamGroup.add(puff)
    steamPuffs.push(puff)
  }
  group.add(steamGroup)

  return {
    group,
    animate: (t, dt) => {
      for (const p of steamPuffs) {
        p.position.y += p.userData.speed * dt
        p.position.x = p.userData.baseX + Math.sin(t * 1.1 + p.userData.phase) * 0.14
        const life = (p.position.y - 0.45) / 1.9
        if (life > 1) {
          p.position.y = 0.45
          p.material.opacity = 0
        } else {
          p.material.opacity = Math.sin(life * Math.PI) * 0.1
          const s = 0.7 + life * 1.1
          p.scale.set(s, s, s)
        }
      }
    },
  }
}

function buildSushiScene() {
  const group = new THREE.Group()

  // Dark chamfered slate platter
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x1e2024, roughness: 0.85, metalness: 0.08 })
  const slate = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.2, 2.55), slateMat)
  slate.position.y = -0.35
  group.add(slate)

  // Warm gold front trim strip
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4a24c, roughness: 0.32, metalness: 0.76 })
  const trim = new THREE.Mesh(new THREE.BoxGeometry(4.42, 0.025, 0.025), goldMat)
  trim.position.set(0, -0.25, 1.26)
  group.add(trim)

  const riceMat = new THREE.MeshStandardMaterial({ color: 0xf4f0e8, roughness: 0.9 })
  const salmonMat = new THREE.MeshStandardMaterial({ color: 0xf26d42, roughness: 0.24, metalness: 0.06 })
  const tunaMat = new THREE.MeshStandardMaterial({ color: 0xb82d2d, roughness: 0.26, metalness: 0.06 })
  const noriMat = new THREE.MeshStandardMaterial({ color: 0x1b2b1e, roughness: 0.82 })
  const avoMat = new THREE.MeshStandardMaterial({ color: 0x6ea147, roughness: 0.55 })
  const roeMat = new THREE.MeshStandardMaterial({ color: 0xea641c, roughness: 0.2 })

  // 4 Nigiri pieces
  const nigiri = [
    { x: -1.35, z: -0.45, mat: salmonMat },
    { x: -0.68, z: -0.45, mat: tunaMat },
    { x: -1.35, z: 0.32, mat: salmonMat },
    { x: -0.68, z: 0.32, mat: tunaMat },
  ]
  for (const n of nigiri) {
    const piece = new THREE.Group()
    const rice = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.22, 0.68), riceMat)
    rice.position.y = 0.11
    piece.add(rice)

    const fish = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.5, 6, 12), n.mat)
    fish.rotation.x = Math.PI / 2
    fish.scale.set(1.2, 0.92, 0.5)
    fish.position.y = 0.26
    piece.add(fish)

    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.1), noriMat)
    belt.position.y = 0.2
    piece.add(belt)

    piece.position.set(n.x, -0.25, n.z)
    group.add(piece)
  }

  // 4 Maki rolls
  for (let i = 0; i < 4; i++) {
    const roll = new THREE.Group()
    const outer = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.38, 24), noriMat)
    outer.position.y = 0.19
    roll.add(outer)
    const riceRing = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.39, 24), riceMat)
    riceRing.position.y = 0.19
    roll.add(riceRing)
    const fill = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.4, 16),
      i % 2 === 0 ? salmonMat : avoMat
    )
    fill.position.y = 0.19
    roll.add(fill)

    for (let r = 0; r < 5; r++) {
      const ang = (r / 5) * Math.PI * 2
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), roeMat)
      bead.position.set(Math.cos(ang) * 0.1, 0.4, Math.sin(ang) * 0.1)
      roll.add(bead)
    }

    roll.position.set(0.35 + (i % 2) * 0.72, -0.25, i < 2 ? -0.45 : 0.28)
    group.add(roll)
  }

  // Soy dipping dish
  const dishMat = new THREE.MeshStandardMaterial({ color: 0x262420, roughness: 0.3, metalness: 0.2 })
  const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.3, 0.14, 28), dishMat)
  dish.position.set(1.68, -0.18, -0.55)
  group.add(dish)
  const soy = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.3, 0.03, 24),
    new THREE.MeshStandardMaterial({ color: 0x210d05, roughness: 0.08 })
  )
  soy.position.set(1.68, -0.12, -0.55)
  group.add(soy)

  // Wasabi mound
  const wasabi = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.2, 10), avoMat)
  wasabi.position.set(1.68, -0.15, 0.3)
  group.add(wasabi)

  // Chopsticks
  const stickMat = new THREE.MeshStandardMaterial({ color: 0x2f1c11, roughness: 0.35 })
  for (let s = 0; s < 2; s++) {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.032, 3.0, 12), stickMat)
    stick.rotation.z = Math.PI / 2
    stick.position.set(0.1, -0.16, 0.88 + s * 0.14)
    group.add(stick)
  }

  return { group, animate: null }
}

function buildThaiTeaScene() {
  const group = new THREE.Group()

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b3810, roughness: 0.7 })
  const coaster = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.18, 0.12, 36), woodMat)
  coaster.position.y = -1.25
  group.add(coaster)

  // Crystal glass
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.08,
    metalness: 0.05,
    transparent: true,
    opacity: 0.26,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  })
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.62, 2.75, 36), glassMat)
  glass.position.y = 0.18
  group.add(glass)

  // Rich amber tea
  const teaMat = new THREE.MeshStandardMaterial({ color: 0xc25114, roughness: 0.2 })
  const tea = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.56, 2.15, 32), teaMat)
  tea.position.y = -0.05
  group.add(tea)

  // Swirling condensed milk layer
  const milkMat = new THREE.MeshStandardMaterial({ color: 0xf8ecda, roughness: 0.3 })
  const milkCap = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.72, 0.3, 32), milkMat)
  milkCap.position.y = 0.96
  group.add(milkCap)

  const swirlGroup = new THREE.Group()
  for (let i = 0; i < 3; i++) {
    const ribbon = new THREE.Mesh(
      new THREE.TorusGeometry(0.66 - i * 0.04, 0.058, 10, 32, Math.PI * 1.45),
      milkMat
    )
    ribbon.position.y = 0.12 + i * 0.32
    ribbon.rotation.set(Math.PI / 2 + 0.18 * (i % 2 ? 1 : -1), i * 1.15, 0.24)
    swirlGroup.add(ribbon)
  }
  group.add(swirlGroup)

  // Translucent ice cubes
  const iceMat = new THREE.MeshPhysicalMaterial({
    color: 0xeaf6ff,
    roughness: 0.1,
    transparent: true,
    opacity: 0.62,
    clearcoat: 0.9,
  })
  const cubes = []
  for (let i = 0; i < 5; i++) {
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.3, 0.32), iceMat)
    const ang = (i / 5) * Math.PI * 2
    cube.position.set(Math.cos(ang) * 0.26, 0.95 + (i % 2) * 0.14, Math.sin(ang) * 0.26)
    cube.rotation.set(0.28 * i, 0.6 * i, 0.2)
    cube.userData = { baseY: cube.position.y, phase: i * 1.3 }
    group.add(cube)
    cubes.push(cube)
  }

  // Angled bamboo straw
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

    const baseDpr = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(isLowPower ? 1 : baseDpr)
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.outputColorSpace = THREE.SRGBColorSpace
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex

    const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 50)
    camera.position.set(0, 1.35, 6.4)

    // Warm studio rim lighting
    scene.add(new THREE.HemisphereLight(0xfff5e4, 0x1a1510, 0.85))

    const key = new THREE.DirectionalLight(0xfff0d6, 2.3)
    key.position.set(5, 7, 5)
    scene.add(key)

    const warmRim = new THREE.DirectionalLight(0xd4a24c, 1.55)
    warmRim.position.set(-5, 3, -5)
    scene.add(warmRim)

    const stage = new THREE.Group()
    scene.add(stage)

    const curry = buildCurryScene()
    const sushi = buildSushiScene()
    const tea = buildThaiTeaScene()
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

      // Keep 3D dish cleanly in the RIGHT column on desktop so it never fights left text
      const targetX = isDesktop ? 1.85 : 0
      const targetY = isDesktop ? 0.05 : -1.05
      stage.position.x = lerp(stage.position.x, targetX, 0.08)
      stage.position.y = lerp(stage.position.y, targetY, 0.08)

      // Smoothly switch visible food model per chapter:
      // Hero + 01 (0.00–0.32): Curry Bowl
      // 02 (0.32–0.47): Sushi Slate Platter
      // 03 (0.47–0.65): Iced Thai Tea
      const wCurry = 1 - smoothstep(0.28, 0.34, p)
      const wSushi = smoothstep(0.28, 0.34, p) * (1 - smoothstep(0.45, 0.51, p))
      const wTea = smoothstep(0.45, 0.51, p)

      curry.group.scale.setScalar(Math.max(0.001, wCurry))
      curry.group.visible = wCurry > 0.02

      sushi.group.scale.setScalar(Math.max(0.001, wSushi))
      sushi.group.visible = wSushi > 0.02

      tea.group.scale.setScalar(Math.max(0.001, wTea))
      tea.group.visible = wTea > 0.02

      // Gently fade entire 3D canvas to 0 once chapter 03 finishes (never behind Gallery header!)
      const fadeOut = 1 - smoothstep(0.54, 0.62, p)
      renderer.domElement.style.opacity = String(fadeOut)

      // Smooth damped mouse parallax + gentle slow orbit
      mouse.x = lerp(mouse.x, reducedMotion ? 0 : targetMouse.x, 0.06)
      mouse.y = lerp(mouse.y, reducedMotion ? 0 : targetMouse.y, 0.06)

      stage.rotation.y = lerp(
        stage.rotation.y,
        mouse.x * 0.25 + (reducedMotion ? 0.3 : tSec * 0.22 + p * Math.PI * 1.4),
        0.07
      )
      stage.rotation.x = lerp(stage.rotation.x, 0.14 - mouse.y * 0.12, 0.07)

      camera.lookAt(stage.position.x * 0.35, stage.position.y * 0.2, 0)

      if (!reducedMotion) {
        if (curry.group.visible) curry.animate(tSec, dt)
        if (tea.group.visible) tea.animate(tSec, dt)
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
