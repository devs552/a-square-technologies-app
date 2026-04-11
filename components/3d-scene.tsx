"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Sphere, Box, Torus, MeshDistortMaterial, Float } from "@react-three/drei"
import { useRef } from "react"
import type * as THREE from "three"

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3
    }
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#14b8a6"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  )
}

function AnimatedBox() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.3
      meshRef.current.rotation.z = state.clock.getElapsedTime() * 0.2
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.5}>
      <Box ref={meshRef} args={[1.2, 1.2, 1.2]} position={[-2.5, 0, 0]}>
        <meshStandardMaterial color="#fb923c" roughness={0.3} metalness={0.7} />
      </Box>
    </Float>
  )
}

function AnimatedTorus() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.4
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2
    }
  })

  return (
    <Float speed={1.8} rotationIntensity={1.2} floatIntensity={1.8}>
      <Torus ref={meshRef} args={[0.8, 0.3, 16, 100]} position={[2.5, 0, 0]}>
        <meshStandardMaterial color="#14b8a6" roughness={0.2} metalness={0.9} />
      </Torus>
    </Float>
  )
}

export function Scene3D() {
  return (
    <div className="w-full h-[500px]">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#fb923c" />
        <AnimatedSphere />
        <AnimatedBox />
        <AnimatedTorus />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  )
}

export function FloatingShapes() {
  return (
    <div className="w-full h-[400px]">
      <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#14b8a6" />

        <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[0.5, 32, 32]} position={[-2, 1, 0]}>
            <meshStandardMaterial color="#14b8a6" roughness={0.2} metalness={0.8} />
          </Sphere>
        </Float>

        <Float speed={2} rotationIntensity={0.8} floatIntensity={1.5}>
          <Box args={[0.7, 0.7, 0.7]} position={[2, -0.5, 0]}>
            <meshStandardMaterial color="#fb923c" roughness={0.3} metalness={0.7} />
          </Box>
        </Float>

        <Float speed={1.2} rotationIntensity={1.5} floatIntensity={2.5}>
          <Torus args={[0.5, 0.2, 16, 100]} position={[0, -1.5, 0]}>
            <meshStandardMaterial color="#14b8a6" roughness={0.2} metalness={0.9} />
          </Torus>
        </Float>

        <Float speed={1.8} rotationIntensity={0.5} floatIntensity={1.8}>
          <Sphere args={[0.4, 32, 32]} position={[1, 1.5, -1]}>
            <meshStandardMaterial color="#fb923c" roughness={0.3} metalness={0.8} />
          </Sphere>
        </Float>

        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
      </Canvas>
    </div>
  )
}
