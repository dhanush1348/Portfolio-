import { useMemo } from 'react'
import * as THREE from 'three'

export function Line({ points }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), [points])
  return (
    <mesh>
      <tubeGeometry args={[curve, 100, 0.012, 6]} />
      <meshBasicMaterial color="#A9B8CA" transparent opacity={0.45} />
    </mesh>
  )
}
