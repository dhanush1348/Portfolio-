import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line } from './Line'

export const spots = [[-2.6, 0.7, 0], [-0.9, -0.8, 0.6], [0.9, 0.8, -0.4], [2.6, -0.6, 0.2]]

function Orb({ i, color, selected, onSelect }) {
  const g = useRef()
  const shell = useRef()
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime
    g.current.position.y = spots[i][1] + Math.sin(t * 0.8 + i * 2) * 0.12
    const s = selected ? 1.3 : 0.85
    g.current.scale.x += (s - g.current.scale.x) * Math.min(1, dt * 6)
    g.current.scale.y = g.current.scale.z = g.current.scale.x
    shell.current.rotation.y += dt * (selected ? 0.9 : 0.2)
    shell.current.rotation.x += dt * 0.15
  })
  return (
    <group ref={g} position={spots[i]} onClick={onSelect}
      onPointerOver={() => (document.body.style.cursor = 'pointer')} onPointerOut={() => (document.body.style.cursor = '')}>
      <mesh><sphereGeometry args={[0.36, 48, 48]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={selected ? 0.55 : 0.18} roughness={0.25} metalness={0.4} /></mesh>
      <mesh ref={shell}><icosahedronGeometry args={[0.62, 1]} /><meshBasicMaterial color={color} wireframe transparent opacity={selected ? 0.6 : 0.2} /></mesh>
    </group>
  )
}

export default function SkillScene({ abilities, selected, onSelect, active }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ position: [0, 0, 5.2], fov: 45 }} aria-hidden="true">
      <ambientLight intensity={0.5} />
      <pointLight position={[-4, 3, 4]} intensity={40} color="#42C8FF" />
      <pointLight position={[4, -2, 3]} intensity={30} color="#FF9B45" />
      <Line points={spots} />
      {abilities.map((a, i) => <Orb key={a.id} i={i} color={a.color} selected={selected === i} onSelect={() => onSelect(i)} />)}
    </Canvas>
  )
}
