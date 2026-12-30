import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function useTexture(sources) {
  const [tex, setTex] = useState(null)
  useEffect(() => {
    let live = true
    let loaded = null
    const loader = new THREE.TextureLoader()
    const load = (i) => loader.load(sources[i], (t) => {
      if (!live) { t.dispose(); return }
      t.colorSpace = THREE.SRGBColorSpace
      loaded = t
      setTex(t)
    }, undefined, () => { if (live && i + 1 < sources.length) load(i + 1) })
    load(0)
    return () => { live = false; if (loaded) loaded.dispose() }
  }, [sources])
  return tex
}

function Layer({ sources, z, place, depth = 0 }) {
  const meshRef = useRef()
  const tex = useTexture(sources)
  const viewport = useThree((s) => s.viewport)
  const camera = useThree((s) => s.camera)

  useFrame(({ pointer }, dt) => {
    if (!meshRef.current || !depth) return
    const k = 1 - Math.pow(0.015, dt)
    const targetX = meshRef.current.userData.baseX + pointer.x * depth
    const targetY = meshRef.current.userData.baseY + pointer.y * depth * 0.65
    meshRef.current.position.x += (targetX - meshRef.current.position.x) * k
    meshRef.current.position.y += (targetY - meshRef.current.position.y) * k
  })

  if (!tex) return null
  const v = viewport.getCurrentViewport(camera, [0, 0, z], undefined)
  const { width, height, x, y } = place(v, tex.image.width / tex.image.height)
  return (
    <mesh
      ref={(node) => {
        meshRef.current = node
        if (node) {
          node.userData.baseX = x
          node.userData.baseY = y
        }
      }}
      position={[x, y, z]}
    >
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} />
    </mesh>
  )
}

// Soft radial light texture used for subtle cyan/amber rim response behind portrait edges
function useGlowTexture(rgb) {
  const tex = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 256
    c.height = 256
    const ctx = c.getContext('2d')
    const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 128)
    g.addColorStop(0, `rgba(${rgb}, 0.55)`)
    g.addColorStop(0.45, `rgba(${rgb}, 0.18)`)
    g.addColorStop(1, `rgba(${rgb}, 0)`)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 256, 256)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [rgb])

  useEffect(() => () => tex.dispose(), [tex])
  return tex
}

function PortraitRimGlow({ z = 0.22 }) {
  const cyanRef = useRef()
  const amberRef = useRef()
  const cyanTex = useGlowTexture('66, 200, 255')
  const amberTex = useGlowTexture('255, 155, 69')
  const viewport = useThree((s) => s.viewport)
  const camera = useThree((s) => s.camera)
  const v = viewport.getCurrentViewport(camera, [0, 0, z], undefined)

  useFrame(({ pointer }, dt) => {
    const k = 1 - Math.pow(0.02, dt)
    // Cyan strengthens subtly when hovering left/upper toward the portrait's cyan rim
    const cyanTarget = 0.26 + Math.max(0, -pointer.x * 0.3 + 0.15) * 0.28
    // Amber strengthens subtly when hovering right toward the portrait's warm orange rim
    const amberTarget = 0.24 + Math.max(0, pointer.x * 0.35 + 0.1) * 0.3
    if (cyanRef.current) cyanRef.current.opacity += (cyanTarget - cyanRef.current.opacity) * k
    if (amberRef.current) amberRef.current.opacity += (amberTarget - amberRef.current.opacity) * k
  })

  return (
    <group position={[v.width * 0.25, -0.1, z]}>
      <mesh position={[-v.width * 0.1, 0.25, 0]}>
        <planeGeometry args={[v.height * 0.72, v.height * 0.86]} />
        <meshBasicMaterial
          ref={cyanRef}
          map={cyanTex}
          transparent
          opacity={0.28}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[v.width * 0.11, -0.05, 0]}>
        <planeGeometry args={[v.height * 0.68, v.height * 0.82]} />
        <meshBasicMaterial
          ref={amberRef}
          map={amberTex}
          transparent
          opacity={0.26}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}

const cover = (v, a) => {
  const height = Math.max(v.height, v.width / a) * 1.15
  return { width: height * a, height, x: 0, y: 0 }
}
const rightSide = (v, a) => {
  const height = Math.min(v.height * 0.94, (v.width * 0.5) / a)
  return { width: height * a, height, x: v.width * 0.25, y: -v.height / 2 + height / 2 - 0.1 }
}

function Motes({ count, color, seed }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      p[i * 3] = Math.sin(i * 12.9898 + seed) * 7
      p[i * 3 + 1] = Math.sin(i * 78.233 + seed) * 4
      p[i * 3 + 2] = Math.sin(i * 39.425 + seed) * 2
    }
    return p
  }, [count, seed])
  useFrame((_, dt) => {
    const a = ref.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      let y = a.getY(i) + dt * (0.08 + (i % 5) * 0.04)
      if (y > 4) y = -4
      a.setY(i, y)
    }
    a.needsUpdate = true
  })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} /></bufferGeometry>
      <pointsMaterial color={color} size={0.035} transparent opacity={0.75} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

function Trail({ color, offset }) {
  const ref = useRef()
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    [-8, -2.4 + offset, -1], [-3, -1.4 - offset, -0.5], [0.5, -2.2 + offset, 0.3], [3, -0.4, -0.8], [8, 1.6 + offset, -1.5],
  ].map((p) => new THREE.Vector3(...p))), [offset])
  useFrame(({ clock }) => { ref.current.opacity = 0.32 + Math.sin(clock.elapsedTime * 1.4 + offset * 4) * 0.16 })
  return (
    <mesh>
      <tubeGeometry args={[curve, 120, 0.012, 6]} />
      <meshBasicMaterial ref={ref} color={color} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  )
}

function Rig({ scroll }) {
  useFrame(({ camera, pointer }, dt) => {
    const k = 1 - Math.pow(0.02, dt)
    camera.position.x += (pointer.x * 0.28 - camera.position.x) * k
    camera.position.y += (pointer.y * 0.16 - camera.position.y) * k
    camera.position.z += (6 - scroll.current * 1.4 - camera.position.z) * k
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function HeroScene({ art, scroll, active }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ position: [0, 0, 6], fov: 45 }}
      eventSource={document.getElementById('top')} eventPrefix="client" aria-hidden="true">
      {/* Different parallax strengths: city drifts subtly backward, portrait shifts slightly forward */}
      <Layer sources={art.background} z={-2} place={cover} depth={-0.18} />
      <Trail color="#42C8FF" offset={0} />
      <Trail color="#FF9B45" offset={0.35} />
      <Motes count={110} color="#42C8FF" seed={1} />
      <Motes count={40} color="#FF9B45" seed={7} />
      <PortraitRimGlow z={0.22} />
      <Layer sources={art.character} z={0.4} place={rightSide} depth={0.24} />
      <Rig scroll={scroll} />
    </Canvas>
  )
}
