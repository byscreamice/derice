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

/** Procedural canvas texture for realistic salmon marbling (no external image pasted) */
function createSalmonTexture() {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 128
  const ctx = c.getContext('2d')
  const grad = ctx.createLinearGradient(0, 0, 0, 128)
  grad.addColorStop(0, '#ec6434')
  grad.addColorStop(0.5, '#f47b4a')
  grad.addColorStop(1, '#e85a2b')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 256, 128)
  ctx.strokeStyle = 'rgba(255, 224, 200, 0.72)'
  ctx.lineWidth = 4
  for (let i = -20; i < 280; i += 22) {
    ctx.beginPath()
    ctx.moveTo(i, 0)
    ctx.bezierCurveTo(i + 14, 42, i - 6, 86, i + 18, 128)
    ctx.stroke()
  }
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/** Procedural speckle texture for handmade stoneware ceramics & slate */
function createSpeckleBumpTexture(dark = true) {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 256
  const ctx = c.getContext('2d')
  ctx.fillStyle = dark ? '#808080' : '#d8d8d8'
  ctx.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * 256
    const y = Math.random() * 256
    const r = Math.random() * 1.8 + 0.4
    const v = Math.floor(90 + Math.random() * 80)
    ctx.fillStyle = `rgb(${v},${v},${v})`
    ctx.fillRect(x, y, r, r)
  }
  const tex = new THREE.CanvasTexture(c)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  return tex
}

/** Chapter 01: Hyper-detailed Thai Red Curry Bowl (100% sculpted 3D geometry) */
function buildDetailedCurryBowl(ceramicBump) {
  const group = new THREE.Group()

  // Warm wooden coaster
  const wood = new THREE.Mesh(
    new THREE.CylinderGeometry(1.88, 1.96, 0.12, 48),
    new THREE.MeshStandardMaterial({ color: 0x703b10, roughness: 0.72, bumpMap: ceramicBump, bumpScale: 0.015 })
  )
  wood.position.y = -0.82
  group.add(wood)

  // Matte stoneware lathe bowl with realistic thickness & foot ring
  const pts = [
    new THREE.Vector2(0, -0.76),
    new THREE.Vector2(0.84, -0.76),
    new THREE.Vector2(0.92, -0.66),
    new THREE.Vector2(1.06, -0.56),
    new THREE.Vector2(1.48, -0.04),
    new THREE.Vector2(1.64, 0.56),
    new THREE.Vector2(1.54, 0.59),
    new THREE.Vector2(1.37, 0.04),
    new THREE.Vector2(0.82, -0.46),
    new THREE.Vector2(0, -0.5),
  ]
  const bowl = new THREE.Mesh(
    new THREE.LatheGeometry(pts, 72),
    new THREE.MeshStandardMaterial({
      color: 0x1a1c1f,
      roughness: 0.46,
      metalness: 0.18,
      bumpMap: ceramicBump,
      bumpScale: 0.018,
      side: THREE.DoubleSide,
    })
  )
  group.add(bowl)

  // Brushed gold rim
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(1.59, 0.024, 16, 80),
    new THREE.MeshStandardMaterial({ color: 0xeaa422, roughness: 0.28, metalness: 0.84 })
  )
  rim.rotation.x = Math.PI / 2
  rim.position.y = 0.575
  group.add(rim)

  // Glossy rich red-amber curry broth
  const broth = new THREE.Mesh(
    new THREE.CircleGeometry(1.44, 64),
    new THREE.MeshPhysicalMaterial({
      color: 0xc23812,
      emissive: 0x3b1003,
      emissiveIntensity: 0.22,
      roughness: 0.1,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    })
  )
  broth.rotation.x = -Math.PI / 2
  broth.position.y = 0.31
  group.add(broth)

  // Layered coconut cream swirl arcs
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf9ebd4, roughness: 0.26 })
  const swirl1 = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.045, 12, 48, Math.PI * 1.45), creamMat)
  swirl1.rotation.set(Math.PI / 2, 0, 0.4)
  swirl1.position.y = 0.32
  group.add(swirl1)

  const swirl2 = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.028, 10, 48, Math.PI * 0.9), creamMat)
  swirl2.rotation.set(Math.PI / 2, 0, -2.1)
  swirl2.position.y = 0.318
  group.add(swirl2)

  // Seared protein chunks peeking out of the broth
  const meatMat = new THREE.MeshStandardMaterial({ color: 0xd47e42, roughness: 0.45, bumpMap: ceramicBump, bumpScale: 0.02 })
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + 0.3
    const rad = 0.35 + (i % 2) * 0.44
    const chunk = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18 + (i % 3) * 0.03, 1), meatMat)
    chunk.scale.set(1.25, 0.55, 0.95)
    chunk.position.set(Math.cos(ang) * rad, 0.32, Math.sin(ang) * rad)
    chunk.rotation.set(0.15 * i, ang, 0.1)
    group.add(chunk)
  }

  // Green Thai pea eggplants
  const peaMat = new THREE.MeshPhysicalMaterial({ color: 0x5c8f32, roughness: 0.22, clearcoat: 0.7 })
  for (let i = 0; i < 9; i++) {
    const ang = (i / 9) * Math.PI * 2 + 0.9
    const rad = 0.48 + (i % 3) * 0.28
    const pea = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 14), peaMat)
    pea.position.set(Math.cos(ang) * rad, 0.315, Math.sin(ang) * rad)
    group.add(pea)
  }

  // Curved fresh Thai basil leaf cluster
  const leafShape = new THREE.Shape()
  leafShape.moveTo(0, 0)
  leafShape.quadraticCurveTo(0.22, 0.18, 0, 0.48)
  leafShape.quadraticCurveTo(-0.22, 0.18, 0, 0)
  const leafGeo = new THREE.ShapeGeometry(leafShape, 12)
  const leafMat = new THREE.MeshPhysicalMaterial({
    color: 0x2a7a2e,
    roughness: 0.35,
    clearcoat: 0.45,
    side: THREE.DoubleSide,
  })
  for (let i = 0; i < 7; i++) {
    const leaf = new THREE.Mesh(leafGeo, leafMat)
    const ang = (i / 7) * Math.PI * 2
    leaf.position.set(Math.cos(ang) * 0.1, 0.39 + (i % 2) * 0.06, Math.sin(ang) * 0.1)
    leaf.rotation.set(-Math.PI / 2 + 0.42, ang, 0.15)
    group.add(leaf)
  }

  // Red chili slices with pale pith rings
  const chiliMat = new THREE.MeshStandardMaterial({ color: 0xd9261c, roughness: 0.24 })
  for (let i = 0; i < 6; i++) {
    const slice = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.022, 10, 18), chiliMat)
    slice.rotation.set(Math.PI / 2, 0.2 * (i % 2), i)
    slice.position.set(-0.62 + i * 0.24, 0.335, 0.42 - (i % 3) * 0.36)
    group.add(slice)
  }

  // Resting cream ceramic Asian soup spoon (hollowed scoop + curved handle)
  const spoonMat = new THREE.MeshStandardMaterial({ color: 0xf4eee6, roughness: 0.24, metalness: 0.05 })
  const scoop = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), spoonMat)
  scoop.scale.set(0.85, 0.6, 1.35)
  scoop.position.set(0.75, 0.48, 0.52)
  scoop.rotation.set(-0.25, 0.45, 0)
  group.add(scoop)
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.04, 1.15), spoonMat)
  handle.position.set(1.06, 0.64, 1.0)
  handle.rotation.set(0.32, 0.45, 0)
  group.add(handle)

  // Soft rising translucent steam wisps
  const puffs = []
  for (let i = 0; i < 12; i++) {
    const puff = new THREE.Mesh(
      new THREE.SphereGeometry(0.25 + (i % 3) * 0.09, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xf4efe6, transparent: true, opacity: 0.08, depthWrite: false })
    )
    puff.position.set((Math.random() - 0.5) * 1.1, 0.45 + Math.random() * 1.45, (Math.random() - 0.5) * 1.1)
    puff.userData = { speed: 0.38 + Math.random() * 0.22, phase: Math.random() * Math.PI * 2, baseX: puff.position.x }
    group.add(puff)
    puffs.push(puff)
  }

  return {
    group,
    animate: (t, dt) => {
      for (const p of puffs) {
        p.position.y += p.userData.speed * dt
        p.position.x = p.userData.baseX + Math.sin(t + p.userData.phase) * 0.12
        const life = (p.position.y - 0.45) / 1.9
        if (life > 1) {
          p.position.y = 0.45
          p.material.opacity = 0
        } else {
          p.material.opacity = Math.sin(life * Math.PI) * 0.09
          const s = 0.7 + life * 1.08
          p.scale.set(s, s, s)
        }
      }
    },
  }
}

/** Chapter 02: Hyper-detailed Sushi Slate Platter (100% sculpted 3D geometry) */
function buildDetailedSushiPlatter(slateBump, salmonTex) {
  const group = new THREE.Group()

  // Rough-hewn dark slate slab
  const slate = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 0.22, 2.75),
    new THREE.MeshStandardMaterial({
      color: 0x1e2126,
      roughness: 0.86,
      metalness: 0.1,
      bumpMap: slateBump,
      bumpScale: 0.028,
    })
  )
  slate.position.y = -0.35
  group.add(slate)

  // Thin cobalt blue edge strip tying directly to dericeiowa.com brand color
  const trim = new THREE.Mesh(
    new THREE.BoxGeometry(4.62, 0.028, 0.028),
    new THREE.MeshStandardMaterial({ color: 0x1b75bc, roughness: 0.3, metalness: 0.5 })
  )
  trim.position.set(0, -0.24, 1.36)
  group.add(trim)

  const riceMat = new THREE.MeshStandardMaterial({ color: 0xf6f2ea, roughness: 0.88, bumpMap: slateBump, bumpScale: 0.02 })
  const salmonMat = new THREE.MeshPhysicalMaterial({ map: salmonTex, roughness: 0.2, clearcoat: 0.85, clearcoatRoughness: 0.1 })
  const tunaMat = new THREE.MeshPhysicalMaterial({ color: 0xb62828, roughness: 0.22, clearcoat: 0.8, clearcoatRoughness: 0.12 })
  const tamagoMat = new THREE.MeshStandardMaterial({ color: 0xf2c138, roughness: 0.52 })
  const ebiMat = new THREE.MeshPhysicalMaterial({ color: 0xf07a42, roughness: 0.28, clearcoat: 0.5 })
  const noriMat = new THREE.MeshStandardMaterial({ color: 0x19281c, roughness: 0.82 })
  const avoMat = new THREE.MeshStandardMaterial({ color: 0x6ea147, roughness: 0.5 })
  const roeMat = new THREE.MeshPhysicalMaterial({ color: 0xff621a, roughness: 0.12, clearcoat: 1.0 })

  // 5 Distinct Nigiri Pieces (Tamago, Ebi, Salmon, Tuna, Salmon)
  const nigiriSpecs = [
    { x: -1.78, z: -0.45, type: 'tamago' },
    { x: -1.16, z: -0.45, type: 'ebi' },
    { x: -0.54, z: -0.45, type: 'salmon' },
    { x: -1.48, z: 0.42, type: 'tuna' },
    { x: -0.82, z: 0.42, type: 'salmon' },
  ]
  for (const spec of nigiriSpecs) {
    const piece = new THREE.Group()
    const rice = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.72), riceMat)
    rice.position.y = 0.11
    piece.add(rice)

    if (spec.type === 'tamago') {
      const egg = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.2, 0.74), tamagoMat)
      egg.position.y = 0.29
      piece.add(egg)
      const belt = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.36, 0.12), noriMat)
      belt.position.y = 0.22
      piece.add(belt)
    } else if (spec.type === 'ebi') {
      const shrimp = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.52, 8, 14), ebiMat)
      shrimp.rotation.x = Math.PI / 2
      shrimp.scale.set(1.22, 0.92, 0.45)
      shrimp.position.y = 0.26
      piece.add(shrimp)
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.22, 6), new THREE.MeshStandardMaterial({ color: 0xd94420, roughness: 0.3 }))
      tail.rotation.x = Math.PI / 2 + 0.15
      tail.scale.set(1.2, 1, 0.3)
      tail.position.set(0, 0.24, 0.46)
      piece.add(tail)
    } else {
      const fish = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.18, 0.54, 8, 14),
        spec.type === 'salmon' ? salmonMat : tunaMat
      )
      fish.rotation.x = Math.PI / 2
      fish.scale.set(1.24, 0.96, 0.46)
      fish.position.y = 0.27
      piece.add(fish)
    }

    piece.position.set(spec.x, -0.24, spec.z)
    group.add(piece)
  }

  // 4 Detailed Maki Rolls with avocado & glistening tobiko roe pearls
  for (let i = 0; i < 4; i++) {
    const roll = new THREE.Group()
    const outer = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.4, 28), noriMat)
    outer.position.y = 0.2
    roll.add(outer)
    const riceRing = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.41, 28), riceMat)
    riceRing.position.y = 0.2
    roll.add(riceRing)
    const fill = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.42, 16),
      i % 2 === 0 ? salmonMat : avoMat
    )
    fill.position.y = 0.2
    roll.add(fill)
    for (let r = 0; r < 6; r++) {
      const ang = (r / 6) * Math.PI * 2
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 10), roeMat)
      bead.position.set(Math.cos(ang) * 0.11, 0.42, Math.sin(ang) * 0.11)
      roll.add(bead)
    }
    roll.position.set(0.32 + (i % 2) * 0.72, -0.24, i < 2 ? -0.45 : 0.34)
    group.add(roll)
  }

  // Cobalt ceramic soy dipping dish (matching De Rice brand)
  const dish = new THREE.Mesh(
    new THREE.CylinderGeometry(0.38, 0.31, 0.14, 32),
    new THREE.MeshStandardMaterial({ color: 0x1b75bc, roughness: 0.24, metalness: 0.15 })
  )
  dish.position.set(1.78, -0.17, -0.58)
  group.add(dish)
  const soy = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.03, 28),
    new THREE.MeshPhysicalMaterial({ color: 0x1a0903, roughness: 0.06, clearcoat: 1.0 })
  )
  soy.position.set(1.78, -0.11, -0.58)
  group.add(soy)

  // Wasabi mound + pickled ginger petals
  const wasabi = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.22, 12), avoMat)
  wasabi.position.set(1.78, -0.13, 0.24)
  group.add(wasabi)

  const gingerMat = new THREE.MeshStandardMaterial({ color: 0xf4b6b8, roughness: 0.45, side: THREE.DoubleSide })
  for (let g = 0; g < 3; g++) {
    const petal = new THREE.Mesh(new THREE.CircleGeometry(0.16, 12), gingerMat)
    petal.scale.set(1.3, 0.7, 1)
    petal.position.set(1.55 + g * 0.1, -0.2 + g * 0.03, 0.72)
    petal.rotation.set(-Math.PI / 2 + 0.3, 0.5 * g, 0.2)
    group.add(petal)
  }

  // Lacquered chopsticks resting on a cobalt holder
  const holder = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.1, 0.48),
    new THREE.MeshStandardMaterial({ color: 0x1b75bc, roughness: 0.3 })
  )
  holder.position.set(-0.25, -0.19, 1.02)
  group.add(holder)

  const stickMat = new THREE.MeshStandardMaterial({ color: 0x26150c, roughness: 0.26 })
  for (let s = 0; s < 2; s++) {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.034, 3.25, 12), stickMat)
    stick.rotation.z = Math.PI / 2
    stick.position.set(0.35, -0.11, 0.96 + s * 0.14)
    group.add(stick)
  }

  return { group, animate: null }
}

/** Chapter 03: Hyper-detailed Iced Thai Tea Glass */
function buildDetailedThaiTea() {
  const group = new THREE.Group()

  const coaster = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.24, 0.12, 40),
    new THREE.MeshStandardMaterial({ color: 0x703b10, roughness: 0.7 })
  )
  coaster.position.y = -1.25
  group.add(coaster)

  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.86, 0.64, 2.8, 44),
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.06,
      metalness: 0.04,
      transparent: true,
      opacity: 0.24,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    })
  )
  glass.position.y = 0.2
  group.add(glass)

  const tea = new THREE.Mesh(
    new THREE.CylinderGeometry(0.78, 0.58, 2.2, 40),
    new THREE.MeshPhysicalMaterial({ color: 0xc25114, roughness: 0.18, clearcoat: 0.75 })
  )
  tea.position.y = -0.02
  group.add(tea)

  const milkMat = new THREE.MeshStandardMaterial({ color: 0xf9edda, roughness: 0.28 })
  const milkCap = new THREE.Mesh(new THREE.CylinderGeometry(0.79, 0.75, 0.3, 40), milkMat)
  milkCap.position.y = 1.0
  group.add(milkCap)

  const swirlGroup = new THREE.Group()
  for (let i = 0; i < 4; i++) {
    const ribbon = new THREE.Mesh(
      new THREE.TorusGeometry(0.68 - i * 0.04, 0.052, 10, 36, Math.PI * 1.45),
      milkMat
    )
    ribbon.position.y = 0.05 + i * 0.28
    ribbon.rotation.set(Math.PI / 2 + 0.2 * (i % 2 ? 1 : -1), i * 1.1, 0.22)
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
  for (let i = 0; i < 6; i++) {
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.3), iceMat)
    const ang = (i / 6) * Math.PI * 2
    cube.position.set(Math.cos(ang) * 0.27, 0.98 + (i % 2) * 0.14, Math.sin(ang) * 0.27)
    cube.rotation.set(0.28 * i, 0.65 * i, 0.22)
    cube.userData = { baseY: cube.position.y, phase: i * 1.15 }
    group.add(cube)
    cubes.push(cube)
  }

  // Fine condensation droplets around exterior glass
  const dropMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.55, clearcoat: 1.0 })
  for (let d = 0; d < 28; d++) {
    const y = -0.9 + Math.random() * 2.1
    const r = lerp(0.66, 0.85, (y + 0.9) / 2.1)
    const ang = Math.random() * Math.PI * 2
    const drop = new THREE.Mesh(new THREE.SphereGeometry(0.022 + Math.random() * 0.015, 8, 8), dropMat)
    drop.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r)
    group.add(drop)
  }

  const straw = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 3.4, 16),
    new THREE.MeshStandardMaterial({ color: 0xeaa422, roughness: 0.45 })
  )
  straw.position.set(0.28, 0.88, 0)
  straw.rotation.z = -0.2
  group.add(straw)

  return {
    group,
    animate: (t) => {
      swirlGroup.rotation.y = t * 0.3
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
    camera.position.set(0, 1.85, 6.4)

    // Studio culinary lighting rig with OG De Rice warm gold + cobalt bounce
    scene.add(new THREE.HemisphereLight(0xfff5e4, 0x162230, 0.9))

    const key = new THREE.DirectionalLight(0xffeed0, 2.6)
    key.position.set(5, 8, 5)
    scene.add(key)

    const goldRim = new THREE.DirectionalLight(0xeaa422, 1.7)
    goldRim.position.set(-5, 3.5, -5)
    scene.add(goldRim)

    const cobaltFill = new THREE.PointLight(0x1b75bc, 1.6, 14)
    cobaltFill.position.set(-3.2, 2.2, 4.2)
    scene.add(cobaltFill)

    const salmonTex = createSalmonTexture()
    const bumpTex = createSpeckleBumpTexture(true)

    const stage = new THREE.Group()
    scene.add(stage)

    const curry = buildDetailedCurryBowl(bumpTex)
    const sushi = buildDetailedSushiPlatter(bumpTex, salmonTex)
    const tea = buildDetailedThaiTea()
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
      stage.position.y = lerp(stage.position.y, isDesktop ? 0.08 : -1.0, 0.08)

      const wCurry = 1 - smoothstep(0.2, 0.28, p)
      const wSushi = smoothstep(0.2, 0.28, p) * (1 - smoothstep(0.36, 0.44, p))
      const wTea = smoothstep(0.36, 0.44, p)

      curry.group.scale.setScalar(Math.max(0.001, wCurry))
      curry.group.visible = wCurry > 0.02
      sushi.group.scale.setScalar(Math.max(0.001, wSushi))
      sushi.group.visible = wSushi > 0.02
      tea.group.scale.setScalar(Math.max(0.001, wTea))
      tea.group.visible = wTea > 0.02

      renderer.domElement.style.opacity = String(1 - smoothstep(0.45, 0.54, p))

      mouse.x = lerp(mouse.x, reducedMotion ? 0 : targetMouse.x, 0.06)
      mouse.y = lerp(mouse.y, reducedMotion ? 0 : targetMouse.y, 0.06)

      stage.rotation.y = lerp(
        stage.rotation.y,
        mouse.x * 0.24 + (reducedMotion ? 0.25 : tSec * 0.2 + p * Math.PI * 1.1),
        0.07
      )
      stage.rotation.x = lerp(stage.rotation.x, 0.16 - mouse.y * 0.12, 0.07)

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
      salmonTex.dispose()
      bumpTex.dispose()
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
