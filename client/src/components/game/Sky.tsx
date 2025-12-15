import { useMemo } from "react";

export function Sky() {
  const clouds = useMemo(() => {
    const cloudData: Array<{ x: number; y: number; z: number; scale: number }> = [];
    for (let i = 0; i < 30; i++) {
      cloudData.push({
        x: (Math.random() - 0.5) * 150,
        y: 20 + Math.random() * 15,
        z: -100 - Math.random() * 100,
        scale: 1 + Math.random() * 2
      });
    }
    return cloudData;
  }, []);

  return (
    <group>
      {/* Sky dome */}
      <mesh position={[0, 0, -50]}>
        <sphereGeometry args={[300, 32, 32]} />
        <meshBasicMaterial color="#87ceeb" side={1} />
      </mesh>
      
      {/* Simple clouds */}
      {clouds.map((cloud, i) => (
        <group key={i} position={[cloud.x, cloud.y, cloud.z]} scale={cloud.scale}>
          <mesh>
            <sphereGeometry args={[3, 8, 8]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
          </mesh>
          <mesh position={[2, 0.5, 0]}>
            <sphereGeometry args={[2, 8, 8]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
          </mesh>
          <mesh position={[-2, 0.3, 0.5]}>
            <sphereGeometry args={[2.5, 8, 8]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
