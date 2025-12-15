import { useRef, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import { useRacing, LANES, OBSTACLE_COLORS } from "@/lib/stores/useRacing";

const SPAWN_DISTANCE = -100;
const DESPAWN_DISTANCE = 15;
const SPAWN_INTERVAL_BASE = 1.5;

export function ObstacleCars() {
  const phase = useRacing((state) => state.phase);
  const obstacles = useRacing((state) => state.obstacles);
  const speed = useRacing((state) => state.speed);
  const playerX = useRacing((state) => state.playerX);
  const addObstacle = useRacing((state) => state.addObstacle);
  const updateObstacles = useRacing((state) => state.updateObstacles);
  const end = useRacing((state) => state.end);
  
  const lastSpawnTime = useRef(0);
  const obstacleIdCounter = useRef(0);
  
  const spawnObstacle = useCallback(() => {
    const laneIndex = Math.floor(Math.random() * LANES.length);
    const lane = LANES[laneIndex];
    const color = OBSTACLE_COLORS[Math.floor(Math.random() * OBSTACLE_COLORS.length)];
    
    const newObstacle = {
      id: `obstacle-${obstacleIdCounter.current++}`,
      x: lane,
      z: SPAWN_DISTANCE,
      lane: laneIndex,
      color
    };
    
    addObstacle(newObstacle);
  }, [addObstacle]);

  const checkCollision = useCallback((obstacleX: number, obstacleZ: number): boolean => {
    const playerZ = 0;
    const playerWidth = 1.8;
    const playerLength = 3.5;
    const obstacleWidth = 1.6;
    const obstacleLength = 3;
    
    const xOverlap = Math.abs(playerX - obstacleX) < (playerWidth + obstacleWidth) / 2 - 0.3;
    const zOverlap = Math.abs(playerZ - obstacleZ) < (playerLength + obstacleLength) / 2 - 0.3;
    
    return xOverlap && zOverlap;
  }, [playerX]);

  useFrame((state, delta) => {
    if (phase !== "playing") return;
    
    updateObstacles(delta, DESPAWN_DISTANCE);
    
    const spawnInterval = Math.max(0.5, SPAWN_INTERVAL_BASE - (speed - 20) * 0.02);
    if (state.clock.elapsedTime - lastSpawnTime.current > spawnInterval) {
      spawnObstacle();
      lastSpawnTime.current = state.clock.elapsedTime;
    }
    
    for (const obstacle of obstacles) {
      if (checkCollision(obstacle.x, obstacle.z)) {
        console.log("Collision detected with obstacle:", obstacle.id);
        end();
        return;
      }
    }
  });

  return (
    <group>
      {obstacles.map((obstacle) => (
        <ObstacleCar
          key={obstacle.id}
          position={[obstacle.x, 0.5, obstacle.z]}
          color={obstacle.color}
        />
      ))}
    </group>
  );
}

function ObstacleCar({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <group position={position}>
      {/* Car body */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <boxGeometry args={[1.6, 0.5, 3]} />
        <meshStandardMaterial color={color} />
      </mesh>
      
      {/* Car roof */}
      <mesh position={[0, 0.65, 0.1]} castShadow>
        <boxGeometry args={[1.2, 0.4, 1.5]} />
        <meshStandardMaterial color={color} />
      </mesh>
      
      {/* Wheels */}
      <mesh position={[-0.8, 0, -0.9]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.15, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[0.8, 0, -0.9]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.15, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[-0.8, 0, 0.9]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.15, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[0.8, 0, 0.9]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.15, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
    </group>
  );
}
