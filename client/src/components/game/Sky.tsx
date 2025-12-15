import { useMemo } from "react";
import * as THREE from "three";

export function Sky() {
  const clouds = useMemo(() => {
    const cloudData: Array<{ x: number; y: number; z: number; scale: number }> = [];
    for (let i = 0; i < 40; i++) {
      cloudData.push({
        x: (Math.random() - 0.5) * 200,
        y: 25 + Math.random() * 20,
        z: -50 - Math.random() * 150,
        scale: 1 + Math.random() * 2.5
      });
    }
    return cloudData;
  }, []);
  
  const mountains = useMemo(() => {
    const mountainData: Array<{ x: number; z: number; scale: number; color: string }> = [];
    const colors = ["#4a5568", "#2d3748", "#1a202c"];
    for (let i = 0; i < 15; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      mountainData.push({
        x: side * (25 + Math.random() * 30),
        z: -80 - Math.random() * 80,
        scale: 8 + Math.random() * 12,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    return mountainData;
  }, []);

  return (
    <group>
      {/* Sky gradient dome */}
      <mesh position={[0, 0, -50]}>
        <sphereGeometry args={[350, 32, 32]} />
        <meshBasicMaterial color="#4a90c2" side={THREE.BackSide} />
      </mesh>
      
      {/* Sun glow */}
      <mesh position={[50, 60, -200]}>
        <sphereGeometry args={[20, 16, 16]} />
        <meshBasicMaterial color="#fff5cc" />
      </mesh>
      <mesh position={[50, 60, -200]}>
        <sphereGeometry args={[30, 16, 16]} />
        <meshBasicMaterial color="#ffee99" transparent opacity={0.3} />
      </mesh>
      
      {/* Distant mountains */}
      {mountains.map((mountain, i) => (
        <mesh key={`mountain-${i}`} position={[mountain.x, mountain.scale / 2 - 2, mountain.z]}>
          <coneGeometry args={[mountain.scale * 0.8, mountain.scale, 4]} />
          <meshStandardMaterial color={mountain.color} flatShading />
        </mesh>
      ))}
      
      {/* Clouds */}
      {clouds.map((cloud, i) => (
        <group key={i} position={[cloud.x, cloud.y, cloud.z]} scale={cloud.scale}>
          <mesh>
            <sphereGeometry args={[3, 8, 8]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.95} />
          </mesh>
          <mesh position={[2.5, 0.5, 0]}>
            <sphereGeometry args={[2.2, 8, 8]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.95} />
          </mesh>
          <mesh position={[-2.2, 0.3, 0.5]}>
            <sphereGeometry args={[2.8, 8, 8]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.95} />
          </mesh>
          <mesh position={[0, -0.5, 1]}>
            <sphereGeometry args={[2, 8, 8]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
