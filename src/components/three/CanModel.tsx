"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Drink } from "@/store/cartStore";
import { gsap } from "gsap";

interface CanModelProps {
  activeDrink: Drink;
}

export default function CanModel({ activeDrink }: CanModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);

  // Create geometry once
  const canGeometry = useMemo(() => new THREE.CylinderGeometry(0.55, 0.55, 2.2, 64, 1), []);
  const topGeometry = useMemo(() => new THREE.CylinderGeometry(0.5, 0.55, 0.1, 64), []);
  const rimGeometry = useMemo(() => new THREE.TorusGeometry(0.48, 0.03, 16, 64), []);
  const tabGeometry = useMemo(() => new THREE.BoxGeometry(0.12, 0.01, 0.25), []);

  const silverMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0xe0e0e0,
    metalness: 0.9,
    roughness: 0.15,
  }), []);

  const labelMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: activeDrink.color,
    metalness: 0.6,
    roughness: 0.2,
    clearcoat: 0.8,
    clearcoatRoughness: 0.1,
  }), []);

  // Animate material color change
  useEffect(() => {
    if (materialRef.current) {
      const targetColor = new THREE.Color(activeDrink.color);
      gsap.to(materialRef.current.color, {
        r: targetColor.r,
        g: targetColor.g,
        b: targetColor.b,
        duration: 0.8,
        ease: "power2.inOut"
      });
    }
  }, [activeDrink.color]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Gentle constant rotation
      groupRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Can Body (Label) */}
      <mesh geometry={canGeometry} material={labelMaterial} ref={materialRef} castShadow receiveShadow />

      {/* Top Lid */}
      <mesh geometry={topGeometry} material={silverMaterial} position={[0, 1.15, 0]} castShadow />
      
      {/* Top Rim */}
      <mesh geometry={rimGeometry} material={silverMaterial} position={[0, 1.2, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow />

      {/* Pull Tab */}
      <mesh geometry={tabGeometry} material={silverMaterial} position={[0, 1.21, 0.15]} rotation={[0.1, 0, 0]} castShadow />

      {/* Bottom Lid */}
      <mesh geometry={topGeometry} material={silverMaterial} position={[0, -1.15, 0]} rotation={[Math.PI, 0, 0]} castShadow />

      {/* Brand Text wrapped on Can */}
      <mesh position={[0, 0, 0.56]}>
        <planeGeometry args={[1, 1.5]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}
