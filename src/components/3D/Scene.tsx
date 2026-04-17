'use client';

import React, { useRef, useState, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles, Box, Cylinder, Sphere } from '@react-three/drei';
import * as THREE from 'three';

// --- Procedural 3D Robot ---
function RoboChef() {
  const group = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (group.current) {
      group.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1 - 1.0;
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
    // Head follows mouse
    if (headRef.current) {
      const mouse = state.pointer;
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, mouse.x * 0.6, 0.05);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -mouse.y * 0.3, 0.05);
    }
  });

  return (
    <group ref={group} position={[3, -1.0, 1]}>
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
        {/* Glow behind the robot */}
        <mesh position={[0, 0, -1]}>
          <planeGeometry args={[4, 4]} />
          <meshBasicMaterial color="#f97316" transparent opacity={0.2} blending={THREE.AdditiveBlending} />
        </mesh>

        <group scale={0.7}>
          {/* Wheel/Base */}
          <Cylinder args={[0.6, 0.8, 0.4, 16]} position={[0, -1.2, 0]}>
            <meshStandardMaterial color="#334155" metalness={0.8} />
          </Cylinder>
          {/* Body */}
          <Cylinder args={[0.8, 0.8, 1.5, 16]} position={[0, -0.2, 0]}>
            <meshStandardMaterial color="#e2e8f0" metalness={0.7} />
          </Cylinder>
          {/* Apron (Orange) */}
          <Cylinder args={[0.82, 0.82, 1.0, 16, 1, false, -Math.PI / 2, Math.PI]} position={[0, -0.3, 0]}>
            <meshStandardMaterial color="#f97316" />
          </Cylinder>
          {/* Head - follows mouse */}
          <group ref={headRef} position={[0, 1.0, 0]}>
            <Sphere args={[0.6, 16, 16]}>
               <meshStandardMaterial color="#cbd5e1" metalness={0.6} />
            </Sphere>
          {/* Eyes (LED) */}
            <Sphere args={[0.1, 8, 8]} position={[-0.2, 0.1, 0.5]} scale={[1, 1, 0.5]}>
               <meshBasicMaterial color="#3b82f6" />
            </Sphere>
            <Sphere args={[0.1, 8, 8]} position={[0.2, 0.1, 0.5]} scale={[1, 1, 0.5]}>
               <meshBasicMaterial color="#3b82f6" />
            </Sphere>
          </group>
          {/* Chef Hat */}
          <group position={[0, 1.6, 0]}>
            <Cylinder args={[0.4, 0.4, 0.3, 16]}>
              <meshStandardMaterial color="#ffffff" />
            </Cylinder>
            <Sphere args={[0.5, 16, 16]} position={[0, 0.3, 0]}>
              <meshStandardMaterial color="#ffffff" />
            </Sphere>
          </group>
          {/* Arms */}
          <Cylinder args={[0.1, 0.1, 1.0, 8]} position={[-0.9, -0.2, 0]} rotation={[0, 0, Math.PI / 4]}>
            <meshStandardMaterial color="#94a3b8" metalness={0.6} />
          </Cylinder>
          <Cylinder args={[0.1, 0.1, 1.0, 8]} position={[0.9, -0.2, 0.3]} rotation={[-Math.PI / 4, 0, -Math.PI / 4]}>
            <meshStandardMaterial color="#94a3b8" metalness={0.6} />
          </Cylinder>
          {/* Spatula */}
          <group position={[0.9, 0.2, 0.8]} rotation={[-Math.PI/4, 0, 0]}>
            <Box args={[0.05, 0.6, 0.05]} position={[0, 0, 0]}>
              <meshStandardMaterial color="#475569" />
            </Box>
            <Box args={[0.3, 0.2, 0.02]} position={[0, 0.4, 0]}>
              <meshStandardMaterial color="#94a3b8" metalness={0.8} />
            </Box>
          </group>
        </group>
      </Float>
    </group>
  );
}

// --- Procedural 3D Foods ---

function CuteFace({ position, scale = 1, rotation = [0, 0, 0] }: any) {
  return (
    <group position={position} scale={scale} rotation={rotation}>
       {/* Left Eye */}
       <Sphere args={[0.08, 16, 16]} position={[-0.2, 0, 0.0]}>
          <meshBasicMaterial color="#0f172a" />
       </Sphere>
       {/* Right Eye */}
       <Sphere args={[0.08, 16, 16]} position={[0.2, 0, 0.0]}>
          <meshBasicMaterial color="#0f172a" />
       </Sphere>
       {/* Smile */}
       <Cylinder args={[0.1, 0.1, 0.05, 16, 1, false, 0, Math.PI]} position={[0, -0.1, 0.01]} rotation={[Math.PI/2, 0, Math.PI]}>
          <meshBasicMaterial color="#ef4444" />
       </Cylinder>
    </group>
  );
}

function FoodBurger() {
  return (
    <group scale={0.5}>
       {/* Bun Base */}
       <Cylinder args={[0.8, 0.8, 0.3, 16]} position={[0, 0.15, 0]}>
         <meshStandardMaterial color="#f59e0b" roughness={0.8} />
       </Cylinder>
       {/* Meat */}
       <Cylinder args={[0.85, 0.85, 0.2, 16]} position={[0, 0.4, 0]}>
         <meshStandardMaterial color="#451a03" roughness={0.9} />
       </Cylinder>
       {/* Cheese */}
       <Box args={[1.3, 0.05, 1.3]} position={[0, 0.55, 0]} rotation={[0, Math.PI/4, 0]}>
         <meshStandardMaterial color="#facc15" />
       </Box>
       {/* Tomato */}
       <Cylinder args={[0.7, 0.7, 0.1, 16]} position={[0, 0.65, 0]}>
         <meshStandardMaterial color="#ef4444" />
       </Cylinder>
       {/* Top Bun */}
       <Sphere args={[0.8, 16, 16]} position={[0, 0.75, 0]} scale={[1, 0.5, 1]}>
         <meshStandardMaterial color="#f59e0b" roughness={0.8} />
       </Sphere>
       {/* Character Face */}
       <CuteFace position={[0, 0.85, 0.65]} scale={1.2} />
    </group>
  )
}

function FoodPizza() {
  return (
    <group scale={0.6}>
       {/* Crust */}
       <Cylinder args={[1.2, 1.2, 0.1, 16]} position={[0, 0.05, 0]}>
         <meshStandardMaterial color="#d97706" />
       </Cylinder>
       {/* Cheese Layer */}
       <Cylinder args={[1.1, 1.1, 0.11, 16]} position={[0, 0.05, 0]}>
         <meshStandardMaterial color="#fde047" />
       </Cylinder>
       {/* Pepperoni */}
       <Cylinder args={[0.2, 0.2, 0.05, 8]} position={[0.4, 0.12, 0.3]}>
         <meshStandardMaterial color="#b91c1c" />
       </Cylinder>
       <Cylinder args={[0.2, 0.2, 0.05, 8]} position={[-0.3, 0.12, -0.5]}>
         <meshStandardMaterial color="#b91c1c" />
       </Cylinder>
       <Cylinder args={[0.2, 0.2, 0.05, 8]} position={[-0.5, 0.12, 0.4]}>
         <meshStandardMaterial color="#b91c1c" />
       </Cylinder>
       <Cylinder args={[0.2, 0.2, 0.05, 8]} position={[0.5, 0.12, -0.3]}>
         <meshStandardMaterial color="#b91c1c" />
       </Cylinder>
       {/* Character Face */}
       <CuteFace position={[0, 0.16, 0]} rotation={[-Math.PI/2, 0, 0]} scale={1.5} />
    </group>
  )
}

function FoodFries() {
  return (
    <group scale={0.5}>
       {/* Box */}
       <Box args={[0.8, 1.0, 0.5]} position={[0, 0.5, 0]}>
         <meshStandardMaterial color="#ef4444" />
       </Box>
       {/* Character Face */}
       <CuteFace position={[0, 0.5, 0.26]} />
       {/* Fries */}
       {[...Array(6)].map((_, i) => (
         <Box key={i} args={[0.1, 0.5 + Math.random()*0.3, 0.1]} position={[-0.3 + (i%3)*0.3, 1.1, -0.1 + (i%2)*0.2]} rotation={[0, 0, (Math.random()-0.5)*0.2]}>
           <meshStandardMaterial color="#facc15" />
         </Box>
       ))}
    </group>
  )
}

function FoodSandwich() {
  return (
    <group scale={0.6}>
       {/* Bottom Bread */}
       <Box args={[1.2, 0.2, 1.2]} position={[0, 0.1, 0]}>
          <meshStandardMaterial color="#fef3c7" />
       </Box>
       {/* Lettuce */}
       <Box args={[1.3, 0.1, 1.3]} position={[0, 0.25, 0]}>
          <meshStandardMaterial color="#4ade80" />
       </Box>
       {/* Meat */}
       <Box args={[1.1, 0.2, 1.1]} position={[0, 0.4, 0]}>
          <meshStandardMaterial color="#78350f" />
       </Box>
       {/* Top Bread */}
       <Box args={[1.2, 0.2, 1.2]} position={[0, 0.6, 0]}>
          <meshStandardMaterial color="#fef3c7" />
       </Box>
       {/* Character Face */}
       <CuteFace position={[0, 0.6, 0.61]} scale={1.2} />
    </group>
  )
}

function Moving3DFood({ startOffset, speed, type }: any) {
  const ref = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.position.x += speed * delta;
      ref.current.rotation.y = state.clock.elapsedTime * 0.5; // Spin on the belt
      if (ref.current.position.x > 8) {
        ref.current.position.x = -8;
      }
    }
  });

  return (
    <group ref={ref} position={[startOffset, -2.1, -2]}>
      {type === 'burger' && <FoodBurger />}
      {type === 'pizza' && <FoodPizza />}
      {type === 'fries' && <FoodFries />}
      {type === 'sandwich' && <FoodSandwich />}
    </group>
  );
}

// --- Factory Elements ---

function Gear({ position, color, speed, reverse = false, scale = 1 }: any) {
  const ref = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.z += (reverse ? -speed : speed) * delta;
    }
  });

  return (
    <group position={position} ref={ref} scale={scale}>
      <Cylinder args={[1, 1, 0.4, 12]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.5} />
      </Cylinder>
      <Cylinder args={[0.3, 0.3, 0.5, 12]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#333" />
      </Cylinder>
      {/* Gear Teeth */}
      {[...Array(6)].map((_, i) => (
        <Box key={i} args={[2.2, 0.3, 0.4]} rotation={[0, 0, (Math.PI / 6) * i]}>
          <meshStandardMaterial color={color} metalness={0.5} roughness={0.5} />
        </Box>
      ))}
    </group>
  );
}

function RoboticArm() {
  const armRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (armRef.current) {
      armRef.current.position.x = Math.sin(time * 0.5) * 3 - 2;
    }
    if (headRef.current) {
      headRef.current.position.y = Math.sin(time * 2) > 0.5 ? -1.5 : -0.5;
    }
  });

  return (
    <group ref={armRef} position={[-2, 3, -2.5]}>
      <Box args={[1.5, 0.5, 0.5]}>
        <meshStandardMaterial color="#475569" metalness={0.8} />
      </Box>
      <mesh ref={headRef} position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 1.5]} />
        <meshStandardMaterial color="#f97316" metalness={0.5} />
        <Box args={[0.8, 0.2, 0.6]} position={[0, -0.7, 0]}>
           <meshStandardMaterial color="#eab308" metalness={0.5} />
        </Box>
      </mesh>
    </group>
  );
}

function ConveyorBelt() {
  const stripesRef = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (stripesRef.current) {
      stripesRef.current.children.forEach(stripe => {
        stripe.position.x += 2 * delta;
        if (stripe.position.x > 8) stripe.position.x = -8;
      });
    }
  });

  return (
    <group position={[0, -2.5, -2]}>
      <Box args={[20, 0.5, 2]}>
        <meshStandardMaterial color="#1e293b" />
      </Box>
      <group ref={stripesRef} position={[0, 0.26, 0]}>
        {[...Array(16)].map((_, i) => (
          <mesh key={i} position={[-8 + i * 1, 0, 0]} rotation={[-Math.PI/2, 0, 0]}>
            <planeGeometry args={[0.2, 2]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
        ))}
      </group>
      <Cylinder args={[0.4, 0.4, 3]} position={[-6, -1.5, 0]}>
         <meshStandardMaterial color="#cbd5e1" />
      </Cylinder>
      <Cylinder args={[0.4, 0.4, 3]} position={[6, -1.5, 0]}>
         <meshStandardMaterial color="#cbd5e1" />
      </Cylinder>
    </group>
  );
}

function ActiveFactoryEnvironment() {
  return (
    <>
      <color attach="background" args={['#dbeafe']} />
      
      <ambientLight intensity={1.5} />
      <directionalLight position={[10, 15, 10]} intensity={2} castShadow />
      <pointLight position={[-5, 5, -5]} intensity={1.5} color="#8b5cf6" />
      
      {/* Rotating Background Gears */}
      <Gear position={[-5, 2, -6]} color="#94a3b8" speed={0.5} scale={1.5} />
      <Gear position={[-2, 0, -5]} color="#64748b" speed={1.0} reverse scale={0.8} />
      <Gear position={[4, 3, -7]} color="#f59e0b" speed={0.3} scale={2} />
      <Gear position={[8, -1, -6]} color="#ef4444" speed={0.8} reverse scale={1.2} />

      {/* Pipes */}
      <Cylinder args={[0.5, 0.5, 20]} position={[0, 4, -4]} rotation={[0, 0, Math.PI / 2]}>
         <meshStandardMaterial color="#3b82f6" metalness={0.6} roughness={0.3} />
      </Cylinder>
      <Cylinder args={[0.3, 0.3, 10]} position={[-7, 0, -4]}>
         <meshStandardMaterial color="#22c55e" metalness={0.6} roughness={0.3} />
      </Cylinder>

      <RoboticArm />
      <ConveyorBelt />

      {/* Procedural 3D Looping Food Items */}
      <Moving3DFood type="burger" startOffset={-6} speed={2} />
      <Moving3DFood type="pizza" startOffset={-2} speed={2} />
      <Moving3DFood type="sandwich" startOffset={2} speed={2} />
      <Moving3DFood type="fries" startOffset={6} speed={2} />

      <Sparkles count={50} scale={15} size={3} speed={0.4} opacity={0.6} color="#facc15" />
    </>
  );
}

// --- Mouse Parallax ---
function MouseParallax() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      const mx = state.pointer.x;
      const my = state.pointer.y;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mx * 0.08, 0.03);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -my * 0.05, 0.03);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, mx * 0.3, 0.03);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, my * 0.2, 0.03);
    }
  });

  return (
    <group ref={groupRef}>
      <ActiveFactoryEnvironment />
      <RoboChef />
    </group>
  );
}

// --- Click-spawned food ---
const FOOD_TYPES = ['burger', 'pizza', 'fries', 'sandwich'] as const;

function SpawnedFood({ position, type, onDone }: { position: [number, number, number]; type: string; onDone: () => void }) {
  const ref = useRef<THREE.Group>(null);
  const vel = useRef(0.04);
  const life = useRef(0);

  useFrame((_, delta) => {
    if (!ref.current) return;
    life.current += delta;
    vel.current -= 0.001; // gravity
    ref.current.position.y += vel.current;
    ref.current.rotation.y += delta * 3;
    ref.current.rotation.x += delta * 2;
    // scale down as it falls
    const s = Math.max(0, 1 - life.current / 3);
    ref.current.scale.setScalar(s);
    if (life.current > 3) onDone();
  });

  return (
    <group ref={ref} position={position} scale={0.8}>
      {type === 'burger' && <FoodBurger />}
      {type === 'pizza' && <FoodPizza />}
      {type === 'fries' && <FoodFries />}
      {type === 'sandwich' && <FoodSandwich />}
    </group>
  );
}

function ClickSpawner({ spawns, setSpawns }: { spawns: any[]; setSpawns: React.Dispatch<React.SetStateAction<any[]>> }) {
  const { camera, size } = useThree();

  return (
    <mesh
      position={[0, 0, -3]}
      visible={false}
      onClick={(e) => {
        e.stopPropagation();
        const point = e.point;
        const type = FOOD_TYPES[Math.floor(Math.random() * FOOD_TYPES.length)];
        setSpawns(prev => [...prev, { id: Date.now(), pos: [point.x, point.y, point.z + 1] as [number, number, number], type }]);
      }}
    >
      <planeGeometry args={[30, 20]} />
      <meshBasicMaterial transparent opacity={0} />
    </mesh>
  );
}

export function Scene() {
  const [spawns, setSpawns] = useState<{ id: number; pos: [number, number, number]; type: string }[]>([]);

  const removeSpawn = useCallback((id: number) => {
    setSpawns(prev => prev.filter(s => s.id !== id));
  }, []);

  return (
    <div className="fixed inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 7], fov: 50 }}>
        <MouseParallax />
        <ClickSpawner spawns={spawns} setSpawns={setSpawns} />
        {spawns.map(s => (
          <SpawnedFood key={s.id} position={s.pos} type={s.type} onDone={() => removeSpawn(s.id)} />
        ))}
      </Canvas>
    </div>
  );
}
