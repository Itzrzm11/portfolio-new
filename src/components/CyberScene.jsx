import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, OrbitControls, Sparkles, Wireframe } from '@react-three/drei';
import * as THREE from 'three';

// The core rotating "cyber cube" — a nested wireframe + solid glass cube
// that reacts to mouse position for a subtle parallax tilt.
function CyberCube() {
  const group = useRef();
  const innerCube = useRef();

  useFrame(({ mouse, clock }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();

    // Base continuous rotation
    group.current.rotation.y = t * 0.18;
    group.current.rotation.x = Math.sin(t * 0.15) * 0.15;

    // Mouse parallax tilt, eased toward target
    const targetX = mouse.y * 0.35;
    const targetY = mouse.x * 0.35;
    group.current.rotation.x += THREE.MathUtils.lerp(0, targetX, 0.5) * 0.3;
    group.current.rotation.y += THREE.MathUtils.lerp(0, targetY, 0.5) * 0.3;

    if (innerCube.current) {
      innerCube.current.rotation.y = -t * 0.3;
      innerCube.current.rotation.x = t * 0.2;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
      <group ref={group}>
        {/* Outer glass shell */}
        <mesh>
          <boxGeometry args={[2.2, 2.2, 2.2]} />
          <meshPhysicalMaterial
            color="#00f5ff"
            transparent
            opacity={0.08}
            roughness={0.1}
            metalness={0.3}
            transmission={0.9}
            thickness={0.6}
            clearcoat={1}
          />
        </mesh>

        {/* Outer wireframe edges */}
        <mesh>
          <boxGeometry args={[2.2, 2.2, 2.2]} />
          <Wireframe stroke="#00f5ff" thickness={0.012} fillOpacity={0} strokeOpacity={0.9} />
        </mesh>

        {/* Inner rotating core */}
        <mesh ref={innerCube}>
          <octahedronGeometry args={[0.85, 0]} />
          <meshStandardMaterial
            color="#7b61ff"
            emissive="#7b61ff"
            emissiveIntensity={0.6}
            wireframe
          />
        </mesh>

        {/* Small orbiting accent node */}
        <mesh position={[1.6, 0, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#00ffa3" emissive="#00ffa3" emissiveIntensity={1.2} />
        </mesh>
      </group>
    </Float>
  );
}

function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 4, 4]} intensity={1} color="#00f5ff" />
      <pointLight position={[-4, -3, -2]} intensity={1.2} color="#7b61ff" />
      <pointLight position={[0, 3, -3]} intensity={0.8} color="#00ffa3" />
    </>
  );
}

export default function CyberScene({ onReady }) {
  return (
    <Canvas
      className="cyber-canvas"
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={onReady}
    >
      <Suspense fallback={null}>
        <SceneLighting />
        <CyberCube />
        <Sparkles count={60} scale={6} size={2} speed={0.3} color="#00f5ff" opacity={0.5} />
        <Environment preset="night" />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 2 - 0.5}
          maxPolarAngle={Math.PI / 2 + 0.5}
          autoRotate={false}
        />
      </Suspense>
    </Canvas>
  );
}
