import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { MeshDistortMaterial, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

const SATELLITE_COUNT = 7

function useOrbits() {
  return useMemo(
    () =>
      Array.from({ length: SATELLITE_COUNT }, (_, i) => ({
        radius: 2.5 + Math.random() * 1.5,
        speed: 0.22 + Math.random() * 0.3,
        phase: (i / SATELLITE_COUNT) * Math.PI * 2,
        tilt: (Math.random() - 0.5) * Math.PI * 0.7,
        scale: 0.09 + Math.random() * 0.07,
      })),
    [],
  )
}

function Core() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.15
      meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.15
    }
  })

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.3, 4]} />
        <MeshDistortMaterial color="#0a0a0a" distort={0.32} speed={1.8} roughness={0.25} metalness={0.1} />
      </mesh>
      <mesh scale={1.36} rotation={[0.4, 0.2, 0]}>
        <icosahedronGeometry args={[1.3, 1]} />
        <meshBasicMaterial color="#c1440e" wireframe transparent opacity={0.25} />
      </mesh>
    </group>
  )
}

function Satellites() {
  const orbits = useOrbits()
  const meshRefs = useRef<(THREE.Mesh | null)[]>([])

  const lineGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry()
    geom.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(new Float32Array(SATELLITE_COUNT * 2 * 3), 3),
    )
    return geom
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    const positions = lineGeometry.attributes.position.array as Float32Array

    orbits.forEach((o, i) => {
      const angle = t * o.speed + o.phase
      const x = o.radius * Math.cos(angle)
      const spread = o.radius * Math.sin(angle)
      const z = spread * Math.cos(o.tilt)
      const y = spread * Math.sin(o.tilt)

      const mesh = meshRefs.current[i]
      if (mesh) {
        mesh.position.set(x, y, z)
        mesh.rotation.x = t * 0.6
        mesh.rotation.y = t * 0.4
      }

      const base = i * 6
      positions[base] = 0
      positions[base + 1] = 0
      positions[base + 2] = 0
      positions[base + 3] = x
      positions[base + 4] = y
      positions[base + 5] = z
    })

    lineGeometry.attributes.position.needsUpdate = true
  })

  return (
    <>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#0a0a0a" transparent opacity={0.15} />
      </lineSegments>
      {orbits.map((o, i) => (
        <mesh
          key={i}
          ref={(el) => {
            meshRefs.current[i] = el
          }}
          scale={o.scale}
        >
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#c1440e" roughness={0.3} metalness={0.2} />
        </mesh>
      ))}
    </>
  )
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null)
  const { pointer } = useThree()

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += (pointer.x * 0.4 - groupRef.current.rotation.y) * 0.02
      groupRef.current.rotation.x += (-pointer.y * 0.25 - groupRef.current.rotation.x) * 0.02
    }
  })

  return (
    <group ref={groupRef}>
      <Core />
      <Satellites />
      <Sparkles count={70} scale={7.5} size={2} speed={0.25} color="#c1440e" opacity={0.35} />
    </group>
  )
}

export default function AgentCore() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 40 }} gl={{ antialias: true, alpha: true }} dpr={[1, 1.75]}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} />
      <pointLight position={[-4, -2, -3]} intensity={0.5} color="#c1440e" />
      <Scene />
    </Canvas>
  )
}
