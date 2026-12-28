"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Edges, Float, OrbitControls, RoundedBox, Sparkles } from "@react-three/drei"
import { useEffect, useRef, useState } from "react"
import type * as THREE from "three"

function ScreenGlow() {
  const glowRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!glowRef.current) return
    const pulse = 0.82 + Math.sin(state.clock.getElapsedTime() * 2.2) * 0.12
    glowRef.current.scale.setScalar(pulse)
  })

  return (
    <mesh ref={glowRef} position={[0, 0.48, 0.061]}>
      <planeGeometry args={[2.2, 1.38]} />
      <meshBasicMaterial color="#00f0ff" transparent opacity={0.11} />
    </mesh>
  )
}

function DesktopSetup() {
  const setupRef = useRef<THREE.Group>(null)
  const screenRef = useRef<THREE.Group>(null)
  const [enabled, setEnabled] = useState(true)

  useEffect(() => {
    const update = () => {
      setEnabled(
        !document.documentElement.classList.contains("effects-off") &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      )
    }
    update()
    window.addEventListener("neon-effects-change", update)
    return () => window.removeEventListener("neon-effects-change", update)
  }, [])

  useFrame((state) => {
    if (!enabled) return
    const time = state.clock.getElapsedTime()
    if (setupRef.current) {
      setupRef.current.rotation.y = Math.sin(time * 0.32) * 0.16
      setupRef.current.rotation.x = Math.sin(time * 0.24) * 0.035
    }
    if (screenRef.current) {
      screenRef.current.position.y = 0.48 + Math.sin(time * 1.7) * 0.025
    }
  })

  return (
    <Float speed={enabled ? 1.05 : 0} rotationIntensity={enabled ? 0.18 : 0} floatIntensity={enabled ? 0.42 : 0}>
      <group ref={setupRef}>
        <RoundedBox args={[5.25, 0.22, 2.65]} radius={0.12} smoothness={5} position={[0, -1.58, 0]}>
          <meshPhysicalMaterial color="#101827" metalness={0.72} roughness={0.22} clearcoat={1} />
          <Edges color="#00f0ff" threshold={12} />
        </RoundedBox>

        <mesh position={[-2.18, -2.02, 0.92]}>
          <boxGeometry args={[0.16, 0.82, 0.16]} />
          <meshPhysicalMaterial color="#a9c4d8" metalness={0.92} roughness={0.16} />
        </mesh>
        <mesh position={[2.18, -2.02, 0.92]}>
          <boxGeometry args={[0.16, 0.82, 0.16]} />
          <meshPhysicalMaterial color="#a9c4d8" metalness={0.92} roughness={0.16} />
        </mesh>
        <mesh position={[-2.18, -2.02, -0.92]}>
          <boxGeometry args={[0.16, 0.82, 0.16]} />
          <meshPhysicalMaterial color="#a9c4d8" metalness={0.92} roughness={0.16} />
        </mesh>
        <mesh position={[2.18, -2.02, -0.92]}>
          <boxGeometry args={[0.16, 0.82, 0.16]} />
          <meshPhysicalMaterial color="#a9c4d8" metalness={0.92} roughness={0.16} />
        </mesh>

        <group ref={screenRef} position={[0, 0.48, 0]}>
          <RoundedBox args={[3.55, 2.28, 0.18]} radius={0.16} smoothness={6}>
            <meshPhysicalMaterial
              color="#111827"
              emissive="#071c25"
              emissiveIntensity={0.78}
              roughness={0.12}
              metalness={0.86}
              clearcoat={1}
            />
            <Edges color="#00f0ff" threshold={10} />
          </RoundedBox>

          <RoundedBox args={[3.22, 1.92, 0.06]} radius={0.1} smoothness={5} position={[0, 0, 0.12]}>
            <meshBasicMaterial color="#050816" />
          </RoundedBox>
          <ScreenGlow />

          <mesh position={[0, 0.88, 0.13]}>
            <planeGeometry args={[2.82, 0.06]} />
            <meshBasicMaterial color="#ff2bd6" transparent opacity={0.72} />
          </mesh>
          <mesh position={[-1.15, 0.66, 0.14]}>
            <circleGeometry args={[0.06, 24]} />
            <meshBasicMaterial color="#39ff14" />
          </mesh>
          <mesh position={[-0.92, 0.66, 0.14]}>
            <circleGeometry args={[0.06, 24]} />
            <meshBasicMaterial color="#ff2bd6" />
          </mesh>

          {[-0.55, -0.18, 0.19, 0.56].map((y, index) => (
            <mesh key={y} position={[-0.62, y, 0.15]}>
              <planeGeometry args={[1.15 - index * 0.12, 0.09]} />
              <meshBasicMaterial color={index % 2 === 0 ? "#00f0ff" : "#8a2bff"} transparent opacity={0.72} />
            </mesh>
          ))}
          <mesh position={[0.76, 0.05, 0.15]}>
            <circleGeometry args={[0.42, 48]} />
            <meshBasicMaterial color="#8a2bff" transparent opacity={0.38} />
          </mesh>
          <mesh position={[0.76, 0.05, 0.16]} rotation={[0, 0, 0.5]}>
            <ringGeometry args={[0.25, 0.34, 48]} />
            <meshBasicMaterial color="#00f0ff" transparent opacity={0.88} />
          </mesh>
        </group>

        <mesh position={[0, -0.84, 0]}>
          <cylinderGeometry args={[0.14, 0.24, 0.92, 24]} />
          <meshPhysicalMaterial color="#a9c4d8" metalness={0.92} roughness={0.16} />
        </mesh>
        <mesh position={[0, -1.28, 0]}>
          <boxGeometry args={[1.18, 0.12, 0.72]} />
          <meshPhysicalMaterial color="#a9c4d8" metalness={0.92} roughness={0.16} />
        </mesh>

        <RoundedBox args={[2.35, 0.13, 0.82]} radius={0.08} smoothness={5} position={[0.08, -1.34, 0.78]} rotation={[0.08, 0, 0]}>
          <meshPhysicalMaterial color="#151c2b" emissive="#071c25" emissiveIntensity={0.42} metalness={0.72} roughness={0.24} />
          <Edges color="#ff2bd6" threshold={15} />
        </RoundedBox>

        {[-0.76, -0.38, 0, 0.38, 0.76].map((x) => (
          <mesh key={x} position={[x, -1.25, 0.79]}>
            <boxGeometry args={[0.26, 0.035, 0.34]} />
            <meshBasicMaterial color="#00f0ff" transparent opacity={0.58} />
          </mesh>
        ))}

        <RoundedBox args={[0.58, 0.16, 0.78]} radius={0.18} smoothness={5} position={[1.72, -1.32, 0.78]}>
          <meshPhysicalMaterial color="#151c2b" emissive="#8a2bff" emissiveIntensity={0.52} metalness={0.72} roughness={0.2} />
          <Edges color="#39ff14" threshold={15} />
        </RoundedBox>

        <mesh position={[-1.72, -1.32, 0.8]}>
          <cylinderGeometry args={[0.17, 0.17, 0.12, 32]} />
          <meshPhysicalMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1.55} />
        </mesh>

        <Sparkles count={42} scale={[5.8, 4.2, 3.4]} size={1.5} speed={enabled ? 0.32 : 0} color="#00f0ff" />
      </group>
    </Float>
  )
}

export function Scene3D() {
  return (
    <div className="h-[440px] w-full rounded-[2rem] neon-rgb-border glass-panel">
      <Canvas camera={{ position: [0, 1.2, 6.8], fov: 46 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.58} />
        <directionalLight position={[5, 6, 5]} intensity={1.6} color="#ffffff" />
        <pointLight position={[-4, 2.5, 3]} intensity={30} distance={13} color="#00f0ff" />
        <pointLight position={[4, -1, 2.5]} intensity={25} distance={11} color="#ff2bd6" />
        <pointLight position={[0, 4, -2]} intensity={16} distance={10} color="#8a2bff" />
        <DesktopSetup />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  )
}

export function FloatingShapes() {
  return (
    <div className="h-[400px] w-full">
      <Canvas camera={{ position: [0, 1.2, 7.5], fov: 52 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.52} />
        <pointLight position={[4, 3, 4]} intensity={24} color="#00f0ff" />
        <pointLight position={[-4, -3, 2]} intensity={20} color="#ff2bd6" />
        <DesktopSetup />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  )
}
