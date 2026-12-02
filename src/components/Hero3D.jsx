import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Lightformer, Sparkles, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ChevronDown, MessageCircle, Sparkles as SparkIcon } from 'lucide-react'
import { BRAND, LOGO_SRC, LOGO_ZOOM, waLink } from '../config'
import { useTheme } from '../theme'

gsap.registerPlugin(ScrollTrigger)

/* ---------------- Pouch shape helpers ---------------- */
const H = 2.6
const HALF = H / 2
const widthAt = (t) => 0.95 * (1 + 0.04 * Math.sin(Math.PI * t))
const depthAt = (t) => 0.1 + 0.42 * Math.pow(1 - t, 1.6)
const tOf = (y) => THREE.MathUtils.clamp((y + HALF) / H, 0, 1)
const surfaceZ = (x, y) => {
  const t = tOf(y)
  const k = x / widthAt(t)
  return depthAt(t) * Math.sqrt(Math.max(0, 1 - k * k))
}

// Window in UV space (u around the pouch, v bottom->top)
const WIN = { u0: 0.42, u1: 0.58, v0: 0.12, v1: 0.48 }

function makePouchGeometry() {
  const geo = new THREE.CylinderGeometry(1, 1, H, 64, 48, true, Math.PI, Math.PI * 2)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i)
    const t = tOf(y)
    pos.setX(i, pos.getX(i) * widthAt(t))
    pos.setZ(i, pos.getZ(i) * depthAt(t))
  }
  geo.computeVertexNormals()
  return geo
}

// Bend a flat geometry so it hugs the front face of the pouch
function conform(geo, ox, oy, lift = 0.006) {
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    pos.setZ(i, surfaceZ(x + ox, y + oy) + lift)
  }
  geo.computeVertexNormals()
  return geo
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function makeWindowTextures() {
  const W = 1024
  const Hh = 512
  const rect = [WIN.u0 * W, (1 - WIN.v1) * Hh, (WIN.u1 - WIN.u0) * W, (WIN.v1 - WIN.v0) * Hh]

  const mk = (draw) => {
    const c = document.createElement('canvas')
    c.width = W
    c.height = Hh
    draw(c.getContext('2d'))
    const tex = new THREE.CanvasTexture(c)
    tex.anisotropy = 4
    return tex
  }

  const bodyAlpha = mk((ctx) => {
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, W, Hh)
    ctx.fillStyle = '#000'
    roundRect(ctx, ...rect, 26)
    ctx.fill()
  })
  const glassAlpha = mk((ctx) => {
    ctx.fillStyle = '#000'
    ctx.fillRect(0, 0, W, Hh)
    ctx.fillStyle = '#fff'
    roundRect(ctx, rect[0] - 4, rect[1] - 4, rect[2] + 8, rect[3] + 8, 28)
    ctx.fill()
  })
  const bodyMap = mk((ctx) => {
    ctx.fillStyle = '#121212'
    ctx.fillRect(0, 0, W, Hh)
    // subtle vertical grain for a matte foil feel
    for (let i = 0; i < 1400; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.025})`
      ctx.fillRect(Math.random() * W, Math.random() * Hh, 1, 6 + Math.random() * 18)
    }
    ctx.strokeStyle = '#D4AF37'
    ctx.lineWidth = 5
    roundRect(ctx, rect[0] - 7, rect[1] - 7, rect[2] + 14, rect[3] + 14, 30)
    ctx.stroke()
    // gusset seam near the bottom
    ctx.fillStyle = 'rgba(212,175,55,0.35)'
    ctx.fillRect(0, Hh - 22, W, 2)
  })
  bodyMap.colorSpace = THREE.SRGBColorSpace
  return { bodyAlpha, glassAlpha, bodyMap }
}

/* ---------------- Snack definitions ---------------- */
const SNACKS = [
  {
    key: 'sev',
    geo: () => new THREE.CapsuleGeometry(0.022, 0.2, 4, 8),
    mat: { color: '#E2A63B', roughness: 0.4, metalness: 0.45 },
  },
  {
    key: 'peanut',
    geo: () => new THREE.CapsuleGeometry(0.05, 0.07, 6, 12),
    mat: { color: '#9A5530', roughness: 0.55, metalness: 0.1 },
  },
  {
    key: 'daal',
    geo: () => new THREE.SphereGeometry(0.042, 12, 8).scale(1, 0.5, 1),
    mat: { color: '#D8B24A', roughness: 0.5, metalness: 0.2 },
  },
  {
    key: 'almond',
    geo: () => new THREE.SphereGeometry(0.085, 18, 12).scale(1, 0.62, 0.55),
    mat: { color: '#3A2114', roughness: 0.2, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.2 },
  },
]

function useSnackAssets() {
  return useMemo(
    () =>
      SNACKS.map((s) => ({
        key: s.key,
        geometry: s.geo(),
        material: new THREE.MeshPhysicalMaterial(s.mat),
      })),
    [],
  )
}

/* ---------------- Swirling vortex of snacks ---------------- */
function SnackVortex({ perType, assets }) {
  const refs = useRef([])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const data = useMemo(
    () =>
      assets.map(() =>
        Array.from({ length: perType }, () => ({
          t: Math.random(),
          speed: 0.11 + Math.random() * 0.09,
          a0: Math.random() * Math.PI * 2,
          r0: 1.0 + Math.random() * 0.75,
          turns: 1.4 + Math.random() * 1.2,
          rx: Math.random() * 6,
          ry: Math.random() * 6,
          sx: (Math.random() - 0.5) * 4,
          sy: (Math.random() - 0.5) * 4,
          s: 0.8 + Math.random() * 0.5,
        })),
      ),
    [assets, perType],
  )

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const time = state.clock.elapsedTime
    data.forEach((arr, ti) => {
      const mesh = refs.current[ti]
      if (!mesh) return
      arr.forEach((p, i) => {
        p.t += p.speed * dt
        if (p.t > 1) {
          p.t -= 1
          p.a0 = Math.random() * Math.PI * 2
        }
        const e = p.t
        const radius = p.r0 * Math.pow(1 - e, 1.35) + 0.03
        const angle = p.a0 + e * p.turns * Math.PI * 2 + time * 0.35
        const zSquash = 1 - 0.88 * e * e
        const y = 3.7 - e * 2.85
        dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius * zSquash)
        dummy.rotation.set(p.rx + time * p.sx, p.ry + time * p.sy, 0)
        const fade = Math.min(1, e / 0.08) * Math.min(1, (1 - e) / 0.1)
        dummy.scale.setScalar(p.s * fade)
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
      })
      mesh.instanceMatrix.needsUpdate = true
    })
  })

  return assets.map((a, i) => (
    <instancedMesh
      key={a.key}
      ref={(el) => (refs.current[i] = el)}
      args={[a.geometry, a.material, perType]}
      frustumCulled={false}
    />
  ))
}

/* ---------------- Snacks resting inside (visible through the window) ---------------- */
function PouchFill({ assets, perType = 45 }) {
  const refs = useRef([])
  useLayoutEffect(() => {
    const dummy = new THREE.Object3D()
    refs.current.forEach((mesh) => {
      if (!mesh) return
      for (let i = 0; i < perType; i++) {
        const y = -HALF + 0.06 + Math.random() * 1.15
        const t = tOf(y)
        const ang = Math.random() * Math.PI * 2
        const r = Math.sqrt(Math.random())
        dummy.position.set(
          Math.cos(ang) * r * widthAt(t) * 0.82,
          y,
          Math.sin(ang) * r * depthAt(t) * 0.6,
        )
        dummy.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6)
        dummy.scale.setScalar(0.85 + Math.random() * 0.4)
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
      }
      mesh.instanceMatrix.needsUpdate = true
    })
  }, [perType])

  return assets.map((a, i) => (
    <instancedMesh key={a.key} ref={(el) => (refs.current[i] = el)} args={[a.geometry, a.material, perType]} />
  ))
}

/* ---------------- Logo emblem on the pouch ---------------- */
function LogoEmblem({ y = 0.5, r = 0.46 }) {
  const tex = useTexture(LOGO_SRC)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  tex.repeat.set(1 / LOGO_ZOOM, 1 / LOGO_ZOOM)
  tex.offset.set((1 - 1 / LOGO_ZOOM) / 2, (1 - 1 / LOGO_ZOOM) / 2)
  const discGeo = useMemo(() => conform(new THREE.CircleGeometry(r, 64), 0, y, 0.008), [r, y])
  const ringGeo = useMemo(() => conform(new THREE.RingGeometry(r, r + 0.035, 64, 2), 0, y, 0.01), [r, y])
  return (
    <group position={[0, y, 0]}>
      <mesh geometry={discGeo}>
        <meshStandardMaterial map={tex} roughness={0.45} metalness={0.15} />
      </mesh>
      <mesh geometry={ringGeo}>
        <meshStandardMaterial color="#D4AF37" metalness={1} roughness={0.22} />
      </mesh>
    </group>
  )
}

/* ---------------- The pouch ---------------- */
function Pouch({ assets }) {
  const pouchGeo = useMemo(makePouchGeometry, [])
  const { bodyAlpha, glassAlpha, bodyMap } = useMemo(makeWindowTextures, [])
  const zipGeo = useMemo(() => conform(new THREE.PlaneGeometry(1.86, 0.035, 80, 1), 0, 1.1, 0.006), [])
  const rimGeo = useMemo(() => {
    const pts = []
    for (let i = 0; i < 96; i++) {
      const a = (i / 96) * Math.PI * 2
      pts.push(new THREE.Vector3(Math.sin(a) * widthAt(1), HALF, Math.cos(a) * depthAt(1)))
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 128, 0.014, 8, true)
  }, [])
  const baseGeo = useMemo(() => {
    const g = new THREE.CircleGeometry(1, 64)
    g.rotateX(Math.PI / 2)
    g.scale(widthAt(0), 1, depthAt(0))
    g.translate(0, -HALF, 0)
    return g
  }, [])

  return (
    <group>
      <mesh geometry={pouchGeo} castShadow>
        <meshStandardMaterial
          map={bodyMap}
          alphaMap={bodyAlpha}
          alphaTest={0.5}
          side={THREE.DoubleSide}
          roughness={0.85}
          metalness={0.25}
        />
      </mesh>
      <mesh geometry={pouchGeo} scale={[1.004, 1, 1.02]}>
        <meshPhysicalMaterial
          color="#ffffff"
          alphaMap={glassAlpha}
          transparent
          opacity={0.18}
          roughness={0.05}
          clearcoat={1}
          depthWrite={false}
        />
      </mesh>
      <mesh geometry={baseGeo}>
        <meshStandardMaterial color="#0e0e0e" roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={rimGeo}>
        <meshStandardMaterial color="#D4AF37" metalness={1} roughness={0.25} />
      </mesh>
      <mesh geometry={zipGeo}>
        <meshStandardMaterial color="#C9A23A" metalness={1} roughness={0.3} />
      </mesh>
      <Suspense fallback={null}>
        <LogoEmblem />
      </Suspense>
      <PouchFill assets={assets} />
    </group>
  )
}

/* ---------------- Scene ---------------- */
function Scene({ isMobile }) {
  const [theme] = useTheme()
  const light = theme === 'light'
  const scrollRef = useRef()
  const introRef = useRef()
  const tiltRef = useRef()
  const assets = useSnackAssets()

  useEffect(() => {
    const intro = gsap.timeline()
    intro
      .fromTo(introRef.current.scale, { x: 0.2, y: 0.2, z: 0.2 }, { x: 1, y: 1, z: 1, duration: 1.6, ease: 'elastic.out(1, 0.65)' })
      .fromTo(introRef.current.rotation, { y: -Math.PI * 1.2 }, { y: 0, duration: 1.8, ease: 'power3.out' }, 0)

    const scroll = gsap.to(scrollRef.current.rotation, {
      y: Math.PI * 0.6,
      ease: 'none',
      scrollTrigger: { trigger: '#showcase', start: 'top top', end: 'bottom top', scrub: 1 },
    })
    return () => {
      intro.kill()
      scroll.scrollTrigger?.kill()
      scroll.kill()
    }
  }, [])

  useFrame((state) => {
    const g = tiltRef.current
    if (!g) return
    const { x, y } = state.pointer
    const t = state.clock.elapsedTime
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, x * 0.45 + Math.sin(t * 0.4) * 0.15, 0.06)
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -y * 0.18, 0.06)
  })

  return (
    <>
      <fog attach="fog" args={[light ? '#FAF6EE' : '#0B0B0B', 9, 16]} />
      <ambientLight intensity={light ? 0.45 : 0.25} />
      <spotLight position={[4, 6, 5]} angle={0.4} penumbra={1} intensity={60} color="#fff4d6" />
      <spotLight position={[-5, 3, 2]} angle={0.5} penumbra={1} intensity={25} color="#D4AF37" />
      <pointLight position={[0, 1.5, -3]} intensity={12} color="#F1D67A" />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 5, -3]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={2} color="#F1D67A" position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={2} position={[5, 1, 1]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="ring" intensity={1.5} color="#D4AF37" position={[0, 2, 4]} scale={2} />
      </Environment>

      <group ref={scrollRef} position={[0, -0.95, 0]}>
        <group ref={introRef}>
          <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.5} floatingRange={[-0.08, 0.08]}>
            <group ref={tiltRef} scale={0.86}>
              <Pouch assets={assets} />
              <SnackVortex assets={assets} perType={isMobile ? 18 : 24} />
            </group>
          </Float>
        </group>
      </group>

      <Sparkles count={isMobile ? 40 : 80} scale={[5, 5.5, 3]} position={[0, 0.4, 0]} size={2.6} speed={0.35} color={light ? '#B8922A' : '#F1D67A'} />
      <ContactShadows position={[0, -2.15, 0]} opacity={light ? 0.35 : 0.55} scale={6} blur={2.6} far={3} resolution={256} color="#000" />
    </>
  )
}

function useIsMobile() {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768)
  useEffect(() => {
    const on = () => setM(window.innerWidth < 768)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return m
}

/* ---------------- Hero section ---------------- */
export default function Hero3D() {
  const sectionRef = useRef()
  const [inView, setInView] = useState(true)
  const isMobile = useIsMobile()

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.01 })
    io.observe(sectionRef.current)
    return () => io.disconnect()
  }, [])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', { y: 40, opacity: 0, duration: 1.1, stagger: 0.12, ease: 'power3.out', delay: 0.2 })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="showcase" className="relative min-h-screen overflow-hidden pt-[72px]">
      <div className="mughal-pattern pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-40 top-1/4 h-[600px] w-[600px] rounded-full bg-gold/10 blur-[140px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-emerald-royal/30 blur-[120px] [.light_&]:bg-emerald-royal/10" />

      <div className="relative mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl items-center gap-6 px-5 lg:grid-cols-2 lg:px-8">
        <div className="z-10 pt-10 lg:pt-0">
          <span className="hero-anim inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5 text-xs font-medium tracking-wider text-gold">
            <SparkIcon size={14} /> Royal Snacking &amp; Gifting House
          </span>
          <h1 className="hero-anim mt-6 font-royal text-4xl font-bold leading-[1.05] text-white sm:text-6xl xl:text-7xl">
            Mughal-e-Khaas <span className="gold-text block">Nimko</span>
          </h1>
          <p className="hero-anim mt-5 font-display text-xl italic text-gold-light sm:text-2xl">
            &ldquo;{BRAND.tagline}&rdquo;
          </p>
          <p className="hero-anim mt-5 max-w-lg text-base leading-relaxed text-neutral-400">
            Hand-roasted Shahi nimko, chocolate-coated dry fruits and bespoke wedding &amp; mehndi favors — sealed
            in our signature matte-black pouch, crafted for royal celebrations and everyday cravings.
          </p>
          <div className="hero-anim mt-8 flex flex-wrap gap-4">
            <a href="#customizer" className="btn-gold">
              Design Your Event Favor <ArrowRight size={18} />
            </a>
            <a
              href={waLink(`Assalam-o-Alaikum ${BRAND.short}! I'd like to place an order.`)}
              target="_blank"
              rel="noreferrer"
              className="btn-outline px-6 py-3"
            >
              <MessageCircle size={18} /> Order on WhatsApp
            </a>
          </div>
          <dl className="hero-anim mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-gold/15 pt-6">
            {[
              ['20+', 'Min. custom order'],
              ['4', 'Gourmet fillings'],
              ['100%', 'Fresh batches'],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="font-royal text-2xl font-bold text-gold">{v}</dt>
                <dd className="mt-1 text-xs text-neutral-500">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative h-[60vh] min-h-[420px] lg:h-[calc(100vh-72px)]">
          <div className="pointer-events-none absolute left-1/2 top-[8%] h-[84%] w-[72%] -translate-x-1/2 rounded-t-full border border-gold/15 bg-gradient-to-b from-gold/[0.06] to-transparent" />
          <Canvas
            frameloop={inView ? 'always' : 'never'}
            dpr={[1, isMobile ? 1.5 : 1.75]}
            camera={{ position: [0, 0.3, 8], fov: 35 }}
            gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
            className="!absolute inset-0"
          >
            <Suspense fallback={null}>
              <Scene isMobile={isMobile} />
            </Suspense>
          </Canvas>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-obsidian to-transparent" />
        </div>
      </div>

      <a
        href="#customizer"
        aria-label="Scroll to customizer"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-gold/70 lg:block"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  )
}
