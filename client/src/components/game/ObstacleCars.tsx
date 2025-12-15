import { useRef, useEffect, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRacing, LANES, OBSTACLE_COLORS } from "@/lib/stores/useRacing";

const SPAWN_DISTANCE = -80;
const SPAWN_INTERVAL_BASE = 1.5;

export function ObstacleCars() {
  const { phase, obstacles, speed, playerX, addObstacle, updateObstacles, end } = useRacing();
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
    console.log("Spawned obstacle:", newObstacle);
  }, [addObstacle]);

  const checkCollision = useCallback((obstacleX: number, obstacleZ: number): boolean => {
    const playerZ = 5;
    const playerWidth = 1.8;
    const playerLength = 3.5;
    const obstacleWidth = 1.6;
    const obstacleLength = 3;
    
    const xOverlap = Math.abs(playerX - obstacleX) < (playerWidth + obstacleWidth) / 2;
    const zOverlap = Math.abs(playerZ - obstacleZ) < (playerLength + obstacleLength) / 2;
    
    return xOverlap && zOverlap;
  }, [playerX]);

  useFrame((state, delta) => {
    if (phase !== "playing") return;
    
    updateObstacles(delta);
    
    const spawnInterval = Math.max(0.5, SPAWN_INTERVAL_BASE - (speed - 15) * 0.03);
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
