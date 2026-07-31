"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Environment, ContactShadows, PresentationControls, Float } from "@react-three/drei";
import CanModel from "./CanModel";
import * as THREE from "three";
import { Drink } from "@/store/cartStore";

interface CanSceneProps {
  activeDrink: Drink;
}

export default function CanScene({ activeDrink }: CanSceneProps) {
  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
        shadows
        style={{ background: "transparent", pointerEvents: "auto" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color={activeDrink.color} />
          <directionalLight position={[0, 5, -5]} intensity={0.8} color="#ffffff" />
          
          <PresentationControls 
            global 
            rotation={[0, 0, 0]} 
            polar={[-0.2, 0.2]} 
            azimuth={[-0.5, 0.5]} 
            config={{ mass: 2, tension: 400 }} 
            snap={{ mass: 4, tension: 400 }}
          >
            <Float
              speed={2} // Animation speed
              rotationIntensity={0.5} // XYZ rotation intensity
              floatIntensity={0.5} // Up/down float intensity
              floatingRange={[-0.1, 0.1]}
            >
              <CanModel activeDrink={activeDrink} />
            </Float>
          </PresentationControls>

          <ContactShadows 
            position={[0, -1.8, 0]} 
            opacity={0.5} 
            scale={10} 
            blur={2} 
            far={4} 
            color={activeDrink.color} 
          />
          <Environment preset="studio" />
        </Suspense>
      </Canvas>
    </div>
  );
}
