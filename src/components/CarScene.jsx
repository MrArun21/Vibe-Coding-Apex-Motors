import { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Float, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';

/* ── Procedural Car Model ─────────────────────────────────────── */
function CarModel({ carData, color }) {
  const group = useRef();
  const bodyColor = new THREE.Color(color);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.08;
    }
  });

  const metalMat = { metalness: 0.9, roughness: 0.1, envMapIntensity: 1.5 };
  const glassMat = { metalness: 0.1, roughness: 0, transparent: true, opacity: 0.25, color: '#88ccff' };
  const tireMat = { color: '#111111', metalness: 0.1, roughness: 0.9 };
  const rimMat = { color: '#cccccc', metalness: 0.95, roughness: 0.05 };
  const lightMat = { color: '#ffffff', emissive: '#ffee88', emissiveIntensity: 1.5 };
  const tailMat = { color: '#ff2200', emissive: '#ff0000', emissiveIntensity: 0.8, transparent: true, opacity: 0.85 };

  const sc = carData.scale || 1;

  return (
    <group ref={group} position={[0, -0.3, 0]} scale={[sc, sc, sc]}>
      {/* ── Body ── */}
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[2.0, 0.35, 4.2]} />
        <meshStandardMaterial color={bodyColor} {...metalMat} />
      </mesh>

      {/* ── Cabin ── */}
      <mesh position={[0, 0.82, -0.1]} castShadow>
        <boxGeometry args={[1.7, 0.5, 2.2]} />
        <meshStandardMaterial color={bodyColor} {...metalMat} />
      </mesh>

      {/* ── Roof Taper ── */}
      <mesh position={[0, 1.06, -0.1]} castShadow>
        <boxGeometry args={[1.6, 0.12, 2.0]} />
        <meshStandardMaterial color={bodyColor} {...metalMat} />
      </mesh>

      {/* ── Windshield ── */}
      <mesh position={[0, 0.85, 0.95]} rotation={[-Math.PI * 0.15, 0, 0]}>
        <boxGeometry args={[1.55, 0.55, 0.05]} />
        <meshStandardMaterial {...glassMat} />
      </mesh>

      {/* ── Rear Window ── */}
      <mesh position={[0, 0.85, -1.15]} rotation={[Math.PI * 0.15, 0, 0]}>
        <boxGeometry args={[1.55, 0.55, 0.05]} />
        <meshStandardMaterial {...glassMat} />
      </mesh>

      {/* ── Side Windows ── */}
      {[-0.86, 0.86].map((x, i) => (
        <mesh key={i} position={[x, 0.87, -0.1]}>
          <boxGeometry args={[0.04, 0.38, 1.7]} />
          <meshStandardMaterial {...glassMat} />
        </mesh>
      ))}

      {/* ── Hood ── */}
      <mesh position={[0, 0.52, 1.8]} castShadow>
        <boxGeometry args={[2.0, 0.12, 0.8]} />
        <meshStandardMaterial color={bodyColor} {...metalMat} />
      </mesh>

      {/* ── Trunk ── */}
      <mesh position={[0, 0.55, -1.85]} castShadow>
        <boxGeometry args={[2.0, 0.15, 0.7]} />
        <meshStandardMaterial color={bodyColor} {...metalMat} />
      </mesh>

      {/* ── Front Bumper ── */}
      <mesh position={[0, 0.3, 2.18]} castShadow>
        <boxGeometry args={[2.0, 0.25, 0.15]} />
        <meshStandardMaterial color={bodyColor} {...metalMat} />
      </mesh>

      {/* ── Rear Bumper ── */}
      <mesh position={[0, 0.3, -2.18]} castShadow>
        <boxGeometry args={[2.0, 0.25, 0.15]} />
        <meshStandardMaterial color={bodyColor} {...metalMat} />
      </mesh>

      {/* ── Headlights ── */}
      {[-0.65, 0.65].map((x, i) => (
        <mesh key={i} position={[x, 0.42, 2.21]}>
          <boxGeometry args={[0.45, 0.15, 0.05]} />
          <meshStandardMaterial {...lightMat} />
        </mesh>
      ))}

      {/* ── Taillights ── */}
      {[-0.65, 0.65].map((x, i) => (
        <mesh key={i} position={[x, 0.45, -2.21]}>
          <boxGeometry args={[0.45, 0.18, 0.05]} />
          <meshStandardMaterial {...tailMat} />
        </mesh>
      ))}

      {/* ── Wheels ── */}
      {[
        [-0.98, 0.22, 1.3],
        [0.98, 0.22, 1.3],
        [-0.98, 0.22, -1.3],
        [0.98, 0.22, -1.3],
      ].map((pos, i) => (
        <group key={i} position={pos} rotation={[0, 0, Math.PI / 2]}>
          {/* Tire */}
          <mesh castShadow>
            <cylinderGeometry args={[0.34, 0.34, 0.22, 28]} />
            <meshStandardMaterial {...tireMat} />
          </mesh>
          {/* Rim */}
          <mesh>
            <cylinderGeometry args={[0.22, 0.22, 0.24, 12]} />
            <meshStandardMaterial {...rimMat} />
          </mesh>
          {/* Spokes */}
          {[0, 1, 2, 3, 4].map((j) => (
            <mesh key={j} rotation={[0, (j * Math.PI * 2) / 5, 0]}>
              <boxGeometry args={[0.04, 0.26, 0.17]} />
              <meshStandardMaterial {...rimMat} />
            </mesh>
          ))}
        </group>
      ))}

      {/* ── Exhaust Pipes ── */}
      {[-0.3, 0.3].map((x, i) => (
        <mesh key={i} position={[x, 0.2, -2.2]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.04, 0.15, 8]} />
          <meshStandardMaterial color="#555" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}

      {/* ── Roof Detail ── */}
      <mesh position={[0, 1.14, -0.1]}>
        <boxGeometry args={[1.4, 0.04, 1.6]} />
        <meshStandardMaterial color={bodyColor} {...metalMat} />
      </mesh>

      {/* ── Door Lines ── */}
      {[-1.01, 1.01].map((x, i) => (
        <mesh key={i} position={[x, 0.5, 0]}>
          <boxGeometry args={[0.01, 0.05, 3.6]} />
          <meshStandardMaterial color="#888" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

/* ── Showroom Floor ───────────────────────────────────────────── */
function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.31, 0]} receiveShadow>
      <planeGeometry args={[50, 50]} />
      <MeshReflectorMaterial
        blur={[400, 100]}
        resolution={512}
        mixBlur={1}
        mixStrength={40}
        roughness={1}
        depthScale={1.2}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.4}
        color="#080810"
        metalness={0.8}
        mirror={0}
      />
    </mesh>
  );
}

/* ── Ambient Lights ───────────────────────────────────────────── */
function ShowroomLights({ accentColor }) {
  const accent = new THREE.Color(accentColor);
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow shadow-mapSize={[2048, 2048]} />
      <directionalLight position={[-5, 6, -3]} intensity={0.5} color="#aaccff" />
      <pointLight position={[0, 6, 0]} intensity={1.5} color={accent} distance={12} />
      <pointLight position={[-4, 2, 2]} intensity={0.6} color="#0044ff" />
      <pointLight position={[4, 2, -2]} intensity={0.6} color="#ff6600" />
      <spotLight
        position={[0, 8, 0]}
        angle={0.35}
        penumbra={0.8}
        intensity={2}
        castShadow
        color="#ffffff"
      />
    </>
  );
}

/* ── Floating Rings ───────────────────────────────────────────── */
function DecorRings() {
  const ring1 = useRef();
  const ring2 = useRef();

  useFrame((state) => {
    if (ring1.current) ring1.current.rotation.y = state.clock.elapsedTime * 0.4;
    if (ring2.current) ring2.current.rotation.y = -state.clock.elapsedTime * 0.3;
  });

  return (
    <>
      <mesh ref={ring1} position={[0, 0.5, 0]}>
        <torusGeometry args={[3.5, 0.015, 8, 80]} />
        <meshStandardMaterial color="#ff6b00" emissive="#ff6b00" emissiveIntensity={0.5} transparent opacity={0.3} />
      </mesh>
      <mesh ref={ring2} position={[0, 0.2, 0]} rotation={[Math.PI / 6, 0, 0]}>
        <torusGeometry args={[4.2, 0.01, 8, 80]} />
        <meshStandardMaterial color="#00c3ff" emissive="#00c3ff" emissiveIntensity={0.5} transparent opacity={0.2} />
      </mesh>
    </>
  );
}

/* ── Main Canvas Export ───────────────────────────────────────── */
export default function CarScene({ carData, color }) {
  return (
    <Canvas
      shadows
      camera={{ position: [4.5, 2.2, 5.5], fov: 42 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <ShowroomLights accentColor={carData.accentLight || '#ff6600'} />
        <Environment preset="city" />
        <Float speed={0.8} rotationIntensity={0} floatIntensity={0.3}>
          <CarModel carData={carData} color={color} />
        </Float>
        <Floor />
        <DecorRings />
        <ContactShadows position={[0, -0.3, 0]} opacity={0.8} scale={14} blur={2.5} far={5} />
        <OrbitControls
          enablePan={false}
          minDistance={4}
          maxDistance={12}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.2}
          autoRotate={false}
          dampingFactor={0.06}
          enableDamping
        />
      </Suspense>
    </Canvas>
  );
}
