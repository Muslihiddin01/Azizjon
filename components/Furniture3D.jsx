'use client';

// 3D-просмотр мебели. Модели собраны из простых фигур, поэтому не нужно
// загружать файлы моделей: всё рисуется кодом.
import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

const WOOD = '#8a5432';

// Материал, который плавно меняет цвет при выборе другого варианта.
function useSmoothColor(hex, opts = {}) {
  const mat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.85, ...opts }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const target = useMemo(() => new THREE.Color(), []);
  useEffect(() => { target.set(hex); }, [hex, target]);
  useFrame((_, dt) => { mat.color.lerp(target, Math.min(1, dt * 6)); });
  return mat;
}

function Sofa({ main, wood }) {
  const legs = [[-0.8, 0.36], [0.8, 0.36], [-0.8, -0.36], [0.8, -0.36]];
  return (
    <group>
      <RoundedBox args={[1.8, 0.12, 0.88]} radius={0.03} position={[0, 0.12, 0]} material={wood} castShadow />
      {legs.map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.03, z]} material={wood} castShadow>
          <cylinderGeometry args={[0.03, 0.025, 0.06, 16]} />
        </mesh>
      ))}
      {[-0.4, 0.4].map(x => (
        <RoundedBox key={x} args={[0.78, 0.2, 0.66]} radius={0.09} smoothness={5} position={[x, 0.29, 0.08]} material={main} castShadow />
      ))}
      {[-0.4, 0.4].map(x => (
        <RoundedBox key={x} args={[0.78, 0.46, 0.22]} radius={0.1} smoothness={5} position={[x, 0.55, -0.3]} rotation={[-0.12, 0, 0]} material={main} castShadow />
      ))}
      {[-0.86, 0.86].map(x => (
        <mesh key={x} position={[x, 0.36, 0]} rotation={[Math.PI / 2, 0, 0]} material={main} castShadow>
          <capsuleGeometry args={[0.13, 0.6, 8, 24]} />
        </mesh>
      ))}
    </group>
  );
}

function Armchair({ main, wood }) {
  return (
    <group>
      {[-0.34, 0.34].map(x => (
        <group key={x} position={[x, 0, 0]}>
          <RoundedBox args={[0.05, 0.05, 0.8]} radius={0.02} position={[0, 0.025, 0]} material={wood} castShadow />
          <RoundedBox args={[0.05, 0.42, 0.05]} radius={0.02} position={[0, 0.23, 0.3]} material={wood} castShadow />
          <RoundedBox args={[0.05, 0.62, 0.05]} radius={0.02} position={[0, 0.33, -0.32]} rotation={[-0.15, 0, 0]} material={wood} castShadow />
          <RoundedBox args={[0.07, 0.04, 0.72]} radius={0.02} position={[0, 0.5, 0]} material={wood} castShadow />
        </group>
      ))}
      <RoundedBox args={[0.62, 0.18, 0.62]} radius={0.08} smoothness={5} position={[0, 0.33, 0.04]} material={main} castShadow />
      <RoundedBox args={[0.62, 0.5, 0.18]} radius={0.08} smoothness={5} position={[0, 0.62, -0.26]} rotation={[-0.18, 0, 0]} material={main} castShadow />
    </group>
  );
}

function RoundTable({ main }) {
  return (
    <group>
      <mesh position={[0, 0.36, 0]} material={main} castShadow>
        <cylinderGeometry args={[0.4, 0.39, 0.04, 64]} />
      </mesh>
      <mesh position={[0, 0.18, 0]} material={main} castShadow>
        <cylinderGeometry args={[0.13, 0.16, 0.32, 48]} />
      </mesh>
      <mesh position={[0, 0.015, 0]} material={main} castShadow>
        <cylinderGeometry args={[0.24, 0.25, 0.03, 48]} />
      </mesh>
    </group>
  );
}

function Lamp({ main }) {
  const metal = useSmoothColor('#3b3330', { roughness: 0.4, metalness: 0.6 });
  return (
    <group>
      <mesh position={[0, 0.015, 0]} material={metal} castShadow>
        <cylinderGeometry args={[0.18, 0.19, 0.03, 48]} />
      </mesh>
      <mesh position={[0, 0.7, 0]} material={metal} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 1.36, 12]} />
      </mesh>
      <mesh position={[0, 1.36, 0]} material={main} castShadow>
        <cylinderGeometry args={[0.17, 0.23, 0.32, 48, 1, true]} />
      </mesh>
      <mesh position={[0, 1.3, 0]}>
        <sphereGeometry args={[0.05, 24, 24]} />
        <meshStandardMaterial color="#fff3d6" emissive="#ffd9a0" emissiveIntensity={2} />
      </mesh>
      <pointLight position={[0, 1.25, 0]} intensity={1.2} distance={2.5} color="#ffd9a0" />
    </group>
  );
}

function DiningTable({ main }) {
  return (
    <group>
      <RoundedBox args={[1.6, 0.05, 0.85]} radius={0.015} position={[0, 0.725, 0]} material={main} castShadow />
      {[-0.62, 0.62].map(x => (
        <RoundedBox key={x} args={[0.08, 0.7, 0.62]} radius={0.015} position={[x, 0.35, 0]} material={main} castShadow />
      ))}
      <RoundedBox args={[1.2, 0.06, 0.05]} radius={0.01} position={[0, 0.18, 0]} material={main} castShadow />
    </group>
  );
}

function Bench({ main }) {
  return (
    <group>
      <RoundedBox args={[1.4, 0.05, 0.35]} radius={0.015} position={[0, 0.425, 0]} material={main} castShadow />
      {[-0.56, 0.56].map(x => (
        <RoundedBox key={x} args={[0.06, 0.4, 0.28]} radius={0.012} position={[x, 0.2, 0]} material={main} castShadow />
      ))}
      <RoundedBox args={[1.06, 0.05, 0.04]} radius={0.01} position={[0, 0.12, 0]} material={main} castShadow />
    </group>
  );
}

function Shelf({ main }) {
  const books = useSmoothColor('#d4643a');
  const books2 = useSmoothColor('#8c9a5c');
  const vase = useSmoothColor('#efe6d8', { roughness: 0.5 });
  const shelves = [0.02, 0.46, 0.9, 1.34, 1.78];
  return (
    <group>
      {[-0.39, 0.39].map(x => (
        <RoundedBox key={x} args={[0.025, 1.8, 0.35]} radius={0.008} position={[x, 0.9, 0]} material={main} castShadow />
      ))}
      {shelves.map(y => (
        <RoundedBox key={y} args={[0.76, 0.025, 0.34]} radius={0.006} position={[0, y, 0]} material={main} castShadow />
      ))}
      {[0, 1, 2, 3, 4].map(i => (
        <mesh key={i} position={[-0.3 + i * 0.045, 0.6, 0]} rotation={[0, 0, i === 4 ? -0.25 : 0]} material={i % 2 ? books2 : books} castShadow>
          <boxGeometry args={[0.035, 0.24 + (i % 3) * 0.02, 0.22]} />
        </mesh>
      ))}
      <mesh position={[0.18, 1.04, 0]} material={vase} castShadow>
        <sphereGeometry args={[0.09, 32, 32]} />
      </mesh>
      <mesh position={[-0.15, 1.46, 0]} material={vase} castShadow>
        <cylinderGeometry args={[0.05, 0.07, 0.2, 32]} />
      </mesh>
      {[0, 1, 2].map(i => (
        <mesh key={i} position={[0.12, 0.08 + i * 0.03, 0]} material={i === 1 ? books : books2} castShadow>
          <boxGeometry args={[0.3, 0.028, 0.22]} />
        </mesh>
      ))}
    </group>
  );
}

const MODELS = {
  sofa: { C: Sofa, target: 0.35, dist: 3.2 },
  armchair: { C: Armchair, target: 0.4, dist: 2.2 },
  roundTable: { C: RoundTable, target: 0.2, dist: 1.8 },
  lamp: { C: Lamp, target: 0.75, dist: 3.5 },
  diningTable: { C: DiningTable, target: 0.4, dist: 3.0 },
  bench: { C: Bench, target: 0.25, dist: 2.4 },
  shelf: { C: Shelf, target: 0.9, dist: 4.1 },
};

// Ширина модели плавно меняется при выборе другого размера.
function Model({ p, c, s }) {
  const ref = useRef();
  const hex = p.colors[c].hex;
  const isWood = p.colorLabel.startsWith('Цвет дерева');
  const main = useSmoothColor(hex, isWood ? { roughness: 0.6 } : {});
  const wood = useSmoothColor(WOOD, { roughness: 0.6 });
  const sizes = p.sizes?.map(x => parseInt(x.label, 10));
  const scaleX = sizes ? sizes[s] / sizes[0] : 1;
  const { C } = MODELS[p.art];

  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.scale.x = THREE.MathUtils.lerp(ref.current.scale.x, scaleX, Math.min(1, dt * 6));
  });

  return (
    <group ref={ref}>
      <C main={main} wood={wood} />
    </group>
  );
}

export default function Furniture3D({ p, c, s }) {
  const { target, dist } = MODELS[p.art];
  const cam = [dist * 0.62, target + dist * 0.38, dist * 0.7];
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: cam, fov: 35 }} gl={{ antialias: true }}>
      <hemisphereLight args={['#fff8ee', '#d9c8b4', 1.1]} />
      <directionalLight position={[2.5, 4, 2]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-3, 2, -1]} intensity={0.4} />
      <Model p={p} c={c} s={s} />
      <ContactShadows position={[0, 0, 0]} opacity={0.45} scale={4} blur={2.4} far={2} />
      <OrbitControls
        target={[0, target, 0]}
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.8}
        minPolarAngle={0.6}
        maxPolarAngle={1.45}
        enableDamping
      />
    </Canvas>
  );
}
