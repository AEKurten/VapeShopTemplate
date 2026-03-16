"use client";

import { useRef, Suspense, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Environment, ContactShadows, Float } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";

// ── Projects the model's world-space centre to canvas pixels each frame
// and updates the ring container's position directly via DOM — no re-renders.
function PositionTracker({ ringsRef }: { ringsRef: React.RefObject<HTMLDivElement | null> }) {
  const { camera, size } = useThree();

  // Approximate visual centre of the LostVape Centaurus after scale + offset.
  // Model Y bounds (world): ≈ -0.58 → 1.35, midpoint ≈ 0.38
  const worldCenter = new THREE.Vector3(0, 0.38, 0);

  useFrame(() => {
    if (!ringsRef.current) return;

    const projected = worldCenter.clone().project(camera);

    // NDC → canvas pixel coords
    const x = (projected.x * 0.5 + 0.5) * size.width;
    const y = (-projected.y * 0.5 + 0.5) * size.height;

    ringsRef.current.style.left = `${x}px`;
    ringsRef.current.style.top = `${y}px`;
  });

  return null;
}

// ── Actual 3D model ───────────────────────────────────────────────
function VapeDevice() {
  const { scene } = useGLTF("/models/scene.gltf");
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    scene.traverse((child) => {
      if (!(child as THREE.Mesh).isMesh) return;
      const mat = (child as THREE.Mesh).material as THREE.MeshStandardMaterial;
      if (!mat) return;
      if (mat.name === "Glass") {
        mat.color.set("#14b8a6");
        mat.emissive.set("#0d9488");
        mat.emissiveIntensity = 0.3;
        mat.transparent = true;
        mat.opacity = 0.85;
        mat.needsUpdate = true;
      }
      if (mat.name === "Black") {
        mat.color.set("#1a0a1e");
        mat.emissive.set("#d946ef");
        mat.emissiveIntensity = 0.08;
        mat.needsUpdate = true;
      }
    });
  }, [scene]);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.4;
  });

  return (
    <group ref={groupRef}>
      <primitive object={scene} scale={0.62} position={[0, -0.4, 0]} rotation={[0.1, 0, 0]} />
    </group>
  );
}

function Spinner() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 2;
  });
  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[0.4, 0.4, 0.4]} />
      <meshStandardMaterial color="#8b5cf6" wireframe />
    </mesh>
  );
}

// ── Main export ───────────────────────────────────────────────────
export default function VapeModel3D() {
  const ringsRef = useRef<HTMLDivElement>(null);
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border border-vapor-500/30 border-t-vapor-400 rounded-full animate-spin mx-auto mb-3" />
          <p className="text-vapor-500/40 text-[9px] font-mono tracking-[0.3em] uppercase">Loading</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-transparent relative overflow-visible">

      {/* ── Rings overlay — position driven by PositionTracker each frame ── */}
      <div
        ref={ringsRef}
        className="absolute pointer-events-none"
        style={{ transform: "translate(-50%, -50%)", left: "50%", top: "40%" }}
      >
        <motion.div
          className="absolute rounded-full border border-vapor-500/10"
          style={{ width: 380, height: 380, top: -190, left: -190 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute rounded-full border border-neon-500/8"
          style={{ width: 280, height: 280, top: -140, left: -140 }}
          animate={{ rotate: -360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* ── Canvas ── */}
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          preserveDrawingBuffer: false,
        }}
        style={{ background: "transparent" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
          gl.domElement.addEventListener("webglcontextrestored", () => {
            setContextLost(false);
          });
        }}
      >
        <PositionTracker ringsRef={ringsRef} />

        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 8, 5]} intensity={1.2} />
        <pointLight position={[-4, 2, 2]} intensity={1.5} color="#d946ef" />
        <pointLight position={[4, -2, 2]} intensity={1.0} color="#14b8a6" />
        <pointLight position={[0, 4, -3]} intensity={0.6} color="#e879f9" />

        <Environment preset="city" />

        <Suspense fallback={<Spinner />}>
          <Float speed={1.8} rotationIntensity={0.15} floatIntensity={0.6}>
            <VapeDevice />
          </Float>
        </Suspense>

        <ContactShadows
          position={[0, -2.2, 0]}
          opacity={0.3}
          scale={6}
          blur={2.5}
          color="#8b5cf6"
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/scene.gltf");
