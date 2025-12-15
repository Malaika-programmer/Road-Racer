import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRacing, LANE_WIDTH } from "@/lib/stores/useRacing";

const ROAD_LENGTH = 200;
const ROAD_WIDTH = 12;

export function Road() {
  const linesRef = useRef<THREE.Group>(null);
  const { phase, roadOffset, updateRoadOffset } = useRacing();
  
  const linePositions = useMemo(() => {
    const positions: number[] = [];
    for (let z = -ROAD_LENGTH; z < ROAD_LENGTH; z += 10) {
      positions.push(z);
    }
    return positions;
  }, []);

  useFrame((_, delta) => {
    if (phase !== "playing") return;
    updateRoadOffset(delta);
  });

  return (
    <group>
      {/* Main road surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -ROAD_LENGTH / 2]} receiveShadow>
        <planeGeometry args={[ROAD_WIDTH, ROAD_LENGTH * 2]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      
      {/* Road edges - white lines */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-ROAD_WIDTH / 2 + 0.1, 0.01, -ROAD_LENGTH / 2]}>
        <planeGeometry args={[0.2, ROAD_LENGTH * 2]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[ROAD_WIDTH / 2 - 0.1, 0.01, -ROAD_LENGTH / 2]}>
        <planeGeometry args={[0.2, ROAD_LENGTH * 2]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      
      {/* Lane dividers - dashed lines */}
      <group ref={linesRef}>
        {/* Left lane divider */}
        {linePositions.map((z, i) => (
          <mesh
            key={`left-${i}`}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[-LANE_WIDTH, 0.01, z - (roadOffset % 10)]}
          >
            <planeGeometry args={[0.15, 5]} />
            <meshStandardMaterial color="#ffff00" />
          </mesh>
        ))}
        
        {/* Right lane divider */}
        {linePositions.map((z, i) => (
          <mesh
            key={`right-${i}`}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[LANE_WIDTH, 0.01, z - (roadOffset % 10)]}
          >
            <planeGeometry args={[0.15, 5]} />
            <meshStandardMaterial color="#ffff00" />
          </mesh>
        ))}
      </group>
      
      {/* Grass on sides */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-ROAD_WIDTH / 2 - 10, -0.01, -ROAD_LENGTH / 2]}>
        <planeGeometry args={[20, ROAD_LENGTH * 2]} />
        <meshStandardMaterial color="#2d5a27" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[ROAD_WIDTH / 2 + 10, -0.01, -ROAD_LENGTH / 2]}>
        <planeGeometry args={[20, ROAD_LENGTH * 2]} />
        <meshStandardMaterial color="#2d5a27" />
      </mesh>
    </group>
  );
}
