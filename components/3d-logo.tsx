"use client"

import { useRef, Suspense } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import type * as THREE from "three"

function AnimatedLogo() {
  const groupRef = useRef<THREE.Group>(null)
  const cube1Ref = useRef<THREE.Mesh>(null)
  const cube2Ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const time = state.clock.getElapsedTime()

    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.3
    }

    if (cube1Ref.current) {
      cube1Ref.current.position.y = Math.sin(time * 2) * 0.1
      cube1Ref.current.rotation.x = time * 0.5
    }

    if (cube2Ref.current) {
      cube2Ref.current.position.y = Math.cos(time * 2) * 0.1
      cube2Ref.current.rotation.z = time * 0.5
    }
  })

  return (
    <group ref={groupRef}>
      {/* First cube */}
      <mesh ref={cube1Ref} position={[-0.6, 0, 0]}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial color="#0d9488" metalness={2.8} roughness={0.8} />
      </mesh>

      {/* Second cube */}
      <mesh ref={cube2Ref} position={[0.6, 0, 0]}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial color="#f97316" metalness={2.8} roughness={0.9} />
      </mesh>

      {/* Connector */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.07, 0.07, 1.2, 16]} />
        <meshStandardMaterial color="#64748b" metalness={2.9} roughness={0.9} />
      </mesh>
    </group>
  )
}

export function Logo3D({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <Suspense fallback={<div className="w-full h-full bg-primary/20 rounded" />}>
        <Canvas
          camera={{ position: [0, 0, 4], fov: 50 }}
          gl={{ antialias: true }}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#0d9488" />
          <AnimatedLogo />
        </Canvas>
      </Suspense>
    </div>
  )
}
