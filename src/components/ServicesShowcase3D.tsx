/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useRef, useState, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  MeshTransmissionMaterial,
  Environment,
  useTexture,
  Text,
  Float,
  Decal,
} from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";

const services = [
  {
    id: "birthday",
    title: "Birthday Celebrations",
    subtitle: "Make it unforgettable",
    img: "/video/unnamed (12).webp",
    desc: "From intimate family dinners to grand birthday bashes, our dedicated event spaces provide the perfect backdrop. We arrange everything from custom cakes to elegant balloon decor.",
    capacity: "Up to 50 guests",
  },
  {
    id: "dining",
    title: "Fine Dining",
    subtitle: "Culinary excellence",
    img: "/video/unnamed (19).webp",
    desc: "Experience pure vegetarian culinary mastery in an atmosphere of refined elegance. Our signature dishes are crafted with passion and served with impeccable hospitality.",
    capacity: "Reservations required",
  },
  {
    id: "cafe",
    title: "Premium Café",
    subtitle: "Artisan brews & bites",
    img: "/video/unnamed (20).webp",
    desc: "Savor single-origin coffees, exotic teas, and freshly baked artisan desserts in a relaxed, sunlit environment perfect for catching up or unwinding.",
    capacity: "Walk-ins welcome",
  },
  {
    id: "kitchen",
    title: "Live Kitchen",
    subtitle: "Watch the magic",
    img: "/video/unnamed (33).webp",
    desc: "Feel the energy of our master chefs at work. The live kitchen brings the heat, the aromas, and the spectacle of culinary creation right to your table.",
    capacity: "Chef's table available",
  },
  {
    id: "catering",
    title: "Catering Services",
    subtitle: "Castle at your venue",
    img: "/video/unnamed (14).webp",
    desc: "Bring the Classy Castle experience to your own venue. Our premium outdoor catering ensures your private events are as spectacular as dining in-house.",
    capacity: "100 - 1000 guests",
  },
  {
    id: "corporate",
    title: "Corporate Events",
    subtitle: "Elevate your meetings",
    img: "/video/unnamed (9).webp",
    desc: "Host impressive corporate events, from board meetings to large seminars. We provide the perfect balance of professional amenities and luxury hospitality.",
    capacity: "Up to 200 guests",
  },
];

// Reusable component to render text on a specific face of the cube
function FaceText({
  text,
  position,
  rotation,
}: {
  text: string;
  position: [number, number, number];
  rotation: [number, number, number];
}) {
  return (
    <Text 
      position={position}
      rotation={rotation}
      fontSize={0.28} 
      color="#ffffff" 
      anchorX="center" 
      anchorY="middle"
      outlineWidth={0.015}
      outlineColor="#000000"
      maxWidth={2}
      textAlign="center"
    >
      {text}
    </Text>
  );
}

function MemoryCube({ activeIndex, setActiveIndex, bgRef }: any) {
  const mesh = useRef<THREE.Mesh>(null);
  const group = useRef<THREE.Group>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [targetRotation, setTargetRotation] = useState<THREE.Euler>(new THREE.Euler(0, 0, 0));
  
  // Track dominant face to avoid unnecessary DOM updates
  const currentFace = useRef<number>(4);

  // Load textures for all 6 faces
  const textures = useTexture(services.map((s) => s.img));

  // Determine which face is active and rotate to it when a UI button is clicked
  useEffect(() => {
    if (activeIndex !== null) {
      // Map index to rotation to face that side
      const rotations = [
        [0, 0, 0], // front (0)
        [0, -Math.PI / 2, 0], // right (1)
        [0, Math.PI, 0], // back (2)
        [0, Math.PI / 2, 0], // left (3)
        [Math.PI / 2, 0, 0], // top (4)
        [-Math.PI / 2, 0, 0], // bottom (5)
      ];
      const r = rotations[activeIndex];
      setTargetRotation(new THREE.Euler(r[0], r[1], r[2]));
    }
  }, [activeIndex]);

  // Handle Dragging
  const previousMouse = useRef({ x: 0, y: 0 });
  const rotationVelocity = useRef({ x: 0, y: 0.002 }); // Auto rotation speed
  
  const handlePointerDown = (e: any) => {
    e.stopPropagation();
    setIsDragging(true);
    previousMouse.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handlePointerMove = (e: any) => {
    if (isDragging && group.current) {
      const deltaX = e.clientX - previousMouse.current.x;
      const deltaY = e.clientY - previousMouse.current.y;
      
      // Update target rotation manually based on drag
      const newX = targetRotation.x + deltaY * 0.01;
      const newY = targetRotation.y + deltaX * 0.01;
      
      setTargetRotation(new THREE.Euler(newX, newY, 0));
      
      // Set velocity so it continues spinning or remembers drag direction
      rotationVelocity.current.y = deltaX * 0.0005;
      
      // If we drag, cancel active UI index to let the user freely explore
      if (activeIndex !== null) {
        setActiveIndex(null);
      }
      
      previousMouse.current = { x: e.clientX, y: e.clientY };
    }
  };

  useFrame((state, delta) => {
    if (group.current) {
      // Auto rotate if not active and not dragging
      if (activeIndex === null && !isDragging) {
         // Keep auto-spinning based on velocity
         const newY = targetRotation.y + rotationVelocity.current.y * (delta * 60);
         setTargetRotation(new THREE.Euler(targetRotation.x, newY, 0));
         
         // Slowly return velocity to a default slow spin if it was dragged fast
         rotationVelocity.current.y = THREE.MathUtils.lerp(rotationVelocity.current.y, 0.003, 0.02);
      }
      
      // Smoothly interpolate to target rotation
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetRotation.x, 0.1);
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetRotation.y, 0.1);
      
      // Dynamic positioning to avoid text overlap
      const targetZ = activeIndex !== null ? 2.5 : 0;
      // When inactive (text is at top), move cube down. When active (text at bottom), move cube up.
      const targetY = activeIndex !== null ? 0.8 : -1.5;
      
      group.current.position.z = THREE.MathUtils.lerp(group.current.position.z, targetZ, 0.1);
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, targetY, 0.1);
      
      // Calculate which face is currently pointing towards the camera (Z axis)
      const faces = [
        { index: 0, normal: new THREE.Vector3(1, 0, 0) },
        { index: 1, normal: new THREE.Vector3(-1, 0, 0) },
        { index: 2, normal: new THREE.Vector3(0, 1, 0) },
        { index: 3, normal: new THREE.Vector3(0, -1, 0) },
        { index: 4, normal: new THREE.Vector3(0, 0, 1) },
        { index: 5, normal: new THREE.Vector3(0, 0, -1) },
      ];
      
      let maxZ = -Infinity;
      let dominantIndex = 4;
      for (const face of faces) {
        const worldNormal = face.normal.clone().applyEuler(group.current.rotation);
        if (worldNormal.z > maxZ) {
          maxZ = worldNormal.z;
          dominantIndex = face.index;
        }
      }
      
      // Update DOM background directly if it changed
      if (dominantIndex !== currentFace.current) {
        currentFace.current = dominantIndex;
        if (bgRef.current && activeIndex === null) { // Only auto-update if not zoomed into a specific service
           bgRef.current.style.backgroundImage = `url('${services[dominantIndex].img}')`;
        }
      }
    }
  });

  return (
    <group
      ref={group}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onPointerMove={handlePointerMove}
    >
      <mesh
        ref={mesh}
        castShadow
        receiveShadow
        onDoubleClick={(e) => {
          e.stopPropagation();
          // Detect which face was clicked (simplified to just open the first one for now, or detect normal)
          // In a full implementation, you'd calculate face index based on intersection face normal.
          // For now, if double clicked, just open index 0 if null, or close if open.
          if (activeIndex === null) setActiveIndex(0);
          else setActiveIndex(null);
        }}
      >
        <boxGeometry args={[2.2, 2.2, 2.2]} />
        
        {/* Map materials array to the 6 faces */}
        {textures.map((texture, idx) => (
          <meshPhysicalMaterial 
            key={idx} 
            attach={`material-${idx}`}
            map={texture} 
            toneMapped={false}
            roughness={0.1}
            metalness={0.1}
            clearcoat={0.5}
            clearcoatRoughness={0.1}
            emissiveMap={texture}
            emissive="white"
            emissiveIntensity={0.5}
          />
        ))}
      </mesh>
      
      {/* 3D Text Overlays for each face */}
      {/* Note: Box geometry faces: 0:right, 1:left, 2:top, 3:bottom, 4:front, 5:back */}
      {/* Position is half of box width: 2.2 / 2 = 1.1 + a tiny offset to avoid z-fighting */}
      <FaceText text={services[0].title} position={[1.11, 0, 0]} rotation={[0, Math.PI / 2, 0]} /> {/* Right */}
      <FaceText text={services[1].title} position={[-1.11, 0, 0]} rotation={[0, -Math.PI / 2, 0]} /> {/* Left */}
      <FaceText text={services[2].title} position={[0, 1.11, 0]} rotation={[-Math.PI / 2, 0, 0]} /> {/* Top */}
      <FaceText text={services[3].title} position={[0, -1.11, 0]} rotation={[Math.PI / 2, 0, 0]} /> {/* Bottom */}
      <FaceText text={services[4].title} position={[0, 0, 1.11]} rotation={[0, 0, 0]} /> {/* Front */}
      <FaceText text={services[5].title} position={[0, 0, -1.11]} rotation={[0, Math.PI, 0]} /> {/* Back */}
      <pointLight
        color="#E8C87A"
        distance={8}
        intensity={activeIndex !== null ? 2 : 1}
        position={[0, 0, 0]}
      />
    </group>
  );
}

function Scene({ activeIndex, setActiveIndex, bgRef }: any) {
  return (
    <>
      <Environment preset="city" />
      <ambientLight intensity={2} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <directionalLight position={[0, 0, 8]} intensity={1.5} castShadow />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#C89B3C" />

      {/* Floating particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <Float key={i} speed={2} rotationIntensity={2} floatIntensity={2}>
          <mesh
            position={[
              (Math.random() - 0.5) * 20,
              (Math.random() - 0.5) * 10,
              (Math.random() - 0.5) * 10 - 5,
            ]}
          >
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial
              color="#E8C87A"
              emissive="#C89B3C"
              emissiveIntensity={2}
              toneMapped={false}
            />
          </mesh>
        </Float>
      ))}

      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
         <MemoryCube activeIndex={activeIndex} setActiveIndex={setActiveIndex} bgRef={bgRef} />
      </Float>
    </>
  );
}

export function ServicesShowcase3D() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeService = activeIndex !== null ? services[activeIndex] : null;
  const bgRef = useRef<HTMLDivElement>(null);
  
  // If active service changes via UI, force background update
  useEffect(() => {
    if (activeService && bgRef.current) {
      bgRef.current.style.backgroundImage = `url('${activeService.img}')`;
    }
  }, [activeService]);

  return (
    <section 
      ref={bgRef}
      className="relative w-full h-screen min-h-[800px] overflow-hidden bg-cover bg-center transition-all duration-700"
      style={{
        backgroundImage: "url('/video/unnamed (19).webp')" // Default initial
      }}
    >
      {/* Dark frosted glass overlay: clearer so background image is visible, but dark enough to pop the cube */}
      <div className="absolute inset-0 z-0 bg-black/50 backdrop-blur-sm pointer-events-none" />
      
      {/* 3D Canvas */}
      <div className="absolute inset-0 cursor-grab active:cursor-grabbing z-10">
        <Canvas camera={{ position: [0, 0, 12], fov: 45 }} shadows>
          <fog attach="fog" args={["#0d0b0a", 5, 20]} />
          <React.Suspense fallback={null}>
            <Scene activeIndex={activeIndex} setActiveIndex={setActiveIndex} bgRef={bgRef} />
          </React.Suspense>
        </Canvas>
      </div>

      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8 md:p-16 z-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6 pt-10"
        >
          <h2 className="text-4xl md:text-5xl font-light text-white tracking-wide">
            Curated <span className="text-[#E8C87A] italic">Experiences</span>
          </h2>
          
          <div className="max-w-2xl mx-auto space-y-3 px-4">
            <h3 className="text-xl md:text-2xl text-white font-medium tracking-wide">
              Celebrate Every Moment in Style
            </h3>
            <p className="text-gray-200 text-sm md:text-base font-light leading-relaxed">
              From unforgettable birthdays and elegant private parties to premium catering and corporate gatherings, let Classy Castle turn every occasion into a celebration worth remembering.
            </p>
          </div>
          
          <p className="text-[#E8C87A] text-xs md:text-sm tracking-[0.2em] uppercase pt-2">
            Drag to rotate • Double tap to explore
          </p>
        </motion.div>

        {/* Active Item Details */}
        <AnimatePresence>
          {activeService && (
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="absolute left-8 md:left-16 bottom-16 md:bottom-32 max-w-md pointer-events-auto"
            >
              <div className="glass-panel p-8 rounded-3xl border border-gold/20 shadow-2xl backdrop-blur-xl bg-black/40">
                <div className="text-gold text-xs tracking-widest uppercase mb-2">
                  {activeService.subtitle}
                </div>
                <h3 className="font-display text-3xl md:text-4xl text-white mb-4">
                  {activeService.title}
                </h3>
                <p className="text-white/70 leading-relaxed mb-6 text-sm">{activeService.desc}</p>
                <div className="flex items-center justify-between">
                  <div className="text-white/50 text-xs uppercase tracking-wider">
                    {activeService.capacity}
                  </div>
                  <button className="px-6 py-3 bg-gold text-black rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-white transition-colors">
                    Book Now
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Back Button */}
        <AnimatePresence>
          {activeIndex !== null && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setActiveIndex(null)}
              className="absolute top-8 right-8 md:top-16 md:right-16 h-12 w-12 rounded-full border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-colors pointer-events-auto backdrop-blur-md bg-black/20"
            >
              ✕
            </motion.button>
          )}
        </AnimatePresence>

        {/* Navigation Dots (only when no active item) */}
        <motion.div
          animate={{ opacity: activeIndex === null ? 1 : 0 }}
          className="w-full flex justify-center gap-3 pb-8 pointer-events-auto"
        >
          {services.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-500 ${activeIndex === idx ? "w-8 bg-gold" : "w-2 bg-gold/30 hover:bg-gold/60"}`}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
