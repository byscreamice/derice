import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RotateCcw } from 'lucide-react'

const DISHES = [
  {
    id: 'sushi',
    label: 'Sushi Platter',
    description:
      'Hand-pressed salmon and tuna nigiri beside maki rolls, fresh wasabi, soy dish, and lacquered chopsticks on dark slate.',
  },
  {
    id: 'curry',
    label: 'Thai Red Curry',
    description:
      'Matte ceramic bowl filled with aromatic red curry, coconut cream swirl, fresh basil leaves, red chili slices, and rising steam.',
  },
  {
    id: 'tea',
    label: 'Iced Thai Tea',
    description:
      'Tall crystal glass layered with amber-brewed Thai tea, swirling condensed milk, bobbing clear ice cubes, and a bamboo straw.',
  },
]

function buildSushiPlatter() {
  const group = new THREE.Group()

  // Dark slate slab
  const slateMat = new THREE.MeshStandardMaterial({
    color: 0x1e2024,
    roughness: 0.88,
    metalness: 0.08,
  })
  const slate = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.22, 3.0), slateMat)
  slate.position.y = 0.11
  slate.receiveShadow = true
  slate.castShadow = true
  group.add(slate)

  // Thin brushed gold accent strip along front edge
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xeaa422,
    roughness: 0.35,
    metalness: 0.72,
  })
  const trim = new THREE.Mesh(new THREE.BoxGeometry(5.22, 0.03, 0.03), goldMat)
  trim.position.set(0, 0.22, 1.49)
  group.add(trim)

  const riceMat = new THREE.MeshStandardMaterial({ color: 0xf4f0e8, roughness: 0.9 })
  const salmonMat = new THREE.MeshStandardMaterial({
    color: 0xf2704a,
    roughness: 0.28,
    metalness: 0.05,
  })
  const tunaMat = new THREE.MeshStandardMaterial({
    color: 0xb82d2d,
    roughness: 0.3,
    metalness: 0.05,
  })
  const noriMat = new THREE.MeshStandardMaterial({ color: 0x1b2b1e, roughness: 0.82 })
  const avoMat = new THREE.MeshStandardMaterial({ color: 0x6fa148, roughness: 0.55 })
  const roeMat = new THREE.MeshStandardMaterial({ color: 0xff6b1a, roughness: 0.2 })

  // 4 Nigiri pieces along the left side
  const nigiriConfigs = [
    { x: -1.6, z: -0.55, mat: salmonMat },
    { x: -0.85, z: -0.55, mat: tunaMat },
    { x: -1.6, z: 0.35, mat: salmonMat },
    { x: -0.85, z: 0.35, mat: tunaMat },
  ]
  for (const cfg of nigiriConfigs) {
    const piece = new THREE.Group()
    const rice = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.78), riceMat)
    rice.position.y = 0.12
    rice.castShadow = true
    piece.add(rice)

    const fish = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.56, 6, 12), cfg.mat)
    fish.rotation.x = Math.PI / 2
    fish.scale.set(1.22, 0.95, 0.52)
    fish.position.y = 0.29
    fish.castShadow = true
    piece.add(fish)

    // Delicate nori belt
    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.26, 0.12), noriMat)
    belt.position.y = 0.22
    piece.add(belt)

    piece.position.set(cfg.x, 0.22, cfg.z)
    group.add(piece)
  }

  // 4 Maki rolls along the right side
  for (let i = 0; i < 4; i++) {
    const roll = new THREE.Group()
    const outer = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.42, 24), noriMat)
    outer.position.y = 0.21
    outer.castShadow = true
    roll.add(outer)

    const riceRing = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.43, 24), riceMat)
    riceRing.position.y = 0.21
    roll.add(riceRing)

    const filling = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.13, 0.44, 16),
      i % 2 === 0 ? salmonMat : avoMat
    )
    filling.position.y = 0.21
    roll.add(filling)

    // Top tobiko roe beads
    for (let r = 0; r < 6; r++) {
      const ang = (r / 6) * Math.PI * 2
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 10), roeMat)
      bead.position.set(Math.cos(ang) * 0.12, 0.44, Math.sin(ang) * 0.12)
      roll.add(bead)
    }

    roll.position.set(0.5 + (i % 2) * 0.85, 0.22, i < 2 ? -0.55 : 0.3)
    group.add(roll)
  }

  // Small cobalt soy dipping dish
  const dishMat = new THREE.MeshStandardMaterial({
    color: 0x1b75bc,
    roughness: 0.24,
    metalness: 0.12,
  })
  const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.16, 28), dishMat)
  dish.position.set(2.0, 0.3, -0.68)
  dish.castShadow = true
  group.add(dish)

  const soyMat = new THREE.MeshStandardMaterial({
    color: 0x220c05,
    roughness: 0.08,
    metalness: 0.15,
  })
  const soy = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.04, 24), soyMat)
  soy.position.set(2.0, 0.37, -0.68)
  group.add(soy)

  // Wasabi mound
  const wasabi = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.22, 10), avoMat)
  wasabi.position.set(1.98, 0.33, 0.35)
  wasabi.castShadow = true
  group.add(wasabi)

  // Resting chopsticks on ceramic holder
  const stickMat = new THREE.MeshStandardMaterial({ color: 0x2d1b12, roughness: 0.35 })
  const rest = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.5), riceMat)
  rest.position.set(-0.2, 0.28, 1.05)
  group.add(rest)

  for (let s = 0; s < 2; s++) {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.036, 3.6, 12), stickMat)
    stick.rotation.z = Math.PI / 2
    stick.position.set(0.4, 0.36, 0.96 + s * 0.16)
    stick.castShadow = true
    group.add(stick)
  }

  return { group, animate: null }
}

function buildCurryBowl() {
  const group = new THREE.Group()

  // Lathe ceramic bowl
  const pts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.85, 0),
    new THREE.Vector2(1.05, 0.18),
    new THREE.Vector2(1.48, 0.8),
    new THREE.Vector2(1.62, 1.38),
    new THREE.Vector2(1.52, 1.4),
    new THREE.Vector2(1.36, 0.85),
    new THREE.Vector2(0.82, 0.24),
    new THREE.Vector2(0, 0.2),
  ]
  const bowlMat = new THREE.MeshStandardMaterial({
    color: 0x1d1e20,
    roughness: 0.52,
    metalness: 0.15,
    side: THREE.DoubleSide,
  })
  const bowl = new THREE.Mesh(new THREE.LatheGeometry(pts, 48), bowlMat)
  bowl.castShadow = true
  bowl.receiveShadow = true
  group.add(bowl)

  // Gold rim ring
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xeaa422,
    roughness: 0.32,
    metalness: 0.78,
  })
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.57, 0.03, 12, 56), goldMat)
  rim.rotation.x = Math.PI / 2
  rim.position.y = 1.39
  group.add(rim)

  // Rich Thai red curry broth surface
  const brothMat = new THREE.MeshStandardMaterial({
    color: 0xc94218,
    roughness: 0.18,
    metalness: 0.06,
  })
  const broth = new THREE.Mesh(new THREE.CircleGeometry(1.43, 40), brothMat)
  broth.rotation.x = -Math.PI / 2
  broth.position.y = 1.08
  group.add(broth)

  // Coconut cream swirl ring
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf9ebd4, roughness: 0.25 })
  const swirl = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.045, 10, 40, Math.PI * 1.6), creamMat)
  swirl.rotation.x = Math.PI / 2
  swirl.position.y = 1.09
  group.add(swirl)

  // Fresh Thai basil leaves
  const leafMat = new THREE.MeshStandardMaterial({
    color: 0x2f7a32,
    roughness: 0.45,
    side: THREE.DoubleSide,
  })
  for (let i = 0; i < 6; i++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), leafMat)
    leaf.scale.set(1.25, 0.16, 0.72)
    const ang = (i / 6) * Math.PI * 2
    leaf.position.set(Math.cos(ang) * 0.24, 1.13 + (i % 2) * 0.06, Math.sin(ang) * 0.24)
    leaf.rotation.set(0.25 * (i % 2 ? 1 : -1), ang, 0.15)
    group.add(leaf)
  }

  // Red chili slices
  const chiliMat = new THREE.MeshStandardMaterial({ color: 0xd9261c, roughness: 0.25 })
  for (let i = 0; i < 5; i++) {
    const chili = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 8, 16), chiliMat)
    chili.rotation.x = Math.PI / 2
    chili.position.set(-0.55 + i * 0.28, 1.11, 0.48 - (i % 2) * 0.36)
    group.add(chili)
  }

  // Resting ceramic spoon
  const spoonMat = new THREE.MeshStandardMaterial({ color: 0xf4eee6, roughness: 0.28 })
  const spoonHandle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 1.45), spoonMat)
  spoonHandle.position.set(0.95, 1.38, 0.85)
  spoonHandle.rotation.set(0.32, 0.48, 0)
  spoonHandle.castShadow = true
  group.add(spoonHandle)

  // Animated rising steam particles
  const steamParticles = []
  const steamMat = new THREE.MeshBasicMaterial({
    color: 0xf5efe6,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  })
  for (let i = 0; i < 16; i++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.18 + Math.random() * 0.16, 10, 10), steamMat.clone())
    puff.position.set(
      (Math.random() - 0.5) * 1.4,
      1.2 + Math.random() * 1.6,
      (Math.random() - 0.5) * 1.4
    )
    puff.userData = {
      speed: 0.45 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      baseX: puff.position.x,
      baseZ: puff.position.z,
    }
    group.add(puff)
    steamParticles.push(puff)
  }

  // Wooden coaster base
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x80440f, roughness: 0.72 })
  const coaster = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.92, 0.12, 40), woodMat)
  coaster.position.y = -0.06
  coaster.receiveShadow = true
  group.add(coaster)

  return {
    group,
    animate: (t, dt) => {
      for (const p of steamParticles) {
        p.position.y += p.userData.speed * dt
        p.position.x = p.userData.baseX + Math.sin(t * 1.4 + p.userData.phase) * 0.18
        const life = (p.position.y - 1.2) / 2.2
        if (life > 1) {
          p.position.y = 1.2
          p.material.opacity = 0
        } else {
          p.material.opacity = Math.sin(life * Math.PI) * 0.18
          const s = 0.75 + life * 1.15
          p.scale.set(s, s, s)
        }
      }
    },
  }
}

function buildThaiTea() {
  const group = new THREE.Group()

  // Coaster
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x80440f, roughness: 0.68 })
  const coaster = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.22, 0.12, 36), woodMat)
  coaster.position.y = 0.06
  coaster.receiveShadow = true
  group.add(coaster)

  // Outer crystal glass
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.08,
    metalness: 0.05,
    transparent: true,
    opacity: 0.28,
    reflectivity: 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  })
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.64, 3.0, 36, 1, false), glassMat)
  glass.position.y = 1.62
  group.add(glass)

  // Rich amber Thai tea body
  const teaMat = new THREE.MeshStandardMaterial({
    color: 0xc25114,
    roughness: 0.22,
    metalness: 0.04,
  })
  const tea = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.58, 2.32, 32), teaMat)
  tea.position.y = 1.38
  tea.castShadow = true
  group.add(tea)

  // Condensed milk cream swirl bands
  const milkMat = new THREE.MeshStandardMaterial({ color: 0xf8ecda, roughness: 0.3 })
  const milkTop = new THREE.Mesh(new THREE.CylinderGeometry(0.77, 0.74, 0.34, 32), milkMat)
  milkTop.position.y = 2.48
  group.add(milkTop)

  const swirlGroup = new THREE.Group()
  for (let i = 0; i < 3; i++) {
    const ribbon = new THREE.Mesh(
      new THREE.TorusGeometry(0.68 - i * 0.05, 0.06, 10, 32, Math.PI * 1.4),
      milkMat
    )
    ribbon.position.y = 1.6 + i * 0.32
    ribbon.rotation.set(Math.PI / 2 + 0.18 * (i % 2 ? 1 : -1), i * 1.2, 0.25)
    swirlGroup.add(ribbon)
  }
  group.add(swirlGroup)

  // Translucent ice cubes floating near top
  const iceMat = new THREE.MeshPhysicalMaterial({
    color: 0xeaf6ff,
    roughness: 0.1,
    transparent: true,
    opacity: 0.65,
    clearcoat: 0.9,
  })
  const iceCubes = []
  for (let i = 0; i < 5; i++) {
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.34, 0.36), iceMat)
    const ang = (i / 5) * Math.PI * 2
    cube.position.set(Math.cos(ang) * 0.28, 2.48 + (i % 2) * 0.16, Math.sin(ang) * 0.28)
    cube.rotation.set(0.3 * i, 0.7 * i, 0.2)
    cube.userData = { baseY: cube.position.y, phase: i * 1.3 }
    group.add(cube)
    iceCubes.push(cube)
  }

  // Angled bamboo straw
  const strawMat = new THREE.MeshStandardMaterial({ color: 0xcaa05e, roughness: 0.55 })
  const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 3.6, 16), strawMat)
  straw.position.set(0.28, 2.35, 0)
  straw.rotation.z = -0.2
  straw.castShadow = true
  group.add(straw)

  return {
    group,
    animate: (t) => {
      swirlGroup.rotation.y = t * 0.35
      for (const cube of iceCubes) {
        cube.position.y = cube.userData.baseY + Math.sin(t * 1.6 + cube.userData.phase) * 0.035
        cube.rotation.y += 0.002
      }
    },
  }
}

export default function ThreeShowcase() {
  const containerRef = useRef(null)
  const [activeDish, setActiveDish] = useState('sushi')
  const [webglError, setWebglError] = useState(false)
  const controlsRef = useRef(null)
  const cameraRef = useRef(null)

  const activeMeta = DISHES.find((d) => d.id === activeDish) || DISHES[0]

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
    } catch {
      setWebglError(true)
      return
    }

    const width = container.clientWidth || 800
    const height = container.clientHeight || 500
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x141412)
    scene.fog = new THREE.Fog(0x141412, 10, 22)

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100)
    camera.position.set(0, 3.4, 6.4)
    cameraRef.current = camera

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.enablePan = false
    controls.minDistance = 3.2
    controls.maxDistance = 10
    controls.maxPolarAngle = Math.PI / 2 - 0.06
    controls.target.set(0, activeDish === 'tea' ? 1.5 : 0.7, 0)
    controls.autoRotate = !prefersReduced
    controls.autoRotateSpeed = 1.2
    controlsRef.current = controls

    // Studio Lighting matching De Rice palette (warm gold key + subtle cobalt rim)
    const hemi = new THREE.HemisphereLight(0xfff5e4, 0x1b2633, 0.85)
    scene.add(hemi)

    const key = new THREE.DirectionalLight(0xfff0d4, 2.2)
    key.position.set(5, 8, 5)
    key.castShadow = true
    key.shadow.mapSize.width = 1024
    key.shadow.mapSize.height = 1024
    scene.add(key)

    const rim = new THREE.DirectionalLight(0x92badc, 1.1)
    rim.position.set(-6, 4, -5)
    scene.add(rim)

    const fill = new THREE.PointLight(0xeaa422, 0.9, 14)
    fill.position.set(-3, 2, 4)
    scene.add(fill)

    // Floor disc
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(10, 64),
      new THREE.MeshStandardMaterial({ color: 0x191916, roughness: 0.92, metalness: 0.04 })
    )
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true
    scene.add(floor)

    // Build selected 3D model
    let built
    if (activeDish === 'curry') built = buildCurryBowl()
    else if (activeDish === 'tea') built = buildThaiTea()
    else built = buildSushiPlatter()
    scene.add(built.group)

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth || 800
      const h = container.clientHeight || 500
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let rafId
    const clock = new THREE.Clock()
    const renderLoop = () => {
      rafId = requestAnimationFrame(renderLoop)
      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.elapsedTime
      if (!prefersReduced && built.animate) built.animate(t, dt)
      controls.update()
      renderer.render(scene, camera)
    }
    renderLoop()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      controls.dispose()
      renderer.dispose()
    }
  }, [activeDish])

  const resetView = () => {
    if (!cameraRef.current || !controlsRef.current) return
    cameraRef.current.position.set(0, 3.4, 6.4)
    controlsRef.current.target.set(0, activeDish === 'tea' ? 1.5 : 0.7, 0)
    controlsRef.current.update()
  }

  return (
    <section className="w-full bg-[#121210] px-6 py-16 lg:px-16 lg:py-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-[44px] leading-[1] font-semibold uppercase tracking-[0.04em] text-white sm:text-[54px]">
              3D Kitchen
            </h2>
            <p className="mt-2 max-w-[560px] text-[15px] leading-[24px] text-[#B5ADA0]">
              Drag to rotate and scroll to zoom our signature dishes rendered live in 3D.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {DISHES.map((dish) => (
              <button
                key={dish.id}
                type="button"
                onClick={() => setActiveDish(dish.id)}
                className={`rounded-[2px] px-4 py-2 font-display text-[14px] font-medium uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                  activeDish === dish.id
                    ? 'bg-[#EAA422] text-white'
                    : 'border border-[#2C2A25] bg-[#1A1916] text-[#F5EFE6] hover:border-[#EAA422]'
                }`}
              >
                {dish.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative h-[460px] w-full overflow-hidden rounded-[4px] border border-[#2C2A25] bg-[#141412] shadow-[0_28px_72px_rgba(0,0,0,0.55)] sm:h-[540px]">
          {webglError ? (
            <div className="flex h-full w-full items-center justify-center px-6 text-center text-[#B5ADA0]">
              Interactive 3D view requires WebGL support in your browser.
            </div>
          ) : (
            <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
          )}

          {/* Reset camera button */}
          {!webglError && (
            <button
              type="button"
              onClick={resetView}
              aria-label="Reset 3D camera"
              className="absolute top-4 right-4 flex items-center gap-2 rounded-[2px] border border-white/20 bg-black/55 px-3.5 py-2 font-display text-[12px] uppercase tracking-[0.12em] text-white backdrop-blur-sm transition-colors hover:border-[#EAA422] hover:text-[#EAA422] cursor-pointer"
            >
              <RotateCcw size={13} />
              <span>Reset View</span>
            </button>
          )}
        </div>

        <div className="mt-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <h3 className="font-display text-[24px] font-medium uppercase tracking-[0.04em] text-white">
            {activeMeta.label}
          </h3>
          <p className="max-w-[680px] text-[14px] leading-[22px] text-[#B5ADA0]">
            {activeMeta.description}
          </p>
        </div>
      </div>
    </section>
  )
}
