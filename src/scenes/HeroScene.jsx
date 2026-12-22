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

function Layer({ sources, z, place }) {
  const tex = useTexture(sources)
  const viewport = useThree((s) => s.viewport)
  const camera = useThree((s) => s.camera)
  if (!tex) return null
  const v = viewport.getCurrentViewport(camera, [0, 0, z], undefined)
  const { width, height, x, y } = place(v, tex.image.width / tex.image.height)
  return (
    <mesh position={[x, y, z]}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} />
    </mesh>
  )
}

const cover = (v, a) => {
  const height = Math.max(v.height, v.width / a) * 1.12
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
      <pointsMaterial color={color} size={0.035} transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

function Trail({ color, offset }) {
  const ref = useRef()
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    [-8, -2.4 + offset, -1], [-3, -1.4 - offset, -0.5], [0.5, -2.2 + offset, 0.3], [3, -0.4, -0.8], [8, 1.6 + offset, -1.5],
  ].map((p) => new THREE.Vector3(...p))), [offset])
  useFrame(({ clock }) => { ref.current.opacity = 0.35 + Math.sin(clock.elapsedTime * 1.4 + offset * 4) * 0.2 })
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
    camera.position.x += (pointer.x * 0.35 - camera.position.x) * k
    camera.position.y += (pointer.y * 0.2 - camera.position.y) * k
    camera.position.z += (6 - scroll.current * 1.4 - camera.position.z) * k
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function HeroScene({ art, scroll, active }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ position: [0, 0, 6], fov: 45 }}
      eventSource={document.getElementById('top')} eventPrefix="client" aria-hidden="true">
      <Layer sources={art.background} z={-2} place={cover} />
      <Trail color="#42C8FF" offset={0} />
      <Trail color="#FF9B45" offset={0.35} />
      <Motes count={140} color="#42C8FF" seed={1} />
      <Motes count={50} color="#FF9B45" seed={7} />
      <Layer sources={art.character} z={0.4} place={rightSide} />
      <Rig scroll={scroll} />
    </Canvas>
  )
}
